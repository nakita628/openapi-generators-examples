import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Total number of feeds',
                      jsonSchemaExamples: [18],
                    }),
                    feeds: Schema.Array(
                      Schema.Struct({
                        id: Schema.String.check(Schema.isUUID(4)).annotate({
                          description: 'Unique identifier of the feed',
                          jsonSchemaExamples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
                        }),
                        name: Schema.String.annotate({
                          description: 'Name of the feed',
                          jsonSchemaExamples: ['Product Catalog Feed'],
                        }),
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'URL of the external data source',
                          jsonSchemaExamples: ['https://api.example.com/products'],
                        }),
                        authType: Schema.Literals(['basic', 'token', 'noAuth']).annotate({
                          description: 'Authentication type for accessing the feed',
                          jsonSchemaExamples: ['token'],
                        }),
                        username: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                            jsonSchemaExamples: ['apiuser'],
                          }),
                        ),
                        password: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                            jsonSchemaExamples: ['apipass'],
                          }),
                        ),
                        token: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
                            jsonSchemaExamples: ['abc123token456'],
                          }),
                        ),
                        maxRetries: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(5),
                        ).annotate({
                          description: 'Maximum number of retry attempts for failed requests',
                          jsonSchemaExamples: [3],
                        }),
                        cache: Schema.Boolean.annotate({
                          description: 'Whether to cache the feed response',
                          jsonSchemaExamples: [true],
                        }),
                        headers: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.Array(
                              Schema.Struct({
                                name: Schema.String.annotate({
                                  description: 'Header name',
                                  jsonSchemaExamples: ['Authorization'],
                                }),
                                value: Schema.String.annotate({
                                  description: 'Header value',
                                  jsonSchemaExamples: ['Bearer xyz789'],
                                }),
                              }),
                            ),
                          ).annotate({ description: 'Custom HTTP headers for the feed request' }),
                        ),
                        createdAt: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'Feed creation timestamp',
                          jsonSchemaExamples: ['2025-09-18T13:29:27.208Z'],
                        }),
                        modifiedAt: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'Feed last modification timestamp',
                          jsonSchemaExamples: ['2025-09-18T13:29:27.208Z'],
                        }),
                      }),
                    ).annotate({ description: 'List of external feeds' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          authType: Schema.optionalKey(Schema.Literals(['basic', 'token', 'noAuth'])),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(500n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.check(Schema.isUUID(4)).annotate({
                      description: 'UUID of the created feed',
                      jsonSchemaExamples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the feed',
            jsonSchemaExamples: ['Product Catalog Feed'],
          }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the external data source',
            jsonSchemaExamples: ['https://api.example.com/products'],
          }),
          authType: Schema.Literals(['basic', 'token', 'noAuth'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('noAuth')))
            .annotate({
              description: 'Authentication type for accessing the feed',
              jsonSchemaExamples: ['token'],
            }),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: "Username for basic authentication (required if authType is 'basic')",
              jsonSchemaExamples: ['api_user'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: "Password for basic authentication (required if authType is 'basic')",
              jsonSchemaExamples: ['secure_pass123'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: "Token for token-based authentication (required if authType is 'token')",
              jsonSchemaExamples: ['token_abc123'],
            }),
          ),
          maxRetries: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
            .annotate({
              description: 'Maximum number of retry attempts for failed requests',
              jsonSchemaExamples: [3],
            }),
          cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Whether to cache the feed response',
            jsonSchemaExamples: [true],
          }),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Header name',
                  jsonSchemaExamples: ['Authorization'],
                }),
                value: Schema.String.annotate({
                  description: 'Header value',
                  jsonSchemaExamples: ['Bearer xyz789'],
                }),
              }),
            ).annotate({ description: 'Custom HTTP headers for the feed request' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.check(Schema.isUUID(4)).annotate({
                      description: 'Unique identifier of the feed',
                      jsonSchemaExamples: ['b1c2d3e4-f5a6-47b8-89c0-d1e2f3a4b5c6'],
                    }),
                    name: Schema.String.annotate({
                      description: 'Name of the feed',
                      jsonSchemaExamples: ['Product Catalog Feed'],
                    }),
                    url: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ).annotate({
                      description: 'URL of the external data source',
                      jsonSchemaExamples: ['https://api.example.com/products'],
                    }),
                    authType: Schema.Literals(['basic', 'token', 'noAuth']).annotate({
                      description: 'Authentication type for accessing the feed',
                      jsonSchemaExamples: ['token'],
                    }),
                    username: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
                        jsonSchemaExamples: ['api_user'],
                      }),
                    ),
                    password: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
                        jsonSchemaExamples: ['secure_pass123'],
                      }),
                    ),
                    token: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
                        jsonSchemaExamples: ['token_abc123'],
                      }),
                    ),
                    headers: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.String.annotate({
                              description: 'Header name',
                              jsonSchemaExamples: ['Authorization'],
                            }),
                            value: Schema.String.annotate({
                              description: 'Header value',
                              jsonSchemaExamples: ['Bearer xyz789'],
                            }),
                          }),
                        ),
                      ).annotate({ description: 'Custom HTTP headers for the feed request' }),
                    ),
                    maxRetries: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(5),
                    ).annotate({
                      description: 'Maximum number of retry attempts for failed requests',
                      jsonSchemaExamples: [3],
                    }),
                    cache: Schema.Boolean.annotate({
                      description: 'Whether to cache the feed response',
                      jsonSchemaExamples: [true],
                    }),
                    createdAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'Feed creation timestamp',
                      jsonSchemaExamples: ['2025-09-18T13:29:27.208Z'],
                    }),
                    modifiedAt: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'Feed last modification timestamp',
                      jsonSchemaExamples: ['2025-09-18T13:29:27.208Z'],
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID(4)) })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID(4)) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the feed',
              jsonSchemaExamples: ['Updated Product Catalog'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the external data source',
              jsonSchemaExamples: ['https://api.newstore.com/products/v2'],
            }),
          ),
          authType: Schema.optionalKey(
            Schema.Literals(['basic', 'token', 'noAuth']).annotate({
              description: 'Authentication type for accessing the feed',
              jsonSchemaExamples: ['token'],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username for basic authentication',
              jsonSchemaExamples: ['apiuser'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Password for basic authentication',
              jsonSchemaExamples: ['newsecurepass456'],
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Token for token-based authentication',
              jsonSchemaExamples: ['newabc123token789'],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.annotate({
                  description: 'Header name',
                  jsonSchemaExamples: ['X-API-Version'],
                }),
                value: Schema.String.annotate({
                  description: 'Header value',
                  jsonSchemaExamples: ['v2'],
                }),
              }),
            ).annotate({ description: 'Custom HTTP headers for the feed request' }),
          ),
          maxRetries: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(5),
            ).annotate({
              description: 'Maximum number of retry attempts for failed requests',
              jsonSchemaExamples: [3],
            }),
          ),
          cache: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to cache the feed response',
              jsonSchemaExamples: [true],
            }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID(4)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
