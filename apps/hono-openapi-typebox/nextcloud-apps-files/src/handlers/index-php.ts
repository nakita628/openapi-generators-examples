import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const indexPhpHandler = new Hono().get(
  '/index.php/apps/files/api/v1/thumbnail/:x/:y/:file',
  describeRoute({
    operationId: 'api-get-thumbnail',
    summary: 'Gets a thumbnail of the specified file',
    deprecated: true,
    tags: ['api'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Thumbnail returned',
        content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
      },
      '400': {
        description: 'Getting thumbnail is not possible',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
          },
        },
      },
      '404': {
        description: 'File not found',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        x: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        y: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        file: Type.String({ pattern: '^.+$' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
