import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  aliases: type(
                    type({
                      alias: type('string').describe(
                        'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                      ),
                      created: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date when the alias was created'),
                      'createdAt?': type('number').describe(
                        'The date when the alias was created in milliseconds since the UNIX epoch',
                      ),
                      'creator?': type({
                        email: type('string').describe('Email of the user who created the alias'),
                        uid: type('string').describe('ID of the user who created the alias'),
                        username: type('string').describe(
                          'Username of the user who created the alias',
                        ),
                      }).describe('Information of the user who created the alias'),
                      'deletedAt?': type('number').describe(
                        'The date when the alias was deleted in milliseconds since the UNIX epoch',
                      ),
                      'deployment?': type({
                        id: type('string').describe('The deployment unique identifier'),
                        'meta?': type('string').describe('The deployment metadata'),
                        url: type('string').describe('The deployment unique URL'),
                      }).describe('A map with the deployment ID, URL and metadata'),
                      deploymentId: type('string | null').describe('The deployment ID'),
                      projectId: type('string | null').describe(
                        'The unique identifier of the project',
                      ),
                      'protectionBypass?': type({ '[string]': 'string' }).describe(
                        'Construct a type with a set of properties K of type T',
                      ),
                      'redirect?': type('string | null').describe(
                        'Target destination domain for redirect when the alias is a redirect',
                      ),
                      'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
                        'Status code to be used on redirect',
                      ),
                      uid: type('string').describe('The unique identifier of the alias'),
                      'updatedAt?': type('number').describe(
                        'The date when the alias was updated in milliseconds since the UNIX epoch',
                      ),
                    }),
                  ).array(),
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
      type({
        'domain?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('unknown[]'),
              type('string'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Get only aliases of the given domain name'),
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get only aliases created after the provided timestamp'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of aliases to list from a request'),
        'projectId?': type('string').describe('Filter aliases from the given `projectId`'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get aliases created after this JavaScript timestamp'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get aliases created before this JavaScript timestamp'),
        'rollbackDeploymentId?': type('string').describe(
          'Get aliases that would be rolled back for the given deployment',
        ),
        'teamId?': 'string',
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
                type({
                  alias: type('string').describe(
                    'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                  ),
                  created: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date when the alias was created'),
                  'createdAt?': type('number').describe(
                    'The date when the alias was created in milliseconds since the UNIX epoch',
                  ),
                  'creator?': type({
                    email: type('string').describe('Email of the user who created the alias'),
                    uid: type('string').describe('ID of the user who created the alias'),
                    username: type('string').describe('Username of the user who created the alias'),
                  }).describe('Information of the user who created the alias'),
                  'deletedAt?': type('number').describe(
                    'The date when the alias was deleted in milliseconds since the UNIX epoch',
                  ),
                  'deployment?': type({
                    id: type('string').describe('The deployment unique identifier'),
                    'meta?': type('string').describe('The deployment metadata'),
                    url: type('string').describe('The deployment unique URL'),
                  }).describe('A map with the deployment ID, URL and metadata'),
                  deploymentId: type('string | null').describe('The deployment ID'),
                  projectId: type('string | null').describe('The unique identifier of the project'),
                  'protectionBypass?': type({ '[string]': 'string' }).describe(
                    'Construct a type with a set of properties K of type T',
                  ),
                  'redirect?': type('string | null').describe(
                    'Target destination domain for redirect when the alias is a redirect',
                  ),
                  'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
                    'Status code to be used on redirect',
                  ),
                  uid: type('string').describe('The unique identifier of the alias'),
                  'updatedAt?': type('number').describe(
                    'The date when the alias was updated in milliseconds since the UNIX epoch',
                  ),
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
      type({ idOrAlias: type('string').describe('The alias or alias ID to be retrieved') }),
    ),
    validator(
      'query',
      type({
        'from?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created after the provided timestamp'),
        'projectId?': type('string').describe(
          'Get the alias only if it is assigned to the provided project ID',
        ),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created after this JavaScript timestamp'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get the alias only if it was created before this JavaScript timestamp'),
        'teamId?': 'string',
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
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type(
        type(
          type({
            method: type('string').describe('The domain operation to perform.'),
            name: type('string').describe('The domain name you want to add.'),
            'token?': type('string').describe('The move-in token from Move Requested email.'),
            '+': 'reject',
          }),
        ).or(
          type({
            'authCode?': type('string').describe('The authorization code assigned to the domain.'),
            'expectedPrice?': type('number').describe(
              'The price you expect to be charged for the required 1 year renewal.',
            ),
            method: type('string').describe('The domain operation to perform.'),
            name: type('string').describe('The domain name you want to add.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'cdnEnabled?': type('boolean').describe(
            'Whether the domain has the Vercel Edge Network enabled or not.',
          ),
          'method?': type('string').describe('The domain operation to perform.'),
          name: type('string').describe('The domain name you want to add.'),
          '+': 'reject',
        }),
      ),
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
                type({
                  domain: type({
                    created: 'number',
                    ns: 'string[]',
                    pending: 'boolean',
                    uid: 'string',
                    verified: 'boolean',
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
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'json',
      type({
        'expectedPrice?': type('number').describe(
          'The price you expect to be charged for the purchase.',
        ),
        name: type('string').describe('The domain name to purchase.'),
        'renew?': type('boolean').describe(
          'Indicates whether the domain should be automatically renewed.',
        ),
        '+': 'reject',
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
                type({
                  period: type('number').describe(
                    'The number of years the domain could be held before paying again.',
                  ),
                  price: type('number').describe('The domain price in USD.'),
                }).describe(
                  'Successful response which returns the price of the domain and the period.',
                ),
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
      type({
        name: type('string').describe(
          'The name of the domain for which the price needs to be checked.',
        ),
        'type?': type("'new' | 'renewal'").describe(
          'In which status of the domain the price needs to be checked.',
        ),
        'teamId?': 'string',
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
          content: { 'application/json': { schema: resolver(type({ available: 'boolean' })) } },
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
      type({
        name: type('string').describe(
          'The name of the domain for which we would like to check the status.',
        ),
        'teamId?': 'string',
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
                type(
                  type('string').or(
                    type({
                      records: type(
                        type({
                          created: 'number | null',
                          createdAt: 'number | null',
                          creator: 'string',
                          id: 'string',
                          'mxPriority?': 'number',
                          name: 'string',
                          'priority?': 'number',
                          slug: 'string',
                          type: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
                          updated: 'number | null',
                          updatedAt: 'number | null',
                          value: 'string',
                        }),
                      ).array(),
                    }),
                  ),
                ).or(
                  type({
                    pagination: PaginationSchema,
                    records: type(
                      type({
                        created: 'number | null',
                        createdAt: 'number | null',
                        creator: 'string',
                        id: 'string',
                        'mxPriority?': 'number',
                        name: 'string',
                        'priority?': 'number',
                        slug: 'string',
                        type: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
                        updated: 'number | null',
                        updatedAt: 'number | null',
                        value: 'string',
                      }),
                    ).array(),
                  }).describe('Successful response retrieving a list of paginated DNS records.'),
                ),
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
    validator('param', type({ domain: 'string' })),
    validator(
      'query',
      type({
        'limit?': type('string').describe('Maximum number of records to list from a request.'),
        'since?': type('string').describe('Get records created after this JavaScript timestamp.'),
        'until?': type('string').describe('Get records created before this JavaScript timestamp.'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
