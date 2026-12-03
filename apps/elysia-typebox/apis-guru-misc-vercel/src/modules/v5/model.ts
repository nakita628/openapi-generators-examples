import { t, type UnwrapSchema } from 'elysia'
import { AuthTokenSchema, PaginationSchema } from '../../components/schemas'

export const V5Model = {
  getDomainsQuery: t.Object({
    limit: t.Optional(
      t.Number({
        examples: [20],
        description: 'Maximum number of domains to list from a request.',
      }),
    ),
    since: t.Optional(
      t.Number({
        examples: [1609499532000],
        description: 'Get domains created after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.Number({
        examples: [1612264332000],
        description: 'Get domains created before this JavaScript timestamp.',
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  getDomainsResponse200: t.Object({
    domains: t.Array(
      t.Object({
        boughtAt: t.Union([
          t.Number({
            examples: [1613602938882],
            description:
              'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
          }),
          t.Null(),
        ]),
        createdAt: t.Number({
          examples: [1613602938882],
          description: 'Timestamp in milliseconds when the domain was created in the registry.',
        }),
        creator: t.Object(
          {
            customerId: t.Optional(t.Union([t.String(), t.Null()])),
            email: t.String(),
            id: t.String(),
            isDomainReseller: t.Optional(t.Boolean()),
            username: t.String(),
          },
          {
            examples: [
              {
                email: 'demo@example.com',
                id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                username: 'vercel_user',
              },
            ],
            description:
              "An object containing information of the domain creator, including the user's id, username, and email.",
          },
        ),
        customNameservers: t.Optional(
          t.Array(t.String(), {
            examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
            description:
              'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
          }),
        ),
        expiresAt: t.Union([
          t.Number({
            examples: [1613602938882],
            description:
              'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
          }),
          t.Null(),
        ]),
        id: t.String({
          examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
          description: 'The unique identifier of the domain.',
        }),
        intendedNameservers: t.Array(t.String(), {
          examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
          description: 'A list of the intended nameservers for the domain to point to Vercel DNS.',
        }),
        name: t.String({ examples: ['example.com'], description: 'The domain name.' }),
        nameservers: t.Array(t.String(), {
          examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
          description: 'A list of the current nameservers of the domain.',
        }),
        orderedAt: t.Optional(
          t.Number({
            examples: [1613602938882],
            description: 'Timestamp in milliseconds at which the domain was ordered.',
          }),
        ),
        renew: t.Optional(
          t.Boolean({
            examples: [true],
            description: 'Indicates whether the domain is set to automatically renew.',
          }),
        ),
        serviceType: t.UnionEnum(['zeit.world', 'external', 'na'], {
          examples: ['zeit.world'],
          description:
            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
          default: undefined,
        }),
        transferStartedAt: t.Optional(
          t.Number({
            examples: [1613602938882],
            description:
              'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
          }),
        ),
        transferredAt: t.Optional(
          t.Union([
            t.Number({
              examples: [1613602938882],
              description:
                'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
            }),
            t.Null(),
          ]),
        ),
        verified: t.Boolean({
          examples: [true],
          description: 'If the domain has the ownership verified.',
        }),
      }),
    ),
    pagination: PaginationSchema,
  }),
  getDomainParams: t.Object({
    domain: t.String({ examples: ['example.com'], description: 'The name of the domain.' }),
  }),
  getDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getDomainResponse200: t.Object({
    domain: t.Object({
      boughtAt: t.Union([
        t.Number({
          examples: [1613602938882],
          description:
            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
        }),
        t.Null(),
      ]),
      createdAt: t.Number({
        examples: [1613602938882],
        description: 'Timestamp in milliseconds when the domain was created in the registry.',
      }),
      creator: t.Object(
        {
          customerId: t.Optional(t.Union([t.String(), t.Null()])),
          email: t.String(),
          id: t.String(),
          isDomainReseller: t.Optional(t.Boolean()),
          username: t.String(),
        },
        {
          examples: [
            { email: 'demo@example.com', id: 'ZspSRT4ljIEEmMHgoDwKWDei', username: 'vercel_user' },
          ],
          description:
            "An object containing information of the domain creator, including the user's id, username, and email.",
        },
      ),
      customNameservers: t.Optional(
        t.Array(t.String(), {
          examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
          description:
            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
        }),
      ),
      expiresAt: t.Union([
        t.Number({
          examples: [1613602938882],
          description:
            'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
        }),
        t.Null(),
      ]),
      id: t.String({
        examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'],
        description: 'The unique identifier of the domain.',
      }),
      intendedNameservers: t.Array(t.String(), {
        examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']],
        description: 'A list of the intended nameservers for the domain to point to Vercel DNS.',
      }),
      name: t.String({ examples: ['example.com'], description: 'The domain name.' }),
      nameservers: t.Array(t.String(), {
        examples: [['ns1.nameserver.net', 'ns2.nameserver.net']],
        description: 'A list of the current nameservers of the domain.',
      }),
      orderedAt: t.Optional(
        t.Number({
          examples: [1613602938882],
          description: 'Timestamp in milliseconds at which the domain was ordered.',
        }),
      ),
      renew: t.Optional(
        t.Boolean({
          examples: [true],
          description: 'Indicates whether the domain is set to automatically renew.',
        }),
      ),
      serviceType: t.UnionEnum(['zeit.world', 'external', 'na'], {
        examples: ['zeit.world'],
        description:
          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
        default: undefined,
      }),
      suffix: t.Boolean(),
      transferStartedAt: t.Optional(
        t.Number({
          examples: [1613602938882],
          description:
            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
        }),
      ),
      transferredAt: t.Optional(
        t.Union([
          t.Number({
            examples: [1613602938882],
            description:
              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
          }),
          t.Null(),
        ]),
      ),
      verified: t.Boolean({
        examples: [true],
        description: 'If the domain has the ownership verified.',
      }),
    }),
  }),
  listAuthTokensResponse200: t.Object({
    pagination: PaginationSchema,
    testingToken: AuthTokenSchema,
    tokens: t.Array(AuthTokenSchema),
  }),
  getAuthTokenParams: t.Object({
    tokenId: t.String({
      examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
      description:
        'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
    }),
  }),
  getAuthTokenResponse200: t.Object(
    { token: AuthTokenSchema },
    { description: 'Successful response.' },
  ),
} as const

export type V5Model = { [k in keyof typeof V5Model]: UnwrapSchema<(typeof V5Model)[k]> }
