import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  domains: v.array(
                    v.object({
                      boughtAt: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                        ),
                        v.metadata({ examples: [1613602938882] }),
                      ),
                      createdAt: v.pipe(
                        v.number(),
                        v.description(
                          'Timestamp in milliseconds when the domain was created in the registry.',
                        ),
                        v.metadata({ examples: [1613602938882] }),
                      ),
                      creator: v.pipe(
                        v.object({
                          customerId: v.optional(v.nullable(v.string())),
                          email: v.string(),
                          id: v.string(),
                          isDomainReseller: v.optional(v.boolean()),
                          username: v.string(),
                        }),
                        v.description(
                          "An object containing information of the domain creator, including the user's id, username, and email.",
                        ),
                        v.metadata({
                          examples: [
                            {
                              email: 'demo@example.com',
                              id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                              username: 'vercel_user',
                            },
                          ],
                        }),
                      ),
                      customNameservers: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description(
                            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                          ),
                          v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
                        ),
                      ),
                      expiresAt: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
                        ),
                        v.metadata({ examples: [1613602938882] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('The unique identifier of the domain.'),
                        v.metadata({
                          examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
                        }),
                      ),
                      intendedNameservers: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'A list of the intended nameservers for the domain to point to Vercel DNS.',
                        ),
                        v.metadata({ examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The domain name.'),
                        v.metadata({ examples: ['example.com'] }),
                      ),
                      nameservers: v.pipe(
                        v.array(v.string()),
                        v.description('A list of the current nameservers of the domain.'),
                        v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
                      ),
                      orderedAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'Timestamp in milliseconds at which the domain was ordered.',
                          ),
                          v.metadata({ examples: [1613602938882] }),
                        ),
                      ),
                      renew: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether the domain is set to automatically renew.',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      ),
                      serviceType: v.pipe(
                        v.picklist(['zeit.world', 'external', 'na']),
                        v.description(
                          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                        ),
                        v.metadata({ examples: ['zeit.world'] }),
                      ),
                      transferStartedAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                          ),
                          v.metadata({ examples: [1613602938882] }),
                        ),
                      ),
                      transferredAt: v.optional(
                        v.pipe(
                          v.nullable(v.number()),
                          v.description(
                            'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                          ),
                          v.metadata({ examples: [1613602938882] }),
                        ),
                      ),
                      verified: v.pipe(
                        v.boolean(),
                        v.description('If the domain has the ownership verified.'),
                        v.metadata({ examples: [true] }),
                      ),
                    }),
                  ),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of domains to list from a request.'),
            v.metadata({ examples: [20] }),
          ),
          since: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get domains created after this JavaScript timestamp.'),
            v.metadata({ examples: [1609499532000] }),
          ),
          until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get domains created before this JavaScript timestamp.'),
            v.metadata({ examples: [1612264332000] }),
          ),
          teamId: v.string(),
        }),
      ),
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
                v.object({
                  domain: v.object({
                    boughtAt: v.pipe(
                      v.nullable(v.number()),
                      v.description(
                        'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                      ),
                      v.metadata({ examples: [1613602938882] }),
                    ),
                    createdAt: v.pipe(
                      v.number(),
                      v.description(
                        'Timestamp in milliseconds when the domain was created in the registry.',
                      ),
                      v.metadata({ examples: [1613602938882] }),
                    ),
                    creator: v.pipe(
                      v.object({
                        customerId: v.optional(v.nullable(v.string())),
                        email: v.string(),
                        id: v.string(),
                        isDomainReseller: v.optional(v.boolean()),
                        username: v.string(),
                      }),
                      v.description(
                        "An object containing information of the domain creator, including the user's id, username, and email.",
                      ),
                      v.metadata({
                        examples: [
                          {
                            email: 'demo@example.com',
                            id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                            username: 'vercel_user',
                          },
                        ],
                      }),
                    ),
                    customNameservers: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description(
                          'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                        ),
                        v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
                      ),
                    ),
                    expiresAt: v.pipe(
                      v.nullable(v.number()),
                      v.description(
                        'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
                      ),
                      v.metadata({ examples: [1613602938882] }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('The unique identifier of the domain.'),
                      v.metadata({ examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'] }),
                    ),
                    intendedNameservers: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'A list of the intended nameservers for the domain to point to Vercel DNS.',
                      ),
                      v.metadata({ examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The domain name.'),
                      v.metadata({ examples: ['example.com'] }),
                    ),
                    nameservers: v.pipe(
                      v.array(v.string()),
                      v.description('A list of the current nameservers of the domain.'),
                      v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
                    ),
                    orderedAt: v.optional(
                      v.pipe(
                        v.number(),
                        v.description('Timestamp in milliseconds at which the domain was ordered.'),
                        v.metadata({ examples: [1613602938882] }),
                      ),
                    ),
                    renew: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether the domain is set to automatically renew.',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                    ),
                    serviceType: v.pipe(
                      v.picklist(['zeit.world', 'external', 'na']),
                      v.description(
                        'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                      ),
                      v.metadata({ examples: ['zeit.world'] }),
                    ),
                    suffix: v.boolean(),
                    transferStartedAt: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                        ),
                        v.metadata({ examples: [1613602938882] }),
                      ),
                    ),
                    transferredAt: v.optional(
                      v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                        ),
                        v.metadata({ examples: [1613602938882] }),
                      ),
                    ),
                    verified: v.pipe(
                      v.boolean(),
                      v.description('If the domain has the ownership verified.'),
                      v.metadata({ examples: [true] }),
                    ),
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
    validator(
      'param',
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('The name of the domain.'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
                v.object({
                  pagination: PaginationSchema,
                  testingToken: AuthTokenSchema,
                  tokens: v.array(AuthTokenSchema),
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
              schema: resolver(
                v.pipe(v.object({ token: AuthTokenSchema }), v.description('Successful response.')),
              ),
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
      v.object({
        tokenId: v.pipe(
          v.string(),
          v.description(
            'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
          ),
          v.metadata({
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
