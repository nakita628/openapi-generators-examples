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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'getApiMetadata',
    summary: 'Get API metadata and discovery information',
    description:
      'Returns metadata about the API including available endpoints, version information,\nand links to documentation. This endpoint is useful for API discovery and provides\na quick overview of all available endpoints.\n',
    responses: {
      '200': {
        description: 'OK - Returns API metadata',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  name: Type.Optional(Type.String({ examples: ['Color Name API'] })),
                  version: Type.Optional(Type.String({ examples: ['v1'] })),
                  description: Type.Optional(
                    Type.String({
                      examples: ['API for getting human-friendly names for hex colors'],
                    }),
                  ),
                  endpoints: Type.Optional(
                    Type.Object({
                      colors: Type.Optional(
                        Type.String({ examples: ['/v1/?values=ff0000,00ff00'] }),
                      ),
                      colorsByPath: Type.Optional(Type.String({ examples: ['/v1/ff0000,00ff00'] })),
                      names: Type.Optional(Type.String({ examples: ['/v1/names/:query'] })),
                      lists: Type.Optional(Type.String({ examples: ['/v1/lists/'] })),
                      swatch: Type.Optional(
                        Type.String({ examples: ['/v1/swatch/?color=ff0000&name=Red'] }),
                      ),
                      docs: Type.Optional(Type.String({ examples: ['/v1/docs/'] })),
                      health: Type.Optional(Type.String({ examples: ['/health'] })),
                    }),
                  ),
                  documentation: Type.Optional(Type.String({ examples: ['/openapi.yaml'] })),
                  source: Type.Optional(
                    Type.String({ examples: ['https://github.com/meodai/color-name-api'] }),
                  ),
                }),
              ),
            ),
            example: {
              name: 'Color Name API',
              version: 'v1',
              description: 'API for getting human-friendly names for hex colors',
              endpoints: {
                colors: '/v1/?values=ff0000,00ff00',
                colorsByPath: '/v1/ff0000,00ff00',
                names: '/v1/names/:query',
                lists: '/v1/lists/',
                swatch: '/v1/swatch/?color=ff0000&name=Red',
                docs: '/v1/docs/',
                health: '/health',
              },
              documentation: '/openapi.yaml',
              source: 'https://github.com/meodai/color-name-api',
            },
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
