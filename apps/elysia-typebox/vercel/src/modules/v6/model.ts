import { t, type UnwrapSchema } from 'elysia'
import { AuthTokenSchema, FileTreeSchema, PaginationSchema } from '../../components/schemas'

export const V6Model = {
  getDomainConfigParams: t.Object({
    domain: t.String({ example: 'example.com', description: 'The name of the domain.' }),
  }),
  getDomainConfigQuery: t.Object({
    projectIdOrName: t.Optional(
      t.String({
        description:
          'The project id or name that will be associated with the domain. Use this when the domain is not yet associated with a project.',
      }),
    ),
    strict: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description:
          "When true, the response will only include the nameservers assigned directly to the specified domain. When false and there are no nameservers assigned directly to the specified domain, the response will include the nameservers of the domain's parent zone.",
        default: undefined,
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDomainConfigResponse200: t.Object({
    acceptedChallenges: t.Array(
      t.UnionEnum(['dns-01', 'http-01'], {
        description: 'Which challenge types the domain can use for issuing certs.',
        default: undefined,
      }),
      { description: 'Which challenge types the domain can use for issuing certs.' },
    ),
    configuredBy: t.Union([
      t.Union(
        [t.Literal('A'), t.Literal('CNAME'), t.Literal('dns-01'), t.Literal('http'), t.Null()],
        {
          description:
            "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `dns-01`: Domain is not resolving to Vercel but dns-01 challenge is enabled. - `null`: Domain is not resolving to Vercel.",
        },
      ),
      t.Null(),
    ]),
    recommendedCNAME: t.Array(
      t.Object(
        { rank: t.Number(), value: t.String() },
        { description: 'Recommended CNAMEs for the domain. rank=1 is the preferred value to use.' },
      ),
      { description: 'Recommended CNAMEs for the domain. rank=1 is the preferred value to use.' },
    ),
    recommendedIPv4: t.Array(
      t.Object(
        { rank: t.Number(), value: t.Array(t.String()) },
        {
          description:
            'Recommended IPv4s for the domain. rank=1 is the preferred value(s) to use. Only using 1 ip value is acceptable.',
        },
      ),
      {
        description:
          'Recommended IPv4s for the domain. rank=1 is the preferred value(s) to use. Only using 1 ip value is acceptable.',
      },
    ),
    misconfigured: t.Union([t.Literal(false), t.Literal(true)], {
      description:
        'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
    }),
  }),
  deleteDomainParams: t.Object({
    domain: t.String({ example: 'example.com', description: 'The name of the domain.' }),
  }),
  deleteDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteDomainResponse200: t.Object({ uid: t.String() }),
  listAuthTokensQuery: t.Object({
    kind: t.Optional(
      t.UnionEnum(['access-token', 'all', 'app', 'sign-in-session'], {
        description: 'Filter by token kind. Omit or use `all` to include every kind.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'all', 'expired', 'revoked'], {
        description: 'Filter by token status. Omit or use `all` to include every status.',
        default: undefined,
      }),
    ),
  }),
  listAuthTokensResponse200: t.Union([
    t.Object({
      pagination: t.Object({
        count: t.Number(),
        next: t.Union([t.String(), t.Null()]),
        prev: t.Union([t.String(), t.Null()]),
      }),
      tokens: t.Array(AuthTokenSchema),
    }),
    t.Object({ pagination: PaginationSchema, tokens: t.Array(AuthTokenSchema) }),
  ]),
  listDeploymentFilesParams: t.Object({
    id: t.String({ description: 'The unique deployment identifier' }),
  }),
  listDeploymentFilesQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listDeploymentFilesResponse200: t.Array(FileTreeSchema),
} as const

export type V6Model = { [k in keyof typeof V6Model]: UnwrapSchema<(typeof V6Model)[k]> }
