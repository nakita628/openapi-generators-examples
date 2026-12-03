import { t, type UnwrapSchema } from 'elysia'
import { ACLActionSchema, PaginationSchema } from '../../components/schemas'

export const V10Model = {
  getProjectsQuery: t.Object({
    from: t.Optional(
      t.String({
        description: 'Query only projects updated after the given timestamp or continuation token.',
      }),
    ),
    since: t.Optional(
      t.Number({
        example: 1540095775941,
        description: 'Query only projects updated after this JavaScript timestamp.',
      }),
    ),
    until: t.Optional(
      t.Number({
        example: 1540095775951,
        description: 'Query only projects updated before this JavaScript timestamp.',
      }),
    ),
    gitForkProtection: t.Optional(
      t.UnionEnum(['1', '0'], {
        example: '1',
        description:
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        default: undefined,
      }),
    ),
    limit: t.Optional(t.String({ description: 'Limit the number of projects returned' })),
    search: t.Optional(
      t.String({ maxLength: 100, description: 'Search projects by the name field' }),
    ),
    repo: t.Optional(
      t.String({ description: 'Filter results by repo. Also used for project count' }),
    ),
    repoId: t.Optional(t.String({ description: 'Filter results by Repository ID.' })),
    repoUrl: t.Optional(
      t.String({
        example: 'https://github.com/vercel/next.js',
        description: 'Filter results by Repository URL.',
      }),
    ),
    excludeRepos: t.Optional(
      t.String({ description: 'Filter results by excluding those projects that belong to a repo' }),
    ),
    edgeConfigId: t.Optional(
      t.String({ description: 'Filter results by connected Global Config ID' }),
    ),
    edgeConfigTokenId: t.Optional(
      t.String({ description: 'Filter results by connected Global Config Token ID' }),
    ),
    deprecated: t.Optional(t.Boolean()),
    elasticConcurrencyEnabled: t.Optional(
      t.UnionEnum(['1', '0'], {
        example: '1',
        description: 'Filter results by projects with elastic concurrency enabled',
        default: undefined,
      }),
    ),
    staticIpsEnabled: t.Optional(
      t.UnionEnum(['0', '1'], {
        example: '1',
        description: 'Filter results by projects with Static IPs enabled',
        default: undefined,
      }),
    ),
    buildMachineTypes: t.Optional(
      t.String({
        example: 'default,enhanced',
        description:
          'Filter results by effective build machine types. Accepts comma-separated values. Use \\"elastic\\" for projects with elastic selection and \\"default\\" for projects without a build machine type set.',
      }),
    ),
    buildQueueConfiguration: t.Optional(
      t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
        example: 'SKIP_NAMESPACE_QUEUE',
        description:
          'Filter results by build queue configuration. SKIP_NAMESPACE_QUEUE includes projects without a configuration set.',
        default: undefined,
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getProjectsResponse200: t.Union([
    t.Union([
      t.Array(
        t.Object({
          accountId: t.String(),
          alias: t.Array(
            t.Object({
              configuredBy: t.Optional(
                t.Union([
                  t.Union([
                    t.Literal('A'),
                    t.Literal('CNAME'),
                    t.Literal('dns-01'),
                    t.Literal('http'),
                    t.Null(),
                  ]),
                  t.Null(),
                ]),
              ),
              configuredChangedAt: t.Optional(t.Union([t.Number(), t.Null()])),
              createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
              deployment: t.Union([
                t.Object({
                  alias: t.Optional(t.Array(t.String())),
                  aliasAssigned: t.Optional(
                    t.Union([
                      t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                      t.Null(),
                    ]),
                  ),
                  aliasError: t.Optional(
                    t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                  ),
                  aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                  automaticAliases: t.Optional(t.Array(t.String())),
                  branchMatcher: t.Optional(
                    t.Object({
                      pattern: t.String({
                        description: 'The pattern to match against branch names',
                      }),
                      type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                        description: 'The type of matching to perform',
                        default: undefined,
                      }),
                    }),
                  ),
                  buildingAt: t.Optional(t.Number()),
                  builds: t.Optional(
                    t.Array(
                      t.Object({
                        dest: t.Optional(t.String()),
                        src: t.Optional(t.String()),
                        use: t.String(),
                      }),
                    ),
                  ),
                  checksConclusion: t.Optional(
                    t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                      default: undefined,
                    }),
                  ),
                  checksState: t.Optional(
                    t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                  ),
                  connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  connectConfigurationId: t.Optional(t.String()),
                  createdAt: t.Number(),
                  createdIn: t.String(),
                  creator: t.Union([
                    t.Object({
                      email: t.String(),
                      githubLogin: t.Optional(t.String()),
                      gitlabLogin: t.Optional(t.String()),
                      uid: t.String(),
                      username: t.String(),
                    }),
                    t.Null(),
                  ]),
                  deletedAt: t.Optional(t.Number()),
                  deploymentHostname: t.String(),
                  forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  id: t.String(),
                  meta: t.Optional(t.Record(t.String(), t.String())),
                  monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                  name: t.String(),
                  oidcTokenClaims: t.Optional(
                    t.Object({
                      aud: t.String(),
                      custom_environment_id: t.Optional(t.String()),
                      deployment_id: t.Optional(t.String()),
                      environment: t.String(),
                      iss: t.String(),
                      mfe_group_ids: t.Optional(t.Array(t.String())),
                      owner: t.String(),
                      owner_id: t.String(),
                      plan: t.Optional(t.String()),
                      project: t.String(),
                      project_id: t.String(),
                      scope: t.String(),
                      sub: t.String(),
                    }),
                  ),
                  plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                  previewCommentsEnabled: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      example: false,
                      description: 'Whether or not preview comments are enabled for the deployment',
                    }),
                  ),
                  private: t.Union([t.Literal(false), t.Literal(true)]),
                  readyAt: t.Optional(t.Number()),
                  readyState: t.UnionEnum(
                    ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
                    { default: undefined },
                  ),
                  readySubstate: t.Optional(
                    t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                  ),
                  requestedAt: t.Optional(t.Number()),
                  target: t.Optional(t.Union([t.String(), t.Null()])),
                  teamId: t.Optional(t.Union([t.String(), t.Null()])),
                  type: t.Literal('LAMBDAS'),
                  url: t.String(),
                  userId: t.Optional(
                    t.String({
                      description:
                        'Present for user creators; omitted for app/integration/system creators.',
                    }),
                  ),
                  withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                }),
                t.Null(),
              ]),
              domain: t.String(),
              environment: t.UnionEnum(['preview', 'production'], { default: undefined }),
              gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
              redirect: t.Optional(t.Union([t.String(), t.Null()])),
              redirectStatusCode: t.Optional(
                t.Union([
                  t.Union([
                    t.Literal(301),
                    t.Literal(302),
                    t.Literal(307),
                    t.Literal(308),
                    t.Null(),
                  ]),
                  t.Null(),
                ]),
              ),
              target: t.UnionEnum(['PREVIEW', 'PRODUCTION', 'STAGING'], { default: undefined }),
            }),
          ),
          analytics: t.Optional(
            t.Object({
              canceledAt: t.Optional(t.Union([t.Number(), t.Null()])),
              disabledAt: t.Number(),
              enabledAt: t.Number(),
              id: t.String(),
              paidAt: t.Optional(t.Number()),
              sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
              spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
            }),
          ),
          appliedCve55182Migration: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          autoAssignCustomDomains: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          autoAssignCustomDomainsUpdatedBy: t.Optional(t.String()),
          autoExposeSystemEnvs: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
          commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
          createdAt: t.Optional(t.Number()),
          creator: t.Optional(
            t.Union([
              t.Object({
                type: t.Literal('user'),
                via: t.Union([
                  t.Union([
                    t.Object(
                      {
                        app: t.Object({
                          clientId: t.Optional(
                            t.String({
                              description:
                                'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                            }),
                          ),
                          id: t.String({
                            description:
                              'The internal ID of the Vercel App backing this principal.',
                          }),
                        }),
                        type: t.Literal('app'),
                      },
                      {
                        description:
                          'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                      },
                    ),
                    t.Object(
                      {
                        integration: t.Object({
                          configurationId: t.String(),
                          integrationId: t.String(),
                        }),
                        type: t.Literal('integration'),
                      },
                      {
                        description:
                          'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                      },
                    ),
                  ]),
                  t.Null(),
                ]),
                user: t.Object({ id: t.String() }),
              }),
              t.Object({ project: t.Object({ id: t.String() }), type: t.Literal('project') }),
              t.Object({
                app: t.Object({
                  clientId: t.Optional(
                    t.String({
                      description:
                        'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                    }),
                  ),
                  id: t.String({
                    description: 'The internal ID of the Vercel App backing this principal.',
                  }),
                }),
                type: t.Literal('app'),
              }),
              t.Object({
                integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
                type: t.Literal('integration'),
              }),
              t.Object({ type: t.Literal('system') }),
            ]),
          ),
          customerSupportCodeVisibility: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          deploymentExpiration: t.Object(
            {
              deploymentsToKeep: t.Optional(
                t.Number({
                  description:
                    'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
                }),
              ),
              expirationDays: t.Optional(
                t.Number({
                  description:
                    'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
                }),
              ),
              expirationDaysCanceled: t.Optional(
                t.Number({
                  description: 'Number of days to keep canceled deployments before soft deletion.',
                }),
              ),
              expirationDaysErrored: t.Optional(
                t.Number({
                  description: 'Number of days to keep errored deployments before soft deletion.',
                }),
              ),
              expirationDaysProduction: t.Optional(
                t.Number({
                  description:
                    'Number of days to keep production deployments before soft deletion.',
                }),
              ),
            },
            {
              description:
                'Retention policies for deployments. These are enforced at the project level, but we also maintain an instance of this at the team level as a default policy that gets applied to new projects.',
            },
          ),
          devCommand: t.Optional(t.Union([t.String(), t.Null()])),
          directoryListing: t.Union([t.Literal(false), t.Literal(true)]),
          env: t.Optional(
            t.Array(
              t.Object({
                comment: t.Optional(t.String()),
                configurationId: t.Optional(t.Union([t.String(), t.Null()])),
                contentHint: t.Optional(
                  t.Union([
                    t.Union([
                      t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                      t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                      t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                      t.Object({
                        storeId: t.String(),
                        type: t.Literal('redis-rest-api-read-only-token'),
                      }),
                      t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                      t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                      t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
                      t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                      t.Object({
                        storeId: t.String(),
                        type: t.Literal('postgres-url-non-pooling'),
                      }),
                      t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                      t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                      t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                      t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                      t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                      t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                      t.Object({
                        integrationConfigurationId: t.String(),
                        integrationId: t.String(),
                        integrationProductId: t.String(),
                        storeId: t.String(),
                        type: t.Literal('integration-store-secret'),
                      }),
                      t.Object({
                        projectId: t.String(),
                        type: t.Literal('flags-connection-string'),
                      }),
                    ]),
                    t.Null(),
                  ]),
                ),
                createdAt: t.Optional(t.Number()),
                createdBy: t.Optional(t.Union([t.String(), t.Null()])),
                customEnvironmentIds: t.Optional(t.Array(t.String())),
                decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
                edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
                gitBranch: t.Optional(t.String()),
                id: t.Optional(t.String()),
                internalContentHint: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        encryptedValue: t.String({
                          description:
                            'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                        }),
                        type: t.Literal('flags-secret'),
                      },
                      {
                        description:
                          'Similar to `contentHints`, but should not be exposed to the user.',
                      },
                    ),
                    t.Null(),
                  ]),
                ),
                key: t.String(),
                legacyValue: t.Optional(
                  t.String({
                    description:
                      'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                  }),
                ),
                sunsetSecretId: t.Optional(
                  t.String({
                    description:
                      'This is used to identify variables that have been migrated from type secret to sensitive.',
                  }),
                ),
                target: t.Optional(
                  t.Union([
                    t.Array(
                      t.UnionEnum(
                        ['development', 'development', 'preview', 'preview', 'production'],
                        { default: undefined },
                      ),
                    ),
                    t.UnionEnum(
                      ['development', 'development', 'preview', 'preview', 'production'],
                      { default: undefined },
                    ),
                  ]),
                ),
                type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
                  default: undefined,
                }),
                updatedAt: t.Optional(t.Number()),
                updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
                value: t.String(),
                visibility: t.Optional(
                  t.UnionEnum(['config', 'secret'], {
                    description:
                      'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                    default: undefined,
                  }),
                ),
                vsmValue: t.Optional(t.String()),
              }),
            ),
          ),
          expiration: t.Optional(
            t.Union([
              t.Object({
                expiresAt: t.Number({
                  description: 'Unix ms timestamp when the project is scheduled to expire.',
                }),
              }),
              t.Object({
                lockedAt: t.Number({
                  description: 'Unix ms timestamp when the project was locked.',
                }),
                lockedBy: t.String({
                  description:
                    'ID of the user, app, or integration that locked the project, or `system`.',
                }),
              }),
            ]),
          ),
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
            t.Object({
              onCommit: t.Union([t.Literal(false), t.Literal(true)], {
                description: 'Whether the Vercel bot should comment on commits',
              }),
              onPullRequest: t.Union([t.Literal(false), t.Literal(true)], {
                description: 'Whether the Vercel bot should comment on PRs',
              }),
            }),
          ),
          gitForkProtection: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          gitProviderOptions: t.Optional(
            t.Object({
              consolidatedGitCommitStatus: t.Optional(
                t.Object(
                  {
                    enabled: t.Union([t.Literal(false), t.Literal(true)], {
                      description: 'Whether consolidated commit status is enabled.',
                    }),
                    propagateFailures: t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        'Whether to propagate individual deployment failures to the consolidated status.',
                    }),
                  },
                  {
                    description:
                      'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
                  },
                ),
              ),
              createDeployments: t.UnionEnum(['disabled', 'enabled'], {
                description:
                  'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
                default: undefined,
              }),
              disableRepositoryDispatchEvents: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)], {
                  description:
                    'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
                }),
              ),
              gitCommitStatus: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)], {
                  description:
                    'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
                }),
              ),
              requireVerifiedCommits: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)], {
                  description:
                    'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
                }),
              ),
            }),
          ),
          hasActiveBranches: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          id: t.String(),
          installCommand: t.Optional(t.Union([t.String(), t.Null()])),
          internalRoutes: t.Optional(
            t.Array(
              t.Union([
                t.Object({ expiry: t.Optional(t.Number()), src: t.String(), status: t.Number() }),
                t.Object({
                  has: t.Array(
                    t.Union([
                      t.Object({
                        key: t.Literal('x-vercel-ip-country'),
                        type: t.Literal('header'),
                        value: t.Object({ eq: t.String() }),
                      }),
                      t.Object({ type: t.Literal('host'), value: t.Object({ eq: t.String() }) }),
                    ]),
                  ),
                  mitigate: t.Object({ action: t.Literal('block_legal_cwc') }),
                  src: t.Optional(t.String()),
                }),
              ]),
            ),
          ),
          ipBuckets: t.Optional(
            t.Array(
              t.Object({
                bucket: t.String(),
                default: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                supportUntil: t.Optional(t.Number()),
              }),
            ),
          ),
          latestDeployments: t.Optional(
            t.Array(
              t.Object({
                alias: t.Optional(t.Array(t.String())),
                aliasAssigned: t.Optional(
                  t.Union([
                    t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                    t.Null(),
                  ]),
                ),
                aliasError: t.Optional(
                  t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                ),
                aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                automaticAliases: t.Optional(t.Array(t.String())),
                branchMatcher: t.Optional(
                  t.Object({
                    pattern: t.String({ description: 'The pattern to match against branch names' }),
                    type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                      description: 'The type of matching to perform',
                      default: undefined,
                    }),
                  }),
                ),
                buildingAt: t.Optional(t.Number()),
                builds: t.Optional(
                  t.Array(
                    t.Object({
                      dest: t.Optional(t.String()),
                      src: t.Optional(t.String()),
                      use: t.String(),
                    }),
                  ),
                ),
                checksConclusion: t.Optional(
                  t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                    default: undefined,
                  }),
                ),
                checksState: t.Optional(
                  t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                ),
                connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                connectConfigurationId: t.Optional(t.String()),
                createdAt: t.Number(),
                createdIn: t.String(),
                creator: t.Union([
                  t.Object({
                    email: t.String(),
                    githubLogin: t.Optional(t.String()),
                    gitlabLogin: t.Optional(t.String()),
                    uid: t.String(),
                    username: t.String(),
                  }),
                  t.Null(),
                ]),
                deletedAt: t.Optional(t.Number()),
                deploymentHostname: t.String(),
                forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                id: t.String(),
                meta: t.Optional(t.Record(t.String(), t.String())),
                monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                name: t.String(),
                oidcTokenClaims: t.Optional(
                  t.Object({
                    aud: t.String(),
                    custom_environment_id: t.Optional(t.String()),
                    deployment_id: t.Optional(t.String()),
                    environment: t.String(),
                    iss: t.String(),
                    mfe_group_ids: t.Optional(t.Array(t.String())),
                    owner: t.String(),
                    owner_id: t.String(),
                    plan: t.Optional(t.String()),
                    project: t.String(),
                    project_id: t.String(),
                    scope: t.String(),
                    sub: t.String(),
                  }),
                ),
                plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                previewCommentsEnabled: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    example: false,
                    description: 'Whether or not preview comments are enabled for the deployment',
                  }),
                ),
                private: t.Union([t.Literal(false), t.Literal(true)]),
                readyAt: t.Optional(t.Number()),
                readyState: t.UnionEnum(
                  ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
                  { default: undefined },
                ),
                readySubstate: t.Optional(
                  t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                ),
                requestedAt: t.Optional(t.Number()),
                target: t.Optional(t.Union([t.String(), t.Null()])),
                teamId: t.Optional(t.Union([t.String(), t.Null()])),
                type: t.Literal('LAMBDAS'),
                url: t.String(),
                userId: t.Optional(
                  t.String({
                    description:
                      'Present for user creators; omitted for app/integration/system creators.',
                  }),
                ),
                withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              }),
            ),
          ),
          link: t.Optional(
            t.Union([
              t.Object({
                createdAt: t.Optional(t.Number()),
                deployHooks: t.Array(
                  t.Object({
                    createdAt: t.Optional(t.Number()),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                    url: t.String(),
                  }),
                ),
                gitCredentialId: t.String(),
                org: t.String(),
                productionBranch: t.String(),
                repo: t.Optional(t.String()),
                repoId: t.Optional(t.Number()),
                repoOwnerId: t.Optional(
                  t.Number({
                    description:
                      'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                  }),
                ),
                sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                type: t.Literal('github'),
                updatedAt: t.Optional(t.Number()),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                deployHooks: t.Array(
                  t.Object({
                    createdAt: t.Optional(t.Number()),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                    url: t.String(),
                  }),
                ),
                gitCredentialId: t.String(),
                org: t.String(),
                productionBranch: t.String(),
                repo: t.Optional(t.String()),
                repoId: t.Optional(t.Number()),
                repoOwnerId: t.Optional(
                  t.Number({
                    description:
                      'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                  }),
                ),
                sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                type: t.Literal('github-limited'),
                updatedAt: t.Optional(t.Number()),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                deployHooks: t.Array(
                  t.Object({
                    createdAt: t.Optional(t.Number()),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                    url: t.String(),
                  }),
                ),
                gitCredentialId: t.String(),
                host: t.String(),
                org: t.String(),
                productionBranch: t.String(),
                repo: t.Optional(t.String()),
                repoId: t.Optional(t.Number()),
                repoOwnerId: t.Optional(
                  t.Number({
                    description:
                      'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                  }),
                ),
                sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                type: t.Literal('github-custom-host'),
                updatedAt: t.Optional(t.Number()),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                deployHooks: t.Array(
                  t.Object({
                    createdAt: t.Optional(t.Number()),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                    url: t.String(),
                  }),
                ),
                gitCredentialId: t.String(),
                productionBranch: t.String(),
                projectId: t.String(),
                projectName: t.String(),
                projectNamespace: t.String(),
                projectNameWithNamespace: t.String(),
                projectOwnerId: t.Optional(
                  t.Number({
                    description:
                      'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
                  }),
                ),
                projectUrl: t.String(),
                sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                type: t.Literal('gitlab'),
                updatedAt: t.Optional(t.Number()),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                deployHooks: t.Array(
                  t.Object({
                    createdAt: t.Optional(t.Number()),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                    url: t.String(),
                  }),
                ),
                gitCredentialId: t.String(),
                name: t.String(),
                owner: t.String(),
                productionBranch: t.String(),
                slug: t.String(),
                sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                type: t.Literal('bitbucket'),
                updatedAt: t.Optional(t.Number()),
                uuid: t.String(),
                workspaceUuid: t.String(),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                deployHooks: t.Array(
                  t.Object({
                    createdAt: t.Optional(t.Number()),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                    url: t.String(),
                  }),
                ),
                gitCredentialId: t.String(),
                org: t.String(),
                productionBranch: t.String(),
                repo: t.String(),
                repoId: t.String(),
                sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                type: t.Literal('vercel'),
                updatedAt: t.Optional(t.Number()),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                deployHooks: t.Array(
                  t.Object({
                    createdAt: t.Optional(t.Number()),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                    url: t.String(),
                  }),
                ),
                gitCredentialId: t.String(),
                org: t.String(),
                productionBranch: t.String(),
                repo: t.String(),
                repoId: t.String(),
                sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                type: t.Literal('v0'),
                updatedAt: t.Optional(t.Number()),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                deployHooks: t.Array(
                  t.Object({
                    createdAt: t.Optional(t.Number()),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                    url: t.String(),
                  }),
                ),
                gitCredentialId: t.String(),
                owner: t.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
                ownerId: t.String({ description: 'Origin namespace id (`ns_…`) of the owner.' }),
                productionBranch: t.String(),
                repo: t.String(),
                repoId: t.String({ description: 'Origin repository id.' }),
                sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                type: t.Literal('cursor-origin'),
                updatedAt: t.Optional(t.Number()),
              }),
            ]),
          ),
          live: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          name: t.String(),
          nodeVersion: t.UnionEnum(
            ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
            { default: undefined },
          ),
          oidcTokenConfig: t.Optional(
            t.Object({
              enabled: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Whether or not to generate OpenID Connect JSON Web Tokens.',
                }),
              ),
              issuerMode: t.Optional(
                t.UnionEnum(['global', 'team'], {
                  description:
                    '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
                  default: undefined,
                }),
              ),
            }),
          ),
          outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
          passport: t.Optional(
            t.Union([
              t.Object({
                connectorId: t.String(),
                deploymentType: t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              }),
              t.Null(),
            ]),
          ),
          passwordProtection: t.Optional(t.Union([t.Object({}), t.Null()])),
          paused: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          resourceConfig: t.Object(
            {
              buildMachineElasticLastUpdated: t.Optional(t.Number()),
              buildMachineElasticReason: t.Optional(
                t.UnionEnum(
                  [
                    'basic-floor',
                    'build-timeout-failure',
                    'enospc-failure',
                    'enterprise-floor',
                    'high-peak-disk',
                    'high-peak-memory',
                    'long-build-duration',
                    'oom-failure',
                    'short-build-duration',
                    'sustained-high-cpu',
                  ],
                  { default: undefined },
                ),
              ),
              buildMachineElasticTransition: t.Optional(
                t.Object({
                  algorithmVersion: t.String(),
                  at: t.Number(),
                  direction: t.UnionEnum(['downgrade', 'upgrade'], { default: undefined }),
                }),
              ),
              buildMachineSelection: t.Optional(
                t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
              ),
              buildQueue: t.Optional(
                t.Object({
                  configuration: t.Optional(
                    t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                      default: undefined,
                    }),
                  ),
                }),
              ),
              elasticBuildMachine: t.Optional(
                t.Union([
                  t.Object(
                    { cores: t.Literal(4), label: t.Literal('standard'), memory: t.Literal(8192) },
                    {
                      description:
                        'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                    },
                  ),
                  t.Object(
                    { cores: t.Literal(8), label: t.Literal('enhanced'), memory: t.Literal(16384) },
                    {
                      description:
                        'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                    },
                  ),
                  t.Object(
                    {
                      cores: t.Literal(14),
                      label: t.Literal('14cpu-28gb'),
                      memory: t.Literal(28672),
                    },
                    {
                      description:
                        'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                    },
                  ),
                  t.Object(
                    { cores: t.Literal(30), label: t.Literal('turbo'), memory: t.Literal(61440) },
                    {
                      description:
                        'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                    },
                  ),
                ]),
              ),
              elasticConcurrencyEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              enableFunctionsBeta: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              fluid: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              functionDefaultMemoryType: t.Optional(
                t.UnionEnum(['performance', 'performance_xl', 'standard', 'standard_legacy'], {
                  default: undefined,
                }),
              ),
              functionDefaultRegions: t.Array(t.String()),
              functionDefaultTimeout: t.Optional(t.Number()),
              functionZeroConfigFailover: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              isNSNBDisabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              buildMachineType: t.Optional(
                t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
                  default: undefined,
                }),
              ),
            },
            {
              description:
                'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
            },
          ),
          rollingRelease: t.Optional(
            t.Union([
              t.Object(
                {
                  canaryResponseHeader: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      example: false,
                      description:
                        'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
                    }),
                  ),
                  stages: t.Optional(
                    t.Union([
                      t.Array(
                        t.Object(
                          {
                            duration: t.Optional(
                              t.Number({
                                example: 600,
                                description:
                                  'Duration in minutes for automatic advancement to the next stage',
                              }),
                            ),
                            linearShift: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)], {
                                example: false,
                                description:
                                  'Whether to linearly shift traffic over the duration of this stage',
                              }),
                            ),
                            requireApproval: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)], {
                                example: false,
                                description:
                                  'Whether or not this stage requires manual approval to proceed',
                              }),
                            ),
                            targetPercentage: t.Number({
                              example: 25,
                              description:
                                'The percentage of traffic to serve to the canary deployment (0-100)',
                            }),
                          },
                          {
                            description:
                              'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                          },
                        ),
                        {
                          description:
                            'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  target: t.String({
                    example: 'production',
                    description:
                      'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
                  }),
                },
                {
                  description:
                    'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
                },
              ),
              t.Null(),
            ]),
          ),
          rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
          security: t.Optional(
            t.Object({
              attackModeActiveUntil: t.Optional(t.Union([t.Number(), t.Null()])),
              attackModeEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              attackModeUpdatedAt: t.Optional(t.Number()),
              botIdEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              firewallBypassIps: t.Optional(t.Array(t.String())),
              firewallConfigVersion: t.Optional(t.Number()),
              firewallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              firewallRoutes: t.Optional(
                t.Array(
                  t.Object({
                    dest: t.Optional(t.String()),
                    handle: t.Optional(t.UnionEnum(['finalize', 'init'], { default: undefined })),
                    has: t.Optional(
                      t.Array(
                        t.Object({
                          key: t.Optional(t.String()),
                          type: t.UnionEnum(
                            [
                              'cookie',
                              'domain_environment',
                              'environment',
                              'header',
                              'headers',
                              'host',
                              'initial_request_path',
                              'ip_address',
                              'method',
                              'path',
                              'protocol',
                              'query',
                              'region',
                              'scheme',
                              'trusted_source',
                            ],
                            { default: undefined },
                          ),
                          value: t.Optional(
                            t.Union([
                              t.String(),
                              t.Object({
                                eq: t.Optional(t.String()),
                                gt: t.Optional(t.Number()),
                                gte: t.Optional(t.Number()),
                                inc: t.Optional(t.Array(t.String())),
                                list: t.Optional(t.String()),
                                lt: t.Optional(t.Number()),
                                lte: t.Optional(t.Number()),
                                neq: t.Optional(t.String()),
                                ninc: t.Optional(t.Array(t.String())),
                                pre: t.Optional(t.String()),
                                re: t.Optional(t.String()),
                                suf: t.Optional(t.String()),
                              }),
                            ]),
                          ),
                        }),
                      ),
                    ),
                    missing: t.Optional(
                      t.Array(
                        t.Object({
                          key: t.Optional(t.String()),
                          type: t.UnionEnum(
                            [
                              'cookie',
                              'domain_environment',
                              'environment',
                              'header',
                              'headers',
                              'host',
                              'initial_request_path',
                              'ip_address',
                              'method',
                              'path',
                              'protocol',
                              'query',
                              'region',
                              'scheme',
                              'trusted_source',
                            ],
                            { default: undefined },
                          ),
                          value: t.Optional(
                            t.Union([
                              t.String(),
                              t.Object({
                                eq: t.Optional(t.String()),
                                gt: t.Optional(t.Number()),
                                gte: t.Optional(t.Number()),
                                inc: t.Optional(t.Array(t.String())),
                                list: t.Optional(t.String()),
                                lt: t.Optional(t.Number()),
                                lte: t.Optional(t.Number()),
                                neq: t.Optional(t.String()),
                                ninc: t.Optional(t.Array(t.String())),
                                pre: t.Optional(t.String()),
                                re: t.Optional(t.String()),
                                suf: t.Optional(t.String()),
                              }),
                            ]),
                          ),
                        }),
                      ),
                    ),
                    mitigate: t.Optional(
                      t.Object({
                        action: t.UnionEnum(
                          ['bypass', 'challenge', 'deny', 'log', 'rate_limit', 'redirect'],
                          { default: undefined },
                        ),
                        erl: t.Optional(
                          t.Object({
                            algo: t.UnionEnum(['fixed_window', 'token_bucket'], {
                              default: undefined,
                            }),
                            keys: t.Array(t.String()),
                            limit: t.Number(),
                            window: t.Number(),
                          }),
                        ),
                        log_headers: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
                        rule_id: t.String(),
                        ttl: t.Optional(t.Number()),
                      }),
                    ),
                    response_has: t.Optional(
                      t.Array(
                        t.Object({
                          key: t.Optional(t.String()),
                          type: t.UnionEnum(['response_header', 'response_status'], {
                            default: undefined,
                          }),
                          value: t.Optional(
                            t.Union([
                              t.String(),
                              t.Object({
                                eq: t.Optional(t.String()),
                                gt: t.Optional(t.Number()),
                                gte: t.Optional(t.Number()),
                                inc: t.Optional(t.Array(t.String())),
                                list: t.Optional(t.String()),
                                lt: t.Optional(t.Number()),
                                lte: t.Optional(t.Number()),
                                neq: t.Optional(t.String()),
                                ninc: t.Optional(t.Array(t.String())),
                                pre: t.Optional(t.String()),
                                re: t.Optional(t.String()),
                                suf: t.Optional(t.String()),
                              }),
                            ]),
                          ),
                        }),
                      ),
                    ),
                    response_missing: t.Optional(
                      t.Array(
                        t.Object({
                          key: t.Optional(t.String()),
                          type: t.UnionEnum(['response_header', 'response_status'], {
                            default: undefined,
                          }),
                          value: t.Optional(
                            t.Union([
                              t.String(),
                              t.Object({
                                eq: t.Optional(t.String()),
                                gt: t.Optional(t.Number()),
                                gte: t.Optional(t.Number()),
                                inc: t.Optional(t.Array(t.String())),
                                list: t.Optional(t.String()),
                                lt: t.Optional(t.Number()),
                                lte: t.Optional(t.Number()),
                                neq: t.Optional(t.String()),
                                ninc: t.Optional(t.Array(t.String())),
                                pre: t.Optional(t.String()),
                                re: t.Optional(t.String()),
                                suf: t.Optional(t.String()),
                              }),
                            ]),
                          ),
                        }),
                      ),
                    ),
                    src: t.Optional(
                      t.Union([
                        t.String(),
                        t.Object({
                          eq: t.Optional(t.String()),
                          gt: t.Optional(t.Number()),
                          gte: t.Optional(t.Number()),
                          inc: t.Optional(t.Array(t.String())),
                          list: t.Optional(t.String()),
                          lt: t.Optional(t.Number()),
                          lte: t.Optional(t.Number()),
                          neq: t.Optional(t.String()),
                          ninc: t.Optional(t.Array(t.String())),
                          pre: t.Optional(t.String()),
                          re: t.Optional(t.String()),
                          suf: t.Optional(t.String()),
                        }),
                      ]),
                    ),
                    status: t.Optional(t.Number()),
                    tierRequirement: t.Optional(t.Literal('priority')),
                    transforms: t.Optional(
                      t.Array(
                        t.Object({
                          args: t.String(),
                          op: t.Literal('append'),
                          target: t.Object({ key: t.String() }),
                          type: t.Literal('request.headers'),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              firewallSeawallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              firewallUpdatedAt: t.Optional(t.Number()),
              ja3Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              ja4Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              log_headers: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
              managedRules: t.Optional(
                t.Union([
                  t.Object({
                    ai_bots: t.Object({
                      action: t.Optional(
                        t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                      ),
                      active: t.Union([t.Literal(false), t.Literal(true)]),
                    }),
                    bot_filter: t.Object({
                      action: t.Optional(
                        t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                      ),
                      active: t.Union([t.Literal(false), t.Literal(true)]),
                    }),
                    owasp: t.Object({
                      action: t.Optional(
                        t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                      ),
                      active: t.Union([t.Literal(false), t.Literal(true)]),
                    }),
                    traffic_sources: t.Object({
                      action: t.Optional(
                        t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                      ),
                      active: t.Union([t.Literal(false), t.Literal(true)]),
                    }),
                    vercel_ruleset: t.Object({
                      action: t.Optional(
                        t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                      ),
                      active: t.Union([t.Literal(false), t.Literal(true)]),
                    }),
                  }),
                  t.Null(),
                ]),
              ),
              pageIntegrityEnabled: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)], {
                  description:
                    'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
                }),
              ),
              requestLogsKey: t.Optional(t.Array(t.String())),
              rulesets: t.Optional(
                t.Record(
                  t.String(),
                  t.Object({
                    action: t.UnionEnum(
                      ['allow', 'bypass', 'challenge', 'deny', 'log', 'rate_limit', 'redirect'],
                      { default: undefined },
                    ),
                    actionDuration: t.Optional(t.Union([t.String(), t.Null()])),
                    bypassSystem: t.Optional(
                      t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
                    ),
                    logHeaders: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
                    rateLimit: t.Optional(
                      t.Union([
                        t.Object({
                          action: t.Optional(
                            t.Union([
                              t.Union([
                                t.Literal('challenge'),
                                t.Literal('deny'),
                                t.Literal('log'),
                                t.Literal('rate_limit'),
                                t.Null(),
                              ]),
                              t.Null(),
                            ]),
                          ),
                          algo: t.UnionEnum(['fixed_window', 'token_bucket'], {
                            default: undefined,
                          }),
                          keys: t.Array(t.String()),
                          limit: t.Number(),
                          window: t.Number(),
                        }),
                        t.Null(),
                      ]),
                    ),
                    redirect: t.Optional(
                      t.Union([
                        t.Object({
                          location: t.String(),
                          permanent: t.Union([t.Literal(false), t.Literal(true)]),
                        }),
                        t.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
            }),
          ),
          serverlessFunctionRegion: t.String(),
          serverlessFunctionZeroConfigFailover: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)]),
          ),
          skipGitConnectDuringLink: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          sourceFilesOutsideRootDirectory: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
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
          ssoProtection: t.Optional(
            t.Union([
              t.Object({
                april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal('all'),
                      t.Literal('all_except_custom_domains'),
                      t.Literal('preview'),
                      t.Literal('prod_deployment_urls_and_all_previews'),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                cve55182MigrationAppliedFrom: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal('all'),
                      t.Literal('all_except_custom_domains'),
                      t.Literal('preview'),
                      t.Literal('prod_deployment_urls_and_all_previews'),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                deploymentType: t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              }),
              t.Null(),
            ]),
          ),
          targets: t.Optional(
            t.Record(
              t.String(),
              t.Union([
                t.Object({
                  alias: t.Optional(t.Array(t.String())),
                  aliasAssigned: t.Optional(
                    t.Union([
                      t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                      t.Null(),
                    ]),
                  ),
                  aliasError: t.Optional(
                    t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                  ),
                  aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                  automaticAliases: t.Optional(t.Array(t.String())),
                  branchMatcher: t.Optional(
                    t.Object({
                      pattern: t.String({
                        description: 'The pattern to match against branch names',
                      }),
                      type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                        description: 'The type of matching to perform',
                        default: undefined,
                      }),
                    }),
                  ),
                  buildingAt: t.Optional(t.Number()),
                  builds: t.Optional(
                    t.Array(
                      t.Object({
                        dest: t.Optional(t.String()),
                        src: t.Optional(t.String()),
                        use: t.String(),
                      }),
                    ),
                  ),
                  checksConclusion: t.Optional(
                    t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                      default: undefined,
                    }),
                  ),
                  checksState: t.Optional(
                    t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                  ),
                  connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  connectConfigurationId: t.Optional(t.String()),
                  createdAt: t.Number(),
                  createdIn: t.String(),
                  creator: t.Union([
                    t.Object({
                      email: t.String(),
                      githubLogin: t.Optional(t.String()),
                      gitlabLogin: t.Optional(t.String()),
                      uid: t.String(),
                      username: t.String(),
                    }),
                    t.Null(),
                  ]),
                  deletedAt: t.Optional(t.Number()),
                  deploymentHostname: t.String(),
                  forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  id: t.String(),
                  meta: t.Optional(t.Record(t.String(), t.String())),
                  monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                  name: t.String(),
                  oidcTokenClaims: t.Optional(
                    t.Object({
                      aud: t.String(),
                      custom_environment_id: t.Optional(t.String()),
                      deployment_id: t.Optional(t.String()),
                      environment: t.String(),
                      iss: t.String(),
                      mfe_group_ids: t.Optional(t.Array(t.String())),
                      owner: t.String(),
                      owner_id: t.String(),
                      plan: t.Optional(t.String()),
                      project: t.String(),
                      project_id: t.String(),
                      scope: t.String(),
                      sub: t.String(),
                    }),
                  ),
                  plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                  previewCommentsEnabled: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      example: false,
                      description: 'Whether or not preview comments are enabled for the deployment',
                    }),
                  ),
                  private: t.Union([t.Literal(false), t.Literal(true)]),
                  readyAt: t.Optional(t.Number()),
                  readyState: t.UnionEnum(
                    ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
                    { default: undefined },
                  ),
                  readySubstate: t.Optional(
                    t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                  ),
                  requestedAt: t.Optional(t.Number()),
                  target: t.Optional(t.Union([t.String(), t.Null()])),
                  teamId: t.Optional(t.Union([t.String(), t.Null()])),
                  type: t.Literal('LAMBDAS'),
                  url: t.String(),
                  userId: t.Optional(
                    t.String({
                      description:
                        'Present for user creators; omitted for app/integration/system creators.',
                    }),
                  ),
                  withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                }),
                t.Null(),
              ]),
            ),
          ),
          tier: t.Optional(t.UnionEnum(['critical', 'priority'], { default: undefined })),
          transferCompletedAt: t.Optional(t.Number()),
          transferredFromAccountId: t.Optional(t.String()),
          transferStartedAt: t.Optional(t.Number()),
          transferToAccountId: t.Optional(t.String()),
          trustedSources: t.Optional(
            t.Union([
              t.Object({
                enableVercelCiSameRepository: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
                  }),
                ),
                oidcProviders: t.Optional(
                  t.Record(
                    t.String(),
                    t.Array(
                      t.Object({
                        to: t.Union([
                          t.Object(
                            {
                              preset: t.Optional(t.Literal('all-custom')),
                              slugs: t.Array(t.String(), {
                                description:
                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                              }),
                            },
                            {
                              description:
                                'The target envs on the current project that may be accessed.',
                            },
                          ),
                          t.Object(
                            {
                              preset: t.Literal('all-custom'),
                              slugs: t.Optional(
                                t.Array(t.String(), {
                                  description:
                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                }),
                              ),
                            },
                            {
                              description:
                                'The target envs on the current project that may be accessed.',
                            },
                          ),
                        ]),
                        claims: t.Record(t.String(), t.Array(t.String())),
                        label: t.Optional(t.String()),
                      }),
                    ),
                  ),
                ),
                projects: t.Optional(
                  t.Record(
                    t.String(),
                    t.Object({
                      customAllow: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              from: t.Union([
                                t.Object(
                                  {
                                    preset: t.Optional(t.Literal('all-custom')),
                                    slugs: t.Array(t.String(), {
                                      description:
                                        'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                    }),
                                  },
                                  {
                                    description:
                                      'The source envs on the trusted project that are allowed to access `to`.',
                                  },
                                ),
                                t.Object(
                                  {
                                    preset: t.Literal('all-custom'),
                                    slugs: t.Optional(
                                      t.Array(t.String(), {
                                        description:
                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'The source envs on the trusted project that are allowed to access `to`.',
                                  },
                                ),
                              ]),
                              to: t.Union([
                                t.Object(
                                  {
                                    preset: t.Optional(t.Literal('all-custom')),
                                    slugs: t.Array(t.String(), {
                                      description:
                                        'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                    }),
                                  },
                                  {
                                    description:
                                      'The target envs on the current project that may be accessed.',
                                  },
                                ),
                                t.Object(
                                  {
                                    preset: t.Literal('all-custom'),
                                    slugs: t.Optional(
                                      t.Array(t.String(), {
                                        description:
                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'The target envs on the current project that may be accessed.',
                                  },
                                ),
                              ]),
                            },
                            {
                              description:
                                'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                            },
                          ),
                          {
                            description:
                              'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                          },
                        ),
                      ),
                      label: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
              t.Null(),
            ]),
          ),
          updatedAt: t.Optional(t.Number()),
          webAnalytics: t.Optional(
            t.Object({
              canceledAt: t.Optional(t.Number()),
              disabledAt: t.Optional(t.Number()),
              enabledAt: t.Optional(t.Number()),
              hasData: t.Optional(t.Literal(true)),
              id: t.String(),
            }),
          ),
        }),
      ),
      t.Object({
        pagination: t.Union([
          t.Object(
            {
              count: t.Number({ example: 20, description: 'Amount of items in the current page.' }),
              next: t.Union([
                t.String({
                  example: 'JBSWY3DPEHPK3PXP',
                  description:
                    'Continuation token that must be used to request the next page. Base32 encoded for safe URL transmission.',
                }),
                t.Null(),
              ]),
            },
            {
              description:
                "This object contains information related to the pagination of the current request using continuation tokens. Since CosmosDB doesn't support going to previous pages, only count and next are provided.",
            },
          ),
          PaginationSchema,
        ]),
        projects: t.Array(
          t.Object({
            accountId: t.String(),
            alias: t.Array(
              t.Object({
                configuredBy: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal('A'),
                      t.Literal('CNAME'),
                      t.Literal('dns-01'),
                      t.Literal('http'),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                configuredChangedAt: t.Optional(t.Union([t.Number(), t.Null()])),
                createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
                deployment: t.Union([
                  t.Object({
                    alias: t.Optional(t.Array(t.String())),
                    aliasAssigned: t.Optional(
                      t.Union([
                        t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                        t.Null(),
                      ]),
                    ),
                    aliasError: t.Optional(
                      t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                    ),
                    aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                    automaticAliases: t.Optional(t.Array(t.String())),
                    branchMatcher: t.Optional(
                      t.Object({
                        pattern: t.String({
                          description: 'The pattern to match against branch names',
                        }),
                        type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                          description: 'The type of matching to perform',
                          default: undefined,
                        }),
                      }),
                    ),
                    buildingAt: t.Optional(t.Number()),
                    builds: t.Optional(
                      t.Array(
                        t.Object({
                          dest: t.Optional(t.String()),
                          src: t.Optional(t.String()),
                          use: t.String(),
                        }),
                      ),
                    ),
                    checksConclusion: t.Optional(
                      t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                        default: undefined,
                      }),
                    ),
                    checksState: t.Optional(
                      t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                    ),
                    connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    connectConfigurationId: t.Optional(t.String()),
                    createdAt: t.Number(),
                    createdIn: t.String(),
                    creator: t.Union([
                      t.Object({
                        email: t.String(),
                        githubLogin: t.Optional(t.String()),
                        gitlabLogin: t.Optional(t.String()),
                        uid: t.String(),
                        username: t.String(),
                      }),
                      t.Null(),
                    ]),
                    deletedAt: t.Optional(t.Number()),
                    deploymentHostname: t.String(),
                    forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    id: t.String(),
                    meta: t.Optional(t.Record(t.String(), t.String())),
                    monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                    name: t.String(),
                    oidcTokenClaims: t.Optional(
                      t.Object({
                        aud: t.String(),
                        custom_environment_id: t.Optional(t.String()),
                        deployment_id: t.Optional(t.String()),
                        environment: t.String(),
                        iss: t.String(),
                        mfe_group_ids: t.Optional(t.Array(t.String())),
                        owner: t.String(),
                        owner_id: t.String(),
                        plan: t.Optional(t.String()),
                        project: t.String(),
                        project_id: t.String(),
                        scope: t.String(),
                        sub: t.String(),
                      }),
                    ),
                    plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                    previewCommentsEnabled: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        example: false,
                        description:
                          'Whether or not preview comments are enabled for the deployment',
                      }),
                    ),
                    private: t.Union([t.Literal(false), t.Literal(true)]),
                    readyAt: t.Optional(t.Number()),
                    readyState: t.UnionEnum(
                      [
                        'BLOCKED',
                        'BUILDING',
                        'CANCELED',
                        'ERROR',
                        'INITIALIZING',
                        'QUEUED',
                        'READY',
                      ],
                      { default: undefined },
                    ),
                    readySubstate: t.Optional(
                      t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                    ),
                    requestedAt: t.Optional(t.Number()),
                    target: t.Optional(t.Union([t.String(), t.Null()])),
                    teamId: t.Optional(t.Union([t.String(), t.Null()])),
                    type: t.Literal('LAMBDAS'),
                    url: t.String(),
                    userId: t.Optional(
                      t.String({
                        description:
                          'Present for user creators; omitted for app/integration/system creators.',
                      }),
                    ),
                    withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  }),
                  t.Null(),
                ]),
                domain: t.String(),
                environment: t.UnionEnum(['preview', 'production'], { default: undefined }),
                gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
                redirect: t.Optional(t.Union([t.String(), t.Null()])),
                redirectStatusCode: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal(301),
                      t.Literal(302),
                      t.Literal(307),
                      t.Literal(308),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                target: t.UnionEnum(['PREVIEW', 'PRODUCTION', 'STAGING'], { default: undefined }),
              }),
            ),
            analytics: t.Optional(
              t.Object({
                canceledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                disabledAt: t.Number(),
                enabledAt: t.Number(),
                id: t.String(),
                paidAt: t.Optional(t.Number()),
                sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
                spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
              }),
            ),
            appliedCve55182Migration: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            autoAssignCustomDomains: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            autoAssignCustomDomainsUpdatedBy: t.Optional(t.String()),
            autoExposeSystemEnvs: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
            commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
            createdAt: t.Optional(t.Number()),
            creator: t.Optional(
              t.Union([
                t.Object({
                  type: t.Literal('user'),
                  via: t.Union([
                    t.Union([
                      t.Object(
                        {
                          app: t.Object({
                            clientId: t.Optional(
                              t.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: t.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: t.Literal('app'),
                        },
                        {
                          description:
                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                        },
                      ),
                      t.Object(
                        {
                          integration: t.Object({
                            configurationId: t.String(),
                            integrationId: t.String(),
                          }),
                          type: t.Literal('integration'),
                        },
                        {
                          description:
                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                        },
                      ),
                    ]),
                    t.Null(),
                  ]),
                  user: t.Object({ id: t.String() }),
                }),
                t.Object({ project: t.Object({ id: t.String() }), type: t.Literal('project') }),
                t.Object({
                  app: t.Object({
                    clientId: t.Optional(
                      t.String({
                        description:
                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                      }),
                    ),
                    id: t.String({
                      description: 'The internal ID of the Vercel App backing this principal.',
                    }),
                  }),
                  type: t.Literal('app'),
                }),
                t.Object({
                  integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
                  type: t.Literal('integration'),
                }),
                t.Object({ type: t.Literal('system') }),
              ]),
            ),
            customerSupportCodeVisibility: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            deploymentExpiration: t.Object(
              {
                deploymentsToKeep: t.Optional(
                  t.Number({
                    description:
                      'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
                  }),
                ),
                expirationDays: t.Optional(
                  t.Number({
                    description:
                      'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
                  }),
                ),
                expirationDaysCanceled: t.Optional(
                  t.Number({
                    description:
                      'Number of days to keep canceled deployments before soft deletion.',
                  }),
                ),
                expirationDaysErrored: t.Optional(
                  t.Number({
                    description: 'Number of days to keep errored deployments before soft deletion.',
                  }),
                ),
                expirationDaysProduction: t.Optional(
                  t.Number({
                    description:
                      'Number of days to keep production deployments before soft deletion.',
                  }),
                ),
              },
              {
                description:
                  'Retention policies for deployments. These are enforced at the project level, but we also maintain an instance of this at the team level as a default policy that gets applied to new projects.',
              },
            ),
            devCommand: t.Optional(t.Union([t.String(), t.Null()])),
            directoryListing: t.Union([t.Literal(false), t.Literal(true)]),
            env: t.Optional(
              t.Array(
                t.Object({
                  comment: t.Optional(t.String()),
                  configurationId: t.Optional(t.Union([t.String(), t.Null()])),
                  contentHint: t.Optional(
                    t.Union([
                      t.Union([
                        t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                        t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                        t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                        t.Object({
                          storeId: t.String(),
                          type: t.Literal('redis-rest-api-read-only-token'),
                        }),
                        t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                        t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                        t.Object({
                          storeId: t.String(),
                          type: t.Literal('blob-webhook-public-key'),
                        }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                        t.Object({
                          storeId: t.String(),
                          type: t.Literal('postgres-url-non-pooling'),
                        }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                        t.Object({
                          integrationConfigurationId: t.String(),
                          integrationId: t.String(),
                          integrationProductId: t.String(),
                          storeId: t.String(),
                          type: t.Literal('integration-store-secret'),
                        }),
                        t.Object({
                          projectId: t.String(),
                          type: t.Literal('flags-connection-string'),
                        }),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  createdAt: t.Optional(t.Number()),
                  createdBy: t.Optional(t.Union([t.String(), t.Null()])),
                  customEnvironmentIds: t.Optional(t.Array(t.String())),
                  decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
                  edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
                  gitBranch: t.Optional(t.String()),
                  id: t.Optional(t.String()),
                  internalContentHint: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          encryptedValue: t.String({
                            description:
                              'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                          }),
                          type: t.Literal('flags-secret'),
                        },
                        {
                          description:
                            'Similar to `contentHints`, but should not be exposed to the user.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  key: t.String(),
                  legacyValue: t.Optional(
                    t.String({
                      description:
                        'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                    }),
                  ),
                  sunsetSecretId: t.Optional(
                    t.String({
                      description:
                        'This is used to identify variables that have been migrated from type secret to sensitive.',
                    }),
                  ),
                  target: t.Optional(
                    t.Union([
                      t.Array(
                        t.UnionEnum(
                          ['development', 'development', 'preview', 'preview', 'production'],
                          { default: undefined },
                        ),
                      ),
                      t.UnionEnum(
                        ['development', 'development', 'preview', 'preview', 'production'],
                        { default: undefined },
                      ),
                    ]),
                  ),
                  type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
                    default: undefined,
                  }),
                  updatedAt: t.Optional(t.Number()),
                  updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
                  value: t.String(),
                  visibility: t.Optional(
                    t.UnionEnum(['config', 'secret'], {
                      description:
                        'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                      default: undefined,
                    }),
                  ),
                  vsmValue: t.Optional(t.String()),
                }),
              ),
            ),
            expiration: t.Optional(
              t.Union([
                t.Object({
                  expiresAt: t.Number({
                    description: 'Unix ms timestamp when the project is scheduled to expire.',
                  }),
                }),
                t.Object({
                  lockedAt: t.Number({
                    description: 'Unix ms timestamp when the project was locked.',
                  }),
                  lockedBy: t.String({
                    description:
                      'ID of the user, app, or integration that locked the project, or `system`.',
                  }),
                }),
              ]),
            ),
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
              t.Object({
                onCommit: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Whether the Vercel bot should comment on commits',
                }),
                onPullRequest: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Whether the Vercel bot should comment on PRs',
                }),
              }),
            ),
            gitForkProtection: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            gitProviderOptions: t.Optional(
              t.Object({
                consolidatedGitCommitStatus: t.Optional(
                  t.Object(
                    {
                      enabled: t.Union([t.Literal(false), t.Literal(true)], {
                        description: 'Whether consolidated commit status is enabled.',
                      }),
                      propagateFailures: t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'Whether to propagate individual deployment failures to the consolidated status.',
                      }),
                    },
                    {
                      description:
                        'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
                    },
                  ),
                ),
                createDeployments: t.UnionEnum(['disabled', 'enabled'], {
                  description:
                    'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
                  default: undefined,
                }),
                disableRepositoryDispatchEvents: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
                  }),
                ),
                gitCommitStatus: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
                  }),
                ),
                requireVerifiedCommits: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
                  }),
                ),
              }),
            ),
            hasActiveBranches: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            id: t.String(),
            installCommand: t.Optional(t.Union([t.String(), t.Null()])),
            internalRoutes: t.Optional(
              t.Array(
                t.Union([
                  t.Object({ expiry: t.Optional(t.Number()), src: t.String(), status: t.Number() }),
                  t.Object({
                    has: t.Array(
                      t.Union([
                        t.Object({
                          key: t.Literal('x-vercel-ip-country'),
                          type: t.Literal('header'),
                          value: t.Object({ eq: t.String() }),
                        }),
                        t.Object({ type: t.Literal('host'), value: t.Object({ eq: t.String() }) }),
                      ]),
                    ),
                    mitigate: t.Object({ action: t.Literal('block_legal_cwc') }),
                    src: t.Optional(t.String()),
                  }),
                ]),
              ),
            ),
            ipBuckets: t.Optional(
              t.Array(
                t.Object({
                  bucket: t.String(),
                  default: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  supportUntil: t.Optional(t.Number()),
                }),
              ),
            ),
            latestDeployments: t.Optional(
              t.Array(
                t.Object({
                  alias: t.Optional(t.Array(t.String())),
                  aliasAssigned: t.Optional(
                    t.Union([
                      t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                      t.Null(),
                    ]),
                  ),
                  aliasError: t.Optional(
                    t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                  ),
                  aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                  automaticAliases: t.Optional(t.Array(t.String())),
                  branchMatcher: t.Optional(
                    t.Object({
                      pattern: t.String({
                        description: 'The pattern to match against branch names',
                      }),
                      type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                        description: 'The type of matching to perform',
                        default: undefined,
                      }),
                    }),
                  ),
                  buildingAt: t.Optional(t.Number()),
                  builds: t.Optional(
                    t.Array(
                      t.Object({
                        dest: t.Optional(t.String()),
                        src: t.Optional(t.String()),
                        use: t.String(),
                      }),
                    ),
                  ),
                  checksConclusion: t.Optional(
                    t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                      default: undefined,
                    }),
                  ),
                  checksState: t.Optional(
                    t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                  ),
                  connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  connectConfigurationId: t.Optional(t.String()),
                  createdAt: t.Number(),
                  createdIn: t.String(),
                  creator: t.Union([
                    t.Object({
                      email: t.String(),
                      githubLogin: t.Optional(t.String()),
                      gitlabLogin: t.Optional(t.String()),
                      uid: t.String(),
                      username: t.String(),
                    }),
                    t.Null(),
                  ]),
                  deletedAt: t.Optional(t.Number()),
                  deploymentHostname: t.String(),
                  forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  id: t.String(),
                  meta: t.Optional(t.Record(t.String(), t.String())),
                  monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                  name: t.String(),
                  oidcTokenClaims: t.Optional(
                    t.Object({
                      aud: t.String(),
                      custom_environment_id: t.Optional(t.String()),
                      deployment_id: t.Optional(t.String()),
                      environment: t.String(),
                      iss: t.String(),
                      mfe_group_ids: t.Optional(t.Array(t.String())),
                      owner: t.String(),
                      owner_id: t.String(),
                      plan: t.Optional(t.String()),
                      project: t.String(),
                      project_id: t.String(),
                      scope: t.String(),
                      sub: t.String(),
                    }),
                  ),
                  plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                  previewCommentsEnabled: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      example: false,
                      description: 'Whether or not preview comments are enabled for the deployment',
                    }),
                  ),
                  private: t.Union([t.Literal(false), t.Literal(true)]),
                  readyAt: t.Optional(t.Number()),
                  readyState: t.UnionEnum(
                    ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
                    { default: undefined },
                  ),
                  readySubstate: t.Optional(
                    t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                  ),
                  requestedAt: t.Optional(t.Number()),
                  target: t.Optional(t.Union([t.String(), t.Null()])),
                  teamId: t.Optional(t.Union([t.String(), t.Null()])),
                  type: t.Literal('LAMBDAS'),
                  url: t.String(),
                  userId: t.Optional(
                    t.String({
                      description:
                        'Present for user creators; omitted for app/integration/system creators.',
                    }),
                  ),
                  withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                }),
              ),
            ),
            link: t.Optional(
              t.Union([
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.Optional(t.String()),
                  repoId: t.Optional(t.Number()),
                  repoOwnerId: t.Optional(
                    t.Number({
                      description:
                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                    }),
                  ),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('github'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.Optional(t.String()),
                  repoId: t.Optional(t.Number()),
                  repoOwnerId: t.Optional(
                    t.Number({
                      description:
                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                    }),
                  ),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('github-limited'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  host: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.Optional(t.String()),
                  repoId: t.Optional(t.Number()),
                  repoOwnerId: t.Optional(
                    t.Number({
                      description:
                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                    }),
                  ),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('github-custom-host'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  productionBranch: t.String(),
                  projectId: t.String(),
                  projectName: t.String(),
                  projectNamespace: t.String(),
                  projectNameWithNamespace: t.String(),
                  projectOwnerId: t.Optional(
                    t.Number({
                      description:
                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
                    }),
                  ),
                  projectUrl: t.String(),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('gitlab'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  name: t.String(),
                  owner: t.String(),
                  productionBranch: t.String(),
                  slug: t.String(),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('bitbucket'),
                  updatedAt: t.Optional(t.Number()),
                  uuid: t.String(),
                  workspaceUuid: t.String(),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.String(),
                  repoId: t.String(),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('vercel'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.String(),
                  repoId: t.String(),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('v0'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  owner: t.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
                  ownerId: t.String({ description: 'Origin namespace id (`ns_…`) of the owner.' }),
                  productionBranch: t.String(),
                  repo: t.String(),
                  repoId: t.String({ description: 'Origin repository id.' }),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('cursor-origin'),
                  updatedAt: t.Optional(t.Number()),
                }),
              ]),
            ),
            live: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            name: t.String(),
            nodeVersion: t.UnionEnum(
              ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
              { default: undefined },
            ),
            oidcTokenConfig: t.Optional(
              t.Object({
                enabled: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Whether or not to generate OpenID Connect JSON Web Tokens.',
                  }),
                ),
                issuerMode: t.Optional(
                  t.UnionEnum(['global', 'team'], {
                    description:
                      '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
                    default: undefined,
                  }),
                ),
              }),
            ),
            outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
            passport: t.Optional(
              t.Union([
                t.Object({
                  connectorId: t.String(),
                  deploymentType: t.UnionEnum(
                    [
                      'all',
                      'all_except_custom_domains',
                      'preview',
                      'prod_deployment_urls_and_all_previews',
                    ],
                    { default: undefined },
                  ),
                }),
                t.Null(),
              ]),
            ),
            passwordProtection: t.Optional(t.Union([t.Object({}), t.Null()])),
            paused: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            resourceConfig: t.Object(
              {
                buildMachineElasticLastUpdated: t.Optional(t.Number()),
                buildMachineElasticReason: t.Optional(
                  t.UnionEnum(
                    [
                      'basic-floor',
                      'build-timeout-failure',
                      'enospc-failure',
                      'enterprise-floor',
                      'high-peak-disk',
                      'high-peak-memory',
                      'long-build-duration',
                      'oom-failure',
                      'short-build-duration',
                      'sustained-high-cpu',
                    ],
                    { default: undefined },
                  ),
                ),
                buildMachineElasticTransition: t.Optional(
                  t.Object({
                    algorithmVersion: t.String(),
                    at: t.Number(),
                    direction: t.UnionEnum(['downgrade', 'upgrade'], { default: undefined }),
                  }),
                ),
                buildMachineSelection: t.Optional(
                  t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
                ),
                buildQueue: t.Optional(
                  t.Object({
                    configuration: t.Optional(
                      t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                        default: undefined,
                      }),
                    ),
                  }),
                ),
                elasticBuildMachine: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        cores: t.Literal(4),
                        label: t.Literal('standard'),
                        memory: t.Literal(8192),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      {
                        cores: t.Literal(8),
                        label: t.Literal('enhanced'),
                        memory: t.Literal(16384),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      {
                        cores: t.Literal(14),
                        label: t.Literal('14cpu-28gb'),
                        memory: t.Literal(28672),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      { cores: t.Literal(30), label: t.Literal('turbo'), memory: t.Literal(61440) },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                  ]),
                ),
                elasticConcurrencyEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                enableFunctionsBeta: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                fluid: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                functionDefaultMemoryType: t.Optional(
                  t.UnionEnum(['performance', 'performance_xl', 'standard', 'standard_legacy'], {
                    default: undefined,
                  }),
                ),
                functionDefaultRegions: t.Array(t.String()),
                functionDefaultTimeout: t.Optional(t.Number()),
                functionZeroConfigFailover: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)]),
                ),
                isNSNBDisabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                buildMachineType: t.Optional(
                  t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
              },
            ),
            rollingRelease: t.Optional(
              t.Union([
                t.Object(
                  {
                    canaryResponseHeader: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        example: false,
                        description:
                          'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
                      }),
                    ),
                    stages: t.Optional(
                      t.Union([
                        t.Array(
                          t.Object(
                            {
                              duration: t.Optional(
                                t.Number({
                                  example: 600,
                                  description:
                                    'Duration in minutes for automatic advancement to the next stage',
                                }),
                              ),
                              linearShift: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)], {
                                  example: false,
                                  description:
                                    'Whether to linearly shift traffic over the duration of this stage',
                                }),
                              ),
                              requireApproval: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)], {
                                  example: false,
                                  description:
                                    'Whether or not this stage requires manual approval to proceed',
                                }),
                              ),
                              targetPercentage: t.Number({
                                example: 25,
                                description:
                                  'The percentage of traffic to serve to the canary deployment (0-100)',
                              }),
                            },
                            {
                              description:
                                'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                            },
                          ),
                          {
                            description:
                              'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                          },
                        ),
                        t.Null(),
                      ]),
                    ),
                    target: t.String({
                      example: 'production',
                      description:
                        'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
                    }),
                  },
                  {
                    description:
                      'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
                  },
                ),
                t.Null(),
              ]),
            ),
            rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
            security: t.Optional(
              t.Object({
                attackModeActiveUntil: t.Optional(t.Union([t.Number(), t.Null()])),
                attackModeEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                attackModeUpdatedAt: t.Optional(t.Number()),
                botIdEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                firewallBypassIps: t.Optional(t.Array(t.String())),
                firewallConfigVersion: t.Optional(t.Number()),
                firewallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                firewallRoutes: t.Optional(
                  t.Array(
                    t.Object({
                      dest: t.Optional(t.String()),
                      handle: t.Optional(t.UnionEnum(['finalize', 'init'], { default: undefined })),
                      has: t.Optional(
                        t.Array(
                          t.Object({
                            key: t.Optional(t.String()),
                            type: t.UnionEnum(
                              [
                                'cookie',
                                'domain_environment',
                                'environment',
                                'header',
                                'headers',
                                'host',
                                'initial_request_path',
                                'ip_address',
                                'method',
                                'path',
                                'protocol',
                                'query',
                                'region',
                                'scheme',
                                'trusted_source',
                              ],
                              { default: undefined },
                            ),
                            value: t.Optional(
                              t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.String()),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  list: t.Optional(t.String()),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            ),
                          }),
                        ),
                      ),
                      missing: t.Optional(
                        t.Array(
                          t.Object({
                            key: t.Optional(t.String()),
                            type: t.UnionEnum(
                              [
                                'cookie',
                                'domain_environment',
                                'environment',
                                'header',
                                'headers',
                                'host',
                                'initial_request_path',
                                'ip_address',
                                'method',
                                'path',
                                'protocol',
                                'query',
                                'region',
                                'scheme',
                                'trusted_source',
                              ],
                              { default: undefined },
                            ),
                            value: t.Optional(
                              t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.String()),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  list: t.Optional(t.String()),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            ),
                          }),
                        ),
                      ),
                      mitigate: t.Optional(
                        t.Object({
                          action: t.UnionEnum(
                            ['bypass', 'challenge', 'deny', 'log', 'rate_limit', 'redirect'],
                            { default: undefined },
                          ),
                          erl: t.Optional(
                            t.Object({
                              algo: t.UnionEnum(['fixed_window', 'token_bucket'], {
                                default: undefined,
                              }),
                              keys: t.Array(t.String()),
                              limit: t.Number(),
                              window: t.Number(),
                            }),
                          ),
                          log_headers: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
                          rule_id: t.String(),
                          ttl: t.Optional(t.Number()),
                        }),
                      ),
                      response_has: t.Optional(
                        t.Array(
                          t.Object({
                            key: t.Optional(t.String()),
                            type: t.UnionEnum(['response_header', 'response_status'], {
                              default: undefined,
                            }),
                            value: t.Optional(
                              t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.String()),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  list: t.Optional(t.String()),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            ),
                          }),
                        ),
                      ),
                      response_missing: t.Optional(
                        t.Array(
                          t.Object({
                            key: t.Optional(t.String()),
                            type: t.UnionEnum(['response_header', 'response_status'], {
                              default: undefined,
                            }),
                            value: t.Optional(
                              t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.String()),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  list: t.Optional(t.String()),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            ),
                          }),
                        ),
                      ),
                      src: t.Optional(
                        t.Union([
                          t.String(),
                          t.Object({
                            eq: t.Optional(t.String()),
                            gt: t.Optional(t.Number()),
                            gte: t.Optional(t.Number()),
                            inc: t.Optional(t.Array(t.String())),
                            list: t.Optional(t.String()),
                            lt: t.Optional(t.Number()),
                            lte: t.Optional(t.Number()),
                            neq: t.Optional(t.String()),
                            ninc: t.Optional(t.Array(t.String())),
                            pre: t.Optional(t.String()),
                            re: t.Optional(t.String()),
                            suf: t.Optional(t.String()),
                          }),
                        ]),
                      ),
                      status: t.Optional(t.Number()),
                      tierRequirement: t.Optional(t.Literal('priority')),
                      transforms: t.Optional(
                        t.Array(
                          t.Object({
                            args: t.String(),
                            op: t.Literal('append'),
                            target: t.Object({ key: t.String() }),
                            type: t.Literal('request.headers'),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                firewallSeawallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                firewallUpdatedAt: t.Optional(t.Number()),
                ja3Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                ja4Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                log_headers: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
                managedRules: t.Optional(
                  t.Union([
                    t.Object({
                      ai_bots: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                      bot_filter: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                      owasp: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                      traffic_sources: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                      vercel_ruleset: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                    }),
                    t.Null(),
                  ]),
                ),
                pageIntegrityEnabled: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
                  }),
                ),
                requestLogsKey: t.Optional(t.Array(t.String())),
                rulesets: t.Optional(
                  t.Record(
                    t.String(),
                    t.Object({
                      action: t.UnionEnum(
                        ['allow', 'bypass', 'challenge', 'deny', 'log', 'rate_limit', 'redirect'],
                        { default: undefined },
                      ),
                      actionDuration: t.Optional(t.Union([t.String(), t.Null()])),
                      bypassSystem: t.Optional(
                        t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
                      ),
                      logHeaders: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
                      rateLimit: t.Optional(
                        t.Union([
                          t.Object({
                            action: t.Optional(
                              t.Union([
                                t.Union([
                                  t.Literal('challenge'),
                                  t.Literal('deny'),
                                  t.Literal('log'),
                                  t.Literal('rate_limit'),
                                  t.Null(),
                                ]),
                                t.Null(),
                              ]),
                            ),
                            algo: t.UnionEnum(['fixed_window', 'token_bucket'], {
                              default: undefined,
                            }),
                            keys: t.Array(t.String()),
                            limit: t.Number(),
                            window: t.Number(),
                          }),
                          t.Null(),
                        ]),
                      ),
                      redirect: t.Optional(
                        t.Union([
                          t.Object({
                            location: t.String(),
                            permanent: t.Union([t.Literal(false), t.Literal(true)]),
                          }),
                          t.Null(),
                        ]),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            serverlessFunctionRegion: t.String(),
            serverlessFunctionZeroConfigFailover: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)]),
            ),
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
            ssoProtection: t.Optional(
              t.Union([
                t.Object({
                  april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
                    t.Union([
                      t.Union([
                        t.Literal('all'),
                        t.Literal('all_except_custom_domains'),
                        t.Literal('preview'),
                        t.Literal('prod_deployment_urls_and_all_previews'),
                        t.Null(),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  cve55182MigrationAppliedFrom: t.Optional(
                    t.Union([
                      t.Union([
                        t.Literal('all'),
                        t.Literal('all_except_custom_domains'),
                        t.Literal('preview'),
                        t.Literal('prod_deployment_urls_and_all_previews'),
                        t.Null(),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  deploymentType: t.UnionEnum(
                    [
                      'all',
                      'all_except_custom_domains',
                      'preview',
                      'prod_deployment_urls_and_all_previews',
                    ],
                    { default: undefined },
                  ),
                }),
                t.Null(),
              ]),
            ),
            targets: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.Object({
                    alias: t.Optional(t.Array(t.String())),
                    aliasAssigned: t.Optional(
                      t.Union([
                        t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                        t.Null(),
                      ]),
                    ),
                    aliasError: t.Optional(
                      t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                    ),
                    aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                    automaticAliases: t.Optional(t.Array(t.String())),
                    branchMatcher: t.Optional(
                      t.Object({
                        pattern: t.String({
                          description: 'The pattern to match against branch names',
                        }),
                        type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                          description: 'The type of matching to perform',
                          default: undefined,
                        }),
                      }),
                    ),
                    buildingAt: t.Optional(t.Number()),
                    builds: t.Optional(
                      t.Array(
                        t.Object({
                          dest: t.Optional(t.String()),
                          src: t.Optional(t.String()),
                          use: t.String(),
                        }),
                      ),
                    ),
                    checksConclusion: t.Optional(
                      t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                        default: undefined,
                      }),
                    ),
                    checksState: t.Optional(
                      t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                    ),
                    connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    connectConfigurationId: t.Optional(t.String()),
                    createdAt: t.Number(),
                    createdIn: t.String(),
                    creator: t.Union([
                      t.Object({
                        email: t.String(),
                        githubLogin: t.Optional(t.String()),
                        gitlabLogin: t.Optional(t.String()),
                        uid: t.String(),
                        username: t.String(),
                      }),
                      t.Null(),
                    ]),
                    deletedAt: t.Optional(t.Number()),
                    deploymentHostname: t.String(),
                    forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    id: t.String(),
                    meta: t.Optional(t.Record(t.String(), t.String())),
                    monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                    name: t.String(),
                    oidcTokenClaims: t.Optional(
                      t.Object({
                        aud: t.String(),
                        custom_environment_id: t.Optional(t.String()),
                        deployment_id: t.Optional(t.String()),
                        environment: t.String(),
                        iss: t.String(),
                        mfe_group_ids: t.Optional(t.Array(t.String())),
                        owner: t.String(),
                        owner_id: t.String(),
                        plan: t.Optional(t.String()),
                        project: t.String(),
                        project_id: t.String(),
                        scope: t.String(),
                        sub: t.String(),
                      }),
                    ),
                    plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                    previewCommentsEnabled: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        example: false,
                        description:
                          'Whether or not preview comments are enabled for the deployment',
                      }),
                    ),
                    private: t.Union([t.Literal(false), t.Literal(true)]),
                    readyAt: t.Optional(t.Number()),
                    readyState: t.UnionEnum(
                      [
                        'BLOCKED',
                        'BUILDING',
                        'CANCELED',
                        'ERROR',
                        'INITIALIZING',
                        'QUEUED',
                        'READY',
                      ],
                      { default: undefined },
                    ),
                    readySubstate: t.Optional(
                      t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                    ),
                    requestedAt: t.Optional(t.Number()),
                    target: t.Optional(t.Union([t.String(), t.Null()])),
                    teamId: t.Optional(t.Union([t.String(), t.Null()])),
                    type: t.Literal('LAMBDAS'),
                    url: t.String(),
                    userId: t.Optional(
                      t.String({
                        description:
                          'Present for user creators; omitted for app/integration/system creators.',
                      }),
                    ),
                    withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  }),
                  t.Null(),
                ]),
              ),
            ),
            tier: t.Optional(t.UnionEnum(['critical', 'priority'], { default: undefined })),
            transferCompletedAt: t.Optional(t.Number()),
            transferredFromAccountId: t.Optional(t.String()),
            transferStartedAt: t.Optional(t.Number()),
            transferToAccountId: t.Optional(t.String()),
            trustedSources: t.Optional(
              t.Union([
                t.Object({
                  enableVercelCiSameRepository: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
                    }),
                  ),
                  oidcProviders: t.Optional(
                    t.Record(
                      t.String(),
                      t.Array(
                        t.Object({
                          to: t.Union([
                            t.Object(
                              {
                                preset: t.Optional(t.Literal('all-custom')),
                                slugs: t.Array(t.String(), {
                                  description:
                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                }),
                              },
                              {
                                description:
                                  'The target envs on the current project that may be accessed.',
                              },
                            ),
                            t.Object(
                              {
                                preset: t.Literal('all-custom'),
                                slugs: t.Optional(
                                  t.Array(t.String(), {
                                    description:
                                      'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'The target envs on the current project that may be accessed.',
                              },
                            ),
                          ]),
                          claims: t.Record(t.String(), t.Array(t.String())),
                          label: t.Optional(t.String()),
                        }),
                      ),
                    ),
                  ),
                  projects: t.Optional(
                    t.Record(
                      t.String(),
                      t.Object({
                        customAllow: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                from: t.Union([
                                  t.Object(
                                    {
                                      preset: t.Optional(t.Literal('all-custom')),
                                      slugs: t.Array(t.String(), {
                                        description:
                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                      }),
                                    },
                                    {
                                      description:
                                        'The source envs on the trusted project that are allowed to access `to`.',
                                    },
                                  ),
                                  t.Object(
                                    {
                                      preset: t.Literal('all-custom'),
                                      slugs: t.Optional(
                                        t.Array(t.String(), {
                                          description:
                                            'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'The source envs on the trusted project that are allowed to access `to`.',
                                    },
                                  ),
                                ]),
                                to: t.Union([
                                  t.Object(
                                    {
                                      preset: t.Optional(t.Literal('all-custom')),
                                      slugs: t.Array(t.String(), {
                                        description:
                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                      }),
                                    },
                                    {
                                      description:
                                        'The target envs on the current project that may be accessed.',
                                    },
                                  ),
                                  t.Object(
                                    {
                                      preset: t.Literal('all-custom'),
                                      slugs: t.Optional(
                                        t.Array(t.String(), {
                                          description:
                                            'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'The target envs on the current project that may be accessed.',
                                    },
                                  ),
                                ]),
                              },
                              {
                                description:
                                  'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                              },
                            ),
                            {
                              description:
                                'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                            },
                          ),
                        ),
                        label: t.Optional(t.String()),
                      }),
                    ),
                  ),
                }),
                t.Null(),
              ]),
            ),
            updatedAt: t.Optional(t.Number()),
            webAnalytics: t.Optional(
              t.Object({
                canceledAt: t.Optional(t.Number()),
                disabledAt: t.Optional(t.Number()),
                enabledAt: t.Optional(t.Number()),
                hasData: t.Optional(t.Literal(true)),
                id: t.String(),
              }),
            ),
          }),
        ),
      }),
      t.Object({
        pagination: t.Union([
          t.Object(
            {
              count: t.Number({ example: 20, description: 'Amount of items in the current page.' }),
              next: t.Union([
                t.String({
                  example: 'JBSWY3DPEHPK3PXP',
                  description:
                    'Continuation token that must be used to request the next page. Base32 encoded for safe URL transmission.',
                }),
                t.Null(),
              ]),
            },
            {
              description:
                "This object contains information related to the pagination of the current request using continuation tokens. Since CosmosDB doesn't support going to previous pages, only count and next are provided.",
            },
          ),
          PaginationSchema,
        ]),
        projects: t.Array(
          t.Object({
            accountId: t.String(),
            alias: t.Array(
              t.Object({
                configuredBy: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal('A'),
                      t.Literal('CNAME'),
                      t.Literal('dns-01'),
                      t.Literal('http'),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                configuredChangedAt: t.Optional(t.Union([t.Number(), t.Null()])),
                createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
                deployment: t.Union([
                  t.Object({
                    alias: t.Optional(t.Array(t.String())),
                    aliasAssigned: t.Optional(
                      t.Union([
                        t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                        t.Null(),
                      ]),
                    ),
                    aliasError: t.Optional(
                      t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                    ),
                    aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                    automaticAliases: t.Optional(t.Array(t.String())),
                    branchMatcher: t.Optional(
                      t.Object({
                        pattern: t.String({
                          description: 'The pattern to match against branch names',
                        }),
                        type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                          description: 'The type of matching to perform',
                          default: undefined,
                        }),
                      }),
                    ),
                    buildingAt: t.Optional(t.Number()),
                    builds: t.Optional(
                      t.Array(
                        t.Object({
                          dest: t.Optional(t.String()),
                          src: t.Optional(t.String()),
                          use: t.String(),
                        }),
                      ),
                    ),
                    checksConclusion: t.Optional(
                      t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                        default: undefined,
                      }),
                    ),
                    checksState: t.Optional(
                      t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                    ),
                    connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    connectConfigurationId: t.Optional(t.String()),
                    createdAt: t.Number(),
                    createdIn: t.String(),
                    creator: t.Union([
                      t.Object({
                        email: t.String(),
                        githubLogin: t.Optional(t.String()),
                        gitlabLogin: t.Optional(t.String()),
                        uid: t.String(),
                        username: t.String(),
                      }),
                      t.Null(),
                    ]),
                    deletedAt: t.Optional(t.Number()),
                    deploymentHostname: t.String(),
                    forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    id: t.String(),
                    meta: t.Optional(t.Record(t.String(), t.String())),
                    monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                    name: t.String(),
                    oidcTokenClaims: t.Optional(
                      t.Object({
                        aud: t.String(),
                        custom_environment_id: t.Optional(t.String()),
                        deployment_id: t.Optional(t.String()),
                        environment: t.String(),
                        iss: t.String(),
                        mfe_group_ids: t.Optional(t.Array(t.String())),
                        owner: t.String(),
                        owner_id: t.String(),
                        plan: t.Optional(t.String()),
                        project: t.String(),
                        project_id: t.String(),
                        scope: t.String(),
                        sub: t.String(),
                      }),
                    ),
                    plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                    previewCommentsEnabled: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        example: false,
                        description:
                          'Whether or not preview comments are enabled for the deployment',
                      }),
                    ),
                    private: t.Union([t.Literal(false), t.Literal(true)]),
                    readyAt: t.Optional(t.Number()),
                    readyState: t.UnionEnum(
                      [
                        'BLOCKED',
                        'BUILDING',
                        'CANCELED',
                        'ERROR',
                        'INITIALIZING',
                        'QUEUED',
                        'READY',
                      ],
                      { default: undefined },
                    ),
                    readySubstate: t.Optional(
                      t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                    ),
                    requestedAt: t.Optional(t.Number()),
                    target: t.Optional(t.Union([t.String(), t.Null()])),
                    teamId: t.Optional(t.Union([t.String(), t.Null()])),
                    type: t.Literal('LAMBDAS'),
                    url: t.String(),
                    userId: t.Optional(
                      t.String({
                        description:
                          'Present for user creators; omitted for app/integration/system creators.',
                      }),
                    ),
                    withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  }),
                  t.Null(),
                ]),
                domain: t.String(),
                environment: t.UnionEnum(['preview', 'production'], { default: undefined }),
                gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
                redirect: t.Optional(t.Union([t.String(), t.Null()])),
                redirectStatusCode: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal(301),
                      t.Literal(302),
                      t.Literal(307),
                      t.Literal(308),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                target: t.UnionEnum(['PREVIEW', 'PRODUCTION', 'STAGING'], { default: undefined }),
              }),
            ),
            analytics: t.Optional(
              t.Object({
                canceledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                disabledAt: t.Number(),
                enabledAt: t.Number(),
                id: t.String(),
                paidAt: t.Optional(t.Number()),
                sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
                spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
              }),
            ),
            appliedCve55182Migration: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            autoAssignCustomDomains: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            autoAssignCustomDomainsUpdatedBy: t.Optional(t.String()),
            autoExposeSystemEnvs: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            avatar: t.Optional(t.Union([t.String(), t.Null()])),
            avatarDarkMode: t.Optional(t.Union([t.String(), t.Null()])),
            blobs: t.Optional(
              t.Object({
                isDefaultApp: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Marks the team-level, Vercel-managed default blob project (`vercel-blob-default-project`) that orphan blob stores are scoped to when connected without an explicit project. Set only by internal storage flows and immutable after creation — guards rely on it to protect the connected stores from being lost when the project is deleted or transferred.',
                  }),
                ),
              }),
            ),
            buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
            commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
            concurrencyBucketName: t.Optional(t.String()),
            connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            connectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
            connectConfigurations: t.Optional(
              t.Union([
                t.Array(
                  t.Object({
                    aws: t.Optional(
                      t.Object({
                        securityGroupId: t.Optional(t.String()),
                        subnetIds: t.Array(t.String()),
                      }),
                    ),
                    buildsEnabled: t.Union([t.Literal(false), t.Literal(true)]),
                    connectConfigurationId: t.String(),
                    createdAt: t.Number(),
                    dc: t.Optional(t.String()),
                    envId: t.Union([
                      t.String(),
                      t.UnionEnum(['preview', 'production'], { default: undefined }),
                    ]),
                    passive: t.Union([t.Literal(false), t.Literal(true)]),
                    updatedAt: t.Number(),
                  }),
                ),
                t.Null(),
              ]),
            ),
            createdAt: t.Optional(t.Number()),
            creator: t.Optional(
              t.Union([
                t.Object({
                  type: t.Literal('user'),
                  via: t.Union([
                    t.Union([
                      t.Object(
                        {
                          app: t.Object({
                            clientId: t.Optional(
                              t.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: t.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: t.Literal('app'),
                        },
                        {
                          description:
                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                        },
                      ),
                      t.Object(
                        {
                          integration: t.Object({
                            configurationId: t.String(),
                            integrationId: t.String(),
                          }),
                          type: t.Literal('integration'),
                        },
                        {
                          description:
                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                        },
                      ),
                    ]),
                    t.Null(),
                  ]),
                  user: t.Object({ id: t.String() }),
                }),
                t.Object({ project: t.Object({ id: t.String() }), type: t.Literal('project') }),
                t.Object({
                  app: t.Object({
                    clientId: t.Optional(
                      t.String({
                        description:
                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                      }),
                    ),
                    id: t.String({
                      description: 'The internal ID of the Vercel App backing this principal.',
                    }),
                  }),
                  type: t.Literal('app'),
                }),
                t.Object({
                  integration: t.Object({ configurationId: t.String(), integrationId: t.String() }),
                  type: t.Literal('integration'),
                }),
                t.Object({ type: t.Literal('system') }),
              ]),
            ),
            crons: t.Optional(
              t.Object({
                definitions: t.Array(
                  t.Object({
                    description: t.Optional(
                      t.String({
                        description: 'A human-readable description of what this cron job does.',
                      }),
                    ),
                    host: t.String({
                      example: 'vercel.com',
                      description: 'The hostname that should be used.',
                    }),
                    hostInferred: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'Whether the host was inferred from the production deployment URL rather than explicitly provided.',
                      }),
                    ),
                    path: t.String({
                      example: '/api/crons/sync-something?hello=world',
                      description: 'The path that should be called for the cronjob.',
                    }),
                    schedule: t.String({
                      example: '0 0 * * *',
                      description: 'The cron expression.',
                    }),
                    source: t.Optional(
                      t.Literal('api', {
                        description:
                          "The origin of this definition. 'api' means created via the API. Undefined means it originated from a deployment (vercel.json).",
                      }),
                    ),
                  }),
                ),
                deploymentId: t.Union([
                  t.String({
                    description: 'The ID of the Deployment from which the definitions originated.',
                  }),
                  t.Null(),
                ]),
                disabledAt: t.Union([
                  t.Number({ description: 'The time the feature was disabled for this project.' }),
                  t.Null(),
                ]),
                enabledAt: t.Number({
                  description:
                    'The time the feature was enabled for this project. Note: It enables automatically with the first Deployment that outputs cronjobs.',
                }),
                updatedAt: t.Number(),
              }),
            ),
            customEnvironments: t.Optional(
              t.Array(
                t.Object(
                  {
                    branchMatcher: t.Optional(
                      t.Object(
                        {
                          pattern: t.String({
                            description: 'The pattern to match against branch names',
                          }),
                          type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                            description: 'The type of matching to perform',
                            default: undefined,
                          }),
                        },
                        {
                          description:
                            'Configuration for matching git branches to this environment',
                        },
                      ),
                    ),
                    createdAt: t.Number({
                      description: 'Timestamp when the environment was created',
                    }),
                    currentDeploymentAliases: t.Optional(
                      t.Array(t.String(), {
                        description: 'List of aliases for the current deployment',
                      }),
                    ),
                    description: t.Optional(
                      t.String({
                        description: "Optional description of the environment's purpose",
                      }),
                    ),
                    domains: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            apexName: t.String(),
                            createdAt: t.Optional(t.Number()),
                            customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
                            gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
                            name: t.String(),
                            projectId: t.String(),
                            redirect: t.Optional(t.Union([t.String(), t.Null()])),
                            redirectStatusCode: t.Optional(
                              t.Union([
                                t.Union([
                                  t.Literal(301),
                                  t.Literal(302),
                                  t.Literal(307),
                                  t.Literal(308),
                                  t.Null(),
                                ]),
                                t.Null(),
                              ]),
                            ),
                            updatedAt: t.Optional(t.Number()),
                            verification: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    domain: t.String(),
                                    reason: t.String(),
                                    type: t.String(),
                                    value: t.String(),
                                  },
                                  {
                                    description:
                                      'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                                  },
                                ),
                                {
                                  description:
                                    'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                                },
                              ),
                            ),
                            verified: t.Union([t.Literal(false), t.Literal(true)], {
                              description:
                                '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                            }),
                          },
                          { description: 'List of domains associated with this environment' },
                        ),
                        { description: 'List of domains associated with this environment' },
                      ),
                    ),
                    id: t.String({
                      description: 'Unique identifier for the custom environment (format: env_*)',
                    }),
                    slug: t.String({ description: 'URL-friendly name of the environment' }),
                    type: t.UnionEnum(['development', 'preview', 'production'], {
                      description: 'The type of environment (production, preview, or development)',
                      default: undefined,
                    }),
                    updatedAt: t.Number({
                      description: 'Timestamp when the environment was last updated',
                    }),
                  },
                  {
                    description:
                      'Internal representation of a custom environment with all required properties',
                  },
                ),
              ),
            ),
            customerSupportCodeVisibility: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            dataCache: t.Optional(
              t.Object({
                storageSizeBytes: t.Optional(t.Union([t.Number(), t.Null()])),
                unlimited: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                userDisabled: t.Union([t.Literal(false), t.Literal(true)]),
              }),
            ),
            defaultResourceConfig: t.Object(
              {
                buildMachineElasticLastUpdated: t.Optional(t.Number()),
                buildMachineElasticReason: t.Optional(
                  t.UnionEnum(
                    [
                      'basic-floor',
                      'build-timeout-failure',
                      'enospc-failure',
                      'enterprise-floor',
                      'high-peak-disk',
                      'high-peak-memory',
                      'long-build-duration',
                      'oom-failure',
                      'short-build-duration',
                      'sustained-high-cpu',
                    ],
                    { default: undefined },
                  ),
                ),
                buildMachineElasticTransition: t.Optional(
                  t.Object({
                    algorithmVersion: t.String(),
                    at: t.Number(),
                    direction: t.UnionEnum(['downgrade', 'upgrade'], { default: undefined }),
                  }),
                ),
                buildMachineSelection: t.Optional(
                  t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
                ),
                buildQueue: t.Optional(
                  t.Object({
                    configuration: t.Optional(
                      t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                        default: undefined,
                      }),
                    ),
                  }),
                ),
                elasticBuildMachine: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        cores: t.Literal(4),
                        label: t.Literal('standard'),
                        memory: t.Literal(8192),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      {
                        cores: t.Literal(8),
                        label: t.Literal('enhanced'),
                        memory: t.Literal(16384),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      {
                        cores: t.Literal(14),
                        label: t.Literal('14cpu-28gb'),
                        memory: t.Literal(28672),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      { cores: t.Literal(30), label: t.Literal('turbo'), memory: t.Literal(61440) },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                  ]),
                ),
                elasticConcurrencyEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                enableFunctionsBeta: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                fluid: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                functionDefaultMemoryType: t.Optional(
                  t.UnionEnum(['performance', 'performance_xl', 'standard', 'standard_legacy'], {
                    default: undefined,
                  }),
                ),
                functionDefaultRegions: t.Array(t.String()),
                functionDefaultTimeout: t.Optional(t.Number()),
                functionZeroConfigFailover: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)]),
                ),
                isNSNBDisabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                buildMachineType: t.Optional(
                  t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
              },
            ),
            deploymentExpiration: t.Object(
              {
                deploymentsToKeep: t.Optional(
                  t.Number({
                    description:
                      'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
                  }),
                ),
                expirationDays: t.Optional(
                  t.Number({
                    description:
                      'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
                  }),
                ),
                expirationDaysCanceled: t.Optional(
                  t.Number({
                    description:
                      'Number of days to keep canceled deployments before soft deletion.',
                  }),
                ),
                expirationDaysErrored: t.Optional(
                  t.Number({
                    description: 'Number of days to keep errored deployments before soft deletion.',
                  }),
                ),
                expirationDaysProduction: t.Optional(
                  t.Number({
                    description:
                      'Number of days to keep production deployments before soft deletion.',
                  }),
                ),
              },
              {
                description:
                  'Retention policies for deployments. These are enforced at the project level, but we also maintain an instance of this at the team level as a default policy that gets applied to new projects.',
              },
            ),
            deploymentPolicy: t.Optional(
              t.Union([
                t.Object(
                  {
                    deploymentSources: t.Optional(
                      t.Union([
                        t.Array(
                          t.Object(
                            {
                              enabled: t.Union([t.Literal(false), t.Literal(true)]),
                              environments: t.Array(
                                t.Union([
                                  t.Object({
                                    target: t.UnionEnum(['preview', 'production'], {
                                      default: undefined,
                                    }),
                                    type: t.Literal('system'),
                                  }),
                                  t.Object({
                                    environmentId: t.String(),
                                    type: t.Literal('custom'),
                                  }),
                                ]),
                              ),
                              sources: t.Array(
                                t.UnionEnum(
                                  ['cli', 'deploy-hook', 'git', 'integration', 'rest-api', 'v0'],
                                  {
                                    description:
                                      "Customer-configurable deployment sources. Every deploy classifies to exactly one. JSON schema in `packages/deployment-policy/schemas/body.ts` enumerates exactly these values. - `'git'` — git provider webhook. - `'cli'` — Vercel CLI (legacy classic-token CLI and SIWV CLI both). - `'rest-api'` — direct user/team-token REST upload. Does NOT cover deploy hooks, Marketplace integrations, or first-party app tokens. - `'deploy-hook'` — project deploy-hook URL. The URL is the credential. - `'integration'` — third-party Marketplace actor: Marketplace integration token, user-delegated OAuth from a Marketplace app, or an unrecognized third-party Vercel App. First-party Vercel Apps are never `'integration'`. - `'v0'` — the v0 product surface (entitlement-gated). v0 deploys through the CLI under the hood, but classifies as its own source so a team can allow or deny v0 independently of `'cli'`. First-party Vercel apps (Toolbar, etc.) classify as `'first-party'` — see `ClassifiedSource` in `./checks`. They're not in this union because they aren't customer-configurable; they bypass `checkDeploymentSources` entirely. v0 is intentionally NOT among them: like the CLI, it's a real product surface and is policy-controllable.",
                                    default: undefined,
                                  },
                                ),
                              ),
                            },
                            { description: '`enabled: true` with empty `sources` is deny-all.' },
                          ),
                        ),
                        t.Null(),
                      ]),
                    ),
                    gitSources: t.Optional(
                      t.Union([
                        t.Array(
                          t.Object(
                            {
                              enabled: t.Union([t.Literal(false), t.Literal(true)]),
                              environments: t.Array(
                                t.Union([
                                  t.Object({
                                    target: t.UnionEnum(['preview', 'production'], {
                                      default: undefined,
                                    }),
                                    type: t.Literal('system'),
                                  }),
                                  t.Object({
                                    environmentId: t.String(),
                                    type: t.Literal('custom'),
                                  }),
                                ]),
                              ),
                              sources: t.Array(
                                t.Union([
                                  t.Object(
                                    {
                                      org: t.String(),
                                      provider: t.UnionEnum(['bitbucket', 'github'], {
                                        default: undefined,
                                      }),
                                      repo: t.Optional(t.String()),
                                    },
                                    {
                                      description:
                                        "Allowlist entry for GitHub and Bitbucket, whose repos are identified by a flat `org`/`repo` (Bitbucket's workspace/owner maps to `org`, its repo slug to `repo`). Omit `repo` to match any repo in the org. Org is matched case-insensitively.",
                                    },
                                  ),
                                  t.Object(
                                    {
                                      namespace: t.String(),
                                      project: t.Optional(t.String()),
                                      provider: t.Literal('gitlab'),
                                    },
                                    {
                                      description:
                                        'Allowlist entry for GitLab, which uses nested groups rather than a flat org/repo. `namespace` is the full group path (e.g. `group` or `group/subgroup`); `project` is the leaf project name. Omit `project` to match any project under the namespace. Namespace is matched case-insensitively.',
                                    },
                                  ),
                                ]),
                              ),
                            },
                            { description: '`enabled: true` with empty `sources` is deny-all.' },
                          ),
                        ),
                        t.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      "Project shape. `null` on a rule list clears the project's override for that rule type (fall back to team for every env); omitting is equivalent. Setting `deploymentPolicy` itself to `null` clears every override at once. Kept structurally distinct from {@link TeamDeploymentPolicy} so the two storage locations don't share a type by accident.",
                  },
                ),
                t.Null(),
              ]),
            ),
            devCommand: t.Optional(t.Union([t.String(), t.Null()])),
            directoryListing: t.Union([t.Literal(false), t.Literal(true)]),
            dismissedToasts: t.Optional(
              t.Array(
                t.Object({
                  action: t.UnionEnum(['accept', 'cancel', 'delete'], { default: undefined }),
                  dismissedAt: t.Number(),
                  key: t.String(),
                  value: t.Union([
                    t.Union([
                      t.String(),
                      t.Number(),
                      t.Object({
                        currentValue: t.Union([
                          t.String(),
                          t.Number(),
                          t.Union([t.Literal(false), t.Literal(true)]),
                        ]),
                        previousValue: t.Union([
                          t.String(),
                          t.Number(),
                          t.Union([t.Literal(false), t.Literal(true)]),
                        ]),
                      }),
                      t.Union([t.Literal(false), t.Literal(true)]),
                    ]),
                    t.Null(),
                  ]),
                }),
              ),
            ),
            enableAffectedProjectsDeployments: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)]),
            ),
            enableExternalRewriteCaching: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            enablePreviewFeedback: t.Optional(
              t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
            ),
            enableProductionFeedback: t.Optional(
              t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
            ),
            env: t.Optional(
              t.Array(
                t.Object({
                  comment: t.Optional(t.String()),
                  configurationId: t.Optional(t.Union([t.String(), t.Null()])),
                  contentHint: t.Optional(
                    t.Union([
                      t.Union([
                        t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                        t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                        t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                        t.Object({
                          storeId: t.String(),
                          type: t.Literal('redis-rest-api-read-only-token'),
                        }),
                        t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                        t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                        t.Object({
                          storeId: t.String(),
                          type: t.Literal('blob-webhook-public-key'),
                        }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                        t.Object({
                          storeId: t.String(),
                          type: t.Literal('postgres-url-non-pooling'),
                        }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                        t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                        t.Object({
                          integrationConfigurationId: t.String(),
                          integrationId: t.String(),
                          integrationProductId: t.String(),
                          storeId: t.String(),
                          type: t.Literal('integration-store-secret'),
                        }),
                        t.Object({
                          projectId: t.String(),
                          type: t.Literal('flags-connection-string'),
                        }),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  createdAt: t.Optional(t.Number()),
                  createdBy: t.Optional(t.Union([t.String(), t.Null()])),
                  customEnvironmentIds: t.Optional(t.Array(t.String())),
                  decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
                  edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
                  gitBranch: t.Optional(t.String()),
                  id: t.Optional(t.String()),
                  internalContentHint: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          encryptedValue: t.String({
                            description:
                              'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                          }),
                          type: t.Literal('flags-secret'),
                        },
                        {
                          description:
                            'Similar to `contentHints`, but should not be exposed to the user.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  key: t.String(),
                  legacyValue: t.Optional(
                    t.String({
                      description:
                        'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                    }),
                  ),
                  sunsetSecretId: t.Optional(
                    t.String({
                      description:
                        'This is used to identify variables that have been migrated from type secret to sensitive.',
                    }),
                  ),
                  target: t.Optional(
                    t.Union([
                      t.Array(
                        t.UnionEnum(
                          ['development', 'development', 'preview', 'preview', 'production'],
                          { default: undefined },
                        ),
                      ),
                      t.UnionEnum(
                        ['development', 'development', 'preview', 'preview', 'production'],
                        { default: undefined },
                      ),
                    ]),
                  ),
                  type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
                    default: undefined,
                  }),
                  updatedAt: t.Optional(t.Number()),
                  updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
                  value: t.String(),
                  visibility: t.Optional(
                    t.UnionEnum(['config', 'secret'], {
                      description:
                        'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                      default: undefined,
                    }),
                  ),
                  vsmValue: t.Optional(t.String()),
                }),
              ),
            ),
            expiration: t.Optional(
              t.Union([
                t.Object({
                  expiresAt: t.Number({
                    description: 'Unix ms timestamp when the project is scheduled to expire.',
                  }),
                }),
                t.Object({
                  lockedAt: t.Number({
                    description: 'Unix ms timestamp when the project was locked.',
                  }),
                  lockedBy: t.String({
                    description:
                      'ID of the user, app, or integration that locked the project, or `system`.',
                  }),
                }),
              ]),
            ),
            features: t.Optional(
              t.Object({ webAnalytics: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) }),
            ),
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
              t.Object({
                onCommit: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Whether the Vercel bot should comment on commits',
                }),
                onPullRequest: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Whether the Vercel bot should comment on PRs',
                }),
              }),
            ),
            gitForkProtection: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            gitLFS: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            gitProviderOptions: t.Optional(
              t.Object({
                consolidatedGitCommitStatus: t.Optional(
                  t.Object(
                    {
                      enabled: t.Union([t.Literal(false), t.Literal(true)], {
                        description: 'Whether consolidated commit status is enabled.',
                      }),
                      propagateFailures: t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'Whether to propagate individual deployment failures to the consolidated status.',
                      }),
                    },
                    {
                      description:
                        'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
                    },
                  ),
                ),
                createDeployments: t.UnionEnum(['disabled', 'enabled'], {
                  description:
                    'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
                  default: undefined,
                }),
                disableRepositoryDispatchEvents: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
                  }),
                ),
                gitCommitStatus: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
                  }),
                ),
                requireVerifiedCommits: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
                  }),
                ),
              }),
            ),
            hasActiveBranches: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            hasDeployments: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            id: t.String(),
            installCommand: t.Optional(t.Union([t.String(), t.Null()])),
            internalRoutes: t.Optional(
              t.Array(
                t.Union([
                  t.Object({ expiry: t.Optional(t.Number()), src: t.String(), status: t.Number() }),
                  t.Object({
                    has: t.Array(
                      t.Union([
                        t.Object({
                          key: t.Literal('x-vercel-ip-country'),
                          type: t.Literal('header'),
                          value: t.Object({ eq: t.String() }),
                        }),
                        t.Object({ type: t.Literal('host'), value: t.Object({ eq: t.String() }) }),
                      ]),
                    ),
                    mitigate: t.Object({ action: t.Literal('block_legal_cwc') }),
                    src: t.Optional(t.String()),
                  }),
                ]),
              ),
            ),
            ipBuckets: t.Optional(
              t.Array(
                t.Object({
                  bucket: t.String(),
                  default: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  supportUntil: t.Optional(t.Number()),
                }),
              ),
            ),
            jobs: t.Optional(
              t.Object({
                'flag-definitions-present': t.Optional(t.Object({ targets: t.Array(t.String()) })),
                'health-check': t.Optional(t.Object({ targets: t.Array(t.String()) })),
                lint: t.Optional(t.Object({ targets: t.Array(t.String()) })),
                'mfe-config-present': t.Optional(t.Object({ targets: t.Array(t.String()) })),
                typecheck: t.Optional(t.Object({ targets: t.Array(t.String()) })),
              }),
            ),
            lastAliasRequest: t.Optional(
              t.Union([
                t.Object(
                  {
                    fromDeploymentId: t.Union([t.String(), t.Null()]),
                    fromRollingReleaseId: t.Optional(
                      t.String({
                        description:
                          'If rolling back from a rolling release, fromDeploymentId captures the "base" of that rolling release, and fromRollingReleaseId captures the "target" of that rolling release.',
                      }),
                    ),
                    jobStatus: t.UnionEnum(
                      ['failed', 'in-progress', 'pending', 'skipped', 'succeeded'],
                      { default: undefined },
                    ),
                    requestedAt: t.Number(),
                    toDeploymentId: t.String(),
                    type: t.UnionEnum(['promote', 'rollback'], { default: undefined }),
                  },
                  {
                    description:
                      'The last promote or rollback request for the project and its job status. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response, even if a request exists.',
                  },
                ),
                t.Null(),
              ]),
            ),
            lastRollbackTarget: t.Optional(
              t.Union([
                t.Object(
                  {},
                  {
                    description:
                      'Legacy mirror of `lastAliasRequest` without `type`, kept for CLI compatibility. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response.',
                  },
                ),
                t.Null(),
              ]),
            ),
            latestDeployments: t.Optional(
              t.Array(
                t.Object({
                  alias: t.Optional(t.Array(t.String())),
                  aliasAssigned: t.Optional(
                    t.Union([
                      t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                      t.Null(),
                    ]),
                  ),
                  aliasError: t.Optional(
                    t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                  ),
                  aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                  automaticAliases: t.Optional(t.Array(t.String())),
                  branchMatcher: t.Optional(
                    t.Object({
                      pattern: t.String({
                        description: 'The pattern to match against branch names',
                      }),
                      type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                        description: 'The type of matching to perform',
                        default: undefined,
                      }),
                    }),
                  ),
                  buildingAt: t.Optional(t.Number()),
                  builds: t.Optional(
                    t.Array(
                      t.Object({
                        dest: t.Optional(t.String()),
                        src: t.Optional(t.String()),
                        use: t.String(),
                      }),
                    ),
                  ),
                  checksConclusion: t.Optional(
                    t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                      default: undefined,
                    }),
                  ),
                  checksState: t.Optional(
                    t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                  ),
                  connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  connectConfigurationId: t.Optional(t.String()),
                  createdAt: t.Number(),
                  createdIn: t.String(),
                  creator: t.Union([
                    t.Object({
                      email: t.String(),
                      githubLogin: t.Optional(t.String()),
                      gitlabLogin: t.Optional(t.String()),
                      uid: t.String(),
                      username: t.String(),
                    }),
                    t.Null(),
                  ]),
                  deletedAt: t.Optional(t.Number()),
                  deploymentHostname: t.String(),
                  forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  id: t.String(),
                  meta: t.Optional(t.Record(t.String(), t.String())),
                  monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                  name: t.String(),
                  oidcTokenClaims: t.Optional(
                    t.Object({
                      aud: t.String(),
                      custom_environment_id: t.Optional(t.String()),
                      deployment_id: t.Optional(t.String()),
                      environment: t.String(),
                      iss: t.String(),
                      mfe_group_ids: t.Optional(t.Array(t.String())),
                      owner: t.String(),
                      owner_id: t.String(),
                      plan: t.Optional(t.String()),
                      project: t.String(),
                      project_id: t.String(),
                      scope: t.String(),
                      sub: t.String(),
                    }),
                  ),
                  plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                  previewCommentsEnabled: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      example: false,
                      description: 'Whether or not preview comments are enabled for the deployment',
                    }),
                  ),
                  private: t.Union([t.Literal(false), t.Literal(true)]),
                  readyAt: t.Optional(t.Number()),
                  readyState: t.UnionEnum(
                    ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
                    { default: undefined },
                  ),
                  readySubstate: t.Optional(
                    t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                  ),
                  requestedAt: t.Optional(t.Number()),
                  target: t.Optional(t.Union([t.String(), t.Null()])),
                  teamId: t.Optional(t.Union([t.String(), t.Null()])),
                  type: t.Literal('LAMBDAS'),
                  url: t.String(),
                  userId: t.Optional(
                    t.String({
                      description:
                        'Present for user creators; omitted for app/integration/system creators.',
                    }),
                  ),
                  withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                }),
              ),
            ),
            link: t.Optional(
              t.Union([
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.Optional(t.String()),
                  repoId: t.Optional(t.Number()),
                  repoOwnerId: t.Optional(
                    t.Number({
                      description:
                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                    }),
                  ),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('github'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.Optional(t.String()),
                  repoId: t.Optional(t.Number()),
                  repoOwnerId: t.Optional(
                    t.Number({
                      description:
                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                    }),
                  ),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('github-limited'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  host: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.Optional(t.String()),
                  repoId: t.Optional(t.Number()),
                  repoOwnerId: t.Optional(
                    t.Number({
                      description:
                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                    }),
                  ),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('github-custom-host'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  productionBranch: t.String(),
                  projectId: t.String(),
                  projectName: t.String(),
                  projectNamespace: t.String(),
                  projectNameWithNamespace: t.String(),
                  projectOwnerId: t.Optional(
                    t.Number({
                      description:
                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
                    }),
                  ),
                  projectUrl: t.String(),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('gitlab'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  name: t.String(),
                  owner: t.String(),
                  productionBranch: t.String(),
                  slug: t.String(),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('bitbucket'),
                  updatedAt: t.Optional(t.Number()),
                  uuid: t.String(),
                  workspaceUuid: t.String(),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.String(),
                  repoId: t.String(),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('vercel'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  org: t.String(),
                  productionBranch: t.String(),
                  repo: t.String(),
                  repoId: t.String(),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('v0'),
                  updatedAt: t.Optional(t.Number()),
                }),
                t.Object({
                  createdAt: t.Optional(t.Number()),
                  deployHooks: t.Array(
                    t.Object({
                      createdAt: t.Optional(t.Number()),
                      id: t.String(),
                      name: t.String(),
                      ref: t.String(),
                      url: t.String(),
                    }),
                  ),
                  gitCredentialId: t.String(),
                  owner: t.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
                  ownerId: t.String({ description: 'Origin namespace id (`ns_…`) of the owner.' }),
                  productionBranch: t.String(),
                  repo: t.String(),
                  repoId: t.String({ description: 'Origin repository id.' }),
                  sourceless: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  type: t.Literal('cursor-origin'),
                  updatedAt: t.Optional(t.Number()),
                }),
              ]),
            ),
            live: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            microfrontends: t.Optional(
              t.Union([
                t.Object({
                  defaultRoute: t.Optional(
                    t.String({
                      description:
                        'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                    }),
                  ),
                  enabled: t.Literal(true, {
                    description: 'Whether microfrontends are enabled for this project.',
                  }),
                  freeProjectForLegacyLimits: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                    }),
                  ),
                  groupIds: t.Array(t.String(), {
                    minItems: 1,
                    description:
                      'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                  }),
                  isDefaultApp: t.Literal(true),
                  updatedAt: t.Number({
                    description: 'Timestamp when the microfrontends settings were last updated.',
                  }),
                }),
                t.Object({
                  defaultRoute: t.Optional(
                    t.String({
                      description:
                        'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                    }),
                  ),
                  doNotInheritDefaultAppManagedRules: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
                    }),
                  ),
                  doNotRouteWithMicrofrontendsRouting: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
                    }),
                  ),
                  enabled: t.Literal(true, {
                    description: 'Whether microfrontends are enabled for this project.',
                  }),
                  freeProjectForLegacyLimits: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                    }),
                  ),
                  groupIds: t.Array(t.String(), {
                    minItems: 1,
                    description:
                      'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                  }),
                  isDefaultApp: t.Optional(t.Literal(false)),
                  routeObservabilityToThisProject: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        'Whether observability data should be routed to this microfrontend project or a root project.',
                    }),
                  ),
                  updatedAt: t.Number({
                    description: 'Timestamp when the microfrontends settings were last updated.',
                  }),
                }),
                t.Object({
                  enabled: t.Literal(false),
                  freeProjectForLegacyLimits: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)]),
                  ),
                  groupIds: t.Array(t.Unknown(), { minItems: 0, maxItems: 0 }),
                  updatedAt: t.Number(),
                }),
              ]),
            ),
            name: t.String(),
            nodeVersion: t.UnionEnum(
              ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
              { default: undefined },
            ),
            oidcTokenConfig: t.Optional(
              t.Object({
                enabled: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Whether or not to generate OpenID Connect JSON Web Tokens.',
                  }),
                ),
                issuerMode: t.Optional(
                  t.UnionEnum(['global', 'team'], {
                    description:
                      '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
                    default: undefined,
                  }),
                ),
              }),
            ),
            optionsAllowlist: t.Optional(
              t.Union([t.Object({ paths: t.Array(t.Object({ value: t.String() })) }), t.Null()]),
            ),
            outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
            passiveConnectConfigurationId: t.Optional(t.Union([t.String(), t.Null()])),
            passport: t.Optional(
              t.Union([
                t.Object({
                  connectorId: t.String(),
                  deploymentType: t.UnionEnum(
                    [
                      'all',
                      'all_except_custom_domains',
                      'preview',
                      'prod_deployment_urls_and_all_previews',
                    ],
                    { default: undefined },
                  ),
                }),
                t.Null(),
              ]),
            ),
            passwordProtection: t.Optional(
              t.Union([
                t.Object(
                  {
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'all_except_custom_domains',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                      ],
                      { default: undefined },
                    ),
                  },
                  {
                    description:
                      'Password protection settings returned without the secret password hash.',
                  },
                ),
                t.Null(),
              ]),
            ),
            paused: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            permissions: t.Optional(
              t.Object(
                {
                  accessGroup: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  agent: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayApiKey: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayApiKeyBypassAll: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayApiKeyOwnedBySelf: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayApiKeySpendAttribution: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayApiKeyZdrExemption: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayBudget: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayBudgetOwnedBySelf: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayByokCredentials: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayCredits: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayGuardrails: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayPrivateModels: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayRules: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewaySettings: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayTranscripts: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayTranscriptsSettings: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayUsage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aiGatewayVirtualModelConfigs: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  alertRules: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  alerts: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aliasGlobal: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aliasProject: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  aliasProtectionBypass: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  analytics: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  analyticsSampling: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  analyticsUsage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  apiKey: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  apiKeyAiGateway: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  apiKeyOwnedBySelf: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  auditLog: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  automation: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingAddress: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingInformation: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingInvoice: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingInvoiceEmailRecipient: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingInvoiceLanguage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingPlan: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingPurchaseOrder: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingRefund: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  billingTaxId: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  blob: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  blobStoreTokenSet: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  budget: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  buildMachine: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  buildMachineDefault: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  bulkRedirects: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  cacheArtifact: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  cacheArtifactUsageEvent: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  ciInvocations: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  ciLogs: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  ciRepository: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  codeChecks: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  codeOwners: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  concurrentBuilds: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connect: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connectConfiguration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connectConfigurationLink: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connectLogs: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connexClient: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connexClientAccess: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connexClientProject: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connexContact: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connexInstallation: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  connexToken: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  cursorOriginInstallation: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  dataCacheBillingSettings: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  dataCacheNamespace: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  defaultDeploymentProtection: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deployment: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentBuildLogs: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentCheck: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentCheckPreview: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentCheckReRunFromProductionBranch: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentPolicy: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentPreview: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentPrivate: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentProductionGit: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentPromote: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentProtectionException: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentRollback: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  deploymentV0: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  desktopDevice: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domain: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domainAcceptDelegation: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domainAuthCodes: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domainCertificate: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domainCheckConfig: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domainMove: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domainPurchase: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domainRecord: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  domainTransferIn: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  drain: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  drive: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  edgeCacheNamespace: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  edgeConfig: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  edgeConfigItem: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  edgeConfigSchema: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  edgeConfigToken: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  emaSetup: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  endpointVerification: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  environments: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  event: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  fileUpload: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  flagsExplorerSubscription: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  gitCredentialGrant: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  githubUsage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  gitRepository: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  imageOptimizationNewPrice: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationAccount: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationConfiguration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationConfigurationProjects: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationConfigurationRole: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationConfigurationTransfer: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationDeploymentAction: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationEvent: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationLog: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationPullRequest: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationResource: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationResourceData: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationResourceReplCommand: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationResourceSecrets: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationSSOSession: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationStoreTokenSet: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationStrict: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  integrationVercelConfigurationOverride: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  ipBlocking: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  job: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  jobGlobal: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  kmsIssuer: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  kmsProjectGrant: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  logDrain: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  logs: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  logsPreset: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  marketplaceBillingData: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  marketplaceExperimentationEdgeConfigData: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  marketplaceExperimentationItem: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  marketplaceFlexCommit: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  marketplaceInstallationMember: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  marketplaceInvoice: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  marketplaceSettings: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  messageboard: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  messageboardChannel: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  messageboardMessage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  messageboardModeration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  messageboardReaction: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  messageboardTask: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  Monitoring: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  monitoringAlert: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  monitoringChart: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  monitoringQuery: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  monitoringSettings: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationCustomerBudget: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationDeploymentFailed: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationDomainConfiguration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationDomainExpire: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationDomainMoved: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationDomainPurchase: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationDomainRenewal: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationDomainTransfer: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationDomainUnverified: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  NotificationMonitoringAlert: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationPaymentFailed: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationPreferences: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationStatementOfReasons: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  notificationUsageAlert: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  oauth2Application: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  oauth2Connection: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  observabilityConfiguration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  observabilityData: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  observabilityFunnel: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  observabilityNotebook: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  oidcFederationPolicy: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  onDemandBuild: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  onDemandConcurrency: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  openTelemetryEndpoint: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  optionsAllowlist: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  organization: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  organizationAdmin: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  organizationDomain: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  organizationMember: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  organizationTeam: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  ownEvent: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  pageIntegrity: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  passwordProtection: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  passwordProtectionInvoiceItem: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  paymentMethod: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  perimeter: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  perimeterLink: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  permissions: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  postgres: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  postgresStoreTokenSet: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  previewDeploymentSuffix: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  privateCloudAccount: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  privateLinkEndpoint: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  privateNpmUsage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  productionAliasProtectionBypass: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  productionShareableLink: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  project: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectAccessGroup: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectAnalyticsSampling: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectAnalyticsUsage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectCheck: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectCheckRun: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectDeploymentExpiration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectDeploymentHook: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectDeploymentProtectionStrict: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectDomain: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectDomainCheckConfig: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectDomainMove: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectDomainVerify: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectEnvVars: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectEnvVarsProduction: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectEnvVarsUnownedByIntegration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectEvent: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectFlags: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectFlagsOverride: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectFlagsOverrideProduction: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectFlagsProduction: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectFlagsSdkKey: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectFromV0: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectId: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectIntegrationConfiguration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectLink: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectMember: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectMonitoring: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectOIDCToken: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectPermissions: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectProductionBranch: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectProtectionBypass: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectRollingRelease: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectRoutes: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectSetting: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectSupportCase: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectSupportCaseComment: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectTier: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectTransfer: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectTransferIn: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectTransferOut: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectTransferRequest: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  projectUsage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  proTrialOnboarding: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  rateLimit: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  redis: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  redisStoreTokenSet: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  remoteCaching: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  repository: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  samlConfig: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  schedule: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  schedulePreview: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  seawallConfig: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  secret: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  securityConfig: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  securityPlusConfiguration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  sensitiveEnvironmentVariablePolicy: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  setting: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  shareableLink: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  shareableLinkStrict: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  sharedEnvVarConnection: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  sharedEnvVars: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  sharedEnvVarsProduction: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  skewProtection: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  space: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  spaceRun: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  storeIsLocked: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  storeTokenSetSensitive: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  storeTransfer: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  supportCase: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  supportCaseComment: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  team: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamAccessRequest: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamFellowMembership: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamGitExclusivity: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamInvite: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamInviteCode: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamInviteLink: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamJoin: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamMemberMfaStatus: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamMicrofrontends: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamOwnMembership: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamOwnMembershipDisconnectSAML: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamSudo: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  teamTokenInvalidation: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  token: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  toolbarComment: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  trustedIps: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  trustedSources: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  usage: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  usageCycle: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  user: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  userConnection: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  userMfaConfiguration: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  userPreference: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  userSudo: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  v0Chat: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  vcrRepository: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  vercelAppInstallation: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  vercelAppInstallationRequest: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  vercelAuth: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  vercelRun: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  vpcPeeringConnection: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  webAnalytics: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  webAnalyticsPlan: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  webAuthn: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  webhook: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  'webhook-event': t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                  workflowRunData: t.Optional(
                    t.Array(ACLActionSchema, {
                      description:
                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                    }),
                  ),
                },
                {
                  description:
                    'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                },
              ),
            ),
            productionDeploymentsFastLane: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            protectedSourcemaps: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            protectionBypass: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.Object({
                    configurationId: t.String(),
                    createdAt: t.Number(),
                    createdBy: t.String(),
                    integrationId: t.String(),
                    scope: t.Literal('integration-automation-bypass'),
                  }),
                  t.Object({
                    createdAt: t.Number(),
                    createdBy: t.String(),
                    isEnvVar: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'When there was only one bypass, it was automatically set as an env var on deployments. With multiple bypasses, there is always one bypass that is selected as the default, and gets set as an env var on deployments. As this is a new field, undefined means that the bypass is the env var. If there are any automation bypasses, exactly one must be the env var.',
                      }),
                    ),
                    note: t.Optional(
                      t.String({
                        description: 'Optional note about the bypass to be displayed in the UI',
                      }),
                    ),
                    scope: t.Literal('automation-bypass'),
                  }),
                ]),
              ),
            ),
            protectionConfig: t.Optional(
              t.Object({
                sandboxUrls: t.Optional(
                  t.Object({
                    inheritDeploymentProtection: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)]),
                    ),
                  }),
                ),
              }),
            ),
            resourceConfig: t.Object(
              {
                buildMachineElasticLastUpdated: t.Optional(t.Number()),
                buildMachineElasticReason: t.Optional(
                  t.UnionEnum(
                    [
                      'basic-floor',
                      'build-timeout-failure',
                      'enospc-failure',
                      'enterprise-floor',
                      'high-peak-disk',
                      'high-peak-memory',
                      'long-build-duration',
                      'oom-failure',
                      'short-build-duration',
                      'sustained-high-cpu',
                    ],
                    { default: undefined },
                  ),
                ),
                buildMachineElasticTransition: t.Optional(
                  t.Object({
                    algorithmVersion: t.String(),
                    at: t.Number(),
                    direction: t.UnionEnum(['downgrade', 'upgrade'], { default: undefined }),
                  }),
                ),
                buildMachineSelection: t.Optional(
                  t.UnionEnum(['elastic', 'fixed'], { default: undefined }),
                ),
                buildQueue: t.Optional(
                  t.Object({
                    configuration: t.Optional(
                      t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                        default: undefined,
                      }),
                    ),
                  }),
                ),
                elasticBuildMachine: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        cores: t.Literal(4),
                        label: t.Literal('standard'),
                        memory: t.Literal(8192),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      {
                        cores: t.Literal(8),
                        label: t.Literal('enhanced'),
                        memory: t.Literal(16384),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      {
                        cores: t.Literal(14),
                        label: t.Literal('14cpu-28gb'),
                        memory: t.Literal(28672),
                      },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                    t.Object(
                      { cores: t.Literal(30), label: t.Literal('turbo'), memory: t.Literal(61440) },
                      {
                        description:
                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                      },
                    ),
                  ]),
                ),
                elasticConcurrencyEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                enableFunctionsBeta: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                fluid: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                functionDefaultMemoryType: t.Optional(
                  t.UnionEnum(['performance', 'performance_xl', 'standard', 'standard_legacy'], {
                    default: undefined,
                  }),
                ),
                functionDefaultRegions: t.Array(t.String()),
                functionDefaultTimeout: t.Optional(t.Number()),
                functionZeroConfigFailover: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)]),
                ),
                isNSNBDisabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                buildMachineType: t.Optional(
                  t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
              },
            ),
            rollbackDescription: t.Optional(
              t.Object(
                {
                  createdAt: t.Number({
                    description: 'Timestamp of when the rollback was requested.',
                  }),
                  description: t.String({
                    description:
                      'User-supplied explanation of why they rolled back the project. Limited to 250 characters.',
                  }),
                  principal: t.Optional(
                    t.Union([
                      t.Object(
                        {
                          type: t.Literal('user'),
                          via: t.Union([
                            t.Union([
                              t.Object(
                                {
                                  app: t.Object({
                                    clientId: t.Optional(
                                      t.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: t.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: t.Literal('app'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                              t.Object(
                                {
                                  integration: t.Object({
                                    configurationId: t.String(),
                                    integrationId: t.String(),
                                  }),
                                  type: t.Literal('integration'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                            ]),
                            t.Null(),
                          ]),
                          user: t.Object({ id: t.String() }),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      t.Object(
                        { project: t.Object({ id: t.String() }), type: t.Literal('project') },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      t.Object(
                        {
                          app: t.Object({
                            clientId: t.Optional(
                              t.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: t.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: t.Literal('app'),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      t.Object(
                        {
                          integration: t.Object({
                            configurationId: t.String(),
                            integrationId: t.String(),
                          }),
                          type: t.Literal('integration'),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      t.Object(
                        { type: t.Literal('system') },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                    ]),
                  ),
                  userId: t.Optional(
                    t.String({
                      description:
                        'The ID of the user who rolled back the project, when the principal was a user.',
                    }),
                  ),
                  username: t.Optional(
                    t.String({
                      description:
                        'The username of the user who rolled back the project, when the principal was a user.',
                    }),
                  ),
                },
                {
                  description:
                    'Description of why a project was rolled back, and by whom. Note that lastAliasRequest contains the from/to details of the rollback.',
                },
              ),
            ),
            rollingRelease: t.Optional(
              t.Union([
                t.Object(
                  {
                    canaryResponseHeader: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        example: false,
                        description:
                          'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
                      }),
                    ),
                    stages: t.Optional(
                      t.Union([
                        t.Array(
                          t.Object(
                            {
                              duration: t.Optional(
                                t.Number({
                                  example: 600,
                                  description:
                                    'Duration in minutes for automatic advancement to the next stage',
                                }),
                              ),
                              linearShift: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)], {
                                  example: false,
                                  description:
                                    'Whether to linearly shift traffic over the duration of this stage',
                                }),
                              ),
                              requireApproval: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)], {
                                  example: false,
                                  description:
                                    'Whether or not this stage requires manual approval to proceed',
                                }),
                              ),
                              targetPercentage: t.Number({
                                example: 25,
                                description:
                                  'The percentage of traffic to serve to the canary deployment (0-100)',
                              }),
                            },
                            {
                              description:
                                'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                            },
                          ),
                          {
                            description:
                              'An array of all the stages required during a deployment release. Each stage defines a target percentage and advancement rules. The final stage must always have targetPercentage: 100.',
                          },
                        ),
                        t.Null(),
                      ]),
                    ),
                    target: t.String({
                      example: 'production',
                      description:
                        'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
                    }),
                  },
                  {
                    description:
                      'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
                  },
                ),
                t.Null(),
              ]),
            ),
            rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
            sandbox: t.Optional(
              t.Object({
                failoverRegions: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'arn1',
                        'bom1',
                        'cdg1',
                        'cle1',
                        'cpt1',
                        'dub1',
                        'fra1',
                        'gru1',
                        'hkg1',
                        'hnd1',
                        'iad1',
                        'icn1',
                        'kix1',
                        'lhr1',
                        'pdx1',
                        'sfo1',
                        'sin1',
                        'syd1',
                        'yul1',
                      ],
                      { default: undefined },
                    ),
                  ),
                ),
                region: t.Optional(
                  t.UnionEnum(
                    [
                      'arn1',
                      'bom1',
                      'cdg1',
                      'cle1',
                      'cpt1',
                      'dub1',
                      'fra1',
                      'gru1',
                      'hkg1',
                      'hnd1',
                      'iad1',
                      'icn1',
                      'kix1',
                      'lhr1',
                      'pdx1',
                      'sfo1',
                      'sin1',
                      'syd1',
                      'yul1',
                    ],
                    { default: undefined },
                  ),
                ),
              }),
            ),
            security: t.Optional(
              t.Object({
                attackModeActiveUntil: t.Optional(t.Union([t.Number(), t.Null()])),
                attackModeEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                attackModeUpdatedAt: t.Optional(t.Number()),
                botIdEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                firewallBypassIps: t.Optional(t.Array(t.String())),
                firewallConfigVersion: t.Optional(t.Number()),
                firewallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                firewallSeawallEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                firewallUpdatedAt: t.Optional(t.Number()),
                ja3Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                ja4Enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                log_headers: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
                managedRules: t.Optional(
                  t.Union([
                    t.Object({
                      ai_bots: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                      bot_filter: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                      owasp: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                      traffic_sources: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                      vercel_ruleset: t.Object({
                        action: t.Optional(
                          t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                        ),
                        active: t.Union([t.Literal(false), t.Literal(true)]),
                      }),
                    }),
                    t.Null(),
                  ]),
                ),
                pageIntegrityEnabled: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
                  }),
                ),
                rulesets: t.Optional(
                  t.Record(
                    t.String(),
                    t.Object({
                      action: t.UnionEnum(
                        ['allow', 'bypass', 'challenge', 'deny', 'log', 'rate_limit', 'redirect'],
                        { default: undefined },
                      ),
                      actionDuration: t.Optional(t.Union([t.String(), t.Null()])),
                      bypassSystem: t.Optional(
                        t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
                      ),
                      logHeaders: t.Optional(t.Union([t.Array(t.String()), t.Literal('*')])),
                      rateLimit: t.Optional(
                        t.Union([
                          t.Object({
                            action: t.Optional(
                              t.Union([
                                t.Union([
                                  t.Literal('challenge'),
                                  t.Literal('deny'),
                                  t.Literal('log'),
                                  t.Literal('rate_limit'),
                                  t.Null(),
                                ]),
                                t.Null(),
                              ]),
                            ),
                            algo: t.UnionEnum(['fixed_window', 'token_bucket'], {
                              default: undefined,
                            }),
                            keys: t.Array(t.String()),
                            limit: t.Number(),
                            window: t.Number(),
                          }),
                          t.Null(),
                        ]),
                      ),
                      redirect: t.Optional(
                        t.Union([
                          t.Object({
                            location: t.String(),
                            permanent: t.Union([t.Literal(false), t.Literal(true)]),
                          }),
                          t.Null(),
                        ]),
                      ),
                    }),
                  ),
                ),
              }),
            ),
            serverlessFunctionZeroConfigFailover: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)]),
            ),
            services: t.Optional(
              t.Array(
                t.Object({
                  framework: t.Optional(
                    t.UnionEnum(
                      [
                        'actix-web',
                        'angular',
                        'ash',
                        'astro',
                        'axum',
                        'blitzjs',
                        'brunch',
                        'bun',
                        'container',
                        'create-react-app',
                        'django',
                        'docusaurus',
                        'docusaurus-2',
                        'dojo',
                        'eleventy',
                        'elysia',
                        'ember',
                        'eve',
                        'express',
                        'factory-eve',
                        'fastapi',
                        'fasthtml',
                        'fastify',
                        'flask',
                        'gatsby',
                        'go',
                        'gridsome',
                        'h3',
                        'hexo',
                        'hono',
                        'hugo',
                        'hydrogen',
                        'ionic-angular',
                        'ionic-react',
                        'jekyll',
                        'koa',
                        'mastra',
                        'middleman',
                        'nestjs',
                        'nextjs',
                        'nitro',
                        'node',
                        'nuxtjs',
                        'parcel',
                        'polymer',
                        'preact',
                        'python',
                        'react-router',
                        'redwoodjs',
                        'remix',
                        'ruby',
                        'rust',
                        'saber',
                        'sanity',
                        'sanity-v2',
                        'sapper',
                        'scully',
                        'services',
                        'solidstart',
                        'solidstart-1',
                        'stencil',
                        'storybook',
                        'svelte',
                        'sveltekit',
                        'sveltekit-1',
                        'tanstack-start',
                        'tanstack-start-lovable',
                        'umijs',
                        'vite',
                        'vitepress',
                        'vue',
                        'vuepress',
                        'xmcp',
                        'zola',
                      ],
                      {
                        description:
                          'Framework slug, when the service has one (omitted otherwise).',
                        default: undefined,
                      },
                    ),
                  ),
                  runtime: t.Optional(
                    t.String({
                      description:
                        "Generic runtime, e.g. 'node' | 'python' | 'go' | 'ruby' | 'rust' (Service.runtime). Omitted for static builds.",
                    }),
                  ),
                  serviceName: t.String({
                    description: 'Service name from the deployment (Service.name).',
                  }),
                  serviceType: t.Optional(
                    t.UnionEnum(['cron', 'job', 'web', 'worker'], {
                      description:
                        'Service kind (Service.type). Omitted for schemas that do not define one.',
                      default: undefined,
                    }),
                  ),
                }),
              ),
            ),
            skewProtectionAllowedDomains: t.Optional(t.Array(t.String())),
            skewProtectionBoundaryAt: t.Optional(t.Number()),
            skewProtectionMaxAge: t.Optional(t.Number()),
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
            ssoProtection: t.Optional(
              t.Union([
                t.Object({
                  april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
                    t.Union([
                      t.Union([
                        t.Literal('all'),
                        t.Literal('all_except_custom_domains'),
                        t.Literal('preview'),
                        t.Literal('prod_deployment_urls_and_all_previews'),
                        t.Null(),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  cve55182MigrationAppliedFrom: t.Optional(
                    t.Union([
                      t.Union([
                        t.Literal('all'),
                        t.Literal('all_except_custom_domains'),
                        t.Literal('preview'),
                        t.Literal('prod_deployment_urls_and_all_previews'),
                        t.Null(),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  deploymentType: t.UnionEnum(
                    [
                      'all',
                      'all_except_custom_domains',
                      'preview',
                      'prod_deployment_urls_and_all_previews',
                    ],
                    { default: undefined },
                  ),
                }),
                t.Null(),
              ]),
            ),
            staticIps: t.Optional(
              t.Object({
                builds: t.Union([t.Literal(false), t.Literal(true)]),
                enabled: t.Union([t.Literal(false), t.Literal(true)]),
                regions: t.Array(t.String()),
              }),
            ),
            targets: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.Object({
                    alias: t.Optional(t.Array(t.String())),
                    aliasAssigned: t.Optional(
                      t.Union([
                        t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]),
                        t.Null(),
                      ]),
                    ),
                    aliasError: t.Optional(
                      t.Union([t.Object({ code: t.String(), message: t.String() }), t.Null()]),
                    ),
                    aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
                    automaticAliases: t.Optional(t.Array(t.String())),
                    branchMatcher: t.Optional(
                      t.Object({
                        pattern: t.String({
                          description: 'The pattern to match against branch names',
                        }),
                        type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                          description: 'The type of matching to perform',
                          default: undefined,
                        }),
                      }),
                    ),
                    buildingAt: t.Optional(t.Number()),
                    builds: t.Optional(
                      t.Array(
                        t.Object({
                          dest: t.Optional(t.String()),
                          src: t.Optional(t.String()),
                          use: t.String(),
                        }),
                      ),
                    ),
                    checksConclusion: t.Optional(
                      t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], {
                        default: undefined,
                      }),
                    ),
                    checksState: t.Optional(
                      t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
                    ),
                    connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    connectConfigurationId: t.Optional(t.String()),
                    createdAt: t.Number(),
                    createdIn: t.String(),
                    creator: t.Union([
                      t.Object({
                        email: t.String(),
                        githubLogin: t.Optional(t.String()),
                        gitlabLogin: t.Optional(t.String()),
                        uid: t.String(),
                        username: t.String(),
                      }),
                      t.Null(),
                    ]),
                    deletedAt: t.Optional(t.Number()),
                    deploymentHostname: t.String(),
                    forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    id: t.String(),
                    meta: t.Optional(t.Record(t.String(), t.String())),
                    monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                    name: t.String(),
                    oidcTokenClaims: t.Optional(
                      t.Object({
                        aud: t.String(),
                        custom_environment_id: t.Optional(t.String()),
                        deployment_id: t.Optional(t.String()),
                        environment: t.String(),
                        iss: t.String(),
                        mfe_group_ids: t.Optional(t.Array(t.String())),
                        owner: t.String(),
                        owner_id: t.String(),
                        plan: t.Optional(t.String()),
                        project: t.String(),
                        project_id: t.String(),
                        scope: t.String(),
                        sub: t.String(),
                      }),
                    ),
                    plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
                    previewCommentsEnabled: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        example: false,
                        description:
                          'Whether or not preview comments are enabled for the deployment',
                      }),
                    ),
                    private: t.Union([t.Literal(false), t.Literal(true)]),
                    readyAt: t.Optional(t.Number()),
                    readyState: t.UnionEnum(
                      [
                        'BLOCKED',
                        'BUILDING',
                        'CANCELED',
                        'ERROR',
                        'INITIALIZING',
                        'QUEUED',
                        'READY',
                      ],
                      { default: undefined },
                    ),
                    readySubstate: t.Optional(
                      t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], { default: undefined }),
                    ),
                    requestedAt: t.Optional(t.Number()),
                    target: t.Optional(t.Union([t.String(), t.Null()])),
                    teamId: t.Optional(t.Union([t.String(), t.Null()])),
                    type: t.Literal('LAMBDAS'),
                    url: t.String(),
                    userId: t.Optional(
                      t.String({
                        description:
                          'Present for user creators; omitted for app/integration/system creators.',
                      }),
                    ),
                    withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  }),
                  t.Null(),
                ]),
              ),
            ),
            tier: t.Optional(t.UnionEnum(['critical', 'priority'], { default: undefined })),
            tracing: t.Optional(
              t.Object({
                domains: t.Optional(t.String()),
                ignorePaths: t.Optional(t.Array(t.String())),
                samplingRules: t.Optional(
                  t.Array(
                    t.Object({
                      destination: t.Optional(
                        t.UnionEnum(['external', 'internal'], {
                          description:
                            "Which tracing destination this rule applies to. `internal` is the hidden Vercel production-tracing drain (internal delivery); `external` is any customer-configured drain. Derived from the owning drain's delivery type when project tracing is computed; absent on configs persisted before this field existed.",
                          default: undefined,
                        }),
                      ),
                      env: t.Optional(
                        t.UnionEnum(['preview', 'production'], { default: undefined }),
                      ),
                      rate: t.Number(),
                      requestPath: t.Optional(t.String()),
                    }),
                  ),
                ),
              }),
            ),
            transferCompletedAt: t.Optional(t.Number()),
            transferredFromAccountId: t.Optional(t.String()),
            transferStartedAt: t.Optional(t.Number()),
            transferToAccountId: t.Optional(t.String()),
            trustedIps: t.Optional(
              t.Union([
                t.Union([
                  t.Object({
                    addresses: t.Array(
                      t.Object({ note: t.Optional(t.String()), value: t.String() }),
                    ),
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'all_except_custom_domains',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                        'production',
                      ],
                      { default: undefined },
                    ),
                    protectionMode: t.UnionEnum(['additional', 'exclusive'], {
                      default: undefined,
                    }),
                  }),
                  t.Object({
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'all_except_custom_domains',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                        'production',
                      ],
                      { default: undefined },
                    ),
                  }),
                ]),
                t.Null(),
              ]),
            ),
            trustedSources: t.Optional(
              t.Union([
                t.Object({
                  enableVercelCiSameRepository: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description:
                        "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
                    }),
                  ),
                  oidcProviders: t.Optional(
                    t.Record(
                      t.String(),
                      t.Array(
                        t.Object({
                          to: t.Union([
                            t.Object(
                              {
                                preset: t.Optional(t.Literal('all-custom')),
                                slugs: t.Array(t.String(), {
                                  description:
                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                }),
                              },
                              {
                                description:
                                  'The target envs on the current project that may be accessed.',
                              },
                            ),
                            t.Object(
                              {
                                preset: t.Literal('all-custom'),
                                slugs: t.Optional(
                                  t.Array(t.String(), {
                                    description:
                                      'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'The target envs on the current project that may be accessed.',
                              },
                            ),
                          ]),
                          claims: t.Record(t.String(), t.Array(t.String())),
                          label: t.Optional(t.String()),
                        }),
                      ),
                    ),
                  ),
                  projects: t.Optional(
                    t.Record(
                      t.String(),
                      t.Object({
                        customAllow: t.Optional(
                          t.Array(
                            t.Object(
                              {
                                from: t.Union([
                                  t.Object(
                                    {
                                      preset: t.Optional(t.Literal('all-custom')),
                                      slugs: t.Array(t.String(), {
                                        description:
                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                      }),
                                    },
                                    {
                                      description:
                                        'The source envs on the trusted project that are allowed to access `to`.',
                                    },
                                  ),
                                  t.Object(
                                    {
                                      preset: t.Literal('all-custom'),
                                      slugs: t.Optional(
                                        t.Array(t.String(), {
                                          description:
                                            'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'The source envs on the trusted project that are allowed to access `to`.',
                                    },
                                  ),
                                ]),
                                to: t.Union([
                                  t.Object(
                                    {
                                      preset: t.Optional(t.Literal('all-custom')),
                                      slugs: t.Array(t.String(), {
                                        description:
                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                      }),
                                    },
                                    {
                                      description:
                                        'The target envs on the current project that may be accessed.',
                                    },
                                  ),
                                  t.Object(
                                    {
                                      preset: t.Literal('all-custom'),
                                      slugs: t.Optional(
                                        t.Array(t.String(), {
                                          description:
                                            'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'The target envs on the current project that may be accessed.',
                                    },
                                  ),
                                ]),
                              },
                              {
                                description:
                                  'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                              },
                            ),
                            {
                              description:
                                'Optional overrides for the default same-env-by-slug matching. Provide explicit rules to allow cross-env access or presets. An empty array denies all access and is only allowed for the current project.',
                            },
                          ),
                        ),
                        label: t.Optional(t.String()),
                      }),
                    ),
                  ),
                }),
                t.Null(),
              ]),
            ),
            updatedAt: t.Optional(t.Number()),
            usageStatus: t.Optional(
              t.Object({
                bypassThrottleUntil: t.Optional(
                  t.Number({
                    description:
                      'Timestamp until which throttling is bypassed (project pays list rates for overage).',
                  }),
                ),
                exceededAllowanceUntil: t.Optional(
                  t.Number({
                    description:
                      'Timestamp until which the project has exceeded its CDN allowance.',
                  }),
                ),
                kind: t.Literal('flat', {
                  description: "Billing mode. Always 'flat' for flat-rate projects.",
                }),
                teamThrottled: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Synced from `team.billing.usageStatus.throttled`. When `true`, the team has throttled all of its projects regardless of `throttled`. The effective throttle the CDN enforces is `throttled || teamThrottled`.',
                  }),
                ),
                throttled: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Per-project throttle, set explicitly for this project (e.g. via the per-project Flat Rate CDN endpoint).',
                  }),
                ),
              }),
            ),
            v0: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            v0Created: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            vercelFlags: t.Optional(
              t.Object({
                enabledAt: t.Optional(
                  t.Number({
                    description:
                      "When Flags were enabled for the project, taken from the Flags settings row's `createdAt`. Recorded by `@api/api-feature-flags` on flags sync.",
                  }),
                ),
              }),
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
          }),
        ),
      }),
    ]),
    t.Null(),
  ]),
  addProjectDomainParams: t.Object({
    projectId: t.String({ description: 'The unique project identifier or the project name' }),
  }),
  addProjectDomainQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  addProjectDomainBody: t.Object({
    name: t.String({ example: 'www.example.com', description: 'The project domain name' }),
    gitBranch: t.Optional(
      t.Union([
        t.String({
          maxLength: 250,
          example: null,
          description: 'Git branch to link the project domain',
        }),
        t.Null(),
      ]),
    ),
    customEnvironmentId: t.Optional(
      t.String({ description: 'The unique custom environment identifier within the project' }),
    ),
    redirect: t.Optional(
      t.Union([
        t.String({ example: 'foobar.com', description: 'Target destination domain for redirect' }),
        t.Null(),
      ]),
    ),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Null(), t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308)], {
          example: 307,
          description: 'Status code for domain redirect',
        }),
        t.Null(),
      ]),
    ),
  }),
  addProjectDomainResponse200: t.Object({
    apexName: t.String(),
    createdAt: t.Optional(t.Number()),
    customEnvironmentId: t.Optional(t.Union([t.String(), t.Null()])),
    gitBranch: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.String(),
    projectId: t.String(),
    redirect: t.Optional(t.Union([t.String(), t.Null()])),
    redirectStatusCode: t.Optional(
      t.Union([
        t.Union([t.Literal(301), t.Literal(302), t.Literal(307), t.Literal(308), t.Null()]),
        t.Null(),
      ]),
    ),
    updatedAt: t.Optional(t.Number()),
    verification: t.Optional(
      t.Array(
        t.Object(
          { domain: t.String(), reason: t.String(), type: t.String(), value: t.String() },
          {
            description:
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
          },
        ),
        {
          description:
            'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        },
      ),
    ),
    verified: t.Union([t.Literal(false), t.Literal(true)], {
      description:
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
    }),
  }),
  filterProjectEnvsParams: t.Object({
    projectId: t.String({
      example: 'prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA',
      description: 'The unique project identifier or the project name',
    }),
  }),
  filterProjectEnvsQuery: t.Object({
    gitBranch: t.Optional(
      t.String({
        maxLength: 250,
        example: 'feature-1',
        description:
          'If defined, the git branch of the environment variable to filter the results (must have target=preview)',
      }),
    ),
    decrypt: t.Optional(
      t.UnionEnum(['true', 'false'], {
        example: 'true',
        description: 'If true, the environment variable value will be decrypted',
        deprecated: true,
        default: undefined,
      }),
    ),
    source: t.Optional(
      t.String({
        example: 'vercel-cli:pull',
        description: 'The source that is calling the endpoint.',
      }),
    ),
    customEnvironmentId: t.Optional(
      t.String({
        example: 'env_123abc4567',
        description: 'The unique custom environment identifier within the project',
      }),
    ),
    customEnvironmentSlug: t.Optional(
      t.String({
        example: 'my-custom-env',
        description: 'The custom environment slug (name) within the project',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  filterProjectEnvsResponse200: t.Union([
    t.Object({
      comment: t.Optional(t.String()),
      configurationId: t.Optional(t.Union([t.String(), t.Null()])),
      contentHint: t.Optional(
        t.Union([
          t.Union([
            t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-read-only-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
            t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
            t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
            t.Object({
              integrationConfigurationId: t.String(),
              integrationId: t.String(),
              integrationProductId: t.String(),
              storeId: t.String(),
              type: t.Literal('integration-store-secret'),
            }),
            t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
          ]),
          t.Null(),
        ]),
      ),
      createdAt: t.Optional(t.Number()),
      createdBy: t.Optional(t.Union([t.String(), t.Null()])),
      customEnvironmentIds: t.Optional(t.Array(t.String())),
      decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
      edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
      gitBranch: t.Optional(t.String()),
      id: t.Optional(t.String()),
      key: t.String(),
      securityIssues: t.Array(
        t.UnionEnum(['flags-secret-needs-split', 'readable-secret'], { default: undefined }),
      ),
      sunsetSecretId: t.Optional(
        t.String({
          description:
            'This is used to identify variables that have been migrated from type secret to sensitive.',
        }),
      ),
      system: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      target: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
              default: undefined,
            }),
          ),
          t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
            default: undefined,
          }),
        ]),
      ),
      type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
        default: undefined,
      }),
      updatedAt: t.Optional(t.Number()),
      updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
      value: t.String(),
      visibility: t.Optional(
        t.UnionEnum(['config', 'secret'], {
          description:
            'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
          default: undefined,
        }),
      ),
    }),
    t.Object({
      envs: t.Array(
        t.Object({
          comment: t.Optional(t.String()),
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          contentHint: t.Optional(
            t.Union([
              t.Union([
                t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                t.Object({
                  storeId: t.String(),
                  type: t.Literal('redis-rest-api-read-only-token'),
                }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                t.Object({
                  integrationConfigurationId: t.String(),
                  integrationId: t.String(),
                  integrationProductId: t.String(),
                  storeId: t.String(),
                  type: t.Literal('integration-store-secret'),
                }),
                t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
              ]),
              t.Null(),
            ]),
          ),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          customEnvironmentIds: t.Optional(t.Array(t.String())),
          decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          key: t.String(),
          securityIssues: t.Array(
            t.UnionEnum(['flags-secret-needs-split', 'readable-secret'], { default: undefined }),
          ),
          sunsetSecretId: t.Optional(
            t.String({
              description:
                'This is used to identify variables that have been migrated from type secret to sensitive.',
            }),
          ),
          system: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
                  default: undefined,
                }),
              ),
              t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
                default: undefined,
              }),
            ]),
          ),
          type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
            default: undefined,
          }),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.String(),
          visibility: t.Optional(
            t.UnionEnum(['config', 'secret'], {
              description:
                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
              default: undefined,
            }),
          ),
        }),
      ),
      pagination: PaginationSchema,
    }),
    t.Object(
      {
        envs: t.Array(
          t.Object({
            comment: t.Optional(t.String()),
            configurationId: t.Optional(t.Union([t.String(), t.Null()])),
            contentHint: t.Optional(
              t.Union([
                t.Union([
                  t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                  t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                  t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                  t.Object({
                    storeId: t.String(),
                    type: t.Literal('redis-rest-api-read-only-token'),
                  }),
                  t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                  t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                  t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                  t.Object({
                    integrationConfigurationId: t.String(),
                    integrationId: t.String(),
                    integrationProductId: t.String(),
                    storeId: t.String(),
                    type: t.Literal('integration-store-secret'),
                  }),
                  t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
                ]),
                t.Null(),
              ]),
            ),
            createdAt: t.Optional(t.Number()),
            createdBy: t.Optional(t.Union([t.String(), t.Null()])),
            customEnvironmentIds: t.Optional(t.Array(t.String())),
            decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
            edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
            gitBranch: t.Optional(t.String()),
            id: t.Optional(t.String()),
            key: t.String(),
            securityIssues: t.Array(
              t.UnionEnum(['flags-secret-needs-split', 'readable-secret'], { default: undefined }),
            ),
            sunsetSecretId: t.Optional(
              t.String({
                description:
                  'This is used to identify variables that have been migrated from type secret to sensitive.',
              }),
            ),
            system: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            target: t.Optional(
              t.Union([
                t.Array(
                  t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
                    default: undefined,
                  }),
                ),
                t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
                  default: undefined,
                }),
              ]),
            ),
            type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
              default: undefined,
            }),
            updatedAt: t.Optional(t.Number()),
            updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
            value: t.String(),
            visibility: t.Optional(
              t.UnionEnum(['config', 'secret'], {
                description:
                  'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                default: undefined,
              }),
            ),
          }),
        ),
        hiddenProductionEnvCount: t.Number(),
      },
      { description: 'The list of environment variables for the given project' },
    ),
  ]),
  createProjectEnvParams: t.Object({
    projectId: t.String({
      example: 'prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA',
      description: 'The unique project identifier or the project name',
    }),
  }),
  createProjectEnvQuery: t.Object({
    upsert: t.Optional(
      t.String({
        example: 'true',
        description: 'Allow override of environment variable if it already exists',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createProjectEnvBody: t.Union([
    t.Union([t.Unknown(), t.Unknown()]),
    t.Array(t.Union([t.Unknown(), t.Unknown()])),
  ]),
  createProjectEnvResponse201: t.Object({
    created: t.Optional(
      t.Union([
        t.Object({
          comment: t.Optional(t.String()),
          configurationId: t.Optional(t.Union([t.String(), t.Null()])),
          contentHint: t.Optional(
            t.Union([
              t.Union([
                t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                t.Object({
                  storeId: t.String(),
                  type: t.Literal('redis-rest-api-read-only-token'),
                }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                t.Object({
                  integrationConfigurationId: t.String(),
                  integrationId: t.String(),
                  integrationProductId: t.String(),
                  storeId: t.String(),
                  type: t.Literal('integration-store-secret'),
                }),
                t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
              ]),
              t.Null(),
            ]),
          ),
          createdAt: t.Optional(t.Number()),
          createdBy: t.Optional(t.Union([t.String(), t.Null()])),
          customEnvironmentIds: t.Optional(t.Array(t.String())),
          decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
          edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
          gitBranch: t.Optional(t.String()),
          id: t.Optional(t.String()),
          internalContentHint: t.Optional(
            t.Union([
              t.Object(
                {
                  encryptedValue: t.String({
                    description:
                      'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                  }),
                  type: t.Literal('flags-secret'),
                },
                {
                  description: 'Similar to `contentHints`, but should not be exposed to the user.',
                },
              ),
              t.Null(),
            ]),
          ),
          key: t.String(),
          legacyValue: t.Optional(
            t.String({
              description:
                'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
            }),
          ),
          sunsetSecretId: t.Optional(
            t.String({
              description:
                'This is used to identify variables that have been migrated from type secret to sensitive.',
            }),
          ),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
              ),
              t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
            ]),
          ),
          type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
            default: undefined,
          }),
          updatedAt: t.Optional(t.Number()),
          updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
          value: t.String(),
          visibility: t.Optional(
            t.UnionEnum(['config', 'secret'], {
              description:
                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
              default: undefined,
            }),
          ),
          vsmValue: t.Optional(t.String()),
          system: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        }),
        t.Array(
          t.Object({
            comment: t.Optional(t.String()),
            configurationId: t.Optional(t.Union([t.String(), t.Null()])),
            contentHint: t.Optional(
              t.Union([
                t.Union([
                  t.Object({ storeId: t.String(), type: t.Literal('redis-url') }),
                  t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-url') }),
                  t.Object({ storeId: t.String(), type: t.Literal('redis-rest-api-token') }),
                  t.Object({
                    storeId: t.String(),
                    type: t.Literal('redis-rest-api-read-only-token'),
                  }),
                  t.Object({ storeId: t.String(), type: t.Literal('blob-read-write-token') }),
                  t.Object({ storeId: t.String(), type: t.Literal('blob-store-id') }),
                  t.Object({ storeId: t.String(), type: t.Literal('blob-webhook-public-key') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-url') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-url-non-pooling') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-prisma-url') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-user') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-host') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-password') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-database') }),
                  t.Object({ storeId: t.String(), type: t.Literal('postgres-url-no-ssl') }),
                  t.Object({
                    integrationConfigurationId: t.String(),
                    integrationId: t.String(),
                    integrationProductId: t.String(),
                    storeId: t.String(),
                    type: t.Literal('integration-store-secret'),
                  }),
                  t.Object({ projectId: t.String(), type: t.Literal('flags-connection-string') }),
                ]),
                t.Null(),
              ]),
            ),
            createdAt: t.Optional(t.Number()),
            createdBy: t.Optional(t.Union([t.String(), t.Null()])),
            customEnvironmentIds: t.Optional(t.Array(t.String())),
            decrypted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
            edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
            gitBranch: t.Optional(t.String()),
            id: t.Optional(t.String()),
            internalContentHint: t.Optional(
              t.Union([
                t.Object(
                  {
                    encryptedValue: t.String({
                      description:
                        'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                    }),
                    type: t.Literal('flags-secret'),
                  },
                  {
                    description:
                      'Similar to `contentHints`, but should not be exposed to the user.',
                  },
                ),
                t.Null(),
              ]),
            ),
            key: t.String(),
            legacyValue: t.Optional(
              t.String({
                description:
                  'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
              }),
            ),
            sunsetSecretId: t.Optional(
              t.String({
                description:
                  'This is used to identify variables that have been migrated from type secret to sensitive.',
              }),
            ),
            target: t.Optional(
              t.Union([
                t.Array(t.String()),
                t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
              ]),
            ),
            type: t.UnionEnum(['encrypted', 'plain', 'secret', 'sensitive', 'system'], {
              default: undefined,
            }),
            updatedAt: t.Optional(t.Number()),
            updatedBy: t.Optional(t.Union([t.String(), t.Null()])),
            value: t.String(),
            visibility: t.Optional(
              t.UnionEnum(['config', 'secret'], {
                description:
                  'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                default: undefined,
              }),
            ),
            vsmValue: t.Optional(t.String()),
            system: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          }),
        ),
      ]),
    ),
    failed: t.Array(
      t.Object({
        error: t.Object({
          action: t.Optional(t.String()),
          code: t.String(),
          envVarId: t.Optional(t.String()),
          envVarKey: t.Optional(t.String()),
          gitBranch: t.Optional(t.String()),
          key: t.Optional(t.String()),
          link: t.Optional(t.String()),
          message: t.String(),
          project: t.Optional(t.String()),
          target: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['development', 'development', 'preview', 'preview', 'production'], {
                  default: undefined,
                }),
              ),
              t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
            ]),
          ),
          value: t.Optional(
            t.Union([
              t.String(),
              t.Array(
                t.UnionEnum(['production', 'preview', 'development'], { default: undefined }),
              ),
            ]),
          ),
        }),
      }),
    ),
  }),
  requestPromoteParams: t.Object({ projectId: t.String(), deploymentId: t.String() }),
  requestPromoteQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
} as const

export type V10Model = { [k in keyof typeof V10Model]: UnwrapSchema<(typeof V10Model)[k]> }
