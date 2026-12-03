import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  domains: z.array(
                    z.object({
                      boughtAt: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                          examples: [1613602938882],
                        }),
                      createdAt: z
                        .number()
                        .meta({
                          description:
                            'Timestamp in milliseconds when the domain was created in the registry.',
                          examples: [1613602938882],
                        }),
                      creator: z
                        .object({
                          customerId: z.string().nullable().exactOptional(),
                          email: z.string(),
                          id: z.string(),
                          isDomainReseller: z.boolean().exactOptional(),
                          username: z.string(),
                        })
                        .meta({
                          description:
                            "An object containing information of the domain creator, including the user's id, username, and email.",
                          examples: [
                            {
                              email: 'demo@example.com',
                              id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                              username: 'vercel_user',
                            },
                          ],
                        }),
                      customNameservers: z
                        .array(z.string())
                        .meta({
                          description:
                            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                          examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                        })
                        .exactOptional(),
                      expiresAt: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
                          examples: [1613602938882],
                        }),
                      id: z
                        .string()
                        .meta({
                          description: 'The unique identifier of the domain.',
                          examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
                        }),
                      intendedNameservers: z
                        .array(z.string())
                        .meta({
                          description:
                            'A list of the intended nameservers for the domain to point to Vercel DNS.',
                          examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
                        }),
                      name: z
                        .string()
                        .meta({ description: 'The domain name.', examples: ['example.com'] }),
                      nameservers: z
                        .array(z.string())
                        .meta({
                          description: 'A list of the current nameservers of the domain.',
                          examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                        }),
                      orderedAt: z
                        .number()
                        .meta({
                          description: 'Timestamp in milliseconds at which the domain was ordered.',
                          examples: [1613602938882],
                        })
                        .exactOptional(),
                      renew: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether the domain is set to automatically renew.',
                          examples: [true],
                        })
                        .exactOptional(),
                      serviceType: z
                        .enum(['zeit.world', 'external', 'na'])
                        .meta({
                          description:
                            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                          examples: ['zeit.world'],
                        }),
                      transferStartedAt: z
                        .number()
                        .meta({
                          description:
                            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                          examples: [1613602938882],
                        })
                        .exactOptional(),
                      transferredAt: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                          examples: [1613602938882],
                        })
                        .exactOptional(),
                      verified: z
                        .boolean()
                        .meta({
                          description: 'If the domain has the ownership verified.',
                          examples: [true],
                        }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of domains to list from a request.',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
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
                z.object({
                  domain: z.object({
                    boughtAt: z
                      .number()
                      .nullable()
                      .meta({
                        description:
                          'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                        examples: [1613602938882],
                      }),
                    createdAt: z
                      .number()
                      .meta({
                        description:
                          'Timestamp in milliseconds when the domain was created in the registry.',
                        examples: [1613602938882],
                      }),
                    creator: z
                      .object({
                        customerId: z.string().nullable().exactOptional(),
                        email: z.string(),
                        id: z.string(),
                        isDomainReseller: z.boolean().exactOptional(),
                        username: z.string(),
                      })
                      .meta({
                        description:
                          "An object containing information of the domain creator, including the user's id, username, and email.",
                        examples: [
                          {
                            email: 'demo@example.com',
                            id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                            username: 'vercel_user',
                          },
                        ],
                      }),
                    customNameservers: z
                      .array(z.string())
                      .meta({
                        description:
                          'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                        examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                      })
                      .exactOptional(),
                    expiresAt: z
                      .number()
                      .nullable()
                      .meta({
                        description:
                          'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
                        examples: [1613602938882],
                      }),
                    id: z
                      .string()
                      .meta({
                        description: 'The unique identifier of the domain.',
                        examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
                      }),
                    intendedNameservers: z
                      .array(z.string())
                      .meta({
                        description:
                          'A list of the intended nameservers for the domain to point to Vercel DNS.',
                        examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
                      }),
                    name: z
                      .string()
                      .meta({ description: 'The domain name.', examples: ['example.com'] }),
                    nameservers: z
                      .array(z.string())
                      .meta({
                        description: 'A list of the current nameservers of the domain.',
                        examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                      }),
                    orderedAt: z
                      .number()
                      .meta({
                        description: 'Timestamp in milliseconds at which the domain was ordered.',
                        examples: [1613602938882],
                      })
                      .exactOptional(),
                    renew: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether the domain is set to automatically renew.',
                        examples: [true],
                      })
                      .exactOptional(),
                    serviceType: z
                      .enum(['zeit.world', 'external', 'na'])
                      .meta({
                        description:
                          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                        examples: ['zeit.world'],
                      }),
                    suffix: z.boolean(),
                    transferStartedAt: z
                      .number()
                      .meta({
                        description:
                          'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                        examples: [1613602938882],
                      })
                      .exactOptional(),
                    transferredAt: z
                      .number()
                      .nullable()
                      .meta({
                        description:
                          'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                        examples: [1613602938882],
                      })
                      .exactOptional(),
                    verified: z
                      .boolean()
                      .meta({
                        description: 'If the domain has the ownership verified.',
                        examples: [true],
                      }),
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
      z.object({
        domain: z
          .string()
          .meta({ description: 'The name of the domain.', examples: ['example.com'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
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
                z.object({
                  pagination: PaginationSchema,
                  testingToken: AuthTokenSchema,
                  tokens: z.array(AuthTokenSchema),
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
                z.object({ token: AuthTokenSchema }).meta({ description: 'Successful response.' }),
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
      z.object({
        tokenId: z
          .string()
          .meta({
            description:
              'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
