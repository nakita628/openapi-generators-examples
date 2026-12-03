import { t, type UnwrapSchema } from 'elysia'
import { FileTreeSchema, PaginationSchema } from '../../components/schemas'

export const V6Model = {
  getDeploymentsQuery: t.Object({
    app: t.Optional(t.String({ examples: ['docs'], description: 'Name of the deployment.' })),
    from: t.Optional(
      t.Number({
        examples: [1612948664566],
        description:
          'Gets the deployment created after this Date timestamp. (default: current time)',
        deprecated: true,
      }),
    ),
    limit: t.Optional(
      t.Number({
        examples: [10],
        description: 'Maximum number of deployments to list from a request.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'],
        description: 'Filter deployments from the given `projectId`.',
      }),
    ),
    target: t.Optional(
      t.UnionEnum(['production', 'preview'], {
        examples: ['production'],
        description: 'Filter deployments based on the environment.',
        default: undefined,
      }),
    ),
    to: t.Optional(
      t.Number({
        examples: [1612948664566],
        description:
          'Gets the deployment created before this Date timestamp. (default: current time)',
        deprecated: true,
      }),
    ),
    users: t.Optional(
      t.String({
        examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'],
        description: 'Filter out deployments based on users who have created the deployment.',
      }),
    ),
    since: t.Optional(
      t.Number({
        examples: [1540095775941],
        description: 'Get Deployments created after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.Number({
        examples: [1540095775951],
        description: 'Get Deployments created before this JavaScript timestamp.',
      }),
    ),
    state: t.Optional(
      t.String({
        examples: ['BUILDING,READY'],
        description:
          'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
      }),
    ),
    rollbackCandidate: t.Optional(
      t.Boolean({ description: 'Filter deployments based on their rollback candidacy' }),
    ),
    teamId: t.Optional(t.String()),
  }),
  getDeploymentsResponse200: t.Object({
    deployments: t.Array(
      t.Object({
        aliasAssigned: t.Optional(t.Union([t.Number(), t.Boolean()])),
        aliasError: t.Optional(
          t.Union([
            t.Object(
              { code: t.String(), message: t.String() },
              { description: 'An error object in case aliasing of the deployment failed.' },
            ),
            t.Null(),
          ]),
        ),
        buildingAt: t.Optional(
          t.Number({
            examples: [1609492210000],
            description: 'Timestamp of when the deployment started building at.',
          }),
        ),
        checksConclusion: t.Optional(
          t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], {
            description: 'Conclusion for checks',
            default: undefined,
          }),
        ),
        checksState: t.Optional(
          t.UnionEnum(['registered', 'running', 'completed'], {
            description: 'State of all registered checks',
            default: undefined,
          }),
        ),
        created: t.Number({
          examples: [1609492210000],
          description: 'Timestamp of when the deployment got created.',
        }),
        createdAt: t.Optional(
          t.Number({
            examples: [1609492210000],
            description: 'Timestamp of when the deployment got created.',
          }),
        ),
        creator: t.Object(
          {
            email: t.Optional(
              t.String({
                examples: ['example@example.com'],
                description: 'The email address of the user.',
              }),
            ),
            githubLogin: t.Optional(
              t.String({ examples: ['johndoe'], description: 'The GitHub login of the user.' }),
            ),
            gitlabLogin: t.Optional(
              t.String({ examples: ['johndoe'], description: 'The GitLab login of the user.' }),
            ),
            uid: t.String({
              examples: ['eLrCnEgbKhsHyfbiNR7E8496'],
              description: 'The unique identifier of the user.',
            }),
            username: t.Optional(
              t.String({ examples: ['johndoe'], description: 'The username of the user.' }),
            ),
          },
          { description: 'Metadata information of the user who created the deployment.' },
        ),
        inspectorUrl: t.Union([
          t.String({
            examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
            description: 'Vercel URL to inspect the deployment.',
          }),
          t.Null(),
        ]),
        isRollbackCandidate: t.Optional(
          t.Union([
            t.Boolean({ description: 'Deployment can be used for instant rollback' }),
            t.Null(),
          ]),
        ),
        meta: t.Optional(
          t.Record(
            t.String(),
            t.String({
              examples: [{ foo: 'bar' }],
              description: "An object containing the deployment's metadata",
            }),
            {
              examples: [{ foo: 'bar' }],
              description: "An object containing the deployment's metadata",
            },
          ),
        ),
        name: t.String({ examples: ['docs'], description: 'The name of the deployment.' }),
        ready: t.Optional(
          t.Number({
            examples: [1609492210000],
            description: 'Timestamp of when the deployment got ready.',
          }),
        ),
        source: t.Optional(
          t.UnionEnum(['cli', 'git', 'import', 'import/repo', 'clone/repo'], {
            examples: ['cli'],
            description: 'The source of the deployment.',
            default: undefined,
          }),
        ),
        state: t.Optional(
          t.UnionEnum(['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED'], {
            examples: ['READY'],
            description: 'In which state is the deployment.',
            default: undefined,
          }),
        ),
        target: t.Optional(
          t.Union([
            t.UnionEnum(['production', 'staging'], {
              examples: ['production'],
              description: 'On which environment has the deployment been deployed to.',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        type: t.Literal('LAMBDAS', {
          examples: ['LAMBDAS'],
          description: 'The type of the deployment.',
        }),
        uid: t.String({
          examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'],
          description: 'The unique identifier of the deployment.',
        }),
        url: t.String({
          examples: ['docs-9jaeg38me.vercel.app'],
          description: 'The URL of the deployment.',
        }),
      }),
    ),
    pagination: PaginationSchema,
  }),
  listDeploymentFilesParams: t.Object({
    id: t.String({ description: 'The unique deployment identifier' }),
  }),
  listDeploymentFilesQuery: t.Object({ teamId: t.Optional(t.String()) }),
  listDeploymentFilesResponse200: t.Array(FileTreeSchema),
  getDeploymentFileContentsParams: t.Object({
    id: t.String({ description: 'The unique deployment identifier' }),
    fileId: t.String({ description: 'The unique file identifier' }),
  }),
  getDeploymentFileContentsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  deleteDomainParams: t.Object({
    domain: t.String({ examples: ['example.com'], description: 'The name of the domain.' }),
  }),
  deleteDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  deleteDomainResponse200: t.Object({ uid: t.String() }),
  getDomainConfigParams: t.Object({
    domain: t.String({ examples: ['example.com'], description: 'The name of the domain.' }),
  }),
  getDomainConfigQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getDomainConfigResponse200: t.Object({
    acceptedChallenges: t.Optional(
      t.Array(
        t.UnionEnum(['dns-01', 'http-01'], {
          description: 'Which challenge types the domain can use for issuing certs.',
          default: undefined,
        }),
        { description: 'Which challenge types the domain can use for issuing certs.' },
      ),
    ),
    configuredBy: t.Optional(
      t.Union([
        t.UnionEnum(['CNAME', 'A', 'http'], {
          description:
            "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    misconfigured: t.Boolean({
      description:
        'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
    }),
  }),
} as const

export type V6Model = { [k in keyof typeof V6Model]: UnwrapSchema<(typeof V6Model)[k]> }
