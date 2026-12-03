import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthTokenSchema, PaginationSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    domains: Type.Array(
                      Type.Object({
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
                            description:
                              'Timestamp in milliseconds at which the domain was ordered.',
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
                          [
                            Type.Literal('zeit.world'),
                            Type.Literal('external'),
                            Type.Literal('na'),
                          ],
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
                    ),
                    pagination: PaginationSchema,
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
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
                      suffix: Type.Boolean(),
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
      toStandardSchemaV1(
        Type.Object({
          domain: Type.String({
            description: 'The name of the domain.',
            examples: ['example.com'],
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ teamId: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    pagination: PaginationSchema,
                    testingToken: AuthTokenSchema,
                    tokens: Type.Array(AuthTokenSchema),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({ token: AuthTokenSchema }, { description: 'Successful response.' }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          tokenId: Type.String({
            description:
              'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
