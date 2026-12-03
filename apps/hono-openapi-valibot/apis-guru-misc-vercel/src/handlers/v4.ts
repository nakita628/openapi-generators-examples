import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  aliases: v.array(
                    v.object({
                      alias: v.pipe(
                        v.string(),
                        v.description(
                          'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                        ),
                        v.metadata({ examples: ['my-alias.vercel.app'] }),
                      ),
                      created: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The date when the alias was created'),
                        v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
                      ),
                      createdAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'The date when the alias was created in milliseconds since the UNIX epoch',
                          ),
                          v.metadata({ examples: [1540095775941] }),
                        ),
                      ),
                      creator: v.optional(
                        v.pipe(
                          v.object({
                            email: v.pipe(
                              v.string(),
                              v.description('Email of the user who created the alias'),
                              v.metadata({ examples: ['john-doe@gmail.com'] }),
                            ),
                            uid: v.pipe(
                              v.string(),
                              v.description('ID of the user who created the alias'),
                              v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
                            ),
                            username: v.pipe(
                              v.string(),
                              v.description('Username of the user who created the alias'),
                              v.metadata({ examples: ['john-doe'] }),
                            ),
                          }),
                          v.description('Information of the user who created the alias'),
                        ),
                      ),
                      deletedAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'The date when the alias was deleted in milliseconds since the UNIX epoch',
                          ),
                          v.metadata({ examples: [1540095775941] }),
                        ),
                      ),
                      deployment: v.optional(
                        v.pipe(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('The deployment unique identifier'),
                              v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
                            ),
                            meta: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('The deployment metadata'),
                                v.metadata({ examples: [{}] }),
                              ),
                            ),
                            url: v.pipe(
                              v.string(),
                              v.description('The deployment unique URL'),
                              v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
                            ),
                          }),
                          v.description('A map with the deployment ID, URL and metadata'),
                        ),
                      ),
                      deploymentId: v.pipe(
                        v.nullable(v.string()),
                        v.description('The deployment ID'),
                        v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
                      ),
                      projectId: v.pipe(
                        v.nullable(v.string()),
                        v.description('The unique identifier of the project'),
                        v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
                      ),
                      protectionBypass: v.optional(
                        v.pipe(
                          v.record(v.string(), v.string()),
                          v.description('Construct a type with a set of properties K of type T'),
                        ),
                      ),
                      redirect: v.optional(
                        v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Target destination domain for redirect when the alias is a redirect',
                          ),
                        ),
                      ),
                      redirectStatusCode: v.optional(
                        v.pipe(
                          v.nullable(
                            v.union([
                              v.literal(301),
                              v.literal(302),
                              v.literal(307),
                              v.literal(308),
                            ]),
                          ),
                          v.description('Status code to be used on redirect'),
                        ),
                      ),
                      uid: v.pipe(v.string(), v.description('The unique identifier of the alias')),
                      updatedAt: v.optional(
                        v.pipe(
                          v.number(),
                          v.description(
                            'The date when the alias was updated in milliseconds since the UNIX epoch',
                          ),
                          v.metadata({ examples: [1540095775941] }),
                        ),
                      ),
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
      v.partial(
        v.object({
          domain: v.pipe(
            v.union([
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.any()),
              ),
              v.string(),
            ]),
            v.description('Get only aliases of the given domain name'),
            v.metadata({ examples: ['my-test-domain.com'] }),
          ),
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get only aliases created after the provided timestamp'),
            v.metadata({ examples: [1540095775951], deprecated: true }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of aliases to list from a request'),
            v.metadata({ examples: [10] }),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Filter aliases from the given `projectId`'),
            v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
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
            v.description('Get aliases created after this JavaScript timestamp'),
            v.metadata({ examples: [1540095775941] }),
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
            v.description('Get aliases created before this JavaScript timestamp'),
            v.metadata({ examples: [1540095775951] }),
          ),
          rollbackDeploymentId: v.pipe(
            v.string(),
            v.description('Get aliases that would be rolled back for the given deployment'),
            v.metadata({ examples: ['dpl_XXX'] }),
          ),
          teamId: v.string(),
        }),
      ),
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
                v.object({
                  alias: v.pipe(
                    v.string(),
                    v.description(
                      'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                    ),
                    v.metadata({ examples: ['my-alias.vercel.app'] }),
                  ),
                  created: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('The date when the alias was created'),
                    v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
                  ),
                  createdAt: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        'The date when the alias was created in milliseconds since the UNIX epoch',
                      ),
                      v.metadata({ examples: [1540095775941] }),
                    ),
                  ),
                  creator: v.optional(
                    v.pipe(
                      v.object({
                        email: v.pipe(
                          v.string(),
                          v.description('Email of the user who created the alias'),
                          v.metadata({ examples: ['john-doe@gmail.com'] }),
                        ),
                        uid: v.pipe(
                          v.string(),
                          v.description('ID of the user who created the alias'),
                          v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
                        ),
                        username: v.pipe(
                          v.string(),
                          v.description('Username of the user who created the alias'),
                          v.metadata({ examples: ['john-doe'] }),
                        ),
                      }),
                      v.description('Information of the user who created the alias'),
                    ),
                  ),
                  deletedAt: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        'The date when the alias was deleted in milliseconds since the UNIX epoch',
                      ),
                      v.metadata({ examples: [1540095775941] }),
                    ),
                  ),
                  deployment: v.optional(
                    v.pipe(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description('The deployment unique identifier'),
                          v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
                        ),
                        meta: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('The deployment metadata'),
                            v.metadata({ examples: [{}] }),
                          ),
                        ),
                        url: v.pipe(
                          v.string(),
                          v.description('The deployment unique URL'),
                          v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
                        ),
                      }),
                      v.description('A map with the deployment ID, URL and metadata'),
                    ),
                  ),
                  deploymentId: v.pipe(
                    v.nullable(v.string()),
                    v.description('The deployment ID'),
                    v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
                  ),
                  projectId: v.pipe(
                    v.nullable(v.string()),
                    v.description('The unique identifier of the project'),
                    v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
                  ),
                  protectionBypass: v.optional(
                    v.pipe(
                      v.record(v.string(), v.string()),
                      v.description('Construct a type with a set of properties K of type T'),
                    ),
                  ),
                  redirect: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Target destination domain for redirect when the alias is a redirect',
                      ),
                    ),
                  ),
                  redirectStatusCode: v.optional(
                    v.pipe(
                      v.nullable(
                        v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)]),
                      ),
                      v.description('Status code to be used on redirect'),
                    ),
                  ),
                  uid: v.pipe(v.string(), v.description('The unique identifier of the alias')),
                  updatedAt: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        'The date when the alias was updated in milliseconds since the UNIX epoch',
                      ),
                      v.metadata({ examples: [1540095775941] }),
                    ),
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
      v.object({
        idOrAlias: v.pipe(
          v.string(),
          v.description('The alias or alias ID to be retrieved'),
          v.metadata({ examples: ['example.vercel.app'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get the alias only if it was created after the provided timestamp'),
            v.metadata({ examples: [1540095775951], deprecated: true }),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Get the alias only if it is assigned to the provided project ID'),
            v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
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
            v.description('Get the alias only if it was created after this JavaScript timestamp'),
            v.metadata({ examples: [1540095775941] }),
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
            v.description('Get the alias only if it was created before this JavaScript timestamp'),
            v.metadata({ examples: [1540095775951] }),
          ),
          teamId: v.string(),
        }),
      ),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.union([
        v.strictObject({
          method: v.pipe(
            v.string(),
            v.description('The domain operation to perform.'),
            v.metadata({ examples: ['move-in'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The domain name you want to add.'),
            v.metadata({ examples: ['example.com'] }),
          ),
          token: v.optional(
            v.pipe(
              v.string(),
              v.description('The move-in token from Move Requested email.'),
              v.metadata({ examples: ['fdhfr820ad#@FAdlj$$'] }),
            ),
          ),
        }),
        v.strictObject({
          authCode: v.optional(
            v.pipe(
              v.string(),
              v.description('The authorization code assigned to the domain.'),
              v.metadata({ examples: ['fdhfr820ad#@FAdlj$$'] }),
            ),
          ),
          expectedPrice: v.optional(
            v.pipe(
              v.number(),
              v.description('The price you expect to be charged for the required 1 year renewal.'),
              v.metadata({ examples: [8] }),
            ),
          ),
          method: v.pipe(
            v.string(),
            v.description('The domain operation to perform.'),
            v.metadata({ examples: ['transfer-in'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The domain name you want to add.'),
            v.metadata({ examples: ['example.com'] }),
          ),
        }),
        v.strictObject({
          cdnEnabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether the domain has the Vercel Edge Network enabled or not.'),
              v.metadata({ examples: [true] }),
            ),
          ),
          method: v.optional(
            v.pipe(
              v.string(),
              v.description('The domain operation to perform.'),
              v.metadata({ examples: ['add'] }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('The domain name you want to add.'),
            v.metadata({ examples: ['example.com'] }),
          ),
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
                v.object({
                  domain: v.object({
                    created: v.number(),
                    ns: v.array(v.string()),
                    pending: v.boolean(),
                    uid: v.string(),
                    verified: v.boolean(),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.strictObject({
        expectedPrice: v.optional(
          v.pipe(
            v.number(),
            v.description('The price you expect to be charged for the purchase.'),
            v.metadata({ examples: [10] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The domain name to purchase.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        renew: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the domain should be automatically renewed.'),
            v.metadata({ examples: [true] }),
          ),
        ),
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
                v.pipe(
                  v.object({
                    period: v.pipe(
                      v.number(),
                      v.description(
                        'The number of years the domain could be held before paying again.',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                    price: v.pipe(
                      v.number(),
                      v.description('The domain price in USD.'),
                      v.metadata({ examples: [20] }),
                    ),
                  }),
                  v.description(
                    'Successful response which returns the price of the domain and the period.',
                  ),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the domain for which the price needs to be checked.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['new', 'renewal']),
            v.description('In which status of the domain the price needs to be checked.'),
            v.metadata({ examples: ['new'] }),
          ),
        ),
        teamId: v.optional(v.string()),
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
            'application/json': { schema: resolver(v.object({ available: v.boolean() })) },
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the domain for which we would like to check the status.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        teamId: v.optional(v.string()),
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
                v.union([
                  v.string(),
                  v.object({
                    records: v.array(
                      v.object({
                        created: v.nullable(v.number()),
                        createdAt: v.nullable(v.number()),
                        creator: v.string(),
                        id: v.string(),
                        mxPriority: v.optional(v.number()),
                        name: v.string(),
                        priority: v.optional(v.number()),
                        slug: v.string(),
                        type: v.picklist([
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
                        updated: v.nullable(v.number()),
                        updatedAt: v.nullable(v.number()),
                        value: v.string(),
                      }),
                    ),
                  }),
                  v.pipe(
                    v.object({
                      pagination: PaginationSchema,
                      records: v.array(
                        v.object({
                          created: v.nullable(v.number()),
                          createdAt: v.nullable(v.number()),
                          creator: v.string(),
                          id: v.string(),
                          mxPriority: v.optional(v.number()),
                          name: v.string(),
                          priority: v.optional(v.number()),
                          slug: v.string(),
                          type: v.picklist([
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
                          updated: v.nullable(v.number()),
                          updatedAt: v.nullable(v.number()),
                          value: v.string(),
                        }),
                      ),
                    }),
                    v.description(
                      'Successful response retrieving a list of paginated DNS records.',
                    ),
                  ),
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
    validator(
      'param',
      v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.description('Maximum number of records to list from a request.'),
            v.metadata({ examples: [20] }),
          ),
          since: v.pipe(
            v.string(),
            v.description('Get records created after this JavaScript timestamp.'),
            v.metadata({ examples: [1609499532000] }),
          ),
          until: v.pipe(
            v.string(),
            v.description('Get records created before this JavaScript timestamp.'),
            v.metadata({ examples: [1612264332000] }),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
