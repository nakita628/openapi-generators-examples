import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const saveCurationTagHandler = new Hono().get(
  '/saveCurationTag',
  describeRoute({
    description: 'saveCurationTag',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        pwId: Type.String(),
        tagName: Type.String(),
        text: Type.String(),
        revision: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        auth: Type.String(),
        username: Type.String(),
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('xml'),
              Type.Literal('html'),
              Type.Literal('dump'),
              Type.Literal('jpg'),
              Type.Literal('pdf'),
            ],
            { default: 'xml' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
