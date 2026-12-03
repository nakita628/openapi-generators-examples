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

export const updatePathwayHandler = new Hono().get(
  '/updatePathway',
  describeRoute({
    description:
      'updatePathwayUpdate a pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Write (create/update/delete)', 'All functions'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        pwId: Type.String(),
        description: Type.String(),
        gpml: Type.String(),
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
