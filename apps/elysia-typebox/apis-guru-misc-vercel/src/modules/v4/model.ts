import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema } from '../../components/schemas'

export const V4Model = {
  listAliasesQuery: t.Object({
    domain: t.Optional(
      t.Union([t.Array(t.Unknown()), t.String()], {
        examples: ['my-test-domain.com'],
        description: 'Get only aliases of the given domain name',
      }),
    ),
    from: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Get only aliases created after the provided timestamp',
        deprecated: true,
      }),
    ),
    limit: t.Optional(
      t.Number({ examples: [10], description: 'Maximum number of aliases to list from a request' }),
    ),
    projectId: t.Optional(
      t.String({
        examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        description: 'Filter aliases from the given `projectId`',
      }),
    ),
    since: t.Optional(
      t.Number({
        examples: [1540095775941],
        description: 'Get aliases created after this JavaScript timestamp',
      }),
    ),
    until: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Get aliases created before this JavaScript timestamp',
      }),
    ),
    rollbackDeploymentId: t.Optional(
      t.String({
        examples: ['dpl_XXX'],
        description: 'Get aliases that would be rolled back for the given deployment',
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  listAliasesResponse200: t.Object({
    aliases: t.Array(
      t.Object({
        alias: t.String({
          examples: ['my-alias.vercel.app'],
          description: 'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
        }),
        created: t.Date({
          examples: ['2017-04-26T23:00:34.232Z'],
          description: 'The date when the alias was created',
        }),
        createdAt: t.Optional(
          t.Number({
            examples: [1540095775941],
            description: 'The date when the alias was created in milliseconds since the UNIX epoch',
          }),
        ),
        creator: t.Optional(
          t.Object(
            {
              email: t.String({
                examples: ['john-doe@gmail.com'],
                description: 'Email of the user who created the alias',
              }),
              uid: t.String({
                examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                description: 'ID of the user who created the alias',
              }),
              username: t.String({
                examples: ['john-doe'],
                description: 'Username of the user who created the alias',
              }),
            },
            { description: 'Information of the user who created the alias' },
          ),
        ),
        deletedAt: t.Optional(
          t.Number({
            examples: [1540095775941],
            description: 'The date when the alias was deleted in milliseconds since the UNIX epoch',
          }),
        ),
        deployment: t.Optional(
          t.Object(
            {
              id: t.String({
                examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
                description: 'The deployment unique identifier',
              }),
              meta: t.Optional(
                t.String({ examples: [{}], description: 'The deployment metadata' }),
              ),
              url: t.String({
                examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                description: 'The deployment unique URL',
              }),
            },
            { description: 'A map with the deployment ID, URL and metadata' },
          ),
        ),
        deploymentId: t.Union([
          t.String({
            examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
            description: 'The deployment ID',
          }),
          t.Null(),
        ]),
        projectId: t.Union([
          t.String({
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
            description: 'The unique identifier of the project',
          }),
          t.Null(),
        ]),
        protectionBypass: t.Optional(
          t.Record(t.String(), t.String(), {
            description: 'Construct a type with a set of properties K of type T',
          }),
        ),
        redirect: t.Optional(
          t.Union([
            t.String({
              description: 'Target destination domain for redirect when the alias is a redirect',
            }),
            t.Null(),
          ]),
        ),
        redirectStatusCode: t.Optional(
          t.Union([
            t.UnionEnum([301, 302, 307, 308], {
              description: 'Status code to be used on redirect',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        uid: t.String({ description: 'The unique identifier of the alias' }),
        updatedAt: t.Optional(
          t.Number({
            examples: [1540095775941],
            description: 'The date when the alias was updated in milliseconds since the UNIX epoch',
          }),
        ),
      }),
    ),
    pagination: PaginationSchema,
  }),
  getAliasParams: t.Object({
    idOrAlias: t.String({
      examples: ['example.vercel.app'],
      description: 'The alias or alias ID to be retrieved',
    }),
  }),
  getAliasQuery: t.Object({
    from: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Get the alias only if it was created after the provided timestamp',
        deprecated: true,
      }),
    ),
    projectId: t.Optional(
      t.String({
        examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        description: 'Get the alias only if it is assigned to the provided project ID',
      }),
    ),
    since: t.Optional(
      t.Number({
        examples: [1540095775941],
        description: 'Get the alias only if it was created after this JavaScript timestamp',
      }),
    ),
    until: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Get the alias only if it was created before this JavaScript timestamp',
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  getAliasResponse200: t.Object({
    alias: t.String({
      examples: ['my-alias.vercel.app'],
      description: 'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
    }),
    created: t.Date({
      examples: ['2017-04-26T23:00:34.232Z'],
      description: 'The date when the alias was created',
    }),
    createdAt: t.Optional(
      t.Number({
        examples: [1540095775941],
        description: 'The date when the alias was created in milliseconds since the UNIX epoch',
      }),
    ),
    creator: t.Optional(
      t.Object(
        {
          email: t.String({
            examples: ['john-doe@gmail.com'],
            description: 'Email of the user who created the alias',
          }),
          uid: t.String({
            examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
            description: 'ID of the user who created the alias',
          }),
          username: t.String({
            examples: ['john-doe'],
            description: 'Username of the user who created the alias',
          }),
        },
        { description: 'Information of the user who created the alias' },
      ),
    ),
    deletedAt: t.Optional(
      t.Number({
        examples: [1540095775941],
        description: 'The date when the alias was deleted in milliseconds since the UNIX epoch',
      }),
    ),
    deployment: t.Optional(
      t.Object(
        {
          id: t.String({
            examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
            description: 'The deployment unique identifier',
          }),
          meta: t.Optional(t.String({ examples: [{}], description: 'The deployment metadata' })),
          url: t.String({
            examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
            description: 'The deployment unique URL',
          }),
        },
        { description: 'A map with the deployment ID, URL and metadata' },
      ),
    ),
    deploymentId: t.Union([
      t.String({
        examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'],
        description: 'The deployment ID',
      }),
      t.Null(),
    ]),
    projectId: t.Union([
      t.String({
        examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        description: 'The unique identifier of the project',
      }),
      t.Null(),
    ]),
    protectionBypass: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Construct a type with a set of properties K of type T',
      }),
    ),
    redirect: t.Optional(
      t.Union([
        t.String({
          description: 'Target destination domain for redirect when the alias is a redirect',
        }),
        t.Null(),
      ]),
    ),
    redirectStatusCode: t.Optional(
      t.Union([
        t.UnionEnum([301, 302, 307, 308], {
          description: 'Status code to be used on redirect',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    uid: t.String({ description: 'The unique identifier of the alias' }),
    updatedAt: t.Optional(
      t.Number({
        examples: [1540095775941],
        description: 'The date when the alias was updated in milliseconds since the UNIX epoch',
      }),
    ),
  }),
  createOrTransferDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createOrTransferDomainBody: t.Union([
    t.Object(
      {
        method: t.String({
          examples: ['move-in'],
          description: 'The domain operation to perform.',
        }),
        name: t.String({
          examples: ['example.com'],
          description: 'The domain name you want to add.',
        }),
        token: t.Optional(
          t.String({
            examples: ['fdhfr820ad#@FAdlj$$'],
            description: 'The move-in token from Move Requested email.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        authCode: t.Optional(
          t.String({
            examples: ['fdhfr820ad#@FAdlj$$'],
            description: 'The authorization code assigned to the domain.',
          }),
        ),
        expectedPrice: t.Optional(
          t.Number({
            examples: [8],
            description: 'The price you expect to be charged for the required 1 year renewal.',
          }),
        ),
        method: t.String({
          examples: ['transfer-in'],
          description: 'The domain operation to perform.',
        }),
        name: t.String({
          examples: ['example.com'],
          description: 'The domain name you want to add.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        cdnEnabled: t.Optional(
          t.Boolean({
            examples: [true],
            description: 'Whether the domain has the Vercel Edge Network enabled or not.',
          }),
        ),
        method: t.Optional(
          t.String({ examples: ['add'], description: 'The domain operation to perform.' }),
        ),
        name: t.String({
          examples: ['example.com'],
          description: 'The domain name you want to add.',
        }),
      },
      { additionalProperties: false },
    ),
  ]),
  createOrTransferDomainResponse200: t.Object({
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
  buyDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  buyDomainBody: t.Object(
    {
      expectedPrice: t.Optional(
        t.Number({
          examples: [10],
          description: 'The price you expect to be charged for the purchase.',
        }),
      ),
      name: t.String({ examples: ['example.com'], description: 'The domain name to purchase.' }),
      renew: t.Optional(
        t.Boolean({
          examples: [true],
          description: 'Indicates whether the domain should be automatically renewed.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  buyDomainResponse201: t.Object({
    domain: t.Object({
      created: t.Number(),
      ns: t.Array(t.String()),
      pending: t.Boolean(),
      uid: t.String(),
      verified: t.Boolean(),
    }),
  }),
  checkDomainPriceQuery: t.Object({
    name: t.String({
      examples: ['example.com'],
      description: 'The name of the domain for which the price needs to be checked.',
    }),
    type: t.Optional(
      t.UnionEnum(['new', 'renewal'], {
        examples: ['new'],
        description: 'In which status of the domain the price needs to be checked.',
        default: undefined,
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  checkDomainPriceResponse200: t.Object(
    {
      period: t.Number({
        examples: [1],
        description: 'The number of years the domain could be held before paying again.',
      }),
      price: t.Number({ examples: [20], description: 'The domain price in USD.' }),
    },
    { description: 'Successful response which returns the price of the domain and the period.' },
  ),
  checkDomainStatusQuery: t.Object({
    name: t.String({
      examples: ['example.com'],
      description: 'The name of the domain for which we would like to check the status.',
    }),
    teamId: t.Optional(t.String()),
  }),
  checkDomainStatusResponse200: t.Object({ available: t.Boolean() }),
  getRecordsParams: t.Object({ domain: t.String({ examples: ['example.com'] }) }),
  getRecordsQuery: t.Object({
    limit: t.Optional(
      t.String({
        examples: [20],
        description: 'Maximum number of records to list from a request.',
      }),
    ),
    since: t.Optional(
      t.String({
        examples: [1609499532000],
        description: 'Get records created after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.String({
        examples: [1612264332000],
        description: 'Get records created before this JavaScript timestamp.',
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  getRecordsResponse200: t.Union([
    t.String(),
    t.Object({
      records: t.Array(
        t.Object({
          created: t.Union([t.Number(), t.Null()]),
          createdAt: t.Union([t.Number(), t.Null()]),
          creator: t.String(),
          id: t.String(),
          mxPriority: t.Optional(t.Number()),
          name: t.String(),
          priority: t.Optional(t.Number()),
          slug: t.String(),
          type: t.UnionEnum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'], {
            default: undefined,
          }),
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
            created: t.Union([t.Number(), t.Null()]),
            createdAt: t.Union([t.Number(), t.Null()]),
            creator: t.String(),
            id: t.String(),
            mxPriority: t.Optional(t.Number()),
            name: t.String(),
            priority: t.Optional(t.Number()),
            slug: t.String(),
            type: t.UnionEnum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'], {
              default: undefined,
            }),
            updated: t.Union([t.Number(), t.Null()]),
            updatedAt: t.Union([t.Number(), t.Null()]),
            value: t.String(),
          }),
        ),
      },
      { description: 'Successful response retrieving a list of paginated DNS records.' },
    ),
  ]),
} as const

export type V4Model = { [k in keyof typeof V4Model]: UnwrapSchema<(typeof V4Model)[k]> }
