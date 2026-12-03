import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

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

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    describeRoute({
      operationId: 'getAllExternalFeeds',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                feeds_response: {
                  summary: 'List of external feeds with various configurations',
                  value: {
                    count: 18,
                    feeds: [
                      {
                        id: 'b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6',
                        name: 'Product Catalog Feed',
                        url: 'https://api.example.com/products',
                        authType: 'noAuth',
                        maxRetries: 3,
                        cache: true,
                        createdAt: '2025-09-18T13:29:27.208Z',
                        modifiedAt: '2025-09-18T13:29:27.208Z',
                      },
                      {
                        id: 'c2d3e4f5-a6b7-48c9-90d1-e2f3a4b5c6d7',
                        name: 'Blog News Feed',
                        url: 'https://blog.example.com/api/posts',
                        authType: 'token',
                        token: 'abc123token456',
                        maxRetries: 3,
                        cache: true,
                        createdAt: '2025-09-17T16:03:25.826Z',
                        modifiedAt: '2025-09-17T16:03:25.826Z',
                      },
                      {
                        id: 'd3e4f5a6-b7c8-49d0-91e2-f3a4b5c6d7e8',
                        name: 'Public Data Feed',
                        url: 'https://jsonplaceholder.typicode.com/posts',
                        authType: 'basic',
                        username: 'apiuser',
                        password: 'apipass',
                        maxRetries: 3,
                        cache: true,
                        createdAt: '2025-09-05T09:06:42.848Z',
                        modifiedAt: '2025-09-05T09:06:42.848Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer({ description: 'Total number of feeds', examples: [18] }),
                    feeds: Type.Array(
                      Type.Object({
                        id: Type.String({
                          description: 'Unique identifier of the feed',
                          examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
                        }),
                        name: Type.String({
                          description: 'Name of the feed',
                          examples: ['Product Catalog Feed'],
                        }),
                        url: Type.String({
                          description: 'URL of the external data source',
                          examples: ['https://api.example.com/products'],
                        }),
                        authType: Type.Union(
                          [Type.Literal('basic'), Type.Literal('token'), Type.Literal('noAuth')],
                          {
                            description: 'Authentication type for accessing the feed',
                            examples: ['token'],
                          },
                        ),
                        username: Type.Optional(
                          Type.String({
                            description:
                              "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                            examples: ['apiuser'],
                          }),
                        ),
                        password: Type.Optional(
                          Type.String({
                            description:
                              "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                            examples: ['apipass'],
                          }),
                        ),
                        token: Type.Optional(
                          Type.String({
                            description:
                              "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
                            examples: ['abc123token456'],
                          }),
                        ),
                        maxRetries: Type.Integer({
                          minimum: 1,
                          maximum: 5,
                          description: 'Maximum number of retry attempts for failed requests',
                          examples: [3],
                        }),
                        cache: Type.Boolean({
                          description: 'Whether to cache the feed response',
                          examples: [true],
                        }),
                        headers: Type.Optional(
                          Type.Union([
                            Type.Array(
                              Type.Object({
                                name: Type.String({
                                  description: 'Header name',
                                  examples: ['Authorization'],
                                }),
                                value: Type.String({
                                  description: 'Header value',
                                  examples: ['Bearer xyz789'],
                                }),
                              }),
                              { description: 'Custom HTTP headers for the feed request' },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        createdAt: Type.String({
                          format: 'date-time',
                          description: 'Feed creation timestamp',
                          examples: ['2025-09-18T13:29:27.208Z'],
                        }),
                        modifiedAt: Type.String({
                          format: 'date-time',
                          description: 'Feed last modification timestamp',
                          examples: ['2025-09-18T13:29:27.208Z'],
                        }),
                      }),
                      { description: 'List of external feeds' },
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'External feeds retrieved successfully',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Record not found',
        },
      },
      summary: 'Get all external feeds',
      description:
        'Retrieves all external feeds from your Brevo account with filtering and pagination.\n\n**Use this to:**\n- Get an overview of all external data feeds\n- Find feeds by name using search functionality\n- Filter feeds by creation date range\n- Browse feeds by authentication type\n- Monitor feed library organization and usage\n\n**Key information returned:**\n- Feed details (UUID, name, URL, authentication type)\n- Feed configuration and settings\n- Creation and modification timestamps\n- Feed status and error information\n- Authentication and header configurations\n\n**Important considerations:**\n- External feeds enable dynamic content in email campaigns\n- Feeds must be accessible from Brevo servers\n- Authentication credentials are securely stored\n- Feed performance affects campaign delivery\n- Use pagination for accounts with many feeds\n- Date range filtering limited to 30 days maximum\n- Search functionality works on feed name matching\n- Internal feeds are system-managed and cannot be modified\n',
      tags: ['External Feeds'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          startDate: Type.Optional(Type.String({ format: 'date' })),
          endDate: Type.Optional(Type.String({ format: 'date' })),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          authType: Type.Optional(
            Type.Union([Type.Literal('basic'), Type.Literal('token'), Type.Literal('noAuth')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds',
    describeRoute({
      operationId: 'createExternalFeed',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                successful_creation: {
                  summary: 'Successfully created external feed',
                  value: { id: 'b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({
                      description: 'UUID of the created feed',
                      examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'External feed created successfully',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Create external feed',
      description:
        'Creates a new external feed for dynamic content in email campaigns.\n\n**Use this to:**\n- Set up external data sources for dynamic content\n- Configure authentication for protected feeds\n- Enable real-time content updates in campaigns\n- Establish connections to product catalogs, blogs, or APIs\n\n**Key information returned:**\n- Created feed UUID for reference in campaigns\n- Success confirmation\n\n**Important considerations:**\n- Feed URL must be accessible from Brevo infrastructure\n- Authentication credentials are securely encrypted\n- Test feed accessibility before campaign use\n- Consider feed response time for campaign performance\n- Monitor feed reliability and uptime\n- Use caching for frequently accessed feeds\n- Maximum 5 retry attempts allowed for failed requests\n- Custom headers support for API integration requirements\n',
      tags: ['External Feeds'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'Name of the feed',
            examples: ['Product Catalog Feed'],
          }),
          url: Type.String({
            description: 'URL of the external data source',
            examples: ['https://api.example.com/products'],
          }),
          authType: Type.Optional(
            Type.Union([Type.Literal('basic'), Type.Literal('token'), Type.Literal('noAuth')], {
              description: 'Authentication type for accessing the feed',
              examples: ['token'],
              default: 'noAuth',
            }),
          ),
          username: Type.Optional(
            Type.String({
              description: "Username for basic authentication (required if authType is 'basic')",
              examples: ['api_user'],
            }),
          ),
          password: Type.Optional(
            Type.String({
              description: "Password for basic authentication (required if authType is 'basic')",
              examples: ['secure_pass123'],
            }),
          ),
          token: Type.Optional(
            Type.String({
              description: "Token for token-based authentication (required if authType is 'token')",
              examples: ['token_abc123'],
            }),
          ),
          maxRetries: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 5,
              description: 'Maximum number of retry attempts for failed requests',
              examples: [3],
              default: 5,
            }),
          ),
          cache: Type.Optional(
            Type.Boolean({
              description: 'Whether to cache the feed response',
              examples: [true],
              default: true,
            }),
          ),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ description: 'Header name', examples: ['Authorization'] }),
                value: Type.String({ description: 'Header value', examples: ['Bearer xyz789'] }),
              }),
              { description: 'Custom HTTP headers for the feed request' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/:uuid',
    describeRoute({
      operationId: 'getExternalFeedByUUID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                token_authenticated_feed: {
                  summary: 'Feed with token authentication',
                  value: {
                    id: 'b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6',
                    name: 'Product Catalog Feed',
                    url: 'https://api.example.com/products',
                    authType: 'token',
                    token: 'abc123token456',
                    headers: null,
                    maxRetries: 3,
                    cache: true,
                    createdAt: '2025-09-18T13:29:27.208Z',
                    modifiedAt: '2025-09-18T13:29:27.208Z',
                  },
                },
                basic_authenticated_feed: {
                  summary: 'Feed with basic authentication',
                  value: {
                    id: 'c2d3e4f5-a6b7-48c9-90d1-e2f3a4b5c6d7',
                    name: 'Internal Blog Feed',
                    url: 'https://blog.example.com/api/posts',
                    authType: 'basic',
                    username: 'apiuser',
                    password: 'apipass',
                    headers: null,
                    maxRetries: 5,
                    cache: true,
                    createdAt: '2025-09-17T16:03:25.826Z',
                    modifiedAt: '2025-09-17T16:03:25.826Z',
                  },
                },
                no_auth_feed: {
                  summary: 'Public feed with no authentication',
                  value: {
                    id: 'd3e4f5a6-b7c8-49d0-91e2-f3a4b5c6d7e8',
                    name: 'Public Data Feed',
                    url: 'https://jsonplaceholder.typicode.com/posts',
                    authType: 'noAuth',
                    headers: null,
                    maxRetries: 5,
                    cache: true,
                    createdAt: '2025-09-05T09:06:42.848Z',
                    modifiedAt: '2025-09-05T09:06:42.848Z',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({
                      description: 'Unique identifier of the feed',
                      examples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
                    }),
                    name: Type.String({
                      description: 'Name of the feed',
                      examples: ['Product Catalog Feed'],
                    }),
                    url: Type.String({
                      description: 'URL of the external data source',
                      examples: ['https://api.example.com/products'],
                    }),
                    authType: Type.Union(
                      [Type.Literal('basic'), Type.Literal('token'), Type.Literal('noAuth')],
                      {
                        description: 'Authentication type for accessing the feed',
                        examples: ['token'],
                      },
                    ),
                    username: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
                          examples: ['api_user'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    password: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
                          examples: ['secure_pass123'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    token: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
                          examples: ['token_abc123'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    headers: Type.Optional(
                      Type.Union([
                        Type.Array(
                          Type.Object({
                            name: Type.String({
                              description: 'Header name',
                              examples: ['Authorization'],
                            }),
                            value: Type.String({
                              description: 'Header value',
                              examples: ['Bearer xyz789'],
                            }),
                          }),
                          { description: 'Custom HTTP headers for the feed request' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    maxRetries: Type.Integer({
                      minimum: 1,
                      maximum: 5,
                      description: 'Maximum number of retry attempts for failed requests',
                      examples: [3],
                    }),
                    cache: Type.Boolean({
                      description: 'Whether to cache the feed response',
                      examples: [true],
                    }),
                    createdAt: Type.String({
                      format: 'date-time',
                      description: 'Feed creation timestamp',
                      examples: ['2025-09-18T13:29:27.208Z'],
                    }),
                    modifiedAt: Type.String({
                      format: 'date-time',
                      description: 'Feed last modification timestamp',
                      examples: ['2025-09-18T13:29:27.208Z'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'External feed details retrieved successfully',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Get external feed details',
      description:
        'Retrieves details of a specific external feed by its UUID.\n\n**Use this to:**\n- Get complete configuration of an external feed\n- Check feed authentication settings\n- Review feed personalization options\n- Verify feed URL and parameters\n- Monitor feed modification history\n\n**Key information returned:**\n- Complete feed configuration and settings\n- Authentication credentials and headers\n- Personalization and fallback settings\n- Creation and modification timestamps\n- Cache and retry configurations\n\n**Important considerations:**\n- UUID must exist in your account\n- Provides complete feed information for troubleshooting\n- Essential before making modifications\n- Shows current feed health status\n- Useful for debugging feed issues\n',
      tags: ['External Feeds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feeds/:uuid',
    describeRoute({
      operationId: 'updateExternalFeed',
      responses: {
        '204': { content: {}, description: 'External feed updated successfully' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Update external feed',
      description:
        'Updates configuration of an existing external feed.\n\n**Use this to:**\n- Update feed URLs when data sources change\n- Modify authentication credentials\n- Change cache and retry settings\n- Update custom headers\n- Rename feeds for better organization\n\n**Key information returned:**\n- Success confirmation message\n\n**Important considerations:**\n- Only provided fields will be updated\n- Feed UUID must exist in your account\n- Authentication changes require verification\n- URL changes should be tested before campaign use\n- Monitor campaigns using this feed after updates\n',
      tags: ['External Feeds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Name of the feed', examples: ['Updated Product Catalog'] }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'URL of the external data source',
              examples: ['https://api.newstore.com/products/v2'],
            }),
          ),
          authType: Type.Optional(
            Type.Union([Type.Literal('basic'), Type.Literal('token'), Type.Literal('noAuth')], {
              description: 'Authentication type for accessing the feed',
              examples: ['token'],
            }),
          ),
          username: Type.Optional(
            Type.String({
              description: 'Username for basic authentication',
              examples: ['apiuser'],
            }),
          ),
          password: Type.Optional(
            Type.String({
              description: 'Password for basic authentication',
              examples: ['newsecurepass456'],
            }),
          ),
          token: Type.Optional(
            Type.String({
              description: 'Token for token-based authentication',
              examples: ['newabc123token789'],
            }),
          ),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ description: 'Header name', examples: ['X-API-Version'] }),
                value: Type.String({ description: 'Header value', examples: ['v2'] }),
              }),
              { description: 'Custom HTTP headers for the feed request' },
            ),
          ),
          maxRetries: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 5,
              description: 'Maximum number of retry attempts for failed requests',
              examples: [3],
            }),
          ),
          cache: Type.Optional(
            Type.Boolean({ description: 'Whether to cache the feed response', examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/feeds/:uuid',
    describeRoute({
      operationId: 'deleteExternalFeed',
      responses: {
        '204': { content: {}, description: 'External feed deleted successfully' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Delete external feed',
      description:
        'Deletes an external feed from your Brevo account.\n\n**Use this to:**\n- Remove external feeds that are no longer needed\n- Clean up unused data sources\n- Remove test or outdated feeds\n- Maintain organized feed library\n\n**Key information returned:**\n- Success confirmation message\n\n**Important considerations:**\n- This action is PERMANENT and cannot be undone\n- Feed configuration and history will be lost\n- Check if feed is used in active campaigns before deletion\n- Remove feed references from email templates\n- Consider deactivating instead of deleting if unsure\n',
      tags: ['External Feeds'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
