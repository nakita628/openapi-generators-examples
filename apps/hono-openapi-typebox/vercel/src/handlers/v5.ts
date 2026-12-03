import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginationSchema, AuthTokenSchema } from '../components'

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
    '/v5/domains/:domain/records',
    describeRoute({
      description:
        'Retrieves a list of DNS records created for a domain name. By default it returns 20 records if no limit is provided. The rest can be retrieved using the pagination options.',
      operationId: 'getRecords',
      security: [{ bearerToken: [] }],
      summary: 'List existing DNS records',
      tags: ['dns'],
      responses: {
        '200': {
          description: 'Successful response retrieving a list of paginated DNS records.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.String(),
                    Type.Object({
                      records: Type.Array(
                        Type.Object({
                          comment: Type.Optional(Type.String()),
                          created: Type.Union([Type.Number(), Type.Null()]),
                          createdAt: Type.Union([Type.Number(), Type.Null()]),
                          creator: Type.String(),
                          id: Type.String(),
                          mxPriority: Type.Optional(Type.Number()),
                          name: Type.String(),
                          priority: Type.Optional(Type.Number()),
                          slug: Type.String(),
                          ttl: Type.Optional(Type.Number()),
                          type: Type.Union([
                            Type.Literal('A'),
                            Type.Literal('AAAA'),
                            Type.Literal('ALIAS'),
                            Type.Literal('CAA'),
                            Type.Literal('CNAME'),
                            Type.Literal('HTTPS'),
                            Type.Literal('MX'),
                            Type.Literal('NS'),
                            Type.Literal('SRV'),
                            Type.Literal('TXT'),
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
                            comment: Type.Optional(Type.String()),
                            created: Type.Union([Type.Number(), Type.Null()]),
                            createdAt: Type.Union([Type.Number(), Type.Null()]),
                            creator: Type.String(),
                            id: Type.String(),
                            mxPriority: Type.Optional(Type.Number()),
                            name: Type.String(),
                            priority: Type.Optional(Type.Number()),
                            slug: Type.String(),
                            ttl: Type.Optional(Type.Number()),
                            type: Type.Union([
                              Type.Literal('A'),
                              Type.Literal('AAAA'),
                              Type.Literal('ALIAS'),
                              Type.Literal('CAA'),
                              Type.Literal('CNAME'),
                              Type.Literal('HTTPS'),
                              Type.Literal('MX'),
                              Type.Literal('NS'),
                              Type.Literal('SRV'),
                              Type.Literal('TXT'),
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
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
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
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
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
      security: [{ bearerToken: [] }],
      summary: 'Get Information for a Single Domain',
      tags: ['domains'],
      responses: {
        '200': {
          description: 'Successful response retrieving an information for a specific domains.',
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
                          isDomainReseller: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          username: Type.String(),
                        },
                        {
                          description:
                            "An object containing information of the domain creator, including the user's id, username, and email.",
                          examples: [
                            {
                              id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                              username: 'vercel_user',
                              email: 'demo@example.com',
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
                      echMode: Type.Union(
                        [Type.Literal('auto'), Type.Literal('disabled'), Type.Literal('enabled')],
                        {
                          description:
                            'Whether the domain is enrolled in Encrypted Client Hello. `auto` leaves the decision to Vercel, `enabled` always enrolls, and `disabled` never enrolls and opts out of automatic enrollment.',
                          examples: ['auto'],
                        },
                      ),
                      expiresAt: Type.Union([
                        Type.Number({
                          description:
                            'Timestamp in milliseconds at which the domain is set to expire. null if not bought with Vercel.',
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
                      renew: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Indicates whether the domain is set to automatically renew.',
                          examples: [true],
                        }),
                      ),
                      serviceType: Type.Union(
                        [Type.Literal('external'), Type.Literal('na'), Type.Literal('zeit.world')],
                        {
                          description:
                            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                          examples: ['zeit.world'],
                        },
                      ),
                      suffix: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      teamId: Type.Union([Type.String(), Type.Null()]),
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
                      transferStartedAt: Type.Optional(
                        Type.Number({
                          description:
                            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                          examples: [1613602938882],
                        }),
                      ),
                      userId: Type.String(),
                      verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description: 'If the domain has the ownership verified.',
                        examples: [true],
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
      },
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v5/domains',
    describeRoute({
      description:
        'Retrieves a list of domains registered for the authenticated user or team. By default it returns the last 20 domains if no limit is provided.',
      operationId: 'getDomains',
      security: [{ bearerToken: [] }],
      summary: 'List all the domains',
      tags: ['domains'],
      responses: {
        '200': {
          description: 'Successful response retrieving a list of domains.',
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
                            isDomainReseller: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            username: Type.String(),
                          },
                          {
                            description:
                              "An object containing information of the domain creator, including the user's id, username, and email.",
                            examples: [
                              {
                                id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                                username: 'vercel_user',
                                email: 'demo@example.com',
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
                        echMode: Type.Union(
                          [Type.Literal('auto'), Type.Literal('disabled'), Type.Literal('enabled')],
                          {
                            description:
                              'Whether the domain is enrolled in Encrypted Client Hello. `auto` leaves the decision to Vercel, `enabled` always enrolls, and `disabled` never enrolls and opts out of automatic enrollment.',
                            examples: ['auto'],
                          },
                        ),
                        expiresAt: Type.Union([
                          Type.Number({
                            description:
                              'Timestamp in milliseconds at which the domain is set to expire. null if not bought with Vercel.',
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
                        renew: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Indicates whether the domain is set to automatically renew.',
                            examples: [true],
                          }),
                        ),
                        serviceType: Type.Union(
                          [
                            Type.Literal('external'),
                            Type.Literal('na'),
                            Type.Literal('zeit.world'),
                          ],
                          {
                            description:
                              'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
                            examples: ['zeit.world'],
                          },
                        ),
                        teamId: Type.Union([Type.String(), Type.Null()]),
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
                        transferStartedAt: Type.Optional(
                          Type.Number({
                            description:
                              'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
                            examples: [1613602938882],
                          }),
                        ),
                        userId: Type.String(),
                        verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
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
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '409': { description: '' },
        '410': { description: '' },
      },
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
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v5/user/tokens/:tokenId',
    describeRoute({
      description:
        'Retrieve metadata about an authentication token belonging to the currently authenticated User.',
      operationId: 'getAuthToken',
      security: [{ bearerToken: [] }],
      summary: 'Get Auth Token Metadata',
      tags: ['authentication'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ token: AuthTokenSchema }, { description: 'Successful response.' }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'Token not found with the requested `tokenId`.' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tokenId: Type.String({
            description:
              'The identifier of the token to retrieve. The special value "current" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
            examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
