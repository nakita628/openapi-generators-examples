import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginationSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    aliases: Type.Array(
                      Type.Object({
                        alias: Type.String({
                          description:
                            'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                          examples: ['my-alias.vercel.app'],
                        }),
                        created: Type.String({
                          format: 'date-time',
                          description: 'The date when the alias was created',
                          examples: ['2017-04-26T23:00:34.232Z'],
                        }),
                        createdAt: Type.Optional(
                          Type.Number({
                            description:
                              'The date when the alias was created in milliseconds since the UNIX epoch',
                            examples: [1540095775941],
                          }),
                        ),
                        creator: Type.Optional(
                          Type.Object(
                            {
                              email: Type.String({
                                description: 'Email of the user who created the alias',
                                examples: ['john-doe@gmail.com'],
                              }),
                              uid: Type.String({
                                description: 'ID of the user who created the alias',
                                examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                              }),
                              username: Type.String({
                                description: 'Username of the user who created the alias',
                                examples: ['john-doe'],
                              }),
                            },
                            { description: 'Information of the user who created the alias' },
                          ),
                        ),
                        deletedAt: Type.Optional(
                          Type.Number({
                            description:
                              'The date when the alias was deleted in milliseconds since the UNIX epoch',
                            examples: [1540095775941],
                          }),
                        ),
                        deployment: Type.Optional(
                          Type.Object(
                            {
                              id: Type.String({
                                description: 'The deployment unique identifier',
                                examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                              }),
                              meta: Type.Optional(
                                Type.String({
                                  description: 'The deployment metadata',
                                  examples: [{}],
                                }),
                              ),
                              url: Type.String({
                                description: 'The deployment unique URL',
                                examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                              }),
                            },
                            { description: 'A map with the deployment ID, URL and metadata' },
                          ),
                        ),
                        deploymentId: Type.Union([
                          Type.String({
                            description: 'The deployment ID',
                            examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                          }),
                          Type.Null(),
                        ]),
                        projectId: Type.Union([
                          Type.String({
                            description: 'The unique identifier of the project',
                            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                          }),
                          Type.Null(),
                        ]),
                        protectionBypass: Type.Optional(
                          Type.Record(Type.String(), Type.String(), {
                            description: 'Construct a type with a set of properties K of type T',
                          }),
                        ),
                        redirect: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Target destination domain for redirect when the alias is a redirect',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        redirectStatusCode: Type.Optional(
                          Type.Union([
                            Type.Union(
                              [
                                Type.Literal(301),
                                Type.Literal(302),
                                Type.Literal(307),
                                Type.Literal(308),
                              ],
                              { description: 'Status code to be used on redirect' },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        uid: Type.String({ description: 'The unique identifier of the alias' }),
                        updatedAt: Type.Optional(
                          Type.Number({
                            description:
                              'The date when the alias was updated in milliseconds since the UNIX epoch',
                            examples: [1540095775941],
                          }),
                        ),
                      }),
                    ),
                    pagination: PaginationSchema,
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          domain: Type.Optional(
            Type.Union([Type.Array(Type.Any()), Type.String()], {
              description: 'Get only aliases of the given domain name',
              examples: ['my-test-domain.com'],
            }),
          ),
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          projectId: Type.Optional(
            Type.String({
              description: 'Filter aliases from the given `projectId`',
              examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
            }),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          rollbackDeploymentId: Type.Optional(
            Type.String({
              description: 'Get aliases that would be rolled back for the given deployment',
              examples: ['dpl_XXX'],
            }),
          ),
          teamId: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    alias: Type.String({
                      description:
                        'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
                      examples: ['my-alias.vercel.app'],
                    }),
                    created: Type.String({
                      format: 'date-time',
                      description: 'The date when the alias was created',
                      examples: ['2017-04-26T23:00:34.232Z'],
                    }),
                    createdAt: Type.Optional(
                      Type.Number({
                        description:
                          'The date when the alias was created in milliseconds since the UNIX epoch',
                        examples: [1540095775941],
                      }),
                    ),
                    creator: Type.Optional(
                      Type.Object(
                        {
                          email: Type.String({
                            description: 'Email of the user who created the alias',
                            examples: ['john-doe@gmail.com'],
                          }),
                          uid: Type.String({
                            description: 'ID of the user who created the alias',
                            examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                          }),
                          username: Type.String({
                            description: 'Username of the user who created the alias',
                            examples: ['john-doe'],
                          }),
                        },
                        { description: 'Information of the user who created the alias' },
                      ),
                    ),
                    deletedAt: Type.Optional(
                      Type.Number({
                        description:
                          'The date when the alias was deleted in milliseconds since the UNIX epoch',
                        examples: [1540095775941],
                      }),
                    ),
                    deployment: Type.Optional(
                      Type.Object(
                        {
                          id: Type.String({
                            description: 'The deployment unique identifier',
                            examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                          }),
                          meta: Type.Optional(
                            Type.String({ description: 'The deployment metadata', examples: [{}] }),
                          ),
                          url: Type.String({
                            description: 'The deployment unique URL',
                            examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                          }),
                        },
                        { description: 'A map with the deployment ID, URL and metadata' },
                      ),
                    ),
                    deploymentId: Type.Union([
                      Type.String({
                        description: 'The deployment ID',
                        examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                      }),
                      Type.Null(),
                    ]),
                    projectId: Type.Union([
                      Type.String({
                        description: 'The unique identifier of the project',
                        examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                      }),
                      Type.Null(),
                    ]),
                    protectionBypass: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description: 'Construct a type with a set of properties K of type T',
                      }),
                    ),
                    redirect: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Target destination domain for redirect when the alias is a redirect',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    redirectStatusCode: Type.Optional(
                      Type.Union([
                        Type.Union(
                          [
                            Type.Literal(301),
                            Type.Literal(302),
                            Type.Literal(307),
                            Type.Literal(308),
                          ],
                          { description: 'Status code to be used on redirect' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    uid: Type.String({ description: 'The unique identifier of the alias' }),
                    updatedAt: Type.Optional(
                      Type.Number({
                        description:
                          'The date when the alias was updated in milliseconds since the UNIX epoch',
                        examples: [1540095775941],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          idOrAlias: Type.String({
            description: 'The alias or alias ID to be retrieved',
            examples: ['example.vercel.app'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          projectId: Type.Optional(
            Type.String({
              description: 'Get the alias only if it is assigned to the provided project ID',
              examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
            }),
          ),
          since: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          teamId: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    domain: Type.Object({
                      boughtAt: Type.Union([
                        Type.Number({
                          description:
                            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
                          examples: [1613602938882],
                        }),
                        Type.Null(),
                      ]),
                      createdAt: Type.Number({
                        description:
                          'Timestamp in milliseconds when the domain was created in the registry.',
                        examples: [1613602938882],
                      }),
                      creator: Type.Object(
                        {
                          customerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          email: Type.String(),
                          id: Type.String(),
                          isDomainReseller: Type.Optional(Type.Boolean()),
                          username: Type.String(),
                        },
                        {
                          description:
                            "An object containing information of the domain creator, including the user's id, username, and email.",
                          examples: [
                            {
                              email: 'demo@example.com',
                              id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                              username: 'vercel_user',
                            },
                          ],
                        },
                      ),
                      customNameservers: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
                          examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                        }),
                      ),
                      expiresAt: Type.Union([
                        Type.Number({
                          description:
                            'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
                          examples: [1613602938882],
                        }),
                        Type.Null(),
                      ]),
                      id: Type.String({
                        description: 'The unique identifier of the domain.',
                        examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
                      }),
                      intendedNameservers: Type.Array(Type.String(), {
                        description:
                          'A list of the intended nameservers for the domain to point to Vercel DNS.',
                        examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
                      }),
                      name: Type.String({
                        description: 'The domain name.',
                        examples: ['example.com'],
                      }),
                      nameservers: Type.Array(Type.String(), {
                        description: 'A list of the current nameservers of the domain.',
                        examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
                      }),
                      orderedAt: Type.Optional(
                        Type.Number({
                          description: 'Timestamp in milliseconds at which the domain was ordered.',
                          examples: [1613602938882],
                        }),
                      ),
                      renew: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the domain is set to automatically renew.',
                          examples: [true],
                        }),
                      ),
                      serviceType: Type.Union(
                        [Type.Literal('zeit.world'), Type.Literal('external'), Type.Literal('na')],
                        {
                          description:
                            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                          examples: ['zeit.world'],
                        },
                      ),
                      transferStartedAt: Type.Optional(
                        Type.Number({
                          description:
                            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                          examples: [1613602938882],
                        }),
                      ),
                      transferredAt: Type.Optional(
                        Type.Union([
                          Type.Number({
                            description:
                              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
                            examples: [1613602938882],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      verified: Type.Boolean({
                        description: 'If the domain has the ownership verified.',
                        examples: [true],
                      }),
                    }),
                  }),
                ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              method: Type.String({
                description: 'The domain operation to perform.',
                examples: ['move-in'],
              }),
              name: Type.String({
                description: 'The domain name you want to add.',
                examples: ['example.com'],
              }),
              token: Type.Optional(
                Type.String({
                  description: 'The move-in token from Move Requested email.',
                  examples: ['fdhfr820ad#@FAdlj$$'],
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              authCode: Type.Optional(
                Type.String({
                  description: 'The authorization code assigned to the domain.',
                  examples: ['fdhfr820ad#@FAdlj$$'],
                }),
              ),
              expectedPrice: Type.Optional(
                Type.Number({
                  description:
                    'The price you expect to be charged for the required 1 year renewal.',
                  examples: [8],
                }),
              ),
              method: Type.String({
                description: 'The domain operation to perform.',
                examples: ['transfer-in'],
              }),
              name: Type.String({
                description: 'The domain name you want to add.',
                examples: ['example.com'],
              }),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              cdnEnabled: Type.Optional(
                Type.Boolean({
                  description: 'Whether the domain has the Vercel Edge Network enabled or not.',
                  examples: [true],
                }),
              ),
              method: Type.Optional(
                Type.String({ description: 'The domain operation to perform.', examples: ['add'] }),
              ),
              name: Type.String({
                description: 'The domain name you want to add.',
                examples: ['example.com'],
              }),
            },
            { additionalProperties: false },
          ),
        ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    domain: Type.Object({
                      created: Type.Number(),
                      ns: Type.Array(Type.String()),
                      pending: Type.Boolean(),
                      uid: Type.String(),
                      verified: Type.Boolean(),
                    }),
                  }),
                ),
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
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            expectedPrice: Type.Optional(
              Type.Number({
                description: 'The price you expect to be charged for the purchase.',
                examples: [10],
              }),
            ),
            name: Type.String({
              description: 'The domain name to purchase.',
              examples: ['example.com'],
            }),
            renew: Type.Optional(
              Type.Boolean({
                description: 'Indicates whether the domain should be automatically renewed.',
                examples: [true],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      period: Type.Number({
                        description:
                          'The number of years the domain could be held before paying again.',
                        examples: [1],
                      }),
                      price: Type.Number({
                        description: 'The domain price in USD.',
                        examples: [20],
                      }),
                    },
                    {
                      description:
                        'Successful response which returns the price of the domain and the period.',
                    },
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'The name of the domain for which the price needs to be checked.',
            examples: ['example.com'],
          }),
          type: Type.Optional(
            Type.Union([Type.Literal('new'), Type.Literal('renewal')], {
              description: 'In which status of the domain the price needs to be checked.',
              examples: ['new'],
            }),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ available: Type.Boolean() }))),
            },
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'The name of the domain for which we would like to check the status.',
            examples: ['example.com'],
          }),
          teamId: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.String(),
                    Type.Object({
                      records: Type.Array(
                        Type.Object({
                          created: Type.Union([Type.Number(), Type.Null()]),
                          createdAt: Type.Union([Type.Number(), Type.Null()]),
                          creator: Type.String(),
                          id: Type.String(),
                          mxPriority: Type.Optional(Type.Number()),
                          name: Type.String(),
                          priority: Type.Optional(Type.Number()),
                          slug: Type.String(),
                          type: Type.Union([
                            Type.Literal('A'),
                            Type.Literal('AAAA'),
                            Type.Literal('ALIAS'),
                            Type.Literal('CAA'),
                            Type.Literal('CNAME'),
                            Type.Literal('MX'),
                            Type.Literal('SRV'),
                            Type.Literal('TXT'),
                            Type.Literal('NS'),
                          ]),
                          updated: Type.Union([Type.Number(), Type.Null()]),
                          updatedAt: Type.Union([Type.Number(), Type.Null()]),
                          value: Type.String(),
                        }),
                      ),
                    }),
                    Type.Object(
                      {
                        pagination: PaginationSchema,
                        records: Type.Array(
                          Type.Object({
                            created: Type.Union([Type.Number(), Type.Null()]),
                            createdAt: Type.Union([Type.Number(), Type.Null()]),
                            creator: Type.String(),
                            id: Type.String(),
                            mxPriority: Type.Optional(Type.Number()),
                            name: Type.String(),
                            priority: Type.Optional(Type.Number()),
                            slug: Type.String(),
                            type: Type.Union([
                              Type.Literal('A'),
                              Type.Literal('AAAA'),
                              Type.Literal('ALIAS'),
                              Type.Literal('CAA'),
                              Type.Literal('CNAME'),
                              Type.Literal('MX'),
                              Type.Literal('SRV'),
                              Type.Literal('TXT'),
                              Type.Literal('NS'),
                            ]),
                            updated: Type.Union([Type.Number(), Type.Null()]),
                            updatedAt: Type.Union([Type.Number(), Type.Null()]),
                            value: Type.String(),
                          }),
                        ),
                      },
                      {
                        description:
                          'Successful response retrieving a list of paginated DNS records.',
                      },
                    ),
                  ]),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domain: Type.String({ examples: ['example.com'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Type.String({
              description: 'Maximum number of records to list from a request.',
              examples: [20],
            }),
          ),
          since: Type.Optional(
            Type.String({
              description: 'Get records created after this JavaScript timestamp.',
              examples: [1609499532000],
            }),
          ),
          until: Type.Optional(
            Type.String({
              description: 'Get records created before this JavaScript timestamp.',
              examples: [1612264332000],
            }),
          ),
          teamId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
