import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const healthHandler = new Hono().get(
  '/health/check',
  describeRoute({
    description:
      'Health check\nUse this service to determine whether the Viator API is presently online and that your API key is valid. You should receive a response identical to the example shown. If you have not yet received an API key, please request one from your business development partner. If you have not yet signed up as a Viator merchant partner and would like to, please visit our [distribution partner website](https://www.viator.com/distribution-partners?mcid=58463#api-solutions)."\n',
    operationId: 'healthCheck',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { '1': { $ref: '#/components/examples/health-check-example' } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  allGood: Type.Optional(
                    Type.Union([
                      Type.Boolean({ description: '**indicator**: `true` signifies health' }),
                      Type.Null(),
                    ]),
                  ),
                  capiOk: Type.Optional(
                    Type.Union([
                      Type.Boolean({ description: '**indicator**: `true` signifies health' }),
                      Type.Null(),
                    ]),
                  ),
                  dbOk: Type.Optional(
                    Type.Union([
                      Type.Boolean({ description: '**indicator**: `true` signifies health' }),
                      Type.Null(),
                    ]),
                  ),
                  memcachedOk: Type.Optional(
                    Type.Union([
                      Type.Boolean({ description: '**indicator**: `true` signifies health' }),
                      Type.Null(),
                    ]),
                  ),
                  message: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          '**natural-language description** of any issues regarding the health of the API',
                      }),
                      Type.Null(),
                    ]),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: '/health/check',
    tags: ['General services'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
