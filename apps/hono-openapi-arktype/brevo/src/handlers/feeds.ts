import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  count: type('number.integer').describe('Total number of feeds'),
                  feeds: type(
                    type({
                      id: type('string.uuid.v4').describe('Unique identifier of the feed'),
                      name: type('string').describe('Name of the feed'),
                      url: type('string.url').describe('URL of the external data source'),
                      authType: type("'basic' | 'token' | 'noAuth'").describe(
                        'Authentication type for accessing the feed',
                      ),
                      'username?': type('string').describe(
                        "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                      ),
                      'password?': type('string').describe(
                        "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
                      ),
                      'token?': type('string').describe(
                        "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
                      ),
                      maxRetries: type('number.integer >= 1 & number.integer <= 5').describe(
                        'Maximum number of retry attempts for failed requests',
                      ),
                      cache: type('boolean').describe('Whether to cache the feed response'),
                      'headers?': type(
                        type(
                          type({
                            name: type('string').describe('Header name'),
                            value: type('string').describe('Header value'),
                          }),
                        ).array(),
                      )
                        .or('null')
                        .describe('Custom HTTP headers for the feed request'),
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Feed creation timestamp'),
                      modifiedAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Feed last modification timestamp'),
                    }),
                  )
                    .array()
                    .describe('List of external feeds'),
                }),
              ),
            },
          },
          description: 'External feeds retrieved successfully',
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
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
      type({
        'search?': 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort?': "'asc' | 'desc'",
        'authType?': "'basic' | 'token' | 'noAuth'",
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
                type({ id: type('string.uuid.v4').describe('UUID of the created feed') }),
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
      type({
        name: type('string').describe('Name of the feed'),
        url: type('string.url').describe('URL of the external data source'),
        'authType?': type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string').describe(
          "Username for basic authentication (required if authType is 'basic')",
        ),
        'password?': type('string').describe(
          "Password for basic authentication (required if authType is 'basic')",
        ),
        'token?': type('string').describe(
          "Token for token-based authentication (required if authType is 'token')",
        ),
        'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        'cache?': type('boolean').describe('Whether to cache the feed response'),
        'headers?': type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom HTTP headers for the feed request'),
      }),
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
                type({
                  id: type('string.uuid.v4').describe('Unique identifier of the feed'),
                  name: type('string').describe('Name of the feed'),
                  url: type('string.url').describe('URL of the external data source'),
                  authType: type("'basic' | 'token' | 'noAuth'").describe(
                    'Authentication type for accessing the feed',
                  ),
                  'username?': type('string | null').describe(
                    "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
                  ),
                  'password?': type('string | null').describe(
                    "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
                  ),
                  'token?': type('string | null').describe(
                    "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
                  ),
                  'headers?': type(
                    type(
                      type({
                        name: type('string').describe('Header name'),
                        value: type('string').describe('Header value'),
                      }),
                    ).array(),
                  )
                    .or('null')
                    .describe('Custom HTTP headers for the feed request'),
                  maxRetries: type('number.integer >= 1 & number.integer <= 5').describe(
                    'Maximum number of retry attempts for failed requests',
                  ),
                  cache: type('boolean').describe('Whether to cache the feed response'),
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Feed creation timestamp'),
                  modifiedAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Feed last modification timestamp'),
                }),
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
    validator('param', type({ uuid: 'string.uuid.v4' })),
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
    validator('param', type({ uuid: 'string.uuid.v4' })),
    validator(
      'json',
      type({
        'name?': type('string').describe('Name of the feed'),
        'url?': type('string.url').describe('URL of the external data source'),
        'authType?': type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string').describe('Username for basic authentication'),
        'password?': type('string').describe('Password for basic authentication'),
        'token?': type('string').describe('Token for token-based authentication'),
        'headers?': type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom HTTP headers for the feed request'),
        'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        'cache?': type('boolean').describe('Whether to cache the feed response'),
      }),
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
    validator('param', type({ uuid: 'string.uuid.v4' })),
    (c) => { throw new Error('Not implemented') },
  )
