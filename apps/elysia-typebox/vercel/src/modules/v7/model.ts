import { t, type UnwrapSchema } from 'elysia'
import { PaginationSchema } from '../../components/schemas'

export const V7Model = {
  createOrTransferDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createOrTransferDomainBody: t.Union([
    t.Object(
      {
        name: t.String({ example: 'example.com', description: 'The domain name you want to add.' }),
        cdnEnabled: t.Optional(
          t.Boolean({
            example: true,
            description: 'Whether the domain has the Vercel CDN enabled or not.',
          }),
        ),
        zone: t.Optional(
          t.Boolean({
            description:
              'Whether to create a DNS zone on Vercel. Set `true` if using Vercel nameservers.',
          }),
        ),
        method: t.Optional(
          t.String({ example: 'add', description: 'The domain operation to perform.' }),
        ),
      },
      { additionalProperties: false, description: 'add' },
    ),
    t.Object(
      {
        name: t.String({ example: 'example.com', description: 'The domain name you want to add.' }),
        method: t.String({ example: 'move-in', description: 'The domain operation to perform.' }),
        token: t.Optional(
          t.String({
            example: 'fdhfr820ad#@FAdlj$$',
            description: 'The move-in token from Move Requested email.',
          }),
        ),
      },
      { additionalProperties: false, description: 'move-in' },
    ),
  ]),
  createOrTransferDomainResponse200: t.Object({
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
  getDeploymentsQuery: t.Object({
    app: t.Optional(t.String({ example: 'docs', description: 'Name of the deployment.' })),
    from: t.Optional(
      t.Number({
        example: 1612948664566,
        description:
          'Gets the deployment created after this Date timestamp. (default: current time)',
        deprecated: true,
      }),
    ),
    limit: t.Optional(
      t.Number({
        example: 10,
        description: 'Maximum number of deployments to list from a request.',
      }),
    ),
    projectId: t.Optional(
      t.String({
        example: 'QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY',
        description: 'Filter deployments from the given ID or name.',
      }),
    ),
    projectIds: t.Optional(
      t.Array(t.String(), {
        minItems: 1,
        maxItems: 20,
        example: ['prj_123', 'prj_456'],
        description:
          'Filter deployments from the given project IDs. Cannot be used when projectId is specified.',
      }),
    ),
    target: t.Optional(
      t.String({
        example: 'production',
        description: 'Filter deployments based on the environment.',
      }),
    ),
    to: t.Optional(
      t.Number({
        example: 1612948664566,
        description:
          'Gets the deployment created before this Date timestamp. (default: current time)',
        deprecated: true,
      }),
    ),
    users: t.Optional(
      t.String({
        example: 'kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY',
        description: 'Filter out deployments based on users who have created the deployment.',
      }),
    ),
    since: t.Optional(
      t.Number({
        example: 1540095775941,
        description: 'Get Deployments created after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Get Deployments created before this JavaScript timestamp.',
      }),
    ),
    state: t.Optional(
      t.String({
        example: 'BUILDING,READY',
        description:
          'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`, `BLOCKED`)',
      }),
    ),
    rollbackCandidate: t.Optional(
      t.Boolean({ description: 'Filter deployments based on their rollback candidacy' }),
    ),
    branch: t.Optional(
      t.String({
        description:
          'Filter deployments by branch name. This filter matches `gitSource.ref`, `meta.githubCommitRef`, `meta.gitlabCommitRef`, `meta.bitbucketCommitRef`, `meta.cursorOriginCommitRef`, or `meta.gitCommitRef`.',
      }),
    ),
    sha: t.Optional(
      t.String({
        description:
          'Filter deployments by commit SHA. This filter matches `gitSource.sha`, `meta.githubCommitSha`, `meta.gitlabCommitSha`, `meta.bitbucketCommitSha`, `meta.cursorOriginCommitSha`, or `meta.gitCommitSha`.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDeploymentsResponse200: t.Object({
    deployments: t.Array(
      t.Object({
        aliasAssigned: t.Optional(
          t.Union([t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]), t.Null()]),
        ),
        aliasError: t.Optional(
          t.Union([
            t.Object(
              { code: t.String(), message: t.String() },
              { description: 'An error object in case aliasing of the deployment failed.' },
            ),
            t.Null(),
          ]),
        ),
        attribution: t.Optional(
          t.Object(
            {
              commitMeta: t.Optional(
                t.Object(
                  {
                    email: t.Optional(t.String({ description: 'Email from git commit author' })),
                    isVerified: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'Whether the commit was signed/verified (GitHub only, others return undefined)',
                      }),
                    ),
                    name: t.Optional(t.String({ description: 'Name from git commit author' })),
                  },
                  { description: 'Commit metadata from the git commit author' },
                ),
              ),
              gitUser: t.Optional(
                t.Object(
                  {
                    id: t.Union([t.String(), t.Number()]),
                    login: t.String({ description: 'Git provider username/login' }),
                    provider: t.Optional(
                      t.String({ description: 'The git provider (github, gitlab, bitbucket)' }),
                    ),
                    type: t.Optional(t.String({ description: 'User type' })),
                  },
                  {
                    description:
                      'Git provider user associated with the commit author email (only set if resolved)',
                  },
                ),
              ),
              vercelUser: t.Optional(
                t.Object(
                  {
                    id: t.String({ description: 'Vercel user ID' }),
                    teamRoles: t.Optional(
                      t.Array(t.String(), { description: 'Team roles at time of deployment' }),
                    ),
                    username: t.String({ description: 'Vercel username' }),
                  },
                  {
                    description:
                      'Vercel user linked to the git provider account (only set if resolved)',
                  },
                ),
              ),
            },
            { description: 'Commit attribution metadata' },
          ),
        ),
        buildingAt: t.Optional(
          t.Number({
            example: 1609492210000,
            description: 'Timestamp of when the deployment started building at.',
          }),
        ),
        checks: t.Optional(
          t.Object(
            {
              'deployment-alias': t.Object({
                completedAt: t.Optional(t.Number()),
                startedAt: t.Number(),
                state: t.UnionEnum(['failed', 'pending', 'succeeded'], { default: undefined }),
              }),
            },
            {
              description:
                'Detailed information about v2 deployment checks. Includes information about blocked workflows in the deployment lifecycle.',
            },
          ),
        ),
        checksConclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
            description: 'Conclusion for checks',
            default: undefined,
          }),
        ),
        checksState: t.Optional(
          t.UnionEnum(['completed', 'registered', 'running'], {
            description: 'State of all registered checks',
            default: undefined,
          }),
        ),
        connectBuildsEnabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description: 'The flag saying if Secure Compute network is used for builds',
          }),
        ),
        connectConfigurationId: t.Optional(
          t.String({ description: 'The ID of Secure Compute network used for this deployment' }),
        ),
        created: t.Number({
          example: 1609492210000,
          description: 'Timestamp of when the deployment got created.',
        }),
        createdAt: t.Number(),
        creator: t.Object(
          {
            email: t.Optional(
              t.String({
                example: 'example@example.com',
                description: 'The email address of the user.',
              }),
            ),
            githubLogin: t.Optional(
              t.String({ example: 'johndoe', description: 'The GitHub login of the user.' }),
            ),
            gitlabLogin: t.Optional(
              t.String({ example: 'johndoe', description: 'The GitLab login of the user.' }),
            ),
            type: t.Optional(
              t.UnionEnum(['app', 'integration', 'project', 'system', 'user'], {
                description:
                  'Principal type of the deployment creator. Defaults to `"user"` if absent (legacy deployments created before principal attribution was recorded).',
                default: undefined,
              }),
            ),
            uid: t.String({
              example: 'eLrCnEgbKhsHyfbiNR7E8496',
              description:
                'Stable creator id across principal types. This may be a user ID, an app ID, an integration configuration ID, or `system`.',
            }),
            username: t.Optional(
              t.String({ example: 'johndoe', description: 'The username of the user.' }),
            ),
          },
          { description: 'Metadata information of the deployment creator.' },
        ),
        customEnvironment: t.Optional(
          t.Object(
            { id: t.String(), slug: t.Optional(t.String()) },
            { description: 'The custom environment used for this deployment, if any' },
          ),
        ),
        defaultRoute: t.Optional(
          t.String({
            example: '/docs',
            description:
              'The default route that should be used for screenshots and links if configured with microfrontends.',
          }),
        ),
        deleted: t.Optional(
          t.Number({
            example: 1609492210000,
            description: 'Timestamp of when the deployment got deleted.',
          }),
        ),
        errorCode: t.Optional(
          t.String({
            example: 'BUILD_FAILED',
            description: 'Error code when the deployment is in an error state.',
          }),
        ),
        errorMessage: t.Optional(
          t.Union([
            t.String({
              example: 'The Deployment has been canceled because this project was not affected',
              description: 'Error message when the deployment is in an canceled or error state.',
            }),
            t.Null(),
          ]),
        ),
        expiration: t.Optional(
          t.Number({ description: 'The expiration configured by the project retention policy' }),
        ),
        inspectorUrl: t.Union([
          t.String({
            example: 'https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq',
            description: 'Vercel URL to inspect the deployment.',
          }),
          t.Null(),
        ]),
        isRollbackCandidate: t.Optional(
          t.Union([
            t.Union([t.Literal(false), t.Literal(true), t.Null()], {
              description: 'Deployment can be used for instant rollback',
            }),
            t.Null(),
          ]),
        ),
        manualProvisioning: t.Optional(
          t.Object({
            completedAt: t.Optional(
              t.Number({ description: 'Timestamp when manual provisioning completed' }),
            ),
            state: t.UnionEnum(['COMPLETE', 'PENDING', 'TIMEOUT'], {
              description: 'Current provisioning state',
              default: undefined,
            }),
          }),
        ),
        meta: t.Optional(
          t.Record(
            t.String(),
            t.String({ description: 'Metadata information from the Git provider.' }),
            { description: 'Metadata information from the Git provider.' },
          ),
        ),
        name: t.String({ example: 'docs', description: 'The name of the deployment.' }),
        oomReport: t.Optional(
          t.Literal('out-of-memory', {
            example: 'out-of-memory',
            description: 'Indicates if the deployment encountered an out-of-memory error.',
          }),
        ),
        passiveConnectConfigurationId: t.Optional(
          t.String({
            description:
              "The ID of Secure Compute network used for this deployment's passive functions",
          }),
        ),
        platform: t.Optional(
          t.Object(
            {
              creator: t.Object(
                {
                  avatar: t.Optional(
                    t.String({ description: "URL of the platform user's avatar image." }),
                  ),
                  name: t.String({ description: 'Display name of the platform user.' }),
                },
                { description: 'The user on the external platform who triggered the deployment.' },
              ),
              meta: t.Optional(
                t.Record(t.String(), t.String(), {
                  description: 'Arbitrary key-value metadata provided by the platform.',
                }),
              ),
              origin: t.Object(
                {
                  type: t.UnionEnum(['id', 'url'], {
                    description: 'Whether the value is an opaque identifier or a URL.',
                    default: undefined,
                  }),
                  value: t.String({
                    description: 'The identifier or URL pointing to the originating entity.',
                  }),
                },
                {
                  description:
                    'Reference back to the entity on the platform that initiated the deployment.',
                },
              ),
              source: t.Object(
                { name: t.String({ description: 'Display name of the platform.' }) },
                {
                  description:
                    'The external platform that created the deployment (e.g. its display name).',
                },
              ),
            },
            { description: 'Metadata about the source platform that triggered the deployment.' },
          ),
        ),
        prebuilt: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        projectId: t.String({ description: 'The project ID of the deployment' }),
        projectSettings: t.Optional(
          t.Object(
            {
              buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
              commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
              createdAt: t.Optional(t.Number()),
              customerSupportCodeVisibility: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)]),
              ),
              devCommand: t.Optional(t.Union([t.String(), t.Null()])),
              framework: t.Optional(
                t.Union([
                  t.Union([
                    t.Literal('actix-web'),
                    t.Literal('angular'),
                    t.Literal('ash'),
                    t.Literal('astro'),
                    t.Literal('axum'),
                    t.Literal('blitzjs'),
                    t.Literal('brunch'),
                    t.Literal('bun'),
                    t.Literal('container'),
                    t.Literal('create-react-app'),
                    t.Literal('django'),
                    t.Literal('docusaurus'),
                    t.Literal('docusaurus-2'),
                    t.Literal('dojo'),
                    t.Literal('eleventy'),
                    t.Literal('elysia'),
                    t.Literal('ember'),
                    t.Literal('eve'),
                    t.Literal('express'),
                    t.Literal('factory-eve'),
                    t.Literal('fastapi'),
                    t.Literal('fasthtml'),
                    t.Literal('fastify'),
                    t.Literal('flask'),
                    t.Literal('gatsby'),
                    t.Literal('go'),
                    t.Literal('gridsome'),
                    t.Literal('h3'),
                    t.Literal('hexo'),
                    t.Literal('hono'),
                    t.Literal('hugo'),
                    t.Literal('hydrogen'),
                    t.Literal('ionic-angular'),
                    t.Literal('ionic-react'),
                    t.Literal('jekyll'),
                    t.Literal('koa'),
                    t.Literal('mastra'),
                    t.Literal('middleman'),
                    t.Literal('nestjs'),
                    t.Literal('nextjs'),
                    t.Literal('nitro'),
                    t.Literal('node'),
                    t.Literal('nuxtjs'),
                    t.Literal('parcel'),
                    t.Literal('polymer'),
                    t.Literal('preact'),
                    t.Literal('python'),
                    t.Literal('react-router'),
                    t.Literal('redwoodjs'),
                    t.Literal('remix'),
                    t.Literal('ruby'),
                    t.Literal('rust'),
                    t.Literal('saber'),
                    t.Literal('sanity'),
                    t.Literal('sanity-v2'),
                    t.Literal('sapper'),
                    t.Literal('scully'),
                    t.Literal('services'),
                    t.Literal('solidstart'),
                    t.Literal('solidstart-1'),
                    t.Literal('stencil'),
                    t.Literal('storybook'),
                    t.Literal('svelte'),
                    t.Literal('sveltekit'),
                    t.Literal('sveltekit-1'),
                    t.Literal('tanstack-start'),
                    t.Literal('tanstack-start-lovable'),
                    t.Literal('umijs'),
                    t.Literal('vite'),
                    t.Literal('vitepress'),
                    t.Literal('vue'),
                    t.Literal('vuepress'),
                    t.Literal('xmcp'),
                    t.Literal('zola'),
                    t.Null(),
                  ]),
                  t.Null(),
                ]),
              ),
              gitComments: t.Optional(
                t.Object(
                  {
                    onCommit: t.Union([t.Literal(false), t.Literal(true)], {
                      description: 'Whether the Vercel bot should comment on commits',
                    }),
                    onPullRequest: t.Union([t.Literal(false), t.Literal(true)], {
                      description: 'Whether the Vercel bot should comment on PRs',
                    }),
                  },
                  { description: "Since June '23" },
                ),
              ),
              gitForkProtection: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              gitLFS: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              installCommand: t.Optional(t.Union([t.String(), t.Null()])),
              nodeVersion: t.Optional(
                t.UnionEnum(
                  [
                    '10.x',
                    '12.x',
                    '14.x',
                    '16.x',
                    '18.x',
                    '20.x',
                    '22.x',
                    '24.x',
                    '26.x',
                    '8.10.x',
                  ],
                  { default: undefined },
                ),
              ),
              outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
              rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
              skipGitConnectDuringLink: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              sourceFilesOutsideRootDirectory: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)]),
              ),
              speedInsights: t.Optional(
                t.Object({
                  canceledAt: t.Optional(t.Number()),
                  dataReceivedAt: t.Optional(
                    t.Number({
                      description:
                        'When the first free (not Speed Insights Plus) production data point was observed, in ms. Set once by subscriber-analytics-events; projects that already had data before this field shipped get it backfilled on their next batch, so it reads "first free data point observed", not necessarily "first ever".',
                    }),
                  ),
                  disabledAt: t.Optional(t.Number()),
                  enabledAt: t.Optional(t.Number()),
                  hasData: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  id: t.String(),
                  paidAt: t.Optional(t.Number()),
                }),
              ),
              vercelFlags: t.Optional(
                t.Object(
                  { enabledAt: t.Optional(t.Number()) },
                  {
                    description:
                      'Vercel Flags activation metadata copied from the project at deployment creation.',
                  },
                ),
              ),
              webAnalytics: t.Optional(
                t.Object({
                  canceledAt: t.Optional(t.Number()),
                  disabledAt: t.Optional(t.Number()),
                  enabledAt: t.Optional(t.Number()),
                  hasData: t.Optional(t.Literal(true)),
                  id: t.String(),
                }),
              ),
            },
            { description: 'The project settings which was used for this deployment' },
          ),
        ),
        proposedExpiration: t.Optional(
          t.Number({ description: 'The expiration proposed to replace the existing expiration' }),
        ),
        ready: t.Optional(
          t.Number({
            example: 1609492210000,
            description: 'Timestamp of when the deployment got ready.',
          }),
        ),
        readyState: t.UnionEnum(
          [
            'BLOCKED',
            'BUILDING',
            'CANCELED',
            'DELETED',
            'ERROR',
            'INITIALIZING',
            'QUEUED',
            'READY',
          ],
          {
            example: 'READY',
            description:
              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
            default: undefined,
          },
        ),
        readySubstate: t.Optional(
          t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], {
            description:
              'The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.',
            default: undefined,
          }),
        ),
        seatBlock: t.Optional(
          t.Object(
            {
              blockCode: t.UnionEnum(['COMMIT_AUTHOR_REQUIRED', 'TEAM_ACCESS_REQUIRED'], {
                description:
                  'The NSNB decision code for the seat block. TODO: We should consolidate block types.',
                default: undefined,
              }),
              gitProvider: t.Optional(
                t.UnionEnum(['bitbucket', 'github', 'gitlab'], {
                  description: 'The git provider type associated with gitUserId.',
                  default: undefined,
                }),
              ),
              gitUserId: t.Optional(t.Union([t.String(), t.Number()])),
              isVerified: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)], {
                  description:
                    'Determines if the user was verified during the block. In the git integration case, the commit sender was the author.',
                }),
              ),
              userId: t.Optional(t.String({ description: 'The blocked vercel user ID.' })),
            },
            { description: 'NSNB Blocked metadata' },
          ),
        ),
        softDeletedByRetention: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            example: true,
            description:
              'Optional flag to indicate if the deployment was soft deleted by retention policy.',
          }),
        ),
        source: t.Optional(
          t.UnionEnum(
            [
              'api-trigger-git-deploy',
              'cli',
              'clone/repo',
              'drop',
              'git',
              'git-deploy-hook',
              'import',
              'import/repo',
              'redeploy',
              'v0-web',
            ],
            { example: 'cli', description: 'The source of the deployment.', default: undefined },
          ),
        ),
        state: t.Optional(
          t.UnionEnum(
            [
              'BLOCKED',
              'BUILDING',
              'CANCELED',
              'DELETED',
              'ERROR',
              'INITIALIZING',
              'QUEUED',
              'READY',
            ],
            {
              example: 'READY',
              description: 'In which state is the deployment.',
              default: undefined,
            },
          ),
        ),
        target: t.Optional(
          t.Union([
            t.Union([t.Literal('production'), t.Literal('staging'), t.Null()], {
              example: 'production',
              description: 'On which environment has the deployment been deployed to.',
            }),
            t.Null(),
          ]),
        ),
        type: t.Literal('LAMBDAS', {
          example: 'LAMBDAS',
          description: 'The type of the deployment.',
        }),
        uid: t.String({
          example: 'dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa',
          description:
            'The deployment ID. `GET /v13/deployments/{idOrUrl}` and `POST /v13/deployments` return this value in the `id` field. Send this value where other deployment endpoints ask for a deployment ID.',
        }),
        undeleted: t.Optional(
          t.Number({
            example: 1609492210000,
            description: 'Timestamp of when the deployment was undeleted.',
          }),
        ),
        url: t.String({
          example: 'docs-9jaeg38me.vercel.app',
          description: 'The URL of the deployment.',
        }),
      }),
    ),
    pagination: PaginationSchema,
  }),
} as const

export type V7Model = { [k in keyof typeof V7Model]: UnwrapSchema<(typeof V7Model)[k]> }
