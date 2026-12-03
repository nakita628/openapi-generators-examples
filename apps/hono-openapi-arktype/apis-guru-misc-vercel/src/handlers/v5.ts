import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AuthTokenSchema, PaginationSchema } from '../components'

export const v5Handler = new Hono()
  .get(
    '/v5/domains',
    describeRoute({
      description:
        'Retrieves a list of domains registered for the authenticating user. By default it returns the last 20 domains if no limit is provided.',
      operationId: 'getDomains',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  domains: type(
                    type({
                      boughtAt: type('number | null').describe(
                        'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                      ),
                      createdAt: type('number').describe(
                        'Timestamp in milliseconds when the domain was created in the registry.',
                      ),
                      creator: type({
                        'customerId?': 'string | null',
                        email: 'string',
                        id: 'string',
                        'isDomainReseller?': 'boolean',
                        username: 'string',
                      }).describe(
                        "An object containing information of the domain creator, including the user's id, username, and email.",
                      ),
                      'customNameservers?': type('string[]').describe(
                        'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                      ),
                      expiresAt: type('number | null').describe(
                        'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
                      ),
                      id: type('string').describe('The unique identifier of the domain.'),
                      intendedNameservers: type('string[]').describe(
                        'A list of the intended nameservers for the domain to point to Vercel DNS.',
                      ),
                      name: type('string').describe('The domain name.'),
                      nameservers: type('string[]').describe(
                        'A list of the current nameservers of the domain.',
                      ),
                      'orderedAt?': type('number').describe(
                        'Timestamp in milliseconds at which the domain was ordered.',
                      ),
                      'renew?': type('boolean').describe(
                        'Indicates whether the domain is set to automatically renew.',
                      ),
                      serviceType: type("'zeit.world' | 'external' | 'na'").describe(
                        'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                      ),
                      'transferStartedAt?': type('number').describe(
                        'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                      ),
                      'transferredAt?': type('number | null').describe(
                        'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                      ),
                      verified: type('boolean').describe(
                        'If the domain has the ownership verified.',
                      ),
                    }),
                  ).array(),
                  pagination: PaginationSchema,
                }),
              ),
            },
          },
          description: 'Successful response retrieving a list of domains.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '409': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List all the domains',
      tags: ['domains'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of domains to list from a request.'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created after this JavaScript timestamp.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created before this JavaScript timestamp.'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v5/domains/:domain',
    describeRoute({
      description: 'Get information for a single domain in an account or team.',
      operationId: 'getDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  domain: type({
                    boughtAt: type('number | null').describe(
                      'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                    ),
                    createdAt: type('number').describe(
                      'Timestamp in milliseconds when the domain was created in the registry.',
                    ),
                    creator: type({
                      'customerId?': 'string | null',
                      email: 'string',
                      id: 'string',
                      'isDomainReseller?': 'boolean',
                      username: 'string',
                    }).describe(
                      "An object containing information of the domain creator, including the user's id, username, and email.",
                    ),
                    'customNameservers?': type('string[]').describe(
                      'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                    ),
                    expiresAt: type('number | null').describe(
                      'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
                    ),
                    id: type('string').describe('The unique identifier of the domain.'),
                    intendedNameservers: type('string[]').describe(
                      'A list of the intended nameservers for the domain to point to Vercel DNS.',
                    ),
                    name: type('string').describe('The domain name.'),
                    nameservers: type('string[]').describe(
                      'A list of the current nameservers of the domain.',
                    ),
                    'orderedAt?': type('number').describe(
                      'Timestamp in milliseconds at which the domain was ordered.',
                    ),
                    'renew?': type('boolean').describe(
                      'Indicates whether the domain is set to automatically renew.',
                    ),
                    serviceType: type("'zeit.world' | 'external' | 'na'").describe(
                      'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                    ),
                    suffix: 'boolean',
                    'transferStartedAt?': type('number').describe(
                      'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                    ),
                    'transferredAt?': type('number | null').describe(
                      'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                    ),
                    verified: type('boolean').describe('If the domain has the ownership verified.'),
                  }),
                }),
              ),
            },
          },
          description: 'Successful response retrieving an information for a specific domains.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get Information for a Single Domain',
      tags: ['domains'],
    }),
    validator('param', type({ domain: type('string').describe('The name of the domain.') })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v5/user/tokens',
    describeRoute({
      description: "Retrieve a list of the current User's authentication tokens.",
      operationId: 'listAuthTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  pagination: PaginationSchema,
                  testingToken: AuthTokenSchema,
                  tokens: type(AuthTokenSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
        '400': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List Auth Tokens',
      tags: ['authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v5/user/tokens/:tokenId',
    describeRoute({
      description:
        'Retrieve metadata about an authentication token belonging to the currently authenticated User.',
      operationId: 'getAuthToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ token: AuthTokenSchema }).describe('Successful response.')),
            },
          },
          description: 'Successful response.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'Token not found with the requested `tokenId`.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get Auth Token Metadata',
      tags: ['authentication'],
    }),
    validator(
      'param',
      type({
        tokenId: type('string').describe(
          'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
