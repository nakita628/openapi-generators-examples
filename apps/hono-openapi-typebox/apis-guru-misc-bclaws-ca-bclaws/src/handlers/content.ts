import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const contentHandler = new Hono()
  .get(
    '/content/:aspectId',
    describeRoute({
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary:
        "Describes the documents and directories available within a specific 'aspect' (content group) of the BCLaws library",
      tags: ['content'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          aspectId: Type.Optional(
            Type.Union(
              [
                Type.Literal('complete'),
                Type.Literal('corpreg'),
                Type.Literal('bcgaz1'),
                Type.Literal('bcgaz2'),
                Type.Literal('oic'),
                Type.Literal('psl'),
                Type.Literal('ecb'),
                Type.Literal('hscr'),
                Type.Literal('arch_oic'),
              ],
              { default: 'complete' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content/:aspectId/:civixDocumentId',
    describeRoute({
      responses: { '200': { description: 'List documents and directories within the aspect.' } },
      summary:
        'Lists the metadata available for the specified index or directory from the BCLaws legislative respository',
      tags: ['content'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          aspectId: Type.Optional(
            Type.Union(
              [
                Type.Literal('complete'),
                Type.Literal('corpreg'),
                Type.Literal('bcgaz1'),
                Type.Literal('bcgaz2'),
                Type.Literal('oic'),
                Type.Literal('psl'),
                Type.Literal('ecb'),
                Type.Literal('hscr'),
                Type.Literal('arch_oic'),
              ],
              { default: 'complete' },
            ),
          ),
          civixDocumentId: Type.Optional(Type.String({ default: 'statreg' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
