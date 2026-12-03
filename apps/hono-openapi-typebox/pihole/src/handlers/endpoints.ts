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

export const endpointsHandler = new Hono().get(
  '/endpoints',
  describeRoute({
    summary: 'Get list of available API endpoints',
    tags: ['FTL information'],
    operationId: 'get_endpoints',
    description: 'This API hook returns the list of all available API endpoints.\n',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object({
                    endpoints: Type.Optional(
                      Type.Object(
                        {
                          get: Type.Optional(
                            Type.Array(
                              Type.Object({
                                uri: Type.Optional(Type.String({ description: 'URI' })),
                                parameters: Type.Optional(
                                  Type.String({ description: 'Parameters' }),
                                ),
                              }),
                              {
                                examples: [
                                  [
                                    { uri: '/api/dns/blocking', parameters: '' },
                                    { uri: '/api/dns/cache', parameters: '' },
                                    { uri: '/api/dns/port', parameters: '' },
                                    { uri: '/api/domains', parameters: '' },
                                    { uri: '/api/groups', parameters: '' },
                                    { uri: '/api/lists', parameters: '' },
                                  ],
                                ],
                              },
                            ),
                          ),
                          post: Type.Optional(
                            Type.Array(
                              Type.Object({
                                uri: Type.Optional(Type.String({ description: 'URI' })),
                                parameters: Type.Optional(
                                  Type.String({ description: 'Parameters' }),
                                ),
                              }),
                              {
                                examples: [
                                  [
                                    { uri: '/api/dns/blocking', parameters: '' },
                                    { uri: '/api/dns/cache', parameters: '' },
                                    { uri: '/api/dns/port', parameters: '' },
                                    { uri: '/api/domains', parameters: '' },
                                    { uri: '/api/groups', parameters: '' },
                                    { uri: '/api/lists', parameters: '' },
                                  ],
                                ],
                              },
                            ),
                          ),
                          put: Type.Optional(
                            Type.Array(
                              Type.Object({
                                uri: Type.Optional(Type.String({ description: 'URI' })),
                                parameters: Type.Optional(
                                  Type.String({ description: 'Parameters' }),
                                ),
                              }),
                              {
                                examples: [
                                  [
                                    { uri: '/api/dns/blocking', parameters: '' },
                                    { uri: '/api/dns/cache', parameters: '' },
                                    { uri: '/api/dns/port', parameters: '' },
                                    { uri: '/api/domains', parameters: '' },
                                    { uri: '/api/groups', parameters: '' },
                                    { uri: '/api/lists', parameters: '' },
                                  ],
                                ],
                              },
                            ),
                          ),
                          patch: Type.Optional(
                            Type.Array(
                              Type.Object({
                                uri: Type.Optional(Type.String({ description: 'URI' })),
                                parameters: Type.Optional(
                                  Type.String({ description: 'Parameters' }),
                                ),
                              }),
                              {
                                examples: [
                                  [
                                    { uri: '/api/dns/blocking', parameters: '' },
                                    { uri: '/api/dns/cache', parameters: '' },
                                    { uri: '/api/dns/port', parameters: '' },
                                    { uri: '/api/domains', parameters: '' },
                                    { uri: '/api/groups', parameters: '' },
                                    { uri: '/api/lists', parameters: '' },
                                  ],
                                ],
                              },
                            ),
                          ),
                          delete: Type.Optional(
                            Type.Array(
                              Type.Object({
                                uri: Type.Optional(Type.String({ description: 'URI' })),
                                parameters: Type.Optional(
                                  Type.String({ description: 'Parameters' }),
                                ),
                              }),
                              {
                                examples: [
                                  [
                                    { uri: '/api/dns/blocking', parameters: '' },
                                    { uri: '/api/dns/cache', parameters: '' },
                                    { uri: '/api/dns/port', parameters: '' },
                                    { uri: '/api/domains', parameters: '' },
                                    { uri: '/api/groups', parameters: '' },
                                    { uri: '/api/lists', parameters: '' },
                                  ],
                                ],
                              },
                            ),
                          ),
                        },
                        { description: 'Endpoints' },
                      ),
                    ),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
