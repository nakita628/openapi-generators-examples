import { t, type UnwrapSchema } from 'elysia'
import { AuthTokenSchema, PaginationSchema } from '../../components/schemas'

export const V5Model = {
  getRecordsParams: t.Object({ domain: t.String({ example: 'example.com' }) }),
  getRecordsQuery: t.Object({
    limit: t.Optional(
      t.String({ example: 20, description: 'Maximum number of records to list from a request.' }),
    ),
    since: t.Optional(
      t.String({
        example: 1609499532000,
        description: 'Get records created after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.String({
        example: 1612264332000,
        description: 'Get records created before this JavaScript timestamp.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getRecordsResponse200: t.Union([
    t.String(),
    t.Object({
      records: t.Array(
        t.Object({
          comment: t.Optional(t.String()),
          created: t.Union([t.Number(), t.Null()]),
          createdAt: t.Union([t.Number(), t.Null()]),
          creator: t.String(),
          id: t.String(),
          mxPriority: t.Optional(t.Number()),
          name: t.String(),
          priority: t.Optional(t.Number()),
          slug: t.String(),
          ttl: t.Optional(t.Number()),
          type: t.UnionEnum(
            ['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'HTTPS', 'MX', 'NS', 'SRV', 'TXT'],
            { default: undefined },
          ),
          updated: t.Union([t.Number(), t.Null()]),
          updatedAt: t.Union([t.Number(), t.Null()]),
          value: t.String(),
        }),
      ),
    }),
    t.Object(
      {
        pagination: PaginationSchema,
        records: t.Array(
          t.Object({
            comment: t.Optional(t.String()),
            created: t.Union([t.Number(), t.Null()]),
            createdAt: t.Union([t.Number(), t.Null()]),
            creator: t.String(),
            id: t.String(),
            mxPriority: t.Optional(t.Number()),
            name: t.String(),
            priority: t.Optional(t.Number()),
            slug: t.String(),
            ttl: t.Optional(t.Number()),
            type: t.UnionEnum(
              ['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'HTTPS', 'MX', 'NS', 'SRV', 'TXT'],
              { default: undefined },
            ),
            updated: t.Union([t.Number(), t.Null()]),
            updatedAt: t.Union([t.Number(), t.Null()]),
            value: t.String(),
          }),
        ),
      },
      { description: 'Successful response retrieving a list of paginated DNS records.' },
    ),
  ]),
  getDomainParams: t.Object({
    domain: t.String({ example: 'example.com', description: 'The name of the domain.' }),
  }),
  getDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDomainResponse200: t.Object({
    domain: t.Object({
      boughtAt: t.Union([
        t.Number({
          example: 1613602938882,
          description:
            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
        }),
        t.Null(),
      ]),
      createdAt: t.Number({
        example: 1613602938882,
        description: 'Timestamp in milliseconds when the domain was created in the registry.',
      }),
      creator: t.Object(
        {
          customerId: t.Optional(t.Union([t.String(), t.Null()])),
          email: t.String(),
          id: t.String(),
          isDomainReseller: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          username: t.String(),
        },
        {
          example: {
            id: 'ZspSRT4ljIEEmMHgoDwKWDei',
            username: 'vercel_user',
            email: 'demo@example.com',
          },
          description:
            "An object containing information of the domain creator, including the user's id, username, and email.",
        },
      ),
      customNameservers: t.Optional(
        t.Array(t.String(), {
          example: ['ns1.nameserver.net', 'ns2.nameserver.net'],
          description:
            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
        }),
      ),
      echMode: t.UnionEnum(['auto', 'disabled', 'enabled'], {
        example: 'auto',
        description:
          'Whether the domain is enrolled in Encrypted Client Hello. `auto` leaves the decision to Vercel, `enabled` always enrolls, and `disabled` never enrolls and opts out of automatic enrollment.',
        default: undefined,
      }),
      expiresAt: t.Union([
        t.Number({
          description:
            'Timestamp in milliseconds at which the domain is set to expire. null if not bought with Vercel.',
        }),
        t.Null(),
      ]),
      id: t.String({
        example: 'EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1',
        description: 'The unique identifier of the domain.',
      }),
      intendedNameservers: t.Array(t.String(), {
        example: ['ns1.vercel-dns.com', 'ns2.vercel-dns.com'],
        description: 'A list of the intended nameservers for the domain to point to Vercel DNS.',
      }),
      name: t.String({ example: 'example.com', description: 'The domain name.' }),
      nameservers: t.Array(t.String(), {
        example: ['ns1.nameserver.net', 'ns2.nameserver.net'],
        description: 'A list of the current nameservers of the domain.',
      }),
      renew: t.Optional(
        t.Union([t.Literal(false), t.Literal(true)], {
          example: true,
          description: 'Indicates whether the domain is set to automatically renew.',
        }),
      ),
      serviceType: t.UnionEnum(['external', 'na', 'zeit.world'], {
        example: 'zeit.world',
        description:
          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
        default: undefined,
      }),
      suffix: t.Union([t.Literal(false), t.Literal(true)]),
      teamId: t.Union([t.String(), t.Null()]),
      transferredAt: t.Optional(
        t.Union([
          t.Number({
            example: 1613602938882,
            description:
              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
          }),
          t.Null(),
        ]),
      ),
      transferStartedAt: t.Optional(
        t.Number({
          example: 1613602938882,
          description:
            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
        }),
      ),
      userId: t.String(),
      verified: t.Union([t.Literal(false), t.Literal(true)], {
        example: true,
        description: 'If the domain has the ownership verified.',
      }),
    }),
  }),
  getDomainsQuery: t.Object({
    limit: t.Optional(
      t.Number({ example: 20, description: 'Maximum number of domains to list from a request.' }),
    ),
    since: t.Optional(
      t.Number({
        example: 1609499532000,
        description: 'Get domains created after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1612264332000,
        description: 'Get domains created before this JavaScript timestamp.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDomainsResponse200: t.Object({
    domains: t.Array(
      t.Object({
        boughtAt: t.Union([
          t.Number({
            example: 1613602938882,
            description:
              'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
          }),
          t.Null(),
        ]),
        createdAt: t.Number({
          example: 1613602938882,
          description: 'Timestamp in milliseconds when the domain was created in the registry.',
        }),
        creator: t.Object(
          {
            customerId: t.Optional(t.Union([t.String(), t.Null()])),
            email: t.String(),
            id: t.String(),
            isDomainReseller: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            username: t.String(),
          },
          {
            example: {
              id: 'ZspSRT4ljIEEmMHgoDwKWDei',
              username: 'vercel_user',
              email: 'demo@example.com',
            },
            description:
              "An object containing information of the domain creator, including the user's id, username, and email.",
          },
        ),
        customNameservers: t.Optional(
          t.Array(t.String(), {
            example: ['ns1.nameserver.net', 'ns2.nameserver.net'],
            description:
              'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
          }),
        ),
        echMode: t.UnionEnum(['auto', 'disabled', 'enabled'], {
          example: 'auto',
          description:
            'Whether the domain is enrolled in Encrypted Client Hello. `auto` leaves the decision to Vercel, `enabled` always enrolls, and `disabled` never enrolls and opts out of automatic enrollment.',
          default: undefined,
        }),
        expiresAt: t.Union([
          t.Number({
            description:
              'Timestamp in milliseconds at which the domain is set to expire. null if not bought with Vercel.',
          }),
          t.Null(),
        ]),
        id: t.String({
          example: 'EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1',
          description: 'The unique identifier of the domain.',
        }),
        intendedNameservers: t.Array(t.String(), {
          example: ['ns1.vercel-dns.com', 'ns2.vercel-dns.com'],
          description: 'A list of the intended nameservers for the domain to point to Vercel DNS.',
        }),
        name: t.String({ example: 'example.com', description: 'The domain name.' }),
        nameservers: t.Array(t.String(), {
          example: ['ns1.nameserver.net', 'ns2.nameserver.net'],
          description: 'A list of the current nameservers of the domain.',
        }),
        renew: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            example: true,
            description: 'Indicates whether the domain is set to automatically renew.',
          }),
        ),
        serviceType: t.UnionEnum(['external', 'na', 'zeit.world'], {
          example: 'zeit.world',
          description:
            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
          default: undefined,
        }),
        teamId: t.Union([t.String(), t.Null()]),
        transferredAt: t.Optional(
          t.Union([
            t.Number({
              example: 1613602938882,
              description:
                'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
            }),
            t.Null(),
          ]),
        ),
        transferStartedAt: t.Optional(
          t.Number({
            example: 1613602938882,
            description:
              'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
          }),
        ),
        userId: t.String(),
        verified: t.Union([t.Literal(false), t.Literal(true)], {
          example: true,
          description: 'If the domain has the ownership verified.',
        }),
      }),
    ),
    pagination: PaginationSchema,
  }),
  getAuthTokenParams: t.Object({
    tokenId: t.String({
      example: '5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391',
      description:
        'The identifier of the token to retrieve. The special value "current" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
    }),
  }),
  getAuthTokenResponse200: t.Object(
    { token: AuthTokenSchema },
    { description: 'Successful response.' },
  ),
} as const

export type V5Model = { [k in keyof typeof V5Model]: UnwrapSchema<(typeof V5Model)[k]> }
