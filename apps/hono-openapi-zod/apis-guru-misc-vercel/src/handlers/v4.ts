import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PaginationSchema } from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/aliases',
    describeRoute({
      description:
        'Retrieves a list of aliases for the authenticated User or Team. When `domain` is provided, only aliases for that domain will be returned. When `projectId` is provided, it will only return the given project aliases.',
      operationId: 'listAliases',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  aliases: z.array(
                    z.object({
                      alias: z
                        .string()
                        .meta({
                          description:
                            'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                          examples: ['my-alias.vercel.app'],
                        }),
                      created: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description: 'The date when the alias was created',
                          examples: ['2017-04-26T23:00:34.232Z'],
                        }),
                      createdAt: z
                        .number()
                        .meta({
                          description:
                            'The date when the alias was created in milliseconds since the UNIX epoch',
                          examples: [1540095775941],
                        })
                        .exactOptional(),
                      creator: z
                        .object({
                          email: z
                            .string()
                            .meta({
                              description: 'Email of the user who created the alias',
                              examples: ['john-doe@gmail.com'],
                            }),
                          uid: z
                            .string()
                            .meta({
                              description: 'ID of the user who created the alias',
                              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                            }),
                          username: z
                            .string()
                            .meta({
                              description: 'Username of the user who created the alias',
                              examples: ['john-doe'],
                            }),
                        })
                        .meta({ description: 'Information of the user who created the alias' })
                        .exactOptional(),
                      deletedAt: z
                        .number()
                        .meta({
                          description:
                            'The date when the alias was deleted in milliseconds since the UNIX epoch',
                          examples: [1540095775941],
                        })
                        .exactOptional(),
                      deployment: z
                        .object({
                          id: z
                            .string()
                            .meta({
                              description: 'The deployment unique identifier',
                              examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                            }),
                          meta: z
                            .string()
                            .meta({ description: 'The deployment metadata', examples: [{}] })
                            .exactOptional(),
                          url: z
                            .string()
                            .meta({
                              description: 'The deployment unique URL',
                              examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                            }),
                        })
                        .meta({ description: 'A map with the deployment ID, URL and metadata' })
                        .exactOptional(),
                      deploymentId: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'The deployment ID',
                          examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                        }),
                      projectId: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'The unique identifier of the project',
                          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                        }),
                      protectionBypass: z
                        .record(z.string(), z.string())
                        .meta({
                          description: 'Construct a type with a set of properties K of type T',
                        })
                        .exactOptional(),
                      redirect: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'Target destination domain for redirect when the alias is a redirect',
                        })
                        .exactOptional(),
                      redirectStatusCode: z
                        .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
                        .nullable()
                        .meta({ description: 'Status code to be used on redirect' })
                        .exactOptional(),
                      uid: z.string().meta({ description: 'The unique identifier of the alias' }),
                      updatedAt: z
                        .number()
                        .meta({
                          description:
                            'The date when the alias was updated in milliseconds since the UNIX epoch',
                          examples: [1540095775941],
                        })
                        .exactOptional(),
                    }),
                  ),
                  pagination: PaginationSchema,
                }),
              ),
            },
          },
          description: 'The paginated list of aliases',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List aliases',
      tags: ['aliases'],
    }),
    validator(
      'query',
      z.object({
        domain: z
          .union([
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.any()),
            ),
            z.string(),
          ])
          .meta({
            description: 'Get only aliases of the given domain name',
            examples: ['my-test-domain.com'],
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get only aliases created after the provided timestamp',
            examples: [1540095775951],
            deprecated: true,
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Maximum number of aliases to list from a request', examples: [10] })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Filter aliases from the given `projectId`',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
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
            description: 'Get aliases created after this JavaScript timestamp',
            examples: [1540095775941],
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
            description: 'Get aliases created before this JavaScript timestamp',
            examples: [1540095775951],
          })
          .exactOptional(),
        rollbackDeploymentId: z
          .string()
          .meta({
            description: 'Get aliases that would be rolled back for the given deployment',
            examples: ['dpl_XXX'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/aliases/:idOrAlias',
    describeRoute({
      description: 'Retrieves an Alias for the given host name or alias ID.',
      operationId: 'getAlias',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  alias: z
                    .string()
                    .meta({
                      description:
                        'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                      examples: ['my-alias.vercel.app'],
                    }),
                  created: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'The date when the alias was created',
                      examples: ['2017-04-26T23:00:34.232Z'],
                    }),
                  createdAt: z
                    .number()
                    .meta({
                      description:
                        'The date when the alias was created in milliseconds since the UNIX epoch',
                      examples: [1540095775941],
                    })
                    .exactOptional(),
                  creator: z
                    .object({
                      email: z
                        .string()
                        .meta({
                          description: 'Email of the user who created the alias',
                          examples: ['john-doe@gmail.com'],
                        }),
                      uid: z
                        .string()
                        .meta({
                          description: 'ID of the user who created the alias',
                          examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                        }),
                      username: z
                        .string()
                        .meta({
                          description: 'Username of the user who created the alias',
                          examples: ['john-doe'],
                        }),
                    })
                    .meta({ description: 'Information of the user who created the alias' })
                    .exactOptional(),
                  deletedAt: z
                    .number()
                    .meta({
                      description:
                        'The date when the alias was deleted in milliseconds since the UNIX epoch',
                      examples: [1540095775941],
                    })
                    .exactOptional(),
                  deployment: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description: 'The deployment unique identifier',
                          examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                        }),
                      meta: z
                        .string()
                        .meta({ description: 'The deployment metadata', examples: [{}] })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description: 'The deployment unique URL',
                          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                        }),
                    })
                    .meta({ description: 'A map with the deployment ID, URL and metadata' })
                    .exactOptional(),
                  deploymentId: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'The deployment ID',
                      examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                    }),
                  projectId: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'The unique identifier of the project',
                      examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                    }),
                  protectionBypass: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Construct a type with a set of properties K of type T' })
                    .exactOptional(),
                  redirect: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Target destination domain for redirect when the alias is a redirect',
                    })
                    .exactOptional(),
                  redirectStatusCode: z
                    .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
                    .nullable()
                    .meta({ description: 'Status code to be used on redirect' })
                    .exactOptional(),
                  uid: z.string().meta({ description: 'The unique identifier of the alias' }),
                  updatedAt: z
                    .number()
                    .meta({
                      description:
                        'The date when the alias was updated in milliseconds since the UNIX epoch',
                      examples: [1540095775941],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'The alias information',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The alias was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get an Alias',
      tags: ['aliases'],
    }),
    validator(
      'param',
      z.object({
        idOrAlias: z
          .string()
          .meta({
            description: 'The alias or alias ID to be retrieved',
            examples: ['example.vercel.app'],
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get the alias only if it was created after the provided timestamp',
            examples: [1540095775951],
            deprecated: true,
          })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description: 'Get the alias only if it is assigned to the provided project ID',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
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
            description: 'Get the alias only if it was created after this JavaScript timestamp',
            examples: [1540095775941],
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
            description: 'Get the alias only if it was created before this JavaScript timestamp',
            examples: [1540095775951],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains',
    describeRoute({
      description:
        'This endpoint is used for registering a new domain name with Vercel for the authenticating user, and also for initiating a domain transfer request from an external Registrar to Vercel.',
      operationId: 'createOrTransferDomain',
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
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Register or transfer-in a new Domain',
      tags: ['domains'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.xor([
        z.strictObject({
          method: z
            .string()
            .meta({ description: 'The domain operation to perform.', examples: ['move-in'] }),
          name: z
            .string()
            .meta({ description: 'The domain name you want to add.', examples: ['example.com'] }),
          token: z
            .string()
            .meta({
              description: 'The move-in token from Move Requested email.',
              examples: ['fdhfr820ad#@FAdlj$$'],
            })
            .exactOptional(),
        }),
        z.strictObject({
          authCode: z
            .string()
            .meta({
              description: 'The authorization code assigned to the domain.',
              examples: ['fdhfr820ad#@FAdlj$$'],
            })
            .exactOptional(),
          expectedPrice: z
            .number()
            .meta({
              description: 'The price you expect to be charged for the required 1 year renewal.',
              examples: [8],
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The domain operation to perform.', examples: ['transfer-in'] }),
          name: z
            .string()
            .meta({ description: 'The domain name you want to add.', examples: ['example.com'] }),
        }),
        z.strictObject({
          cdnEnabled: z
            .boolean()
            .meta({
              description: 'Whether the domain has the Vercel Edge Network enabled or not.',
              examples: [true],
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The domain operation to perform.', examples: ['add'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The domain name you want to add.', examples: ['example.com'] }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/domains/buy',
    describeRoute({
      description: 'Allows to purchase the specified domain.',
      operationId: 'buyDomain',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  domain: z.object({
                    created: z.number(),
                    ns: z.array(z.string()),
                    pending: z.boolean(),
                    uid: z.string(),
                    verified: z.boolean(),
                  }),
                }),
              ),
            },
          },
          description: 'Successful response for purchasing a Domain.',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '409': { description: '' },
        '429': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Purchase a domain',
      tags: ['domains'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.strictObject({
        expectedPrice: z
          .number()
          .meta({
            description: 'The price you expect to be charged for the purchase.',
            examples: [10],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The domain name to purchase.', examples: ['example.com'] }),
        renew: z
          .boolean()
          .meta({
            description: 'Indicates whether the domain should be automatically renewed.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/price',
    describeRoute({
      description: 'Check the price to purchase a domain and how long a single purchase period is.',
      operationId: 'checkDomainPrice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    period: z
                      .number()
                      .meta({
                        description:
                          'The number of years the domain could be held before paying again.',
                        examples: [1],
                      }),
                    price: z
                      .number()
                      .meta({ description: 'The domain price in USD.', examples: [20] }),
                  })
                  .meta({
                    description:
                      'Successful response which returns the price of the domain and the period.',
                  }),
              ),
            },
          },
          description: 'Successful response which returns the price of the domain and the period.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Check the price for a domain',
      tags: ['domains'],
    }),
    validator(
      'query',
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the domain for which the price needs to be checked.',
            examples: ['example.com'],
          }),
        type: z
          .enum(['new', 'renewal'])
          .meta({
            description: 'In which status of the domain the price needs to be checked.',
            examples: ['new'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/status',
    describeRoute({
      description: 'Check if a domain name is available for purchase.',
      operationId: 'checkDomainStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({ available: z.boolean() })) },
          },
          description: "Successful response checking if a Domain's name is available.",
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Check a Domain Availability',
      tags: ['domains'],
    }),
    validator(
      'query',
      z.object({
        name: z
          .string()
          .meta({
            description: 'The name of the domain for which we would like to check the status.',
            examples: ['example.com'],
          }),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/domains/:domain/records',
    describeRoute({
      description:
        'Retrieves a list of DNS records created for a domain name. By default it returns 20 records if no limit is provided. The rest can be retrieved using the pagination options.',
      operationId: 'getRecords',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.string(),
                  z.object({
                    records: z.array(
                      z.object({
                        created: z.number().nullable(),
                        createdAt: z.number().nullable(),
                        creator: z.string(),
                        id: z.string(),
                        mxPriority: z.number().exactOptional(),
                        name: z.string(),
                        priority: z.number().exactOptional(),
                        slug: z.string(),
                        type: z.enum([
                          'A',
                          'AAAA',
                          'ALIAS',
                          'CAA',
                          'CNAME',
                          'MX',
                          'SRV',
                          'TXT',
                          'NS',
                        ]),
                        updated: z.number().nullable(),
                        updatedAt: z.number().nullable(),
                        value: z.string(),
                      }),
                    ),
                  }),
                  z
                    .object({
                      pagination: PaginationSchema,
                      records: z.array(
                        z.object({
                          created: z.number().nullable(),
                          createdAt: z.number().nullable(),
                          creator: z.string(),
                          id: z.string(),
                          mxPriority: z.number().exactOptional(),
                          name: z.string(),
                          priority: z.number().exactOptional(),
                          slug: z.string(),
                          type: z.enum([
                            'A',
                            'AAAA',
                            'ALIAS',
                            'CAA',
                            'CNAME',
                            'MX',
                            'SRV',
                            'TXT',
                            'NS',
                          ]),
                          updated: z.number().nullable(),
                          updatedAt: z.number().nullable(),
                          value: z.string(),
                        }),
                      ),
                    })
                    .meta({
                      description:
                        'Successful response retrieving a list of paginated DNS records.',
                    }),
                ]),
              ),
            },
          },
          description: 'Successful response retrieving a list of paginated DNS records.',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
      },
      security: [{ bearerToken: [] }],
      summary: 'List existing DNS records',
      tags: ['dns'],
    }),
    validator('param', z.object({ domain: z.string().meta({ examples: ['example.com'] }) })),
    validator(
      'query',
      z.object({
        limit: z
          .string()
          .meta({
            description: 'Maximum number of records to list from a request.',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .string()
          .meta({
            description: 'Get records created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .string()
          .meta({
            description: 'Get records created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
