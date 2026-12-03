import { t, type UnwrapSchema } from 'elysia'
import { FlagJSONValueSchema } from '../../components/schemas'

export const V13Model = {
  getDeploymentParams: t.Object({
    idOrUrl: t.String({
      example: 'dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ',
      description: 'The unique identifier or hostname of the deployment.',
    }),
  }),
  getDeploymentQuery: t.Object({
    withGitRepoInfo: t.Optional(
      t.String({
        example: 'true',
        description:
          'When `true`, the response includes the `gitSource` object with the commit SHA, branch name, and connected repository metadata. Defaults to `false`.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getDeploymentResponse200: t.Union([
    t.Object(
      {
        alias: t.Optional(t.Array(t.String())),
        aliasAssigned: t.Union([t.Literal(false), t.Literal(true)]),
        aliasError: t.Optional(
          t.Union([
            t.Object(
              { code: t.String(), message: t.String() },
              {
                example: null,
                description:
                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
              },
            ),
            t.Null(),
          ]),
        ),
        aliasWarning: t.Optional(
          t.Union([
            t.Object({
              action: t.Optional(t.String()),
              code: t.String(),
              link: t.Optional(t.String()),
              message: t.String(),
            }),
            t.Null(),
          ]),
        ),
        duration: t.Object({
          endTime: t.Optional(
            t.Number({
              description: 'Unix timestamp in milliseconds when the build container exited.',
            }),
          ),
          endTimeCapped: t.Optional(
            t.Number({
              description:
                'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
            }),
          ),
          startTime: t.Optional(
            t.Number({
              description: 'Unix timestamp in milliseconds when the deployment entered BUILDING.',
            }),
          ),
          timeForBilling: t.Optional(
            t.Number({
              description:
                'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
            }),
          ),
          timeToContainerExit: t.Optional(
            t.Number({
              description:
                'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
            }),
          ),
          timeToContainerExitCapped: t.Optional(
            t.Number({
              description:
                'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
            }),
          ),
          timeToReady: t.Optional(
            t.Number({
              description:
                'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
            }),
          ),
        }),
        errorCode: t.Optional(t.String()),
        errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
        id: t.String({
          example: 'dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ',
          description: 'A string holding the unique ID of the deployment',
        }),
        readyState: t.UnionEnum(
          ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
          {
            example: 'READY',
            description:
              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
            default: undefined,
          },
        ),
        target: t.Optional(
          t.Union([
            t.Union([t.Literal('production'), t.Literal('staging'), t.Null()], {
              example: null,
              description:
                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          'Returns the reduced deployment view for anonymous (`vcn_`) callers. Pool-team details are withheld.',
      },
    ),
    t.Object({
      alias: t.Optional(
        t.Array(t.String(), {
          example: [],
          description:
            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
        }),
      ),
      aliasAssigned: t.Union([t.Literal(false), t.Literal(true)], {
        example: true,
        description:
          'A boolean that will be true when the aliases from the alias property were assigned successfully',
      }),
      aliasAssignedAt: t.Optional(
        t.Union([t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]), t.Null()]),
      ),
      aliasError: t.Optional(
        t.Union([
          t.Object(
            { code: t.String(), message: t.String() },
            {
              example: null,
              description:
                'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
            },
          ),
          t.Null(),
        ]),
      ),
      aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
      aliasWarning: t.Optional(
        t.Union([
          t.Object({
            action: t.Optional(t.String()),
            code: t.String(),
            link: t.Optional(t.String()),
            message: t.String(),
          }),
          t.Null(),
        ]),
      ),
      alwaysRefuseToBuild: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      atproto: t.Optional(
        t.Union([
          t.Object({ enabled: t.Literal(false) }),
          t.Object({
            enabled: t.Literal(true),
            subscription: t.Object({
              collections: t.Array(t.String()),
              dids: t.Optional(t.Array(t.String())),
              kinds: t.Optional(
                t.Array(
                  t.UnionEnum(['account', 'commit', 'identity', 'sync'], { default: undefined }),
                ),
              ),
              path: t.String(),
            }),
          }),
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
          {
            description:
              'Attribution metadata for the deployment, linking commit author to git and Vercel users. Only populated when the `enable-deployment-attribution` flag is enabled.',
          },
        ),
      ),
      autoAssignCustomDomains: t.Optional(
        t.Union([t.Literal(false), t.Literal(true)], {
          description: 'applies to custom domains only, defaults to `true`',
        }),
      ),
      automaticAliases: t.Optional(t.Array(t.String())),
      bootedAt: t.Number(),
      build: t.Object({ env: t.Array(t.String()) }),
      buildArtifactUrls: t.Optional(t.Array(t.String())),
      buildContainerFinishedAt: t.Optional(
        t.Number({
          description:
            'Since April 2025 it necessary for On-Demand Concurrency Minutes calculation',
        }),
      ),
      buildErrorAt: t.Optional(t.Number()),
      buildingAt: t.Number(),
      builds: t.Optional(
        t.Array(
          t.Object({
            config: t.Optional(t.Object({})),
            src: t.Optional(t.String()),
            use: t.String(),
          }),
        ),
      ),
      buildSkipped: t.Union([t.Literal(false), t.Literal(true)]),
      canceledAt: t.Optional(t.Number()),
      checks: t.Optional(
        t.Object({
          'deployment-alias': t.Object({
            completedAt: t.Optional(t.Number()),
            startedAt: t.Number(),
            state: t.UnionEnum(['failed', 'pending', 'succeeded'], { default: undefined }),
          }),
        }),
      ),
      checksConclusion: t.Optional(
        t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
      ),
      checksState: t.Optional(
        t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
      ),
      config: t.Optional(
        t.Object(
          {
            functionMemoryType: t.UnionEnum(
              ['performance', 'performance_xl', 'standard', 'standard_legacy'],
              { default: undefined },
            ),
            functionTimeout: t.Union([t.Number(), t.Null()]),
            functionType: t.UnionEnum(['fluid', 'standard'], { default: undefined }),
            isUsingActiveCPU: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            resourceConfig: t.Optional(
              t.Object(
                {
                  buildQueue: t.Optional(
                    t.Object(
                      {
                        configuration: t.Optional(
                          t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                            description:
                              'Build resource configuration snapshot for this deployment.',
                            default: undefined,
                          }),
                        ),
                      },
                      { description: 'Build resource configuration snapshot for this deployment.' },
                    ),
                  ),
                  elasticConcurrency: t.Optional(
                    t.UnionEnum(['PROJECT_SETTING', 'SKIP_QUEUE', 'TEAM_SETTING'], {
                      description:
                        'When elastic concurrency is used for this deployment, a value is set. The value tells the reason where the setting was coming from. - TEAM_SETTING: Inherited from team settings - PROJECT_SETTING: Inherited from project settings - SKIP_QUEUE: Manually triggered by user to skip the queues',
                      default: undefined,
                    }),
                  ),
                  buildMachine: t.Optional(
                    t.Object({
                      purchaseType: t.Optional(
                        t.Union([
                          t.Union(
                            [
                              t.Literal('14cpu-28gb'),
                              t.Literal('basic'),
                              t.Literal('enhanced'),
                              t.Literal('standard'),
                              t.Literal('turbo'),
                              t.Null(),
                            ],
                            { description: 'Machine type that was used for the build.' },
                          ),
                          t.Null(),
                        ]),
                      ),
                    }),
                  ),
                },
                { description: 'Build resource configuration snapshot for this deployment.' },
              ),
            ),
            secureComputeFallbackRegion: t.Union([t.String(), t.Null()]),
            secureComputePrimaryRegion: t.Union([t.String(), t.Null()]),
            version: t.Optional(t.Number()),
          },
          {
            description:
              'Since February 2025 the configuration must include snapshot data at the time of deployment creation to capture properties for the /deployments/:id/config endpoint utilized for displaying Deployment Configuration on the frontend This is optional because older deployments may not have this data captured',
          },
        ),
      ),
      connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      connectConfigurationId: t.Optional(t.String()),
      createdAt: t.Number({
        example: 1540257589405,
        description: 'A number containing the date when the deployment was created in milliseconds',
      }),
      createdIn: t.String(),
      creator: t.Object(
        {
          avatar: t.Optional(
            t.String({ description: 'The avatar of the user that created the deployment' }),
          ),
          type: t.Optional(
            t.UnionEnum(['app', 'integration', 'project', 'system', 'user'], {
              description: 'Principal type of the deployment creator.',
              default: undefined,
            }),
          ),
          uid: t.String({
            example: '96SnxkFiMyVKsK3pnoHfx3Hz',
            description:
              'Stable creator id across principal types (user id, app id, integration configuration id, or `system`).',
          }),
          username: t.Optional(
            t.String({
              example: 'john-doe',
              description: 'The username of the user that created the deployment',
            }),
          ),
        },
        { description: 'Information about the deployment creator' },
      ),
      crons: t.Optional(t.Array(t.Object({ path: t.String(), schedule: t.String() }))),
      customEnvironment: t.Optional(
        t.Union([
          t.Object(
            {
              branchMatcher: t.Optional(
                t.Object(
                  {
                    pattern: t.String({ description: 'The pattern to match against branch names' }),
                    type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                      description: 'The type of matching to perform',
                      default: undefined,
                    }),
                  },
                  { description: 'Configuration for matching git branches to this environment' },
                ),
              ),
              createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
              currentDeploymentAliases: t.Optional(
                t.Array(t.String(), { description: 'List of aliases for the current deployment' }),
              ),
              description: t.Optional(
                t.String({ description: "Optional description of the environment's purpose" }),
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
                'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
            },
          ),
          t.Object(
            { id: t.String() },
            {
              description:
                'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
            },
          ),
        ]),
      ),
      defaultRoute: t.Optional(
        t.String({
          description:
            'Computed field that is only available for deployments with a microfrontend configuration.',
        }),
      ),
      deletedAt: t.Optional(
        t.Union([
          t.Number({
            example: 1540257589405,
            description:
              'A number containing the date when the deployment was deleted at milliseconds',
          }),
          t.Null(),
        ]),
      ),
      duration: t.Object({
        endTime: t.Optional(
          t.Number({
            description: 'Unix timestamp in milliseconds when the build container exited.',
          }),
        ),
        endTimeCapped: t.Optional(
          t.Number({
            description:
              'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
          }),
        ),
        startTime: t.Optional(
          t.Number({
            description: 'Unix timestamp in milliseconds when the deployment entered BUILDING.',
          }),
        ),
        timeForBilling: t.Optional(
          t.Number({
            description:
              'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
          }),
        ),
        timeToContainerExit: t.Optional(
          t.Number({
            description:
              'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
          }),
        ),
        timeToContainerExitCapped: t.Optional(
          t.Number({
            description:
              'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
          }),
        ),
        timeToReady: t.Optional(
          t.Number({
            description:
              'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
          }),
        ),
      }),
      env: t.Array(t.String()),
      errorCode: t.Optional(t.String()),
      errorLink: t.Optional(t.String()),
      errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
      errorStep: t.Optional(t.String()),
      flags: t.Optional(
        t.Union([
          t.Object(
            {
              definitions: t.Record(
                t.String(),
                t.Object({
                  description: t.Optional(t.String()),
                  options: t.Optional(
                    t.Array(
                      t.Object({ label: t.Optional(t.String()), value: FlagJSONValueSchema }),
                    ),
                  ),
                  url: t.Optional(t.String()),
                }),
              ),
            },
            {
              description:
                'Flags defined in the Build Output API, used by this deployment. Primarily used by the Toolbar to know about the used flags.',
            },
          ),
          t.Array(
            t.Object(
              {},
              {
                description:
                  'Flags defined in the Build Output API, used by this deployment. Primarily used by the Toolbar to know about the used flags.',
              },
            ),
            {
              description:
                'Flags defined in the Build Output API, used by this deployment. Primarily used by the Toolbar to know about the used flags.',
            },
          ),
        ]),
      ),
      functions: t.Optional(
        t.Union([
          t.Record(
            t.String(),
            t.Object({
              affinity: t.Optional(t.Object({ mode: t.Literal('strict') })),
              architecture: t.Optional(t.UnionEnum(['arm64', 'x86_64'], { default: undefined })),
              excludeFiles: t.Optional(t.String()),
              experimentalTriggers: t.Optional(
                t.Array(
                  t.Union([
                    t.Object(
                      {
                        consumer: t.String({
                          description: 'Name of the consumer group for this trigger (REQUIRED)',
                        }),
                        initialDelaySeconds: t.Optional(
                          t.Number({
                            description:
                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                          }),
                        ),
                        maxConcurrency: t.Optional(
                          t.Number({
                            description:
                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                          }),
                        ),
                        maxDeliveries: t.Optional(
                          t.Number({
                            description:
                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                          }),
                        ),
                        retryAfterSeconds: t.Optional(
                          t.Number({
                            description:
                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                          }),
                        ),
                        topic: t.String({
                          description: 'Name of the queue topic to consume from (REQUIRED)',
                        }),
                        type: t.Literal('queue/v1beta', {
                          description: 'Event type - must be "queue/v1beta" (REQUIRED)',
                        }),
                      },
                      {
                        description:
                          'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                      },
                    ),
                    t.Object(
                      {
                        initialDelaySeconds: t.Optional(
                          t.Number({
                            description:
                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                          }),
                        ),
                        maxConcurrency: t.Optional(
                          t.Number({
                            description:
                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                          }),
                        ),
                        maxDeliveries: t.Optional(
                          t.Number({
                            description:
                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                          }),
                        ),
                        retryAfterSeconds: t.Optional(
                          t.Number({
                            description:
                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                          }),
                        ),
                        topic: t.String({
                          description: 'Name of the queue topic to consume from (REQUIRED)',
                        }),
                        type: t.Literal('queue/v2beta', {
                          description: 'Event type - must be "queue/v2beta" (REQUIRED)',
                        }),
                      },
                      {
                        description:
                          'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                      },
                    ),
                    t.Object({
                      type: t.Literal('schedule/v1beta', {
                        description: 'Event type - must be "schedule/v1beta" (REQUIRED)',
                      }),
                    }),
                  ]),
                ),
              ),
              functionFailoverRegions: t.Optional(t.Array(t.String())),
              includeFiles: t.Optional(t.String()),
              installCommand: t.Optional(
                t.String({
                  description:
                    'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                }),
              ),
              maxConcurrency: t.Optional(t.Number()),
              maxDuration: t.Optional(t.Union([t.Number(), t.Literal('max')])),
              memory: t.Optional(t.Number()),
              perimeter: t.Optional(t.String()),
              regions: t.Optional(t.Array(t.String())),
              runtime: t.Optional(t.String()),
              supportsCancellation: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            }),
          ),
          t.Null(),
        ]),
      ),
      gitRepo: t.Optional(
        t.Union([
          t.Union([
            t.Object({
              defaultBranch: t.String(),
              name: t.String(),
              namespace: t.String(),
              ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
              path: t.String(),
              private: t.Union([t.Literal(false), t.Literal(true)]),
              projectId: t.Number(),
              type: t.Literal('gitlab'),
              url: t.String(),
            }),
            t.Object({
              defaultBranch: t.String(),
              name: t.String(),
              org: t.String(),
              ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
              path: t.String(),
              private: t.Union([t.Literal(false), t.Literal(true)]),
              repo: t.String(),
              repoId: t.Number(),
              repoOwnerId: t.Number(),
              type: t.Literal('github'),
            }),
            t.Object({
              defaultBranch: t.String(),
              name: t.String(),
              owner: t.String(),
              ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
              path: t.String(),
              private: t.Union([t.Literal(false), t.Literal(true)]),
              repoUuid: t.String(),
              slug: t.String(),
              type: t.Literal('bitbucket'),
              workspaceUuid: t.String(),
            }),
            t.Object({
              defaultBranch: t.String(),
              name: t.String(),
              org: t.String(),
              ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
              path: t.String(),
              private: t.Union([t.Literal(false), t.Literal(true)]),
              repo: t.String(),
              type: t.Literal('vercel'),
            }),
            t.Object({
              defaultBranch: t.String(),
              name: t.String(),
              owner: t.String({ description: 'Owner (namespace) slug.' }),
              ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
              path: t.String(),
              private: t.Union([t.Literal(false), t.Literal(true)]),
              repo: t.String(),
              repoId: t.String({ description: 'Origin repository id.' }),
              type: t.Literal('cursor-origin'),
            }),
          ]),
          t.Null(),
        ]),
      ),
      gitSource: t.Optional(
        t.Union([
          t.Object({
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repoId: t.Union([t.String(), t.Number()]),
            sha: t.Optional(t.String()),
            type: t.Literal('github'),
          }),
          t.Object({
            org: t.String(),
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repo: t.String(),
            sha: t.Optional(t.String()),
            type: t.Literal('github'),
          }),
          t.Object({
            host: t.String(),
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repoId: t.Union([t.String(), t.Number()]),
            sha: t.Optional(t.String()),
            type: t.Literal('github-custom-host'),
          }),
          t.Object({
            host: t.String(),
            org: t.String(),
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repo: t.String(),
            sha: t.Optional(t.String()),
            type: t.Literal('github-custom-host'),
          }),
          t.Object({
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repoId: t.Union([t.String(), t.Number()]),
            sha: t.Optional(t.String()),
            type: t.Literal('github-limited'),
          }),
          t.Object({
            org: t.String(),
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repo: t.String(),
            sha: t.Optional(t.String()),
            type: t.Literal('github-limited'),
          }),
          t.Object({
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            projectId: t.Union([t.String(), t.Number()]),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            sha: t.Optional(t.String()),
            type: t.Literal('gitlab'),
          }),
          t.Object({
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repoUuid: t.String(),
            sha: t.Optional(t.String()),
            type: t.Literal('bitbucket'),
            workspaceUuid: t.Optional(t.String()),
          }),
          t.Object({
            owner: t.String(),
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            sha: t.Optional(t.String()),
            slug: t.String(),
            type: t.Literal('bitbucket'),
          }),
          t.Object({
            commitMetadata: t.Optional(
              t.Object({
                author: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                committer: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                message: t.String(),
              }),
            ),
            org: t.Optional(t.String()),
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repo: t.Optional(t.String()),
            repoId: t.String(),
            repoPushedAt: t.Optional(t.Number()),
            sha: t.String(),
            type: t.Literal('vercel'),
          }),
          t.Object({
            owner: t.Optional(t.String({ description: 'Owner (namespace) slug.' })),
            prId: t.Optional(t.Union([t.Number(), t.Null()])),
            ref: t.Optional(t.Union([t.String(), t.Null()])),
            repo: t.Optional(t.String()),
            repoId: t.String({ description: 'Origin repository id.' }),
            sha: t.Optional(t.String()),
            type: t.Literal('cursor-origin'),
          }),
          t.Object(
            { gitUrl: t.String(), ref: t.String(), sha: t.String(), type: t.Literal('custom') },
            {
              description:
                'Allows custom git sources (local folder mounted to the container) in test mode',
            },
          ),
          t.Object({
            org: t.Optional(t.String()),
            ref: t.String(),
            repo: t.Optional(t.String()),
            repoId: t.Number(),
            sha: t.String(),
            type: t.Literal('github'),
          }),
          t.Object({
            host: t.String(),
            org: t.Optional(t.String()),
            ref: t.String(),
            repo: t.Optional(t.String()),
            repoId: t.Number(),
            sha: t.String(),
            type: t.Literal('github-custom-host'),
          }),
          t.Object({
            org: t.Optional(t.String()),
            ref: t.String(),
            repo: t.Optional(t.String()),
            repoId: t.Number(),
            sha: t.String(),
            type: t.Literal('github-limited'),
          }),
          t.Object({
            projectId: t.Number(),
            ref: t.String(),
            sha: t.String(),
            type: t.Literal('gitlab'),
          }),
          t.Object({
            owner: t.Optional(t.String()),
            ref: t.String(),
            repoUuid: t.String(),
            sha: t.String(),
            slug: t.Optional(t.String()),
            type: t.Literal('bitbucket'),
            workspaceUuid: t.String(),
          }),
          t.Object({
            commitMetadata: t.Optional(
              t.Object({
                author: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                committer: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                message: t.String(),
              }),
            ),
            org: t.String(),
            ref: t.String(),
            repo: t.String(),
            repoId: t.Optional(t.String()),
            repoPushedAt: t.Optional(t.Number()),
            sha: t.String(),
            type: t.Literal('vercel'),
          }),
          t.Object({
            owner: t.String(),
            ref: t.String(),
            repo: t.String(),
            repoId: t.String(),
            sha: t.String(),
            type: t.Literal('cursor-origin'),
          }),
        ]),
      ),
      id: t.String({
        example: 'dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ',
        description: 'A string holding the unique ID of the deployment',
      }),
      images: t.Optional(
        t.Object({
          contentDispositionType: t.Optional(
            t.UnionEnum(['attachment', 'inline'], { default: undefined }),
          ),
          contentSecurityPolicy: t.Optional(t.String()),
          dangerouslyAllowSVG: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          domains: t.Optional(t.Array(t.String())),
          formats: t.Optional(
            t.Array(t.UnionEnum(['image/avif', 'image/webp'], { default: undefined })),
          ),
          localPatterns: t.Optional(
            t.Array(
              t.Object({
                pathname: t.Optional(
                  t.String({
                    description:
                      'Can be literal or wildcard. Single `*` matches a single path segment. Double `**` matches any number of path segments.',
                  }),
                ),
                search: t.Optional(
                  t.String({
                    description:
                      'Can be literal query string such as `?v=1` or empty string meaning no query string.',
                  }),
                ),
              }),
            ),
          ),
          minimumCacheTTL: t.Optional(t.Number()),
          qualities: t.Optional(t.Array(t.Number())),
          remotePatterns: t.Optional(
            t.Array(
              t.Object({
                hostname: t.String({
                  description:
                    'Can be literal or wildcard. Single `*` matches a single subdomain. Double `**` matches any number of subdomains.',
                }),
                pathname: t.Optional(
                  t.String({
                    description:
                      'Can be literal or wildcard. Single `*` matches a single path segment. Double `**` matches any number of path segments.',
                  }),
                ),
                port: t.Optional(
                  t.String({
                    description:
                      'Can be literal port such as `8080` or empty string meaning no port.',
                  }),
                ),
                protocol: t.Optional(
                  t.UnionEnum(['http', 'https'], {
                    description: 'Must be `http` or `https`.',
                    default: undefined,
                  }),
                ),
                search: t.Optional(
                  t.String({
                    description:
                      'Can be literal query string such as `?v=1` or empty string meaning no query string.',
                  }),
                ),
              }),
            ),
          ),
          sizes: t.Optional(t.Array(t.Number())),
        }),
      ),
      initReadyAt: t.Optional(t.Number()),
      inspectorUrl: t.Union([t.String(), t.Null()]),
      integrations: t.Optional(
        t.Object({
          claimedAt: t.Optional(t.Number()),
          completedAt: t.Optional(t.Number()),
          skippedAt: t.Optional(t.Number()),
          skippedBy: t.Optional(t.String()),
          startedAt: t.Number(),
          status: t.UnionEnum(['error', 'pending', 'ready', 'skipped', 'timeout'], {
            default: undefined,
          }),
        }),
      ),
      isFirstBranchDeployment: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      isInConcurrentBuildsQueue: t.Union([t.Literal(false), t.Literal(true)]),
      isInstantStatic: t.Optional(
        t.Union([t.Literal(false), t.Literal(true)], {
          description: 'Whether this deployment completed through the instant static fast path.',
        }),
      ),
      isInSystemBuildsQueue: t.Union([t.Literal(false), t.Literal(true)]),
      lambdas: t.Optional(
        t.Array(
          t.Object(
            {
              createdAt: t.Optional(t.Number()),
              entrypoint: t.Optional(t.Union([t.String(), t.Null()])),
              id: t.String(),
              readyState: t.Optional(
                t.UnionEnum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'], { default: undefined }),
              ),
              readyStateAt: t.Optional(t.Number()),
              output: t.Array(t.Object({ functionName: t.String(), path: t.String() })),
            },
            { description: 'A partial representation of a Build used by the deployment endpoint.' },
          ),
        ),
      ),
      manualProvisioning: t.Optional(
        t.Object(
          {
            completedAt: t.Optional(
              t.Number({ description: 'Timestamp when manual provisioning completed' }),
            ),
            state: t.UnionEnum(['COMPLETE', 'PENDING', 'TIMEOUT'], {
              description: 'Current provisioning state',
              default: undefined,
            }),
          },
          {
            description:
              'Present when deployment was created with manual provisioning enabled, either explicitly or via the experimental BYOC git flow. The deployment stays in INITIALIZING until /continue is called.',
          },
        ),
      ),
      meta: t.Record(t.String(), t.String()),
      microfrontends: t.Optional(
        t.Union([
          t.Object({
            defaultAppProjectName: t.String({
              description:
                "The project name of the default app of this deployment's microfrontends group.",
            }),
            defaultRoute: t.Optional(
              t.String({
                description:
                  'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI.',
              }),
            ),
            groupIds: t.Array(t.String(), {
              minItems: 1,
              description:
                'The group of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
            }),
            isDefaultApp: t.Optional(t.Literal(false)),
          }),
          t.Object({
            defaultAppProjectName: t.String({
              description:
                "The project name of the default app of this deployment's microfrontends group.",
            }),
            defaultRoute: t.Optional(
              t.String({
                description:
                  'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI.',
              }),
            ),
            groupIds: t.Array(t.String(), {
              minItems: 1,
              description:
                'The group of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
            }),
            isDefaultApp: t.Literal(true),
            mfeConfigUploadState: t.Optional(
              t.UnionEnum(['no_config', 'success', 'waiting_on_build'], {
                description:
                  "The result of the microfrontends config upload during deployment creation / build. Only set for default app deployments. The config upload is attempted during deployment create, and then again during the build. If the config is not in the root directory, or the deployment is prebuilt, the config cannot be uploaded during deployment create. The upload during deployment build finds the config even if it's not in the root directory, as it has access to all files. Uploading the config during create is ideal, as then all child deployments are guaranteed to have access to the default app deployment config even if the default app has not yet started building. If the config is not uploaded, the child app will show as building until the config has been uploaded during the default app build. - `success` - The config was uploaded successfully, either when the deployment was created or during the build. - `waiting_on_build` - The config could not be uploaded during deployment create, will be attempted again during the build. - `no_config` - No config was found. Only set once the build has not found the config in any of the deployment's files. - `undefined` - Legacy deployments, or there was an error uploading the config during deployment create.",
                default: undefined,
              }),
            ),
          }),
        ]),
      ),
      monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
      name: t.String({
        example: 'my-project',
        description:
          'The name of the project associated with the deployment at the time that the deployment was created',
      }),
      nodeVersion: t.Optional(
        t.UnionEnum(
          ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
          {
            description:
              'If set it overrides the `projectSettings.nodeVersion` for this deployment.',
            default: undefined,
          },
        ),
      ),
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
      oomReport: t.Optional(t.Literal('out-of-memory')),
      originCacheRegion: t.Optional(t.String()),
      ownerId: t.String(),
      passiveConnectConfigurationId: t.Optional(
        t.String({
          description:
            'Since November 2023 this field defines a Secure Compute network that will only be used to deploy passive lambdas to (as in passiveRegions)',
        }),
      ),
      passiveRegions: t.Optional(
        t.Array(t.String(), {
          description:
            'Since November 2023 this field defines a set of regions that we will deploy the lambda to passively Lambdas will be deployed to these regions but only invoked if all of the primary `regions` are marked as out of service',
        }),
      ),
      plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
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
          {
            description:
              'Metadata about the source platform that triggered the deployment. Allows us to map a deployment back to a platform (e.g. the chat that created it)',
          },
        ),
      ),
      prebuilt: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      previewCommentsEnabled: t.Optional(
        t.Union([t.Literal(false), t.Literal(true)], {
          example: false,
          description: 'Whether or not preview comments are enabled for the deployment',
        }),
      ),
      project: t.Optional(
        t.Object(
          {
            framework: t.Optional(t.Union([t.String(), t.Null()])),
            id: t.String(),
            name: t.String(),
          },
          { description: 'The public project information associated with the deployment.' },
        ),
      ),
      projectId: t.String(),
      projectSettings: t.Object({
        buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
        commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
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
        installCommand: t.Optional(t.Union([t.String(), t.Null()])),
        nodeVersion: t.Optional(
          t.UnionEnum(
            ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
            { default: undefined },
          ),
        ),
        outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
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
      }),
      public: t.Union([t.Literal(false), t.Literal(true)], {
        example: false,
        description:
          'A boolean representing if the deployment is public or not. By default this is `false`',
      }),
      ready: t.Optional(t.Number()),
      readyState: t.UnionEnum(
        ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
        {
          example: 'READY',
          description:
            'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
          default: undefined,
        },
      ),
      readyStateReason: t.Optional(t.String()),
      readySubstate: t.Optional(
        t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], {
          description:
            'The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.',
          default: undefined,
        }),
      ),
      regions: t.Array(t.String(), {
        example: ['sfo1'],
        description: 'The regions the deployment exists in',
      }),
      resourceConfig: t.Optional(
        t.Object({
          buildMachine: t.Optional(
            t.Union([
              t.Object({
                machineSelectionType: t.Literal('elastic', {
                  description: 'The build ran on an elastic machine. Drives billing.',
                }),
                purchaseType: t.Optional(
                  t.UnionEnum(['14cpu-28gb', 'basic', 'enhanced', 'standard', 'turbo'], {
                    description:
                      'Machine type purchased for this build. `basic` is the 2vCPU tier, recorded so the build pipeline can detect a basic build without consulting the project.',
                    default: undefined,
                  }),
                ),
                cores: t.Optional(
                  t.Number({
                    description:
                      'Build cores. Deployment creation sets the requested value; dispatch replaces it with the cores assigned by routing.',
                  }),
                ),
                defaultPurchaseType: t.Optional(
                  t.UnionEnum(['basic', 'enhanced', 'none', 'standard'], {
                    description:
                      "The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.",
                    default: undefined,
                  }),
                ),
                memory: t.Optional(
                  t.Number({
                    description:
                      'Build memory, in MiB. Deployment creation sets the requested value; dispatch replaces it with the memory assigned by routing.',
                  }),
                ),
                selectionSource: t.Optional(
                  t.UnionEnum(
                    [
                      'deployment-override',
                      'elastic-algorithm',
                      'plan-default',
                      'project-setting',
                      'team-entitlement',
                      'team-setting',
                    ],
                    {
                      description:
                        'The setting which selected the build machine when the deployment was created. Frozen here so later project or team changes do not rewrite its history.',
                      default: undefined,
                    },
                  ),
                ),
              }),
              t.Object({
                machineSelectionType: t.Optional(
                  t.Literal('fixed', {
                    description: 'The build ran on a fixed machine. Drives billing.',
                  }),
                ),
                purchaseType: t.Optional(
                  t.UnionEnum(['basic', 'enhanced', 'standard', 'turbo'], {
                    description: 'Machine type purchased for this build.',
                    default: undefined,
                  }),
                ),
                cores: t.Optional(
                  t.Number({
                    description:
                      'Build cores. Deployment creation sets the requested value; dispatch replaces it with the cores assigned by routing.',
                  }),
                ),
                defaultPurchaseType: t.Optional(
                  t.UnionEnum(['basic', 'enhanced', 'none', 'standard'], {
                    description:
                      "The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.",
                    default: undefined,
                  }),
                ),
                memory: t.Optional(
                  t.Number({
                    description:
                      'Build memory, in MiB. Deployment creation sets the requested value; dispatch replaces it with the memory assigned by routing.',
                  }),
                ),
                selectionSource: t.Optional(
                  t.UnionEnum(
                    [
                      'deployment-override',
                      'elastic-algorithm',
                      'plan-default',
                      'project-setting',
                      'team-entitlement',
                      'team-setting',
                    ],
                    {
                      description:
                        'The setting which selected the build machine when the deployment was created. Frozen here so later project or team changes do not rewrite its history.',
                      default: undefined,
                    },
                  ),
                ),
              }),
            ]),
          ),
        }),
      ),
      routes: t.Union([
        t.Array(
          t.Union([
            t.Object({
              caseSensitive: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              check: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              continue: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              dest: t.Optional(t.String()),
              destination: t.Optional(
                t.Union([
                  t.String(),
                  t.Object({
                    path: t.Optional(
                      t.String({
                        description:
                          'Routing-only path used to select a route inside the target service.',
                      }),
                    ),
                    service: t.String(),
                    type: t.Optional(
                      t.Literal('service', {
                        description:
                          'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                      }),
                    ),
                  }),
                ]),
              ),
              env: t.Optional(t.Array(t.String())),
              has: t.Optional(
                t.Array(
                  t.Union([
                    t.Object({
                      type: t.Literal('host'),
                      value: t.Union([
                        t.String(),
                        t.Object({
                          eq: t.Optional(t.Union([t.String(), t.Number()])),
                          gt: t.Optional(t.Number()),
                          gte: t.Optional(t.Number()),
                          inc: t.Optional(t.Array(t.String())),
                          lt: t.Optional(t.Number()),
                          lte: t.Optional(t.Number()),
                          neq: t.Optional(t.String()),
                          ninc: t.Optional(t.Array(t.String())),
                          pre: t.Optional(t.String()),
                          re: t.Optional(t.String()),
                          suf: t.Optional(t.String()),
                        }),
                      ]),
                    }),
                    t.Object({
                      key: t.String(),
                      type: t.UnionEnum(['cookie', 'header', 'query'], { default: undefined }),
                      value: t.Optional(
                        t.Union([
                          t.String(),
                          t.Object({
                            eq: t.Optional(t.Union([t.String(), t.Number()])),
                            gt: t.Optional(t.Number()),
                            gte: t.Optional(t.Number()),
                            inc: t.Optional(t.Array(t.String())),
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
                  ]),
                ),
              ),
              headers: t.Optional(t.Record(t.String(), t.String())),
              important: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              locale: t.Optional(
                t.Object({
                  cookie: t.Optional(t.String()),
                  redirect: t.Optional(t.Record(t.String(), t.String())),
                }),
              ),
              methods: t.Optional(t.Array(t.String())),
              middleware: t.Optional(
                t.Number({
                  description: 'A middleware index in the `middleware` key under the build result',
                }),
              ),
              middlewarePath: t.Optional(
                t.String({
                  description:
                    'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                }),
              ),
              middlewareRawSrc: t.Optional(
                t.Array(t.String(), { description: 'The original middleware matchers.' }),
              ),
              missing: t.Optional(
                t.Array(
                  t.Union([
                    t.Object({
                      type: t.Literal('host'),
                      value: t.Union([
                        t.String(),
                        t.Object({
                          eq: t.Optional(t.Union([t.String(), t.Number()])),
                          gt: t.Optional(t.Number()),
                          gte: t.Optional(t.Number()),
                          inc: t.Optional(t.Array(t.String())),
                          lt: t.Optional(t.Number()),
                          lte: t.Optional(t.Number()),
                          neq: t.Optional(t.String()),
                          ninc: t.Optional(t.Array(t.String())),
                          pre: t.Optional(t.String()),
                          re: t.Optional(t.String()),
                          suf: t.Optional(t.String()),
                        }),
                      ]),
                    }),
                    t.Object({
                      key: t.String(),
                      type: t.UnionEnum(['cookie', 'header', 'query'], { default: undefined }),
                      value: t.Optional(
                        t.Union([
                          t.String(),
                          t.Object({
                            eq: t.Optional(t.Union([t.String(), t.Number()])),
                            gt: t.Optional(t.Number()),
                            gte: t.Optional(t.Number()),
                            inc: t.Optional(t.Array(t.String())),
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
                  ]),
                ),
              ),
              mitigate: t.Optional(
                t.Object({ action: t.UnionEnum(['challenge', 'deny'], { default: undefined }) }),
              ),
              override: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              respectOriginCacheControl: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              source: t.Optional(
                t.String({
                  description:
                    "Aliases for `src`, `dest`, and `status`. These provide consistency with the `rewrites`, `redirects`, and `headers` fields which use `source`, `destination`, and `statusCode`. During normalization, the string forms are converted to their canonical forms (`src`, `dest`, `status`) and stripped from the route object. `destination` may also be a service-targeted object, in which case routing is delegated into the named service's internal route table and the object is preserved as-is (not folded into `dest`).",
                }),
              ),
              src: t.String(),
              status: t.Optional(t.Number()),
              statusCode: t.Optional(t.Number()),
              transforms: t.Optional(
                t.Array(
                  t.Union([
                    t.Object({
                      args: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                      env: t.Optional(t.Array(t.String())),
                      op: t.UnionEnum(['append', 'delete', 'set'], { default: undefined }),
                      target: t.Object({
                        key: t.Union([
                          t.String(),
                          t.Object({
                            eq: t.Optional(t.Union([t.String(), t.Number()])),
                            gt: t.Optional(t.Number()),
                            gte: t.Optional(t.Number()),
                            inc: t.Optional(t.Array(t.String())),
                            lt: t.Optional(t.Number()),
                            lte: t.Optional(t.Number()),
                            neq: t.Optional(t.String()),
                            ninc: t.Optional(t.Array(t.String())),
                            pre: t.Optional(t.String()),
                            suf: t.Optional(t.String()),
                          }),
                        ]),
                      }),
                      type: t.UnionEnum(['request.headers', 'request.query', 'response.headers'], {
                        default: undefined,
                      }),
                    }),
                    t.Object({
                      args: t.String(),
                      env: t.Optional(t.Array(t.String())),
                      fallback: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          description:
                            'Keep an earlier request.path value. Builders use this for fallback routes.',
                        }),
                      ),
                      op: t.Literal('set'),
                      type: t.Literal('request.path'),
                    }),
                  ]),
                ),
              ),
            }),
            t.Object({
              dest: t.Optional(t.String()),
              handle: t.UnionEnum(['error', 'filesystem', 'hit', 'miss', 'resource', 'rewrite'], {
                default: undefined,
              }),
              src: t.Optional(t.String()),
              status: t.Optional(t.Number()),
            }),
            t.Object({
              continue: t.Union([t.Literal(false), t.Literal(true)]),
              middleware: t.Literal(0),
              src: t.String(),
            }),
          ]),
        ),
        t.Null(),
      ]),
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
      services: t.Optional(
        t.Array(
          t.Union([
            t.Object(
              {
                buildCommand: t.Optional(t.String()),
                builder: t.Object({
                  config: t.Optional(
                    t.Object({
                      buildCommand: t.Optional(t.String()),
                      buildpack: t.Optional(
                        t.String({ description: 'Buildpack runtime slug (e.g. "ruby").' }),
                      ),
                      bundle: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      bunVersion: t.Optional(t.String()),
                      daemon: t.Optional(
                        t.Object(
                          {
                            bindings: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    env: t.String({
                                      description:
                                        'Environment variable name that will store the generated value',
                                    }),
                                    format: t.Literal('url', {
                                      description: 'Generated value shape, must be `"url"`.',
                                    }),
                                    service: t.String({
                                      description: 'Target service name from `services`.',
                                    }),
                                    type: t.Optional(
                                      t.Literal('service', {
                                        description:
                                          'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                                      }),
                                    ),
                                  },
                                  { description: 'Bindings to services in the same deployment.' },
                                ),
                                { description: 'Bindings to services in the same deployment.' },
                              ),
                            ),
                            command: t.Optional(t.Array(t.String())),
                            entrypoint: t.Optional(t.String()),
                            image: t.Optional(
                              t.String({
                                description:
                                  'Prebuilt Vercel Container Registry image to run instead of building one.',
                              }),
                            ),
                            instances: t.Optional(
                              t.Record(t.String(), t.Number(), {
                                description: 'Instance counts by region.',
                              }),
                            ),
                            livenessProbe: t.Optional(
                              t.Object(
                                {
                                  failureThreshold: t.Optional(t.Number()),
                                  httpGet: t.Object({
                                    host: t.Optional(t.String()),
                                    httpHeaders: t.Optional(
                                      t.Array(t.Object({ name: t.String(), value: t.String() })),
                                    ),
                                    path: t.Optional(t.String()),
                                    port: t.Number(),
                                    scheme: t.Optional(
                                      t.UnionEnum(['HTTP', 'HTTPS'], { default: undefined }),
                                    ),
                                  }),
                                  initialDelaySeconds: t.Optional(t.Number()),
                                  periodSeconds: t.Optional(t.Number()),
                                  successThreshold: t.Optional(t.Number()),
                                  timeoutSeconds: t.Optional(t.Number()),
                                },
                                { description: 'A Kubernetes-style HTTP liveness probe.' },
                              ),
                            ),
                            replicas: t.Optional(
                              t.Record(t.String(), t.Number(), {
                                description: 'Instance counts by region.',
                              }),
                            ),
                            resources: t.Optional(
                              t.Object({
                                requests: t.Object({
                                  memory: t.UnionEnum(['1Gi', '2Gi', '4Gi', '8Gi'], {
                                    default: undefined,
                                  }),
                                }),
                              }),
                            ),
                            root: t.Optional(t.String()),
                            terminationGracePeriodSeconds: t.Optional(t.Number()),
                            buildTarget: t.Optional(
                              t.String({
                                description:
                                  'Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.',
                              }),
                            ),
                            name: t.String(),
                          },
                          { description: 'Set when this build produces the named daemon.' },
                        ),
                      ),
                      debug: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      devCommand: t.Optional(t.String()),
                      excludeFiles: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                      framework: t.Optional(t.Union([t.String(), t.Null()])),
                      functions: t.Optional(
                        t.Record(
                          t.String(),
                          t.Object({
                            affinity: t.Optional(t.Object({ mode: t.Literal('strict') })),
                            architecture: t.Optional(
                              t.UnionEnum(['arm64', 'x86_64'], { default: undefined }),
                            ),
                            excludeFiles: t.Optional(t.String()),
                            experimentalTriggers: t.Optional(
                              t.Array(
                                t.Union([
                                  t.Object(
                                    {
                                      consumer: t.String({
                                        description:
                                          'Name of the consumer group for this trigger (REQUIRED)',
                                      }),
                                      initialDelaySeconds: t.Optional(
                                        t.Number({
                                          description:
                                            "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                        }),
                                      ),
                                      maxConcurrency: t.Optional(
                                        t.Number({
                                          description:
                                            "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                        }),
                                      ),
                                      maxDeliveries: t.Optional(
                                        t.Number({
                                          description:
                                            "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                        }),
                                      ),
                                      retryAfterSeconds: t.Optional(
                                        t.Number({
                                          description:
                                            "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                        }),
                                      ),
                                      topic: t.String({
                                        description:
                                          'Name of the queue topic to consume from (REQUIRED)',
                                      }),
                                      type: t.Literal('queue/v1beta', {
                                        description:
                                          'Event type - must be "queue/v1beta" (REQUIRED)',
                                      }),
                                    },
                                    {
                                      description:
                                        'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                    },
                                  ),
                                  t.Object(
                                    {
                                      initialDelaySeconds: t.Optional(
                                        t.Number({
                                          description:
                                            "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                        }),
                                      ),
                                      maxConcurrency: t.Optional(
                                        t.Number({
                                          description:
                                            "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                        }),
                                      ),
                                      maxDeliveries: t.Optional(
                                        t.Number({
                                          description:
                                            "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                        }),
                                      ),
                                      retryAfterSeconds: t.Optional(
                                        t.Number({
                                          description:
                                            "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                        }),
                                      ),
                                      topic: t.String({
                                        description:
                                          'Name of the queue topic to consume from (REQUIRED)',
                                      }),
                                      type: t.Literal('queue/v2beta', {
                                        description:
                                          'Event type - must be "queue/v2beta" (REQUIRED)',
                                      }),
                                    },
                                    {
                                      description:
                                        'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                    },
                                  ),
                                  t.Object({
                                    type: t.Literal('schedule/v1beta', {
                                      description:
                                        'Event type - must be "schedule/v1beta" (REQUIRED)',
                                    }),
                                  }),
                                ]),
                              ),
                            ),
                            functionFailoverRegions: t.Optional(t.Array(t.String())),
                            includeFiles: t.Optional(t.String()),
                            installCommand: t.Optional(
                              t.String({
                                description:
                                  'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                              }),
                            ),
                            maxConcurrency: t.Optional(t.Number()),
                            maxDuration: t.Optional(t.Union([t.Number(), t.Literal('max')])),
                            memory: t.Optional(t.Number()),
                            perimeter: t.Optional(t.String()),
                            regions: t.Optional(t.Array(t.String())),
                            runtime: t.Optional(t.String()),
                            supportsCancellation: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                          }),
                        ),
                      ),
                      helpers: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      import: t.Optional(t.Record(t.String(), t.String())),
                      includeFiles: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                      installCommand: t.Optional(t.String()),
                      ldsflags: t.Optional(t.String()),
                      maxLambdaSize: t.Optional(t.String()),
                      middleware: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      middlewareMatcher: t.Optional(
                        t.Union([
                          t.String(),
                          t.Array(t.String(), {
                            description:
                              'Matcher supplied outside of the middleware source module.',
                          }),
                        ]),
                      ),
                      middlewareRuntime: t.Optional(
                        t.Literal('nodejs', {
                          description:
                            'Enforced runtime for explicitly configured Routing Middleware.',
                        }),
                      ),
                      nodeVersion: t.Optional(t.String()),
                      outputDirectory: t.Optional(t.String()),
                      projectSettings: t.Optional(
                        t.Object({
                          autoExposeSystemEnvs: t.Optional(
                            t.Union([t.Literal(false), t.Literal(true)]),
                          ),
                          buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
                          commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
                          createdAt: t.Optional(t.Number()),
                          devCommand: t.Optional(t.Union([t.String(), t.Null()])),
                          directoryListing: t.Optional(
                            t.Union([t.Literal(false), t.Literal(true)]),
                          ),
                          framework: t.Optional(t.Union([t.String(), t.Null()])),
                          gitForkProtection: t.Optional(
                            t.Union([t.Literal(false), t.Literal(true)]),
                          ),
                          installCommand: t.Optional(t.Union([t.String(), t.Null()])),
                          monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                          nodeVersion: t.Optional(t.String()),
                          outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
                          rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
                          sourceFilesOutsideRootDirectory: t.Optional(
                            t.Union([t.Literal(false), t.Literal(true)]),
                          ),
                          vercelFlags: t.Optional(t.Object({ enabledAt: t.Optional(t.Number()) })),
                        }),
                      ),
                      rust: t.Optional(t.String()),
                      schedulesEntrypoint: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          description:
                            "Set when this build serves a JavaScript or TypeScript schedule: the entrypoint's default export runs each firing, and its `export const config` sets the schedule.",
                        }),
                      ),
                      schedulesModule: t.Optional(
                        t.Object(
                          { module: t.String() },
                          {
                            description:
                              "Set when this build serves a Python schedule's module: the `@schedule` handlers that importing `module` registers.",
                          },
                        ),
                      ),
                      serviceName: t.Optional(
                        t.String({
                          description:
                            'Owning service name; scopes per-function config such as the v2beta consumer.',
                        }),
                      ),
                      zeroConfig: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    }),
                  ),
                  src: t.Optional(t.String()),
                  use: t.String(),
                }),
                entrypoint: t.Optional(t.String()),
                env: t.Optional(
                  t.Record(
                    t.String(),
                    t.Object({ service: t.String(), type: t.Literal('service-ref') }),
                  ),
                ),
                framework: t.Optional(t.String()),
                group: t.Optional(t.String()),
                handlerFunction: t.Optional(t.String()),
                installCommand: t.Optional(t.String()),
                name: t.String(),
                preDeployCommand: t.Optional(t.String()),
                routePrefix: t.Optional(t.String()),
                routePrefixSource: t.Optional(
                  t.UnionEnum(['configured', 'generated'], { default: undefined }),
                ),
                runtime: t.Optional(t.String()),
                schedule: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                schema: t.Literal('experimentalServices'),
                subdomain: t.Optional(t.String()),
                topics: t.Optional(
                  t.Union([
                    t.Array(t.String()),
                    t.Array(
                      t.Object({
                        initialDelaySeconds: t.Optional(t.Number()),
                        retryAfterSeconds: t.Optional(t.Number()),
                        topic: t.String(),
                      }),
                    ),
                  ]),
                ),
                trigger: t.Optional(
                  t.UnionEnum(['queue', 'schedule', 'workflow'], { default: undefined }),
                ),
                type: t.UnionEnum(['cron', 'job', 'web', 'worker'], { default: undefined }),
                workspace: t.String(),
              },
              {
                description:
                  'Services detected during build from vercel.json experimentalServices or auto-detected from project structure. Used to inject service URLs as environment variables at runtime.',
              },
            ),
            t.Object(
              {
                bindings: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        env: t.String({
                          description:
                            'Environment variable name that will store the generated value',
                        }),
                        format: t.Literal('url', {
                          description: 'Generated value shape, must be `"url"`.',
                        }),
                        service: t.String({ description: 'Target service name from `services`.' }),
                        type: t.Optional(
                          t.Literal('service', {
                            description:
                              'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                          }),
                        ),
                      },
                      { description: 'Caller-side bindings to other services.' },
                    ),
                    { description: 'Caller-side bindings to other services.' },
                  ),
                ),
                buildCommand: t.Optional(t.String()),
                builder: t.Object(
                  {
                    config: t.Optional(
                      t.Object({
                        buildCommand: t.Optional(t.String()),
                        buildpack: t.Optional(
                          t.String({ description: 'Buildpack runtime slug (e.g. "ruby").' }),
                        ),
                        bundle: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        bunVersion: t.Optional(t.String()),
                        daemon: t.Optional(
                          t.Object(
                            {
                              bindings: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      env: t.String({
                                        description:
                                          'Environment variable name that will store the generated value',
                                      }),
                                      format: t.Literal('url', {
                                        description: 'Generated value shape, must be `"url"`.',
                                      }),
                                      service: t.String({
                                        description: 'Target service name from `services`.',
                                      }),
                                      type: t.Optional(
                                        t.Literal('service', {
                                          description:
                                            'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                                        }),
                                      ),
                                    },
                                    { description: 'Bindings to services in the same deployment.' },
                                  ),
                                  { description: 'Bindings to services in the same deployment.' },
                                ),
                              ),
                              command: t.Optional(t.Array(t.String())),
                              entrypoint: t.Optional(t.String()),
                              image: t.Optional(
                                t.String({
                                  description:
                                    'Prebuilt Vercel Container Registry image to run instead of building one.',
                                }),
                              ),
                              instances: t.Optional(
                                t.Record(t.String(), t.Number(), {
                                  description: 'Instance counts by region.',
                                }),
                              ),
                              livenessProbe: t.Optional(
                                t.Object(
                                  {
                                    failureThreshold: t.Optional(t.Number()),
                                    httpGet: t.Object({
                                      host: t.Optional(t.String()),
                                      httpHeaders: t.Optional(
                                        t.Array(t.Object({ name: t.String(), value: t.String() })),
                                      ),
                                      path: t.Optional(t.String()),
                                      port: t.Number(),
                                      scheme: t.Optional(
                                        t.UnionEnum(['HTTP', 'HTTPS'], { default: undefined }),
                                      ),
                                    }),
                                    initialDelaySeconds: t.Optional(t.Number()),
                                    periodSeconds: t.Optional(t.Number()),
                                    successThreshold: t.Optional(t.Number()),
                                    timeoutSeconds: t.Optional(t.Number()),
                                  },
                                  { description: 'A Kubernetes-style HTTP liveness probe.' },
                                ),
                              ),
                              replicas: t.Optional(
                                t.Record(t.String(), t.Number(), {
                                  description: 'Instance counts by region.',
                                }),
                              ),
                              resources: t.Optional(
                                t.Object({
                                  requests: t.Object({
                                    memory: t.UnionEnum(['1Gi', '2Gi', '4Gi', '8Gi'], {
                                      default: undefined,
                                    }),
                                  }),
                                }),
                              ),
                              root: t.Optional(t.String()),
                              terminationGracePeriodSeconds: t.Optional(t.Number()),
                              buildTarget: t.Optional(
                                t.String({
                                  description:
                                    'Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.',
                                }),
                              ),
                              name: t.String(),
                            },
                            { description: 'Set when this build produces the named daemon.' },
                          ),
                        ),
                        debug: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        devCommand: t.Optional(t.String()),
                        excludeFiles: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                        framework: t.Optional(t.Union([t.String(), t.Null()])),
                        functions: t.Optional(
                          t.Record(
                            t.String(),
                            t.Object({
                              affinity: t.Optional(t.Object({ mode: t.Literal('strict') })),
                              architecture: t.Optional(
                                t.UnionEnum(['arm64', 'x86_64'], { default: undefined }),
                              ),
                              excludeFiles: t.Optional(t.String()),
                              experimentalTriggers: t.Optional(
                                t.Array(
                                  t.Union([
                                    t.Object(
                                      {
                                        consumer: t.String({
                                          description:
                                            'Name of the consumer group for this trigger (REQUIRED)',
                                        }),
                                        initialDelaySeconds: t.Optional(
                                          t.Number({
                                            description:
                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxConcurrency: t.Optional(
                                          t.Number({
                                            description:
                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxDeliveries: t.Optional(
                                          t.Number({
                                            description:
                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        retryAfterSeconds: t.Optional(
                                          t.Number({
                                            description:
                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        topic: t.String({
                                          description:
                                            'Name of the queue topic to consume from (REQUIRED)',
                                        }),
                                        type: t.Literal('queue/v1beta', {
                                          description:
                                            'Event type - must be "queue/v1beta" (REQUIRED)',
                                        }),
                                      },
                                      {
                                        description:
                                          'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                      },
                                    ),
                                    t.Object(
                                      {
                                        initialDelaySeconds: t.Optional(
                                          t.Number({
                                            description:
                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxConcurrency: t.Optional(
                                          t.Number({
                                            description:
                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxDeliveries: t.Optional(
                                          t.Number({
                                            description:
                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        retryAfterSeconds: t.Optional(
                                          t.Number({
                                            description:
                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        topic: t.String({
                                          description:
                                            'Name of the queue topic to consume from (REQUIRED)',
                                        }),
                                        type: t.Literal('queue/v2beta', {
                                          description:
                                            'Event type - must be "queue/v2beta" (REQUIRED)',
                                        }),
                                      },
                                      {
                                        description:
                                          'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                      },
                                    ),
                                    t.Object({
                                      type: t.Literal('schedule/v1beta', {
                                        description:
                                          'Event type - must be "schedule/v1beta" (REQUIRED)',
                                      }),
                                    }),
                                  ]),
                                ),
                              ),
                              functionFailoverRegions: t.Optional(t.Array(t.String())),
                              includeFiles: t.Optional(t.String()),
                              installCommand: t.Optional(
                                t.String({
                                  description:
                                    'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                }),
                              ),
                              maxConcurrency: t.Optional(t.Number()),
                              maxDuration: t.Optional(t.Union([t.Number(), t.Literal('max')])),
                              memory: t.Optional(t.Number()),
                              perimeter: t.Optional(t.String()),
                              regions: t.Optional(t.Array(t.String())),
                              runtime: t.Optional(t.String()),
                              supportsCancellation: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)]),
                              ),
                            }),
                          ),
                        ),
                        helpers: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        import: t.Optional(t.Record(t.String(), t.String())),
                        includeFiles: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                        installCommand: t.Optional(t.String()),
                        ldsflags: t.Optional(t.String()),
                        maxLambdaSize: t.Optional(t.String()),
                        middleware: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        middlewareMatcher: t.Optional(
                          t.Union([
                            t.String(),
                            t.Array(t.String(), {
                              description:
                                'Matcher supplied outside of the middleware source module.',
                            }),
                          ]),
                        ),
                        middlewareRuntime: t.Optional(
                          t.Literal('nodejs', {
                            description:
                              'Enforced runtime for explicitly configured Routing Middleware.',
                          }),
                        ),
                        nodeVersion: t.Optional(t.String()),
                        outputDirectory: t.Optional(t.String()),
                        projectSettings: t.Optional(
                          t.Object({
                            autoExposeSystemEnvs: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                            buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
                            commandForIgnoringBuildStep: t.Optional(
                              t.Union([t.String(), t.Null()]),
                            ),
                            createdAt: t.Optional(t.Number()),
                            devCommand: t.Optional(t.Union([t.String(), t.Null()])),
                            directoryListing: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                            framework: t.Optional(t.Union([t.String(), t.Null()])),
                            gitForkProtection: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                            installCommand: t.Optional(t.Union([t.String(), t.Null()])),
                            monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                            nodeVersion: t.Optional(t.String()),
                            outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
                            rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
                            sourceFilesOutsideRootDirectory: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                            vercelFlags: t.Optional(
                              t.Object({ enabledAt: t.Optional(t.Number()) }),
                            ),
                          }),
                        ),
                        rust: t.Optional(t.String()),
                        schedulesEntrypoint: t.Optional(
                          t.Union([t.Literal(false), t.Literal(true)], {
                            description:
                              "Set when this build serves a JavaScript or TypeScript schedule: the entrypoint's default export runs each firing, and its `export const config` sets the schedule.",
                          }),
                        ),
                        schedulesModule: t.Optional(
                          t.Object(
                            { module: t.String() },
                            {
                              description:
                                "Set when this build serves a Python schedule's module: the `@schedule` handlers that importing `module` registers.",
                            },
                          ),
                        ),
                        serviceName: t.Optional(
                          t.String({
                            description:
                              'Owning service name; scopes per-function config such as the v2beta consumer.',
                          }),
                        ),
                        zeroConfig: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      }),
                    ),
                    src: t.Optional(t.String()),
                    use: t.String(),
                  },
                  { description: 'Builder selected by the resolver.' },
                ),
                cleanUrls: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                command: t.Optional(
                  t.Array(t.String(), {
                    description: 'Command override for `runtime: "container"` services.',
                  }),
                ),
                devCommand: t.Optional(t.String()),
                entrypoint: t.Optional(
                  t.String({ description: 'Resolved entrypoint, relative to the service root.' }),
                ),
                framework: t.Optional(t.String()),
                functions: t.Optional(
                  t.Record(
                    t.String(),
                    t.Object(
                      {
                        affinity: t.Optional(t.Object({ mode: t.Literal('strict') })),
                        architecture: t.Optional(
                          t.UnionEnum(['arm64', 'x86_64'], { default: undefined }),
                        ),
                        excludeFiles: t.Optional(t.String()),
                        experimentalTriggers: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object(
                                {
                                  consumer: t.String({
                                    description:
                                      'Name of the consumer group for this trigger (REQUIRED)',
                                  }),
                                  initialDelaySeconds: t.Optional(
                                    t.Number({
                                      description:
                                        "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                    }),
                                  ),
                                  maxConcurrency: t.Optional(
                                    t.Number({
                                      description:
                                        "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                    }),
                                  ),
                                  maxDeliveries: t.Optional(
                                    t.Number({
                                      description:
                                        "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                    }),
                                  ),
                                  retryAfterSeconds: t.Optional(
                                    t.Number({
                                      description:
                                        "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                    }),
                                  ),
                                  topic: t.String({
                                    description:
                                      'Name of the queue topic to consume from (REQUIRED)',
                                  }),
                                  type: t.Literal('queue/v1beta', {
                                    description: 'Event type - must be "queue/v1beta" (REQUIRED)',
                                  }),
                                },
                                {
                                  description:
                                    'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                },
                              ),
                              t.Object(
                                {
                                  initialDelaySeconds: t.Optional(
                                    t.Number({
                                      description:
                                        "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                    }),
                                  ),
                                  maxConcurrency: t.Optional(
                                    t.Number({
                                      description:
                                        "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                    }),
                                  ),
                                  maxDeliveries: t.Optional(
                                    t.Number({
                                      description:
                                        "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                    }),
                                  ),
                                  retryAfterSeconds: t.Optional(
                                    t.Number({
                                      description:
                                        "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                    }),
                                  ),
                                  topic: t.String({
                                    description:
                                      'Name of the queue topic to consume from (REQUIRED)',
                                  }),
                                  type: t.Literal('queue/v2beta', {
                                    description: 'Event type - must be "queue/v2beta" (REQUIRED)',
                                  }),
                                },
                                {
                                  description:
                                    'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                },
                              ),
                              t.Object({
                                type: t.Literal('schedule/v1beta', {
                                  description: 'Event type - must be "schedule/v1beta" (REQUIRED)',
                                }),
                              }),
                            ]),
                          ),
                        ),
                        functionFailoverRegions: t.Optional(t.Array(t.String())),
                        includeFiles: t.Optional(t.String()),
                        installCommand: t.Optional(
                          t.String({
                            description:
                              'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                          }),
                        ),
                        maxConcurrency: t.Optional(t.Number()),
                        maxDuration: t.Optional(t.Union([t.Number(), t.Literal('max')])),
                        memory: t.Optional(t.Number()),
                        perimeter: t.Optional(t.String()),
                        regions: t.Optional(t.Array(t.String())),
                        runtime: t.Optional(t.String()),
                        supportsCancellation: t.Optional(
                          t.Union([t.Literal(false), t.Literal(true)]),
                        ),
                      },
                      { description: 'Function configuration scoped to this service.' },
                    ),
                    { description: 'Function configuration scoped to this service.' },
                  ),
                ),
                headers: t.Optional(
                  t.Array(
                    t.Object({
                      has: t.Optional(
                        t.Array(
                          t.Union([
                            t.Object({
                              type: t.Literal('host'),
                              value: t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.Union([t.String(), t.Number()])),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            }),
                            t.Object({
                              key: t.String(),
                              type: t.UnionEnum(['cookie', 'header', 'query'], {
                                default: undefined,
                              }),
                              value: t.Optional(
                                t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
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
                          ]),
                        ),
                      ),
                      headers: t.Array(t.Object({ key: t.String(), value: t.String() })),
                      missing: t.Optional(
                        t.Array(
                          t.Union([
                            t.Object({
                              type: t.Literal('host'),
                              value: t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.Union([t.String(), t.Number()])),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            }),
                            t.Object({
                              key: t.String(),
                              type: t.UnionEnum(['cookie', 'header', 'query'], {
                                default: undefined,
                              }),
                              value: t.Optional(
                                t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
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
                          ]),
                        ),
                      ),
                      source: t.String(),
                    }),
                  ),
                ),
                ignoreCommand: t.Optional(t.String()),
                image: t.Optional(
                  t.String({
                    description: 'Prebuilt image the service runs instead of building one.',
                  }),
                ),
                installCommand: t.Optional(t.String()),
                name: t.String(),
                outputDirectory: t.Optional(t.String()),
                proxy: t.Optional(
                  t.Object(
                    {
                      entrypoint: t.String({
                        description:
                          "A `.js` or `.ts` file path, or a Python `module:attr` entrypoint. Relative to the project root for the top-level `proxy`, and to the service's `root` for a service's `proxy`.",
                      }),
                      matcher: t.Optional(
                        t.Union([
                          t.String(),
                          t.Array(t.String(), {
                            description:
                              'Path matcher or matchers that select requests for the proxy.',
                          }),
                        ]),
                      ),
                    },
                    { description: 'Routing Middleware for this service.' },
                  ),
                ),
                redirects: t.Optional(
                  t.Array(
                    t.Object({
                      destination: t.String(),
                      env: t.Optional(t.Array(t.String())),
                      has: t.Optional(
                        t.Array(
                          t.Union([
                            t.Object({
                              type: t.Literal('host'),
                              value: t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.Union([t.String(), t.Number()])),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            }),
                            t.Object({
                              key: t.String(),
                              type: t.UnionEnum(['cookie', 'header', 'query'], {
                                default: undefined,
                              }),
                              value: t.Optional(
                                t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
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
                          ]),
                        ),
                      ),
                      missing: t.Optional(
                        t.Array(
                          t.Union([
                            t.Object({
                              type: t.Literal('host'),
                              value: t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.Union([t.String(), t.Number()])),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            }),
                            t.Object({
                              key: t.String(),
                              type: t.UnionEnum(['cookie', 'header', 'query'], {
                                default: undefined,
                              }),
                              value: t.Optional(
                                t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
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
                          ]),
                        ),
                      ),
                      permanent: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      source: t.String(),
                      statusCode: t.Optional(t.Number()),
                    }),
                  ),
                ),
                rewrites: t.Optional(
                  t.Array(
                    t.Object({
                      destination: t.Union([
                        t.String(),
                        t.Object({
                          path: t.Optional(
                            t.String({
                              description:
                                'Routing-only path used to select a route inside the target service.',
                            }),
                          ),
                          service: t.String(),
                          type: t.Optional(
                            t.Literal('service', {
                              description:
                                'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                            }),
                          ),
                        }),
                      ]),
                      env: t.Optional(t.Array(t.String())),
                      has: t.Optional(
                        t.Array(
                          t.Union([
                            t.Object({
                              type: t.Literal('host'),
                              value: t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.Union([t.String(), t.Number()])),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            }),
                            t.Object({
                              key: t.String(),
                              type: t.UnionEnum(['cookie', 'header', 'query'], {
                                default: undefined,
                              }),
                              value: t.Optional(
                                t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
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
                          ]),
                        ),
                      ),
                      missing: t.Optional(
                        t.Array(
                          t.Union([
                            t.Object({
                              type: t.Literal('host'),
                              value: t.Union([
                                t.String(),
                                t.Object({
                                  eq: t.Optional(t.Union([t.String(), t.Number()])),
                                  gt: t.Optional(t.Number()),
                                  gte: t.Optional(t.Number()),
                                  inc: t.Optional(t.Array(t.String())),
                                  lt: t.Optional(t.Number()),
                                  lte: t.Optional(t.Number()),
                                  neq: t.Optional(t.String()),
                                  ninc: t.Optional(t.Array(t.String())),
                                  pre: t.Optional(t.String()),
                                  re: t.Optional(t.String()),
                                  suf: t.Optional(t.String()),
                                }),
                              ]),
                            }),
                            t.Object({
                              key: t.String(),
                              type: t.UnionEnum(['cookie', 'header', 'query'], {
                                default: undefined,
                              }),
                              value: t.Optional(
                                t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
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
                          ]),
                        ),
                      ),
                      respectOriginCacheControl: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)]),
                      ),
                      source: t.String(),
                      statusCode: t.Optional(t.Number()),
                      transforms: t.Optional(
                        t.Array(
                          t.Object({
                            args: t.String(),
                            env: t.Optional(t.Array(t.String())),
                            fallback: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)], {
                                description:
                                  'Keep an earlier request.path value. Builders use this for fallback routes.',
                              }),
                            ),
                            op: t.Literal('set'),
                            type: t.Literal('request.path'),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                root: t.String({
                  description: 'Path to the service root, relative to the project root.',
                }),
                routes: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({
                        caseSensitive: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        check: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        continue: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        dest: t.Optional(t.String()),
                        destination: t.Optional(
                          t.Union([
                            t.String(),
                            t.Object({
                              path: t.Optional(
                                t.String({
                                  description:
                                    'Routing-only path used to select a route inside the target service.',
                                }),
                              ),
                              service: t.String(),
                              type: t.Optional(
                                t.Literal('service', {
                                  description:
                                    'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                                }),
                              ),
                            }),
                          ]),
                        ),
                        env: t.Optional(t.Array(t.String())),
                        has: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                type: t.Literal('host'),
                                value: t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
                                    lt: t.Optional(t.Number()),
                                    lte: t.Optional(t.Number()),
                                    neq: t.Optional(t.String()),
                                    ninc: t.Optional(t.Array(t.String())),
                                    pre: t.Optional(t.String()),
                                    re: t.Optional(t.String()),
                                    suf: t.Optional(t.String()),
                                  }),
                                ]),
                              }),
                              t.Object({
                                key: t.String(),
                                type: t.UnionEnum(['cookie', 'header', 'query'], {
                                  default: undefined,
                                }),
                                value: t.Optional(
                                  t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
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
                            ]),
                          ),
                        ),
                        headers: t.Optional(t.Record(t.String(), t.String())),
                        important: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        locale: t.Optional(
                          t.Object({
                            cookie: t.Optional(t.String()),
                            redirect: t.Optional(t.Record(t.String(), t.String())),
                          }),
                        ),
                        methods: t.Optional(t.Array(t.String())),
                        middleware: t.Optional(
                          t.Number({
                            description:
                              'A middleware index in the `middleware` key under the build result',
                          }),
                        ),
                        middlewarePath: t.Optional(
                          t.String({
                            description:
                              'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                          }),
                        ),
                        middlewareRawSrc: t.Optional(
                          t.Array(t.String(), { description: 'The original middleware matchers.' }),
                        ),
                        missing: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                type: t.Literal('host'),
                                value: t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
                                    lt: t.Optional(t.Number()),
                                    lte: t.Optional(t.Number()),
                                    neq: t.Optional(t.String()),
                                    ninc: t.Optional(t.Array(t.String())),
                                    pre: t.Optional(t.String()),
                                    re: t.Optional(t.String()),
                                    suf: t.Optional(t.String()),
                                  }),
                                ]),
                              }),
                              t.Object({
                                key: t.String(),
                                type: t.UnionEnum(['cookie', 'header', 'query'], {
                                  default: undefined,
                                }),
                                value: t.Optional(
                                  t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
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
                            ]),
                          ),
                        ),
                        mitigate: t.Optional(
                          t.Object({
                            action: t.UnionEnum(['challenge', 'deny'], { default: undefined }),
                          }),
                        ),
                        override: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        respectOriginCacheControl: t.Optional(
                          t.Union([t.Literal(false), t.Literal(true)]),
                        ),
                        source: t.Optional(
                          t.String({
                            description:
                              "Aliases for `src`, `dest`, and `status`. These provide consistency with the `rewrites`, `redirects`, and `headers` fields which use `source`, `destination`, and `statusCode`. During normalization, the string forms are converted to their canonical forms (`src`, `dest`, `status`) and stripped from the route object. `destination` may also be a service-targeted object, in which case routing is delegated into the named service's internal route table and the object is preserved as-is (not folded into `dest`).",
                          }),
                        ),
                        src: t.String(),
                        status: t.Optional(t.Number()),
                        statusCode: t.Optional(t.Number()),
                        transforms: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                args: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                                env: t.Optional(t.Array(t.String())),
                                op: t.UnionEnum(['append', 'delete', 'set'], {
                                  default: undefined,
                                }),
                                target: t.Object({
                                  key: t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
                                      lt: t.Optional(t.Number()),
                                      lte: t.Optional(t.Number()),
                                      neq: t.Optional(t.String()),
                                      ninc: t.Optional(t.Array(t.String())),
                                      pre: t.Optional(t.String()),
                                      suf: t.Optional(t.String()),
                                    }),
                                  ]),
                                }),
                                type: t.UnionEnum(
                                  ['request.headers', 'request.query', 'response.headers'],
                                  { default: undefined },
                                ),
                              }),
                              t.Object({
                                args: t.String(),
                                env: t.Optional(t.Array(t.String())),
                                fallback: t.Optional(
                                  t.Union([t.Literal(false), t.Literal(true)], {
                                    description:
                                      'Keep an earlier request.path value. Builders use this for fallback routes.',
                                  }),
                                ),
                                op: t.Literal('set'),
                                type: t.Literal('request.path'),
                              }),
                            ]),
                          ),
                        ),
                      }),
                      t.Object({
                        dest: t.Optional(t.String()),
                        handle: t.UnionEnum(
                          ['error', 'filesystem', 'hit', 'miss', 'resource', 'rewrite'],
                          { default: undefined },
                        ),
                        src: t.Optional(t.String()),
                        status: t.Optional(t.Number()),
                      }),
                    ]),
                  ),
                ),
                runtime: t.Optional(t.String()),
                schema: t.Literal('experimentalServicesV2'),
                trailingSlash: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              },
              {
                description:
                  'Services detected during build from vercel.json experimentalServices or auto-detected from project structure. Used to inject service URLs as environment variables at runtime.',
              },
            ),
          ]),
          {
            description:
              'Services detected during build from vercel.json experimentalServices or auto-detected from project structure. Used to inject service URLs as environment variables at runtime.',
          },
        ),
      ),
      softDeletedByRetention: t.Optional(
        t.Union([t.Literal(false), t.Literal(true)], {
          example: 'true',
          description: 'flag to indicate if the deployment was deleted by retention policy',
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
          {
            example: 'cli',
            description:
              'Where was the deployment created from. Best-effort guess for metrics only — not authoritative; do not gate behavior on it.',
            default: undefined,
          },
        ),
      ),
      status: t.UnionEnum(
        ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
        { default: undefined },
      ),
      target: t.Optional(
        t.Union([
          t.Union([t.Literal('production'), t.Literal('staging'), t.Null()], {
            example: null,
            description:
              'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
          }),
          t.Null(),
        ]),
      ),
      team: t.Optional(
        t.Object(
          { avatar: t.Optional(t.String()), id: t.String(), name: t.String(), slug: t.String() },
          { description: 'The team that owns the deployment if any' },
        ),
      ),
      ttyBuildLogs: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
      type: t.Literal('LAMBDAS'),
      undeletedAt: t.Optional(
        t.Number({
          example: 1540257589405,
          description:
            'A number containing the date when the deployment was undeleted at milliseconds',
        }),
      ),
      url: t.String({
        example: 'my-instant-deployment-3ij3cxz9qr.now.sh',
        description: 'A string with the unique URL of the deployment',
      }),
      userAliases: t.Optional(
        t.Array(t.String(), {
          example: ['sub1.example.com', 'sub2.example.com'],
          description:
            'An array of domains that were provided by the user when creating the Deployment.',
        }),
      ),
      userConfiguredDeploymentId: t.Optional(
        t.String({
          example: 'abc123',
          description:
            "Since January 2025 User-configured deployment ID for skew protection with pre-built deployments. This is set when users configure a custom deploymentId in their next.config.js file. This allows Next.js to use skew protection even when deployments are pre-built outside of Vercel's build system.",
        }),
      ),
      version: t.Literal(2, {
        example: 2,
        description: 'The platform version that was used to create the deployment.',
      }),
    }),
    t.Object(
      {
        alias: t.Optional(
          t.Array(t.String(), {
            example: [],
            description:
              'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
          }),
        ),
        aliasAssigned: t.Union([t.Literal(false), t.Literal(true)], {
          example: true,
          description:
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
        }),
        aliasError: t.Optional(
          t.Union([
            t.Object(
              { code: t.String(), message: t.String() },
              {
                example: null,
                description:
                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
              },
            ),
            t.Null(),
          ]),
        ),
        aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
        aliasWarning: t.Optional(
          t.Union([
            t.Object({
              action: t.Optional(t.String()),
              code: t.String(),
              link: t.Optional(t.String()),
              message: t.String(),
            }),
            t.Null(),
          ]),
        ),
        autoAssignCustomDomains: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description: 'applies to custom domains only, defaults to `true`',
          }),
        ),
        automaticAliases: t.Optional(t.Array(t.String())),
        bootedAt: t.Number(),
        buildContainerFinishedAt: t.Optional(
          t.Number({
            description:
              'Since April 2025 it necessary for On-Demand Concurrency Minutes calculation',
          }),
        ),
        buildErrorAt: t.Optional(t.Number()),
        buildingAt: t.Number(),
        buildSkipped: t.Union([t.Literal(false), t.Literal(true)]),
        canceledAt: t.Optional(t.Number()),
        checksConclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
        ),
        checksState: t.Optional(
          t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
        ),
        createdAt: t.Number({
          example: 1540257589405,
          description:
            'A number containing the date when the deployment was created in milliseconds',
        }),
        creator: t.Object(
          {
            avatar: t.Optional(
              t.String({ description: 'The avatar of the user that created the deployment' }),
            ),
            type: t.Optional(
              t.UnionEnum(['app', 'integration', 'project', 'system', 'user'], {
                description: 'Principal type of the deployment creator.',
                default: undefined,
              }),
            ),
            uid: t.String({
              example: '96SnxkFiMyVKsK3pnoHfx3Hz',
              description:
                'Stable creator id across principal types (user id, app id, integration configuration id, or `system`).',
            }),
            username: t.Optional(
              t.String({
                example: 'john-doe',
                description: 'The username of the user that created the deployment',
              }),
            ),
          },
          { description: 'Information about the deployment creator' },
        ),
        customEnvironment: t.Optional(
          t.Union([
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
                    { description: 'Configuration for matching git branches to this environment' },
                  ),
                ),
                createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
                currentDeploymentAliases: t.Optional(
                  t.Array(t.String(), {
                    description: 'List of aliases for the current deployment',
                  }),
                ),
                description: t.Optional(
                  t.String({ description: "Optional description of the environment's purpose" }),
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
                  'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
              },
            ),
            t.Object(
              { id: t.String() },
              {
                description:
                  'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
              },
            ),
          ]),
        ),
        defaultRoute: t.Optional(
          t.String({
            description:
              'Computed field that is only available for deployments with a microfrontend configuration.',
          }),
        ),
        deletedAt: t.Optional(
          t.Union([
            t.Number({
              example: 1540257589405,
              description:
                'A number containing the date when the deployment was deleted at milliseconds',
            }),
            t.Null(),
          ]),
        ),
        duration: t.Object(
          {
            endTime: t.Optional(
              t.Number({
                description: 'Unix timestamp in milliseconds when the build container exited.',
              }),
            ),
            endTimeCapped: t.Optional(
              t.Number({
                description:
                  'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
              }),
            ),
            startTime: t.Optional(
              t.Number({
                description: 'Unix timestamp in milliseconds when the deployment entered BUILDING.',
              }),
            ),
            timeForBilling: t.Optional(
              t.Number({
                description:
                  'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
              }),
            ),
            timeToContainerExit: t.Optional(
              t.Number({
                description:
                  'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
              }),
            ),
            timeToContainerExitCapped: t.Optional(
              t.Number({
                description:
                  'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
              }),
            ),
            timeToReady: t.Optional(
              t.Number({
                description:
                  'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
              }),
            ),
          },
          {
            description:
              'Build timestamps, elapsed durations, and billing measurements. The object is always present, but fields are omitted when their source timestamps are unavailable, such as for running or legacy deployments.',
          },
        ),
        errorCode: t.Optional(t.String()),
        errorLink: t.Optional(t.String()),
        errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
        errorStep: t.Optional(t.String()),
        gitSource: t.Optional(
          t.Union([
            t.Object({
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repoId: t.Union([t.String(), t.Number()]),
              sha: t.Optional(t.String()),
              type: t.Literal('github'),
            }),
            t.Object({
              org: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('github'),
            }),
            t.Object({
              host: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repoId: t.Union([t.String(), t.Number()]),
              sha: t.Optional(t.String()),
              type: t.Literal('github-custom-host'),
            }),
            t.Object({
              host: t.String(),
              org: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('github-custom-host'),
            }),
            t.Object({
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repoId: t.Union([t.String(), t.Number()]),
              sha: t.Optional(t.String()),
              type: t.Literal('github-limited'),
            }),
            t.Object({
              org: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('github-limited'),
            }),
            t.Object({
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              projectId: t.Union([t.String(), t.Number()]),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              sha: t.Optional(t.String()),
              type: t.Literal('gitlab'),
            }),
            t.Object({
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repoUuid: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('bitbucket'),
              workspaceUuid: t.Optional(t.String()),
            }),
            t.Object({
              owner: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              sha: t.Optional(t.String()),
              slug: t.String(),
              type: t.Literal('bitbucket'),
            }),
            t.Object({
              commitMetadata: t.Optional(
                t.Object({
                  author: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                  committer: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                  message: t.String(),
                }),
              ),
              org: t.Optional(t.String()),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.Optional(t.String()),
              repoId: t.String(),
              repoPushedAt: t.Optional(t.Number()),
              sha: t.String(),
              type: t.Literal('vercel'),
            }),
            t.Object({
              owner: t.Optional(t.String({ description: 'Owner (namespace) slug.' })),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.Optional(t.String()),
              repoId: t.String({ description: 'Origin repository id.' }),
              sha: t.Optional(t.String()),
              type: t.Literal('cursor-origin'),
            }),
            t.Object(
              { gitUrl: t.String(), ref: t.String(), sha: t.String(), type: t.Literal('custom') },
              {
                description:
                  'Allows custom git sources (local folder mounted to the container) in test mode',
              },
            ),
            t.Object({
              org: t.Optional(t.String()),
              ref: t.String(),
              repo: t.Optional(t.String()),
              repoId: t.Number(),
              sha: t.String(),
              type: t.Literal('github'),
            }),
            t.Object({
              host: t.String(),
              org: t.Optional(t.String()),
              ref: t.String(),
              repo: t.Optional(t.String()),
              repoId: t.Number(),
              sha: t.String(),
              type: t.Literal('github-custom-host'),
            }),
            t.Object({
              org: t.Optional(t.String()),
              ref: t.String(),
              repo: t.Optional(t.String()),
              repoId: t.Number(),
              sha: t.String(),
              type: t.Literal('github-limited'),
            }),
            t.Object({
              projectId: t.Number(),
              ref: t.String(),
              sha: t.String(),
              type: t.Literal('gitlab'),
            }),
            t.Object({
              owner: t.Optional(t.String()),
              ref: t.String(),
              repoUuid: t.String(),
              sha: t.String(),
              slug: t.Optional(t.String()),
              type: t.Literal('bitbucket'),
              workspaceUuid: t.String(),
            }),
            t.Object({
              commitMetadata: t.Optional(
                t.Object({
                  author: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                  committer: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                  message: t.String(),
                }),
              ),
              org: t.String(),
              ref: t.String(),
              repo: t.String(),
              repoId: t.Optional(t.String()),
              repoPushedAt: t.Optional(t.Number()),
              sha: t.String(),
              type: t.Literal('vercel'),
            }),
            t.Object({
              owner: t.String(),
              ref: t.String(),
              repo: t.String(),
              repoId: t.String(),
              sha: t.String(),
              type: t.Literal('cursor-origin'),
            }),
          ]),
        ),
        id: t.String({
          example: 'dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ',
          description: 'A string holding the unique ID of the deployment',
        }),
        initReadyAt: t.Optional(t.Number()),
        isFirstBranchDeployment: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        lambdas: t.Optional(
          t.Array(
            t.Object(
              {
                createdAt: t.Optional(t.Number()),
                entrypoint: t.Optional(t.Union([t.String(), t.Null()])),
                id: t.String(),
                readyState: t.Optional(
                  t.UnionEnum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'], {
                    default: undefined,
                  }),
                ),
                readyStateAt: t.Optional(t.Number()),
                output: t.Array(t.Object({ functionName: t.String(), path: t.String() })),
              },
              {
                description: 'A partial representation of a Build used by the deployment endpoint.',
              },
            ),
          ),
        ),
        manualProvisioning: t.Optional(
          t.Object(
            {
              completedAt: t.Optional(
                t.Number({ description: 'Timestamp when manual provisioning completed' }),
              ),
              state: t.UnionEnum(['COMPLETE', 'PENDING', 'TIMEOUT'], {
                description: 'Current provisioning state',
                default: undefined,
              }),
            },
            {
              description:
                'Present when deployment was created with manual provisioning enabled, either explicitly or via the experimental BYOC git flow. The deployment stays in INITIALIZING until /continue is called.',
            },
          ),
        ),
        meta: t.Record(t.String(), t.String()),
        name: t.String({
          example: 'my-project',
          description:
            'The name of the project associated with the deployment at the time that the deployment was created',
        }),
        nodeVersion: t.Optional(
          t.UnionEnum(
            ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
            {
              description:
                'If set it overrides the `projectSettings.nodeVersion` for this deployment.',
              default: undefined,
            },
          ),
        ),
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
        oomReport: t.Optional(t.Literal('out-of-memory')),
        originCacheRegion: t.Optional(t.String()),
        passiveRegions: t.Optional(
          t.Array(t.String(), {
            description:
              'Since November 2023 this field defines a set of regions that we will deploy the lambda to passively Lambdas will be deployed to these regions but only invoked if all of the primary `regions` are marked as out of service',
          }),
        ),
        prebuilt: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        previewCommentsEnabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            example: false,
            description: 'Whether or not preview comments are enabled for the deployment',
          }),
        ),
        project: t.Optional(
          t.Object(
            {
              framework: t.Optional(t.Union([t.String(), t.Null()])),
              id: t.String(),
              name: t.String(),
            },
            { description: 'The public project information associated with the deployment.' },
          ),
        ),
        public: t.Union([t.Literal(false), t.Literal(true)], {
          example: false,
          description:
            'A boolean representing if the deployment is public or not. By default this is `false`',
        }),
        ready: t.Optional(t.Number()),
        readyState: t.UnionEnum(
          ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
          {
            example: 'READY',
            description:
              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
            default: undefined,
          },
        ),
        readyStateReason: t.Optional(t.String()),
        readySubstate: t.Optional(
          t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], {
            description:
              'The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.',
            default: undefined,
          }),
        ),
        regions: t.Array(t.String(), {
          example: ['sfo1'],
          description: 'The regions the deployment exists in',
        }),
        softDeletedByRetention: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            example: 'true',
            description: 'flag to indicate if the deployment was deleted by retention policy',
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
            {
              example: 'cli',
              description:
                'Where was the deployment created from. Best-effort guess for metrics only — not authoritative; do not gate behavior on it.',
              default: undefined,
            },
          ),
        ),
        status: t.UnionEnum(
          ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
          { default: undefined },
        ),
        target: t.Optional(
          t.Union([
            t.Union([t.Literal('production'), t.Literal('staging'), t.Null()], {
              example: null,
              description:
                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
            }),
            t.Null(),
          ]),
        ),
        team: t.Optional(
          t.Object(
            { avatar: t.Optional(t.String()), id: t.String(), name: t.String(), slug: t.String() },
            { description: 'The team that owns the deployment if any' },
          ),
        ),
        ttyBuildLogs: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        type: t.Literal('LAMBDAS'),
        undeletedAt: t.Optional(
          t.Number({
            example: 1540257589405,
            description:
              'A number containing the date when the deployment was undeleted at milliseconds',
          }),
        ),
        url: t.String({
          example: 'my-instant-deployment-3ij3cxz9qr.now.sh',
          description: 'A string with the unique URL of the deployment',
        }),
        userAliases: t.Optional(
          t.Array(t.String(), {
            example: ['sub1.example.com', 'sub2.example.com'],
            description:
              'An array of domains that were provided by the user when creating the Deployment.',
          }),
        ),
        userConfiguredDeploymentId: t.Optional(
          t.String({
            example: 'abc123',
            description:
              "Since January 2025 User-configured deployment ID for skew protection with pre-built deployments. This is set when users configure a custom deploymentId in their next.config.js file. This allows Next.js to use skew protection even when deployments are pre-built outside of Vercel's build system.",
          }),
        ),
        version: t.Literal(2, {
          example: 2,
          description: 'The platform version that was used to create the deployment.',
        }),
      },
      {
        description:
          'Returns a reduced view of the deployment with public information only. Private fields are omitted when the requester is not the deployment owner.',
      },
    ),
  ]),
  createDeploymentQuery: t.Object({
    forceNew: t.Optional(
      t.UnionEnum(['0', '1'], {
        example: '1',
        description:
          'Forces a new deployment even if there is a previous similar deployment. Set to `1` to bypass deployment deduplication and always trigger a fresh build.',
        default: undefined,
      }),
    ),
    skipAutoDetectionConfirmation: t.Optional(
      t.UnionEnum(['0', '1'], {
        example: '1',
        description:
          'Set to `1` to skip framework auto-detection and proceed without confirmation. By default, if Vercel detects a framework that differs from the project setting, the API returns a `400` asking you to confirm. Use this to suppress that check in automated pipelines.',
        default: undefined,
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createDeploymentBody: t.Object(
    {
      buildMachine: t.Optional(
        t.Literal('turbo', {
          description:
            'Selects a custom build machine for this deployment without changing project settings.',
        }),
      ),
      customEnvironmentSlugOrId: t.Optional(
        t.String({
          example: 'staging',
          description:
            'The slug or ID of a custom environment to deploy to, overriding the default target environment. When omitted, the deployment targets the environment inferred from the branch (production or preview).',
        }),
      ),
      deploymentId: t.Optional(
        t.String({
          example: 'dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6',
          description:
            'The ID of an existing deployment to redeploy. All project settings and environment variables are inherited from the original unless explicitly overridden in this request. The redeployment gets a new ID, URL, and build.',
        }),
      ),
      files: t.Optional(
        t.Array(
          t.Union([
            t.Object(
              {
                data: t.String({
                  description:
                    'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                }),
                encoding: t.Optional(
                  t.UnionEnum(['base64', 'utf-8'], {
                    description:
                      'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                    default: undefined,
                  }),
                ),
                file: t.String({
                  example: 'folder/file.js',
                  description: 'The file name including the whole path',
                }),
              },
              {
                additionalProperties: false,
                title: 'InlinedFile',
                description: 'Used in the case you want to inline a file inside the request',
              },
            ),
            t.Object(
              {
                file: t.String({
                  example: 'folder/file.js',
                  description: 'The file path relative to the project root',
                }),
                sha: t.Optional(
                  t.String({
                    description: 'The file contents hashed with SHA1, used to check the integrity',
                  }),
                ),
                size: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'The file size in bytes' }),
                ),
              },
              {
                additionalProperties: false,
                title: 'UploadedFile',
                description:
                  'Used in the case you want to reference a file that was already uploaded',
              },
            ),
          ]),
          {
            description:
              'The files to include in the deployment. Each entry is either an inlined file (with `data` and `encoding`) or a reference to a previously uploaded file (with `sha` and `size`). Required for non-git deployments. Cannot be used together with `gitSource`.',
          },
        ),
      ),
      gitAccessToken: t.Optional(
        t.String({
          maxLength: 1024,
          description:
            'Available only to Vercel platform accounts. A read-only GitHub access token scoped to the requested repository. Use a token with a lifetime of 24 hours or less that remains valid until source retrieval completes.',
          writeOnly: true,
        }),
      ),
      gitMetadata: t.Optional(
        t.Object(
          {
            remoteUrl: t.Optional(
              t.String({
                example: 'https://github.com/vercel/next.js',
                description: "The git repository's remote origin url",
              }),
            ),
            commitAuthorName: t.Optional(
              t.String({ example: 'kyliau', description: 'The name of the author of the commit' }),
            ),
            commitAuthorEmail: t.Optional(
              t.String({
                example: 'kyliau@example.com',
                description: 'The email of the author of the commit',
              }),
            ),
            commitMessage: t.Optional(
              t.String({
                example: 'add method to measure Interaction to Next Paint (INP) (#36490)',
                description: 'The commit message',
              }),
            ),
            commitRef: t.Optional(
              t.String({ example: 'main', description: 'The branch on which the commit was made' }),
            ),
            commitSha: t.Optional(
              t.String({
                example: 'dc36199b2234c6586ebe05ec94078a895c707e29',
                description: 'The hash of the commit',
              }),
            ),
            dirty: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether or not there have been modifications to the working tree since the latest commit',
              }),
            ),
            ci: t.Optional(
              t.Boolean({
                example: true,
                description: 'True if process.env.CI was set when deploying',
              }),
            ),
            ciType: t.Optional(
              t.String({ example: 'github-actions', description: 'The type of CI system used' }),
            ),
            ciGitProviderUsername: t.Optional(
              t.String({
                example: 'rauchg',
                description:
                  'The username used for the Git Provider (e.g. GitHub) if their CI (e.g. GitHub Actions) was used, if available',
              }),
            ),
            ciGitRepoVisibility: t.Optional(
              t.String({
                example: 'private',
                description:
                  'The visibility of the Git repository if their CI (e.g. GitHub Actions) was used, if available',
              }),
            ),
            rootDirectory: t.Optional(
              t.String({
                example: 'apps/web',
                description:
                  'Path of the deployed directory relative to the detected git repository root. Empty string when deploying from the repository root.',
              }),
            ),
          },
          {
            additionalProperties: false,
            description: 'Populates initial git metadata for different git providers.',
          },
        ),
      ),
      gitSource: t.Optional(
        t.Union(
          [
            t.Object({
              type: t.Literal('vercel'),
              repoId: t.String({
                example: 123456789,
                description: 'The stable Vercel Git repository ID.',
              }),
              sha: t.String({ example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0' }),
            }),
            t.Object({
              ref: t.String({ example: 'main' }),
              repoId: t.Union([t.Number(), t.String()], { example: 123456789 }),
              sha: t.Optional(t.String({ example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0' })),
              type: t.Literal('github'),
            }),
            t.Object({
              org: t.String({ example: 'vercel' }),
              ref: t.String({ example: 'main' }),
              repo: t.String({ example: 'next.js' }),
              sha: t.Optional(t.String({ example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0' })),
              type: t.Literal('github'),
            }),
            t.Object({
              ref: t.String({ example: 'main' }),
              repoId: t.Union([t.Number(), t.String()], { example: 123456789 }),
              sha: t.Optional(t.String({ example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0' })),
              type: t.Literal('github-limited'),
            }),
            t.Object({
              org: t.String({ example: 'vercel' }),
              ref: t.String({ example: 'main' }),
              repo: t.String({ example: 'next.js' }),
              sha: t.Optional(t.String({ example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0' })),
              type: t.Literal('github-limited'),
            }),
            t.Object({
              projectId: t.Union([t.Number(), t.String()], { example: 987654321 }),
              ref: t.String({ example: 'main' }),
              sha: t.Optional(t.String({ example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0' })),
              type: t.Literal('gitlab'),
            }),
            t.Object({
              ref: t.String({ example: 'main' }),
              repoUuid: t.String({ example: '123e4567-e89b-12d3-a456-426614174000' }),
              sha: t.Optional(t.String({ example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0' })),
              type: t.Literal('bitbucket'),
              workspaceUuid: t.Optional(
                t.String({ example: '987e6543-e21b-12d3-a456-426614174000' }),
              ),
            }),
            t.Object({
              owner: t.String({ example: 'bitbucket_user' }),
              ref: t.String({ example: 'main' }),
              sha: t.Optional(t.String({ example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0' })),
              slug: t.String({ example: 'my-awesome-project' }),
              type: t.Literal('bitbucket'),
            }),
            t.Object(
              {
                owner: t.Optional(
                  t.String({
                    example: 'bitbucket_user',
                    description:
                      'The Origin workspace slug. Optional because Vercel resolves it from the linked project.',
                  }),
                ),
                ref: t.String({
                  example: 'main',
                  description: 'The branch or Git reference to deploy.',
                }),
                repo: t.Optional(
                  t.String({
                    example: 'next.js',
                    description:
                      'The Origin repository name. Optional because Vercel resolves it from the linked project.',
                  }),
                ),
                repoId: t.String({
                  example: 123456789,
                  description:
                    'The stable Origin repository ID. Read it from the `link.repoId` field returned by the project API.',
                }),
                sha: t.Optional(
                  t.String({
                    example: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0',
                    description:
                      'The commit SHA to deploy. When omitted, Vercel resolves the latest commit on `ref`.',
                  }),
                ),
                type: t.Literal('cursor-origin'),
              },
              {
                description:
                  'Deploys from the Cursor Origin repository linked to the target project. The repository ID must match the linked repository; Vercel resolves the owner and repository name from the project link.',
              },
            ),
          ],
          {
            description:
              'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
          },
        ),
      ),
      meta: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 65536 }), {
          maxProperties: 100,
          example: { foo: 'bar' },
          description:
            "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment. For deployments created with a Cursor Origin `gitSource`, Vercel automatically adds `cursorOriginDeployment`, `cursorOriginCommitSha`, `cursorOriginCommitRef`, `cursorOriginCommitMessage`, `cursorOriginCommitAuthorName`, `cursorOriginCommitAuthorEmail` when available, `cursorOriginOwner`, `cursorOriginRepo`, `cursorOriginRepoId`, and `cursorOriginPrId` for pull request deployments.",
        }),
      ),
      monorepoManager: t.Optional(
        t.Union([
          t.String({
            description:
              'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
          }),
          t.Null(),
        ]),
      ),
      name: t.String({
        example: 'my-instant-deployment',
        description: 'A string with the project name used in the deployment URL',
      }),
      project: t.Optional(
        t.String({
          example: 'my-deployment-project',
          description:
            'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
        }),
      ),
      projectSettings: t.Optional(
        t.Object(
          {
            buildCommand: t.Optional(
              t.Union([
                t.String({
                  maxLength: 256,
                  example: 'next build',
                  description:
                    'The build command for this project. When `null` is used this value will be automatically detected',
                }),
                t.Null(),
              ]),
            ),
            commandForIgnoringBuildStep: t.Optional(
              t.Union([t.String({ maxLength: 256 }), t.Null()]),
            ),
            devCommand: t.Optional(
              t.Union([
                t.String({
                  maxLength: 256,
                  description:
                    'The dev command for this project. When `null` is used this value will be automatically detected',
                }),
                t.Null(),
              ]),
            ),
            framework: t.Optional(
              t.Union([
                t.Union(
                  [
                    t.Null(),
                    t.Literal('services'),
                    t.Literal('container'),
                    t.Literal('blitzjs'),
                    t.Literal('nextjs'),
                    t.Literal('gatsby'),
                    t.Literal('remix'),
                    t.Literal('react-router'),
                    t.Literal('astro'),
                    t.Literal('hexo'),
                    t.Literal('eleventy'),
                    t.Literal('docusaurus-2'),
                    t.Literal('docusaurus'),
                    t.Literal('preact'),
                    t.Literal('solidstart-1'),
                    t.Literal('solidstart'),
                    t.Literal('dojo'),
                    t.Literal('ember'),
                    t.Literal('vue'),
                    t.Literal('scully'),
                    t.Literal('ionic-angular'),
                    t.Literal('angular'),
                    t.Literal('polymer'),
                    t.Literal('svelte'),
                    t.Literal('sveltekit'),
                    t.Literal('sveltekit-1'),
                    t.Literal('ionic-react'),
                    t.Literal('create-react-app'),
                    t.Literal('gridsome'),
                    t.Literal('umijs'),
                    t.Literal('sapper'),
                    t.Literal('saber'),
                    t.Literal('stencil'),
                    t.Literal('nuxtjs'),
                    t.Literal('redwoodjs'),
                    t.Literal('hugo'),
                    t.Literal('jekyll'),
                    t.Literal('brunch'),
                    t.Literal('middleman'),
                    t.Literal('zola'),
                    t.Literal('hydrogen'),
                    t.Literal('vite'),
                    t.Literal('tanstack-start'),
                    t.Literal('tanstack-start-lovable'),
                    t.Literal('vitepress'),
                    t.Literal('vuepress'),
                    t.Literal('parcel'),
                    t.Literal('fastapi'),
                    t.Literal('flask'),
                    t.Literal('fasthtml'),
                    t.Literal('django'),
                    t.Literal('ash'),
                    t.Literal('factory-eve'),
                    t.Literal('eve'),
                    t.Literal('sanity'),
                    t.Literal('sanity-v2'),
                    t.Literal('storybook'),
                    t.Literal('nitro'),
                    t.Literal('hono'),
                    t.Literal('express'),
                    t.Literal('h3'),
                    t.Literal('koa'),
                    t.Literal('nestjs'),
                    t.Literal('elysia'),
                    t.Literal('fastify'),
                    t.Literal('xmcp'),
                    t.Literal('python'),
                    t.Literal('ruby'),
                    t.Literal('rust'),
                    t.Literal('axum'),
                    t.Literal('actix-web'),
                    t.Literal('bun'),
                    t.Literal('node'),
                    t.Literal('go'),
                    t.Literal('mastra'),
                  ],
                  {
                    description:
                      'The framework that is being used for this project. When `null` is used no framework is selected',
                  },
                ),
                t.Null(),
              ]),
            ),
            installCommand: t.Optional(
              t.Union([
                t.String({
                  maxLength: 256,
                  example: 'pnpm install',
                  description:
                    'The install command for this project. When `null` is used this value will be automatically detected',
                }),
                t.Null(),
              ]),
            ),
            nodeVersion: t.Optional(
              t.UnionEnum(
                ['26.x', '24.x', '22.x', '20.x', '18.x', '16.x', '14.x', '12.x', '10.x', '8.10.x'],
                {
                  description:
                    'Override the Node.js version that should be used for this deployment',
                  default: undefined,
                },
              ),
            ),
            outputDirectory: t.Optional(
              t.Union([
                t.String({
                  maxLength: 256,
                  description:
                    'The output directory of the project. When `null` is used this value will be automatically detected',
                }),
                t.Null(),
              ]),
            ),
            rootDirectory: t.Optional(
              t.Union([
                t.String({
                  maxLength: 256,
                  description:
                    'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
                }),
                t.Null(),
              ]),
            ),
            serverlessFunctionRegion: t.Optional(
              t.Union([
                t.String({
                  maxLength: 4,
                  description: 'The region to deploy Serverless Functions in this project',
                }),
                t.Null(),
              ]),
            ),
            skipGitConnectDuringLink: t.Optional(
              t.Boolean({
                description:
                  'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                deprecated: true,
              }),
            ),
            sourceFilesOutsideRootDirectory: t.Optional(
              t.Boolean({
                description:
                  'Indicates if there are source files outside of the root directory, typically used for monorepos',
              }),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
          },
        ),
      ),
      target: t.Optional(
        t.String({
          example: 'production',
          description:
            'Either not defined, `staging`, `production`, or a custom environment identifier. If `staging`, a staging alias in the format `<project>-<team>.vercel.app` will be assigned. If `production`, any aliases defined in `alias` will be assigned. If omitted, the target will be `preview`.',
        }),
      ),
      withLatestCommit: t.Optional(
        t.Boolean({
          description:
            "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createDeploymentResponse200: t.Union([
    t.Object(
      {
        alias: t.Optional(t.Array(t.String())),
        aliasAssigned: t.Union([t.Literal(false), t.Literal(true)]),
        aliasError: t.Optional(
          t.Union([
            t.Object(
              { code: t.String(), message: t.String() },
              {
                example: null,
                description:
                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
              },
            ),
            t.Null(),
          ]),
        ),
        aliasWarning: t.Optional(
          t.Union([
            t.Object({
              action: t.Optional(t.String()),
              code: t.String(),
              link: t.Optional(t.String()),
              message: t.String(),
            }),
            t.Null(),
          ]),
        ),
        duration: t.Object({
          endTime: t.Optional(
            t.Number({
              description: 'Unix timestamp in milliseconds when the build container exited.',
            }),
          ),
          endTimeCapped: t.Optional(
            t.Number({
              description:
                'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
            }),
          ),
          startTime: t.Optional(
            t.Number({
              description: 'Unix timestamp in milliseconds when the deployment entered BUILDING.',
            }),
          ),
          timeForBilling: t.Optional(
            t.Number({
              description:
                'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
            }),
          ),
          timeToContainerExit: t.Optional(
            t.Number({
              description:
                'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
            }),
          ),
          timeToContainerExitCapped: t.Optional(
            t.Number({
              description:
                'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
            }),
          ),
          timeToReady: t.Optional(
            t.Number({
              description:
                'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
            }),
          ),
        }),
        errorCode: t.Optional(t.String()),
        errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
        id: t.String({
          example: 'dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ',
          description: 'A string holding the unique ID of the deployment',
        }),
        readyState: t.UnionEnum(
          ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
          {
            example: 'READY',
            description:
              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
            default: undefined,
          },
        ),
        target: t.Optional(
          t.Union([
            t.Union([t.Literal('production'), t.Literal('staging'), t.Null()], {
              example: null,
              description:
                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          'Returns the reduced deployment view for anonymous (`vcn_`) callers. Pool-team details are withheld.',
      },
    ),
    t.Object(
      {
        alias: t.Optional(
          t.Array(t.String(), {
            example: [],
            description:
              'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
          }),
        ),
        aliasAssigned: t.Union([t.Literal(false), t.Literal(true)], {
          example: true,
          description:
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
        }),
        aliasAssignedAt: t.Optional(
          t.Union([t.Union([t.Number(), t.Union([t.Literal(false), t.Literal(true)])]), t.Null()]),
        ),
        aliasError: t.Optional(
          t.Union([
            t.Object(
              { code: t.String(), message: t.String() },
              {
                example: null,
                description:
                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
              },
            ),
            t.Null(),
          ]),
        ),
        aliasFinal: t.Optional(t.Union([t.String(), t.Null()])),
        aliasWarning: t.Optional(
          t.Union([
            t.Object({
              action: t.Optional(t.String()),
              code: t.String(),
              link: t.Optional(t.String()),
              message: t.String(),
            }),
            t.Null(),
          ]),
        ),
        alwaysRefuseToBuild: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        atproto: t.Optional(
          t.Union([
            t.Object({ enabled: t.Literal(false) }),
            t.Object({
              enabled: t.Literal(true),
              subscription: t.Object({
                collections: t.Array(t.String()),
                dids: t.Optional(t.Array(t.String())),
                kinds: t.Optional(
                  t.Array(
                    t.UnionEnum(['account', 'commit', 'identity', 'sync'], { default: undefined }),
                  ),
                ),
                path: t.String(),
              }),
            }),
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
            {
              description:
                'Attribution metadata for the deployment, linking commit author to git and Vercel users. Only populated when the `enable-deployment-attribution` flag is enabled.',
            },
          ),
        ),
        autoAssignCustomDomains: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description: 'applies to custom domains only, defaults to `true`',
          }),
        ),
        automaticAliases: t.Optional(t.Array(t.String())),
        bootedAt: t.Number(),
        build: t.Object({ env: t.Array(t.String()) }),
        buildArtifactUrls: t.Optional(t.Array(t.String())),
        buildContainerFinishedAt: t.Optional(
          t.Number({
            description:
              'Since April 2025 it necessary for On-Demand Concurrency Minutes calculation',
          }),
        ),
        buildErrorAt: t.Optional(t.Number()),
        buildingAt: t.Number(),
        builds: t.Optional(
          t.Array(
            t.Object({
              config: t.Optional(t.Object({})),
              src: t.Optional(t.String()),
              use: t.String(),
            }),
          ),
        ),
        buildSkipped: t.Union([t.Literal(false), t.Literal(true)]),
        canceledAt: t.Optional(t.Number()),
        checks: t.Optional(
          t.Object({
            'deployment-alias': t.Object({
              completedAt: t.Optional(t.Number()),
              startedAt: t.Number(),
              state: t.UnionEnum(['failed', 'pending', 'succeeded'], { default: undefined }),
            }),
          }),
        ),
        checksConclusion: t.Optional(
          t.UnionEnum(['canceled', 'failed', 'skipped', 'succeeded'], { default: undefined }),
        ),
        checksState: t.Optional(
          t.UnionEnum(['completed', 'registered', 'running'], { default: undefined }),
        ),
        config: t.Optional(
          t.Object(
            {
              functionMemoryType: t.UnionEnum(
                ['performance', 'performance_xl', 'standard', 'standard_legacy'],
                { default: undefined },
              ),
              functionTimeout: t.Union([t.Number(), t.Null()]),
              functionType: t.UnionEnum(['fluid', 'standard'], { default: undefined }),
              isUsingActiveCPU: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              resourceConfig: t.Optional(
                t.Object(
                  {
                    buildQueue: t.Optional(
                      t.Object(
                        {
                          configuration: t.Optional(
                            t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                              description:
                                'Build resource configuration snapshot for this deployment.',
                              default: undefined,
                            }),
                          ),
                        },
                        {
                          description: 'Build resource configuration snapshot for this deployment.',
                        },
                      ),
                    ),
                    elasticConcurrency: t.Optional(
                      t.UnionEnum(['PROJECT_SETTING', 'SKIP_QUEUE', 'TEAM_SETTING'], {
                        description:
                          'When elastic concurrency is used for this deployment, a value is set. The value tells the reason where the setting was coming from. - TEAM_SETTING: Inherited from team settings - PROJECT_SETTING: Inherited from project settings - SKIP_QUEUE: Manually triggered by user to skip the queues',
                        default: undefined,
                      }),
                    ),
                    buildMachine: t.Optional(
                      t.Object({
                        purchaseType: t.Optional(
                          t.Union([
                            t.Union(
                              [
                                t.Literal('14cpu-28gb'),
                                t.Literal('basic'),
                                t.Literal('enhanced'),
                                t.Literal('standard'),
                                t.Literal('turbo'),
                                t.Null(),
                              ],
                              { description: 'Machine type that was used for the build.' },
                            ),
                            t.Null(),
                          ]),
                        ),
                      }),
                    ),
                  },
                  { description: 'Build resource configuration snapshot for this deployment.' },
                ),
              ),
              secureComputeFallbackRegion: t.Union([t.String(), t.Null()]),
              secureComputePrimaryRegion: t.Union([t.String(), t.Null()]),
              version: t.Optional(t.Number()),
            },
            {
              description:
                'Since February 2025 the configuration must include snapshot data at the time of deployment creation to capture properties for the /deployments/:id/config endpoint utilized for displaying Deployment Configuration on the frontend This is optional because older deployments may not have this data captured',
            },
          ),
        ),
        connectBuildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        connectConfigurationId: t.Optional(t.String()),
        createdAt: t.Number({
          example: 1540257589405,
          description:
            'A number containing the date when the deployment was created in milliseconds',
        }),
        createdIn: t.String(),
        creator: t.Object(
          {
            avatar: t.Optional(
              t.String({ description: 'The avatar of the user that created the deployment' }),
            ),
            type: t.Optional(
              t.UnionEnum(['app', 'integration', 'project', 'system', 'user'], {
                description: 'Principal type of the deployment creator.',
                default: undefined,
              }),
            ),
            uid: t.String({
              example: '96SnxkFiMyVKsK3pnoHfx3Hz',
              description:
                'Stable creator id across principal types (user id, app id, integration configuration id, or `system`).',
            }),
            username: t.Optional(
              t.String({
                example: 'john-doe',
                description: 'The username of the user that created the deployment',
              }),
            ),
          },
          { description: 'Information about the deployment creator' },
        ),
        crons: t.Optional(t.Array(t.Object({ path: t.String(), schedule: t.String() }))),
        customEnvironment: t.Optional(
          t.Union([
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
                    { description: 'Configuration for matching git branches to this environment' },
                  ),
                ),
                createdAt: t.Number({ description: 'Timestamp when the environment was created' }),
                currentDeploymentAliases: t.Optional(
                  t.Array(t.String(), {
                    description: 'List of aliases for the current deployment',
                  }),
                ),
                description: t.Optional(
                  t.String({ description: "Optional description of the environment's purpose" }),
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
                  'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
              },
            ),
            t.Object(
              { id: t.String() },
              {
                description:
                  'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
              },
            ),
          ]),
        ),
        defaultRoute: t.Optional(
          t.String({
            description:
              'Computed field that is only available for deployments with a microfrontend configuration.',
          }),
        ),
        deletedAt: t.Optional(
          t.Union([
            t.Number({
              example: 1540257589405,
              description:
                'A number containing the date when the deployment was deleted at milliseconds',
            }),
            t.Null(),
          ]),
        ),
        duration: t.Object({
          endTime: t.Optional(
            t.Number({
              description: 'Unix timestamp in milliseconds when the build container exited.',
            }),
          ),
          endTimeCapped: t.Optional(
            t.Number({
              description:
                'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
            }),
          ),
          startTime: t.Optional(
            t.Number({
              description: 'Unix timestamp in milliseconds when the deployment entered BUILDING.',
            }),
          ),
          timeForBilling: t.Optional(
            t.Number({
              description:
                'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
            }),
          ),
          timeToContainerExit: t.Optional(
            t.Number({
              description:
                'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
            }),
          ),
          timeToContainerExitCapped: t.Optional(
            t.Number({
              description:
                'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
            }),
          ),
          timeToReady: t.Optional(
            t.Number({
              description:
                'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
            }),
          ),
        }),
        env: t.Array(t.String()),
        errorCode: t.Optional(t.String()),
        errorLink: t.Optional(t.String()),
        errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
        errorStep: t.Optional(t.String()),
        flags: t.Optional(
          t.Union([
            t.Object(
              {
                definitions: t.Record(
                  t.String(),
                  t.Object({
                    description: t.Optional(t.String()),
                    options: t.Optional(
                      t.Array(
                        t.Object({ label: t.Optional(t.String()), value: FlagJSONValueSchema }),
                      ),
                    ),
                    url: t.Optional(t.String()),
                  }),
                ),
              },
              {
                description:
                  'Flags defined in the Build Output API, used by this deployment. Primarily used by the Toolbar to know about the used flags.',
              },
            ),
            t.Array(
              t.Object(
                {},
                {
                  description:
                    'Flags defined in the Build Output API, used by this deployment. Primarily used by the Toolbar to know about the used flags.',
                },
              ),
              {
                description:
                  'Flags defined in the Build Output API, used by this deployment. Primarily used by the Toolbar to know about the used flags.',
              },
            ),
          ]),
        ),
        functions: t.Optional(
          t.Union([
            t.Record(
              t.String(),
              t.Object({
                affinity: t.Optional(t.Object({ mode: t.Literal('strict') })),
                architecture: t.Optional(t.UnionEnum(['arm64', 'x86_64'], { default: undefined })),
                excludeFiles: t.Optional(t.String()),
                experimentalTriggers: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object(
                        {
                          consumer: t.String({
                            description: 'Name of the consumer group for this trigger (REQUIRED)',
                          }),
                          initialDelaySeconds: t.Optional(
                            t.Number({
                              description:
                                "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                            }),
                          ),
                          maxConcurrency: t.Optional(
                            t.Number({
                              description:
                                "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                            }),
                          ),
                          maxDeliveries: t.Optional(
                            t.Number({
                              description:
                                "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                            }),
                          ),
                          retryAfterSeconds: t.Optional(
                            t.Number({
                              description:
                                "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                            }),
                          ),
                          topic: t.String({
                            description: 'Name of the queue topic to consume from (REQUIRED)',
                          }),
                          type: t.Literal('queue/v1beta', {
                            description: 'Event type - must be "queue/v1beta" (REQUIRED)',
                          }),
                        },
                        {
                          description:
                            'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                        },
                      ),
                      t.Object(
                        {
                          initialDelaySeconds: t.Optional(
                            t.Number({
                              description:
                                "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                            }),
                          ),
                          maxConcurrency: t.Optional(
                            t.Number({
                              description:
                                "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                            }),
                          ),
                          maxDeliveries: t.Optional(
                            t.Number({
                              description:
                                "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                            }),
                          ),
                          retryAfterSeconds: t.Optional(
                            t.Number({
                              description:
                                "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                            }),
                          ),
                          topic: t.String({
                            description: 'Name of the queue topic to consume from (REQUIRED)',
                          }),
                          type: t.Literal('queue/v2beta', {
                            description: 'Event type - must be "queue/v2beta" (REQUIRED)',
                          }),
                        },
                        {
                          description:
                            'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                        },
                      ),
                      t.Object({
                        type: t.Literal('schedule/v1beta', {
                          description: 'Event type - must be "schedule/v1beta" (REQUIRED)',
                        }),
                      }),
                    ]),
                  ),
                ),
                functionFailoverRegions: t.Optional(t.Array(t.String())),
                includeFiles: t.Optional(t.String()),
                installCommand: t.Optional(
                  t.String({
                    description:
                      'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                  }),
                ),
                maxConcurrency: t.Optional(t.Number()),
                maxDuration: t.Optional(t.Union([t.Number(), t.Literal('max')])),
                memory: t.Optional(t.Number()),
                perimeter: t.Optional(t.String()),
                regions: t.Optional(t.Array(t.String())),
                runtime: t.Optional(t.String()),
                supportsCancellation: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              }),
            ),
            t.Null(),
          ]),
        ),
        gitRepo: t.Optional(
          t.Union([
            t.Union([
              t.Object({
                defaultBranch: t.String(),
                name: t.String(),
                namespace: t.String(),
                ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
                path: t.String(),
                private: t.Union([t.Literal(false), t.Literal(true)]),
                projectId: t.Number(),
                type: t.Literal('gitlab'),
                url: t.String(),
              }),
              t.Object({
                defaultBranch: t.String(),
                name: t.String(),
                org: t.String(),
                ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
                path: t.String(),
                private: t.Union([t.Literal(false), t.Literal(true)]),
                repo: t.String(),
                repoId: t.Number(),
                repoOwnerId: t.Number(),
                type: t.Literal('github'),
              }),
              t.Object({
                defaultBranch: t.String(),
                name: t.String(),
                owner: t.String(),
                ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
                path: t.String(),
                private: t.Union([t.Literal(false), t.Literal(true)]),
                repoUuid: t.String(),
                slug: t.String(),
                type: t.Literal('bitbucket'),
                workspaceUuid: t.String(),
              }),
              t.Object({
                defaultBranch: t.String(),
                name: t.String(),
                org: t.String(),
                ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
                path: t.String(),
                private: t.Union([t.Literal(false), t.Literal(true)]),
                repo: t.String(),
                type: t.Literal('vercel'),
              }),
              t.Object({
                defaultBranch: t.String(),
                name: t.String(),
                owner: t.String({ description: 'Owner (namespace) slug.' }),
                ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
                path: t.String(),
                private: t.Union([t.Literal(false), t.Literal(true)]),
                repo: t.String(),
                repoId: t.String({ description: 'Origin repository id.' }),
                type: t.Literal('cursor-origin'),
              }),
            ]),
            t.Null(),
          ]),
        ),
        gitSource: t.Optional(
          t.Union([
            t.Object({
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repoId: t.Union([t.String(), t.Number()]),
              sha: t.Optional(t.String()),
              type: t.Literal('github'),
            }),
            t.Object({
              org: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('github'),
            }),
            t.Object({
              host: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repoId: t.Union([t.String(), t.Number()]),
              sha: t.Optional(t.String()),
              type: t.Literal('github-custom-host'),
            }),
            t.Object({
              host: t.String(),
              org: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('github-custom-host'),
            }),
            t.Object({
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repoId: t.Union([t.String(), t.Number()]),
              sha: t.Optional(t.String()),
              type: t.Literal('github-limited'),
            }),
            t.Object({
              org: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('github-limited'),
            }),
            t.Object({
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              projectId: t.Union([t.String(), t.Number()]),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              sha: t.Optional(t.String()),
              type: t.Literal('gitlab'),
            }),
            t.Object({
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repoUuid: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('bitbucket'),
              workspaceUuid: t.Optional(t.String()),
            }),
            t.Object({
              owner: t.String(),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              sha: t.Optional(t.String()),
              slug: t.String(),
              type: t.Literal('bitbucket'),
            }),
            t.Object({
              commitMetadata: t.Optional(
                t.Object({
                  author: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                  committer: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                  message: t.String(),
                }),
              ),
              org: t.Optional(t.String()),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.Optional(t.String()),
              repoId: t.String(),
              repoPushedAt: t.Optional(t.Number()),
              sha: t.String(),
              type: t.Literal('vercel'),
            }),
            t.Object({
              owner: t.Optional(t.String({ description: 'Owner (namespace) slug.' })),
              prId: t.Optional(t.Union([t.Number(), t.Null()])),
              ref: t.Optional(t.Union([t.String(), t.Null()])),
              repo: t.Optional(t.String()),
              repoId: t.String({ description: 'Origin repository id.' }),
              sha: t.Optional(t.String()),
              type: t.Literal('cursor-origin'),
            }),
            t.Object(
              { gitUrl: t.String(), ref: t.String(), sha: t.String(), type: t.Literal('custom') },
              {
                description:
                  'Allows custom git sources (local folder mounted to the container) in test mode',
              },
            ),
            t.Object({
              org: t.Optional(t.String()),
              ref: t.String(),
              repo: t.Optional(t.String()),
              repoId: t.Number(),
              sha: t.String(),
              type: t.Literal('github'),
            }),
            t.Object({
              host: t.String(),
              org: t.Optional(t.String()),
              ref: t.String(),
              repo: t.Optional(t.String()),
              repoId: t.Number(),
              sha: t.String(),
              type: t.Literal('github-custom-host'),
            }),
            t.Object({
              org: t.Optional(t.String()),
              ref: t.String(),
              repo: t.Optional(t.String()),
              repoId: t.Number(),
              sha: t.String(),
              type: t.Literal('github-limited'),
            }),
            t.Object({
              projectId: t.Number(),
              ref: t.String(),
              sha: t.String(),
              type: t.Literal('gitlab'),
            }),
            t.Object({
              owner: t.Optional(t.String()),
              ref: t.String(),
              repoUuid: t.String(),
              sha: t.String(),
              slug: t.Optional(t.String()),
              type: t.Literal('bitbucket'),
              workspaceUuid: t.String(),
            }),
            t.Object({
              commitMetadata: t.Optional(
                t.Object({
                  author: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                  committer: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                  message: t.String(),
                }),
              ),
              org: t.String(),
              ref: t.String(),
              repo: t.String(),
              repoId: t.Optional(t.String()),
              repoPushedAt: t.Optional(t.Number()),
              sha: t.String(),
              type: t.Literal('vercel'),
            }),
            t.Object({
              owner: t.String(),
              ref: t.String(),
              repo: t.String(),
              repoId: t.String(),
              sha: t.String(),
              type: t.Literal('cursor-origin'),
            }),
          ]),
        ),
        id: t.String({
          example: 'dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ',
          description: 'A string holding the unique ID of the deployment',
        }),
        images: t.Optional(
          t.Object({
            contentDispositionType: t.Optional(
              t.UnionEnum(['attachment', 'inline'], { default: undefined }),
            ),
            contentSecurityPolicy: t.Optional(t.String()),
            dangerouslyAllowSVG: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            domains: t.Optional(t.Array(t.String())),
            formats: t.Optional(
              t.Array(t.UnionEnum(['image/avif', 'image/webp'], { default: undefined })),
            ),
            localPatterns: t.Optional(
              t.Array(
                t.Object({
                  pathname: t.Optional(
                    t.String({
                      description:
                        'Can be literal or wildcard. Single `*` matches a single path segment. Double `**` matches any number of path segments.',
                    }),
                  ),
                  search: t.Optional(
                    t.String({
                      description:
                        'Can be literal query string such as `?v=1` or empty string meaning no query string.',
                    }),
                  ),
                }),
              ),
            ),
            minimumCacheTTL: t.Optional(t.Number()),
            qualities: t.Optional(t.Array(t.Number())),
            remotePatterns: t.Optional(
              t.Array(
                t.Object({
                  hostname: t.String({
                    description:
                      'Can be literal or wildcard. Single `*` matches a single subdomain. Double `**` matches any number of subdomains.',
                  }),
                  pathname: t.Optional(
                    t.String({
                      description:
                        'Can be literal or wildcard. Single `*` matches a single path segment. Double `**` matches any number of path segments.',
                    }),
                  ),
                  port: t.Optional(
                    t.String({
                      description:
                        'Can be literal port such as `8080` or empty string meaning no port.',
                    }),
                  ),
                  protocol: t.Optional(
                    t.UnionEnum(['http', 'https'], {
                      description: 'Must be `http` or `https`.',
                      default: undefined,
                    }),
                  ),
                  search: t.Optional(
                    t.String({
                      description:
                        'Can be literal query string such as `?v=1` or empty string meaning no query string.',
                    }),
                  ),
                }),
              ),
            ),
            sizes: t.Optional(t.Array(t.Number())),
          }),
        ),
        initReadyAt: t.Optional(t.Number()),
        inspectorUrl: t.Union([t.String(), t.Null()]),
        integrations: t.Optional(
          t.Object({
            claimedAt: t.Optional(t.Number()),
            completedAt: t.Optional(t.Number()),
            skippedAt: t.Optional(t.Number()),
            skippedBy: t.Optional(t.String()),
            startedAt: t.Number(),
            status: t.UnionEnum(['error', 'pending', 'ready', 'skipped', 'timeout'], {
              default: undefined,
            }),
          }),
        ),
        isFirstBranchDeployment: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        isInConcurrentBuildsQueue: t.Union([t.Literal(false), t.Literal(true)]),
        isInstantStatic: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether this deployment completed through the instant static fast path.',
          }),
        ),
        isInSystemBuildsQueue: t.Union([t.Literal(false), t.Literal(true)]),
        lambdas: t.Optional(
          t.Array(
            t.Object(
              {
                createdAt: t.Optional(t.Number()),
                entrypoint: t.Optional(t.Union([t.String(), t.Null()])),
                id: t.String(),
                readyState: t.Optional(
                  t.UnionEnum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'], {
                    default: undefined,
                  }),
                ),
                readyStateAt: t.Optional(t.Number()),
                output: t.Array(t.Object({ functionName: t.String(), path: t.String() })),
              },
              {
                description: 'A partial representation of a Build used by the deployment endpoint.',
              },
            ),
          ),
        ),
        manualProvisioning: t.Optional(
          t.Object(
            {
              completedAt: t.Optional(
                t.Number({ description: 'Timestamp when manual provisioning completed' }),
              ),
              state: t.UnionEnum(['COMPLETE', 'PENDING', 'TIMEOUT'], {
                description: 'Current provisioning state',
                default: undefined,
              }),
            },
            {
              description:
                'Present when deployment was created with manual provisioning enabled, either explicitly or via the experimental BYOC git flow. The deployment stays in INITIALIZING until /continue is called.',
            },
          ),
        ),
        meta: t.Record(t.String(), t.String()),
        microfrontends: t.Optional(
          t.Union([
            t.Object({
              defaultAppProjectName: t.String({
                description:
                  "The project name of the default app of this deployment's microfrontends group.",
              }),
              defaultRoute: t.Optional(
                t.String({
                  description:
                    'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI.',
                }),
              ),
              groupIds: t.Array(t.String(), {
                minItems: 1,
                description:
                  'The group of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
              }),
              isDefaultApp: t.Optional(t.Literal(false)),
            }),
            t.Object({
              defaultAppProjectName: t.String({
                description:
                  "The project name of the default app of this deployment's microfrontends group.",
              }),
              defaultRoute: t.Optional(
                t.String({
                  description:
                    'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI.',
                }),
              ),
              groupIds: t.Array(t.String(), {
                minItems: 1,
                description:
                  'The group of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
              }),
              isDefaultApp: t.Literal(true),
              mfeConfigUploadState: t.Optional(
                t.UnionEnum(['no_config', 'success', 'waiting_on_build'], {
                  description:
                    "The result of the microfrontends config upload during deployment creation / build. Only set for default app deployments. The config upload is attempted during deployment create, and then again during the build. If the config is not in the root directory, or the deployment is prebuilt, the config cannot be uploaded during deployment create. The upload during deployment build finds the config even if it's not in the root directory, as it has access to all files. Uploading the config during create is ideal, as then all child deployments are guaranteed to have access to the default app deployment config even if the default app has not yet started building. If the config is not uploaded, the child app will show as building until the config has been uploaded during the default app build. - `success` - The config was uploaded successfully, either when the deployment was created or during the build. - `waiting_on_build` - The config could not be uploaded during deployment create, will be attempted again during the build. - `no_config` - No config was found. Only set once the build has not found the config in any of the deployment's files. - `undefined` - Legacy deployments, or there was an error uploading the config during deployment create.",
                  default: undefined,
                }),
              ),
            }),
          ]),
        ),
        monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
        name: t.String({
          example: 'my-project',
          description:
            'The name of the project associated with the deployment at the time that the deployment was created',
        }),
        nodeVersion: t.Optional(
          t.UnionEnum(
            ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
            {
              description:
                'If set it overrides the `projectSettings.nodeVersion` for this deployment.',
              default: undefined,
            },
          ),
        ),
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
        oomReport: t.Optional(t.Literal('out-of-memory')),
        originCacheRegion: t.Optional(t.String()),
        ownerId: t.String(),
        passiveConnectConfigurationId: t.Optional(
          t.String({
            description:
              'Since November 2023 this field defines a Secure Compute network that will only be used to deploy passive lambdas to (as in passiveRegions)',
          }),
        ),
        passiveRegions: t.Optional(
          t.Array(t.String(), {
            description:
              'Since November 2023 this field defines a set of regions that we will deploy the lambda to passively Lambdas will be deployed to these regions but only invoked if all of the primary `regions` are marked as out of service',
          }),
        ),
        plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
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
            {
              description:
                'Metadata about the source platform that triggered the deployment. Allows us to map a deployment back to a platform (e.g. the chat that created it)',
            },
          ),
        ),
        prebuilt: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        previewCommentsEnabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            example: false,
            description: 'Whether or not preview comments are enabled for the deployment',
          }),
        ),
        project: t.Optional(
          t.Object(
            {
              framework: t.Optional(t.Union([t.String(), t.Null()])),
              id: t.String(),
              name: t.String(),
            },
            { description: 'The public project information associated with the deployment.' },
          ),
        ),
        projectId: t.String(),
        projectSettings: t.Object({
          buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
          commandForIgnoringBuildStep: t.Optional(t.Union([t.String(), t.Null()])),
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
          installCommand: t.Optional(t.Union([t.String(), t.Null()])),
          nodeVersion: t.Optional(
            t.UnionEnum(
              ['10.x', '12.x', '14.x', '16.x', '18.x', '20.x', '22.x', '24.x', '26.x', '8.10.x'],
              { default: undefined },
            ),
          ),
          outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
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
        }),
        public: t.Union([t.Literal(false), t.Literal(true)], {
          example: false,
          description:
            'A boolean representing if the deployment is public or not. By default this is `false`',
        }),
        ready: t.Optional(t.Number()),
        readyState: t.UnionEnum(
          ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
          {
            example: 'READY',
            description:
              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
            default: undefined,
          },
        ),
        readyStateReason: t.Optional(t.String()),
        readySubstate: t.Optional(
          t.UnionEnum(['PROMOTED', 'ROLLING', 'STAGED'], {
            description:
              'The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.',
            default: undefined,
          }),
        ),
        regions: t.Array(t.String(), {
          example: ['sfo1'],
          description: 'The regions the deployment exists in',
        }),
        resourceConfig: t.Optional(
          t.Object({
            buildMachine: t.Optional(
              t.Union([
                t.Object({
                  machineSelectionType: t.Literal('elastic', {
                    description: 'The build ran on an elastic machine. Drives billing.',
                  }),
                  purchaseType: t.Optional(
                    t.UnionEnum(['14cpu-28gb', 'basic', 'enhanced', 'standard', 'turbo'], {
                      description:
                        'Machine type purchased for this build. `basic` is the 2vCPU tier, recorded so the build pipeline can detect a basic build without consulting the project.',
                      default: undefined,
                    }),
                  ),
                  cores: t.Optional(
                    t.Number({
                      description:
                        'Build cores. Deployment creation sets the requested value; dispatch replaces it with the cores assigned by routing.',
                    }),
                  ),
                  defaultPurchaseType: t.Optional(
                    t.UnionEnum(['basic', 'enhanced', 'none', 'standard'], {
                      description:
                        "The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.",
                      default: undefined,
                    }),
                  ),
                  memory: t.Optional(
                    t.Number({
                      description:
                        'Build memory, in MiB. Deployment creation sets the requested value; dispatch replaces it with the memory assigned by routing.',
                    }),
                  ),
                  selectionSource: t.Optional(
                    t.UnionEnum(
                      [
                        'deployment-override',
                        'elastic-algorithm',
                        'plan-default',
                        'project-setting',
                        'team-entitlement',
                        'team-setting',
                      ],
                      {
                        description:
                          'The setting which selected the build machine when the deployment was created. Frozen here so later project or team changes do not rewrite its history.',
                        default: undefined,
                      },
                    ),
                  ),
                }),
                t.Object({
                  machineSelectionType: t.Optional(
                    t.Literal('fixed', {
                      description: 'The build ran on a fixed machine. Drives billing.',
                    }),
                  ),
                  purchaseType: t.Optional(
                    t.UnionEnum(['basic', 'enhanced', 'standard', 'turbo'], {
                      description: 'Machine type purchased for this build.',
                      default: undefined,
                    }),
                  ),
                  cores: t.Optional(
                    t.Number({
                      description:
                        'Build cores. Deployment creation sets the requested value; dispatch replaces it with the cores assigned by routing.',
                    }),
                  ),
                  defaultPurchaseType: t.Optional(
                    t.UnionEnum(['basic', 'enhanced', 'none', 'standard'], {
                      description:
                        "The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.",
                      default: undefined,
                    }),
                  ),
                  memory: t.Optional(
                    t.Number({
                      description:
                        'Build memory, in MiB. Deployment creation sets the requested value; dispatch replaces it with the memory assigned by routing.',
                    }),
                  ),
                  selectionSource: t.Optional(
                    t.UnionEnum(
                      [
                        'deployment-override',
                        'elastic-algorithm',
                        'plan-default',
                        'project-setting',
                        'team-entitlement',
                        'team-setting',
                      ],
                      {
                        description:
                          'The setting which selected the build machine when the deployment was created. Frozen here so later project or team changes do not rewrite its history.',
                        default: undefined,
                      },
                    ),
                  ),
                }),
              ]),
            ),
          }),
        ),
        routes: t.Union([
          t.Array(
            t.Union([
              t.Object({
                caseSensitive: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                check: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                continue: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                dest: t.Optional(t.String()),
                destination: t.Optional(
                  t.Union([
                    t.String(),
                    t.Object({
                      path: t.Optional(
                        t.String({
                          description:
                            'Routing-only path used to select a route inside the target service.',
                        }),
                      ),
                      service: t.String(),
                      type: t.Optional(
                        t.Literal('service', {
                          description:
                            'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                        }),
                      ),
                    }),
                  ]),
                ),
                env: t.Optional(t.Array(t.String())),
                has: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({
                        type: t.Literal('host'),
                        value: t.Union([
                          t.String(),
                          t.Object({
                            eq: t.Optional(t.Union([t.String(), t.Number()])),
                            gt: t.Optional(t.Number()),
                            gte: t.Optional(t.Number()),
                            inc: t.Optional(t.Array(t.String())),
                            lt: t.Optional(t.Number()),
                            lte: t.Optional(t.Number()),
                            neq: t.Optional(t.String()),
                            ninc: t.Optional(t.Array(t.String())),
                            pre: t.Optional(t.String()),
                            re: t.Optional(t.String()),
                            suf: t.Optional(t.String()),
                          }),
                        ]),
                      }),
                      t.Object({
                        key: t.String(),
                        type: t.UnionEnum(['cookie', 'header', 'query'], { default: undefined }),
                        value: t.Optional(
                          t.Union([
                            t.String(),
                            t.Object({
                              eq: t.Optional(t.Union([t.String(), t.Number()])),
                              gt: t.Optional(t.Number()),
                              gte: t.Optional(t.Number()),
                              inc: t.Optional(t.Array(t.String())),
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
                    ]),
                  ),
                ),
                headers: t.Optional(t.Record(t.String(), t.String())),
                important: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                locale: t.Optional(
                  t.Object({
                    cookie: t.Optional(t.String()),
                    redirect: t.Optional(t.Record(t.String(), t.String())),
                  }),
                ),
                methods: t.Optional(t.Array(t.String())),
                middleware: t.Optional(
                  t.Number({
                    description:
                      'A middleware index in the `middleware` key under the build result',
                  }),
                ),
                middlewarePath: t.Optional(
                  t.String({
                    description:
                      'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                  }),
                ),
                middlewareRawSrc: t.Optional(
                  t.Array(t.String(), { description: 'The original middleware matchers.' }),
                ),
                missing: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({
                        type: t.Literal('host'),
                        value: t.Union([
                          t.String(),
                          t.Object({
                            eq: t.Optional(t.Union([t.String(), t.Number()])),
                            gt: t.Optional(t.Number()),
                            gte: t.Optional(t.Number()),
                            inc: t.Optional(t.Array(t.String())),
                            lt: t.Optional(t.Number()),
                            lte: t.Optional(t.Number()),
                            neq: t.Optional(t.String()),
                            ninc: t.Optional(t.Array(t.String())),
                            pre: t.Optional(t.String()),
                            re: t.Optional(t.String()),
                            suf: t.Optional(t.String()),
                          }),
                        ]),
                      }),
                      t.Object({
                        key: t.String(),
                        type: t.UnionEnum(['cookie', 'header', 'query'], { default: undefined }),
                        value: t.Optional(
                          t.Union([
                            t.String(),
                            t.Object({
                              eq: t.Optional(t.Union([t.String(), t.Number()])),
                              gt: t.Optional(t.Number()),
                              gte: t.Optional(t.Number()),
                              inc: t.Optional(t.Array(t.String())),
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
                    ]),
                  ),
                ),
                mitigate: t.Optional(
                  t.Object({ action: t.UnionEnum(['challenge', 'deny'], { default: undefined }) }),
                ),
                override: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                respectOriginCacheControl: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                source: t.Optional(
                  t.String({
                    description:
                      "Aliases for `src`, `dest`, and `status`. These provide consistency with the `rewrites`, `redirects`, and `headers` fields which use `source`, `destination`, and `statusCode`. During normalization, the string forms are converted to their canonical forms (`src`, `dest`, `status`) and stripped from the route object. `destination` may also be a service-targeted object, in which case routing is delegated into the named service's internal route table and the object is preserved as-is (not folded into `dest`).",
                  }),
                ),
                src: t.String(),
                status: t.Optional(t.Number()),
                statusCode: t.Optional(t.Number()),
                transforms: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({
                        args: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                        env: t.Optional(t.Array(t.String())),
                        op: t.UnionEnum(['append', 'delete', 'set'], { default: undefined }),
                        target: t.Object({
                          key: t.Union([
                            t.String(),
                            t.Object({
                              eq: t.Optional(t.Union([t.String(), t.Number()])),
                              gt: t.Optional(t.Number()),
                              gte: t.Optional(t.Number()),
                              inc: t.Optional(t.Array(t.String())),
                              lt: t.Optional(t.Number()),
                              lte: t.Optional(t.Number()),
                              neq: t.Optional(t.String()),
                              ninc: t.Optional(t.Array(t.String())),
                              pre: t.Optional(t.String()),
                              suf: t.Optional(t.String()),
                            }),
                          ]),
                        }),
                        type: t.UnionEnum(
                          ['request.headers', 'request.query', 'response.headers'],
                          { default: undefined },
                        ),
                      }),
                      t.Object({
                        args: t.String(),
                        env: t.Optional(t.Array(t.String())),
                        fallback: t.Optional(
                          t.Union([t.Literal(false), t.Literal(true)], {
                            description:
                              'Keep an earlier request.path value. Builders use this for fallback routes.',
                          }),
                        ),
                        op: t.Literal('set'),
                        type: t.Literal('request.path'),
                      }),
                    ]),
                  ),
                ),
              }),
              t.Object({
                dest: t.Optional(t.String()),
                handle: t.UnionEnum(['error', 'filesystem', 'hit', 'miss', 'resource', 'rewrite'], {
                  default: undefined,
                }),
                src: t.Optional(t.String()),
                status: t.Optional(t.Number()),
              }),
              t.Object({
                continue: t.Union([t.Literal(false), t.Literal(true)]),
                middleware: t.Literal(0),
                src: t.String(),
              }),
            ]),
          ),
          t.Null(),
        ]),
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
        services: t.Optional(
          t.Array(
            t.Union([
              t.Object(
                {
                  buildCommand: t.Optional(t.String()),
                  builder: t.Object({
                    config: t.Optional(
                      t.Object({
                        buildCommand: t.Optional(t.String()),
                        buildpack: t.Optional(
                          t.String({ description: 'Buildpack runtime slug (e.g. "ruby").' }),
                        ),
                        bundle: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        bunVersion: t.Optional(t.String()),
                        daemon: t.Optional(
                          t.Object(
                            {
                              bindings: t.Optional(
                                t.Array(
                                  t.Object(
                                    {
                                      env: t.String({
                                        description:
                                          'Environment variable name that will store the generated value',
                                      }),
                                      format: t.Literal('url', {
                                        description: 'Generated value shape, must be `"url"`.',
                                      }),
                                      service: t.String({
                                        description: 'Target service name from `services`.',
                                      }),
                                      type: t.Optional(
                                        t.Literal('service', {
                                          description:
                                            'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                                        }),
                                      ),
                                    },
                                    { description: 'Bindings to services in the same deployment.' },
                                  ),
                                  { description: 'Bindings to services in the same deployment.' },
                                ),
                              ),
                              command: t.Optional(t.Array(t.String())),
                              entrypoint: t.Optional(t.String()),
                              image: t.Optional(
                                t.String({
                                  description:
                                    'Prebuilt Vercel Container Registry image to run instead of building one.',
                                }),
                              ),
                              instances: t.Optional(
                                t.Record(t.String(), t.Number(), {
                                  description: 'Instance counts by region.',
                                }),
                              ),
                              livenessProbe: t.Optional(
                                t.Object(
                                  {
                                    failureThreshold: t.Optional(t.Number()),
                                    httpGet: t.Object({
                                      host: t.Optional(t.String()),
                                      httpHeaders: t.Optional(
                                        t.Array(t.Object({ name: t.String(), value: t.String() })),
                                      ),
                                      path: t.Optional(t.String()),
                                      port: t.Number(),
                                      scheme: t.Optional(
                                        t.UnionEnum(['HTTP', 'HTTPS'], { default: undefined }),
                                      ),
                                    }),
                                    initialDelaySeconds: t.Optional(t.Number()),
                                    periodSeconds: t.Optional(t.Number()),
                                    successThreshold: t.Optional(t.Number()),
                                    timeoutSeconds: t.Optional(t.Number()),
                                  },
                                  { description: 'A Kubernetes-style HTTP liveness probe.' },
                                ),
                              ),
                              replicas: t.Optional(
                                t.Record(t.String(), t.Number(), {
                                  description: 'Instance counts by region.',
                                }),
                              ),
                              resources: t.Optional(
                                t.Object({
                                  requests: t.Object({
                                    memory: t.UnionEnum(['1Gi', '2Gi', '4Gi', '8Gi'], {
                                      default: undefined,
                                    }),
                                  }),
                                }),
                              ),
                              root: t.Optional(t.String()),
                              terminationGracePeriodSeconds: t.Optional(t.Number()),
                              buildTarget: t.Optional(
                                t.String({
                                  description:
                                    'Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.',
                                }),
                              ),
                              name: t.String(),
                            },
                            { description: 'Set when this build produces the named daemon.' },
                          ),
                        ),
                        debug: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        devCommand: t.Optional(t.String()),
                        excludeFiles: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                        framework: t.Optional(t.Union([t.String(), t.Null()])),
                        functions: t.Optional(
                          t.Record(
                            t.String(),
                            t.Object({
                              affinity: t.Optional(t.Object({ mode: t.Literal('strict') })),
                              architecture: t.Optional(
                                t.UnionEnum(['arm64', 'x86_64'], { default: undefined }),
                              ),
                              excludeFiles: t.Optional(t.String()),
                              experimentalTriggers: t.Optional(
                                t.Array(
                                  t.Union([
                                    t.Object(
                                      {
                                        consumer: t.String({
                                          description:
                                            'Name of the consumer group for this trigger (REQUIRED)',
                                        }),
                                        initialDelaySeconds: t.Optional(
                                          t.Number({
                                            description:
                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxConcurrency: t.Optional(
                                          t.Number({
                                            description:
                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxDeliveries: t.Optional(
                                          t.Number({
                                            description:
                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        retryAfterSeconds: t.Optional(
                                          t.Number({
                                            description:
                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        topic: t.String({
                                          description:
                                            'Name of the queue topic to consume from (REQUIRED)',
                                        }),
                                        type: t.Literal('queue/v1beta', {
                                          description:
                                            'Event type - must be "queue/v1beta" (REQUIRED)',
                                        }),
                                      },
                                      {
                                        description:
                                          'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                      },
                                    ),
                                    t.Object(
                                      {
                                        initialDelaySeconds: t.Optional(
                                          t.Number({
                                            description:
                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxConcurrency: t.Optional(
                                          t.Number({
                                            description:
                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxDeliveries: t.Optional(
                                          t.Number({
                                            description:
                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        retryAfterSeconds: t.Optional(
                                          t.Number({
                                            description:
                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        topic: t.String({
                                          description:
                                            'Name of the queue topic to consume from (REQUIRED)',
                                        }),
                                        type: t.Literal('queue/v2beta', {
                                          description:
                                            'Event type - must be "queue/v2beta" (REQUIRED)',
                                        }),
                                      },
                                      {
                                        description:
                                          'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                      },
                                    ),
                                    t.Object({
                                      type: t.Literal('schedule/v1beta', {
                                        description:
                                          'Event type - must be "schedule/v1beta" (REQUIRED)',
                                      }),
                                    }),
                                  ]),
                                ),
                              ),
                              functionFailoverRegions: t.Optional(t.Array(t.String())),
                              includeFiles: t.Optional(t.String()),
                              installCommand: t.Optional(
                                t.String({
                                  description:
                                    'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                }),
                              ),
                              maxConcurrency: t.Optional(t.Number()),
                              maxDuration: t.Optional(t.Union([t.Number(), t.Literal('max')])),
                              memory: t.Optional(t.Number()),
                              perimeter: t.Optional(t.String()),
                              regions: t.Optional(t.Array(t.String())),
                              runtime: t.Optional(t.String()),
                              supportsCancellation: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)]),
                              ),
                            }),
                          ),
                        ),
                        helpers: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        import: t.Optional(t.Record(t.String(), t.String())),
                        includeFiles: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                        installCommand: t.Optional(t.String()),
                        ldsflags: t.Optional(t.String()),
                        maxLambdaSize: t.Optional(t.String()),
                        middleware: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        middlewareMatcher: t.Optional(
                          t.Union([
                            t.String(),
                            t.Array(t.String(), {
                              description:
                                'Matcher supplied outside of the middleware source module.',
                            }),
                          ]),
                        ),
                        middlewareRuntime: t.Optional(
                          t.Literal('nodejs', {
                            description:
                              'Enforced runtime for explicitly configured Routing Middleware.',
                          }),
                        ),
                        nodeVersion: t.Optional(t.String()),
                        outputDirectory: t.Optional(t.String()),
                        projectSettings: t.Optional(
                          t.Object({
                            autoExposeSystemEnvs: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                            buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
                            commandForIgnoringBuildStep: t.Optional(
                              t.Union([t.String(), t.Null()]),
                            ),
                            createdAt: t.Optional(t.Number()),
                            devCommand: t.Optional(t.Union([t.String(), t.Null()])),
                            directoryListing: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                            framework: t.Optional(t.Union([t.String(), t.Null()])),
                            gitForkProtection: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                            installCommand: t.Optional(t.Union([t.String(), t.Null()])),
                            monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                            nodeVersion: t.Optional(t.String()),
                            outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
                            rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
                            sourceFilesOutsideRootDirectory: t.Optional(
                              t.Union([t.Literal(false), t.Literal(true)]),
                            ),
                            vercelFlags: t.Optional(
                              t.Object({ enabledAt: t.Optional(t.Number()) }),
                            ),
                          }),
                        ),
                        rust: t.Optional(t.String()),
                        schedulesEntrypoint: t.Optional(
                          t.Union([t.Literal(false), t.Literal(true)], {
                            description:
                              "Set when this build serves a JavaScript or TypeScript schedule: the entrypoint's default export runs each firing, and its `export const config` sets the schedule.",
                          }),
                        ),
                        schedulesModule: t.Optional(
                          t.Object(
                            { module: t.String() },
                            {
                              description:
                                "Set when this build serves a Python schedule's module: the `@schedule` handlers that importing `module` registers.",
                            },
                          ),
                        ),
                        serviceName: t.Optional(
                          t.String({
                            description:
                              'Owning service name; scopes per-function config such as the v2beta consumer.',
                          }),
                        ),
                        zeroConfig: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      }),
                    ),
                    src: t.Optional(t.String()),
                    use: t.String(),
                  }),
                  entrypoint: t.Optional(t.String()),
                  env: t.Optional(
                    t.Record(
                      t.String(),
                      t.Object({ service: t.String(), type: t.Literal('service-ref') }),
                    ),
                  ),
                  framework: t.Optional(t.String()),
                  group: t.Optional(t.String()),
                  handlerFunction: t.Optional(t.String()),
                  installCommand: t.Optional(t.String()),
                  name: t.String(),
                  preDeployCommand: t.Optional(t.String()),
                  routePrefix: t.Optional(t.String()),
                  routePrefixSource: t.Optional(
                    t.UnionEnum(['configured', 'generated'], { default: undefined }),
                  ),
                  runtime: t.Optional(t.String()),
                  schedule: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                  schema: t.Literal('experimentalServices'),
                  subdomain: t.Optional(t.String()),
                  topics: t.Optional(
                    t.Union([
                      t.Array(t.String()),
                      t.Array(
                        t.Object({
                          initialDelaySeconds: t.Optional(t.Number()),
                          retryAfterSeconds: t.Optional(t.Number()),
                          topic: t.String(),
                        }),
                      ),
                    ]),
                  ),
                  trigger: t.Optional(
                    t.UnionEnum(['queue', 'schedule', 'workflow'], { default: undefined }),
                  ),
                  type: t.UnionEnum(['cron', 'job', 'web', 'worker'], { default: undefined }),
                  workspace: t.String(),
                },
                {
                  description:
                    'Services detected during build from vercel.json experimentalServices or auto-detected from project structure. Used to inject service URLs as environment variables at runtime.',
                },
              ),
              t.Object(
                {
                  bindings: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          env: t.String({
                            description:
                              'Environment variable name that will store the generated value',
                          }),
                          format: t.Literal('url', {
                            description: 'Generated value shape, must be `"url"`.',
                          }),
                          service: t.String({
                            description: 'Target service name from `services`.',
                          }),
                          type: t.Optional(
                            t.Literal('service', {
                              description:
                                'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                            }),
                          ),
                        },
                        { description: 'Caller-side bindings to other services.' },
                      ),
                      { description: 'Caller-side bindings to other services.' },
                    ),
                  ),
                  buildCommand: t.Optional(t.String()),
                  builder: t.Object(
                    {
                      config: t.Optional(
                        t.Object({
                          buildCommand: t.Optional(t.String()),
                          buildpack: t.Optional(
                            t.String({ description: 'Buildpack runtime slug (e.g. "ruby").' }),
                          ),
                          bundle: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          bunVersion: t.Optional(t.String()),
                          daemon: t.Optional(
                            t.Object(
                              {
                                bindings: t.Optional(
                                  t.Array(
                                    t.Object(
                                      {
                                        env: t.String({
                                          description:
                                            'Environment variable name that will store the generated value',
                                        }),
                                        format: t.Literal('url', {
                                          description: 'Generated value shape, must be `"url"`.',
                                        }),
                                        service: t.String({
                                          description: 'Target service name from `services`.',
                                        }),
                                        type: t.Optional(
                                          t.Literal('service', {
                                            description:
                                              'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                                          }),
                                        ),
                                      },
                                      {
                                        description: 'Bindings to services in the same deployment.',
                                      },
                                    ),
                                    { description: 'Bindings to services in the same deployment.' },
                                  ),
                                ),
                                command: t.Optional(t.Array(t.String())),
                                entrypoint: t.Optional(t.String()),
                                image: t.Optional(
                                  t.String({
                                    description:
                                      'Prebuilt Vercel Container Registry image to run instead of building one.',
                                  }),
                                ),
                                instances: t.Optional(
                                  t.Record(t.String(), t.Number(), {
                                    description: 'Instance counts by region.',
                                  }),
                                ),
                                livenessProbe: t.Optional(
                                  t.Object(
                                    {
                                      failureThreshold: t.Optional(t.Number()),
                                      httpGet: t.Object({
                                        host: t.Optional(t.String()),
                                        httpHeaders: t.Optional(
                                          t.Array(
                                            t.Object({ name: t.String(), value: t.String() }),
                                          ),
                                        ),
                                        path: t.Optional(t.String()),
                                        port: t.Number(),
                                        scheme: t.Optional(
                                          t.UnionEnum(['HTTP', 'HTTPS'], { default: undefined }),
                                        ),
                                      }),
                                      initialDelaySeconds: t.Optional(t.Number()),
                                      periodSeconds: t.Optional(t.Number()),
                                      successThreshold: t.Optional(t.Number()),
                                      timeoutSeconds: t.Optional(t.Number()),
                                    },
                                    { description: 'A Kubernetes-style HTTP liveness probe.' },
                                  ),
                                ),
                                replicas: t.Optional(
                                  t.Record(t.String(), t.Number(), {
                                    description: 'Instance counts by region.',
                                  }),
                                ),
                                resources: t.Optional(
                                  t.Object({
                                    requests: t.Object({
                                      memory: t.UnionEnum(['1Gi', '2Gi', '4Gi', '8Gi'], {
                                        default: undefined,
                                      }),
                                    }),
                                  }),
                                ),
                                root: t.Optional(t.String()),
                                terminationGracePeriodSeconds: t.Optional(t.Number()),
                                buildTarget: t.Optional(
                                  t.String({
                                    description:
                                      'Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.',
                                  }),
                                ),
                                name: t.String(),
                              },
                              { description: 'Set when this build produces the named daemon.' },
                            ),
                          ),
                          debug: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          devCommand: t.Optional(t.String()),
                          excludeFiles: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                          framework: t.Optional(t.Union([t.String(), t.Null()])),
                          functions: t.Optional(
                            t.Record(
                              t.String(),
                              t.Object({
                                affinity: t.Optional(t.Object({ mode: t.Literal('strict') })),
                                architecture: t.Optional(
                                  t.UnionEnum(['arm64', 'x86_64'], { default: undefined }),
                                ),
                                excludeFiles: t.Optional(t.String()),
                                experimentalTriggers: t.Optional(
                                  t.Array(
                                    t.Union([
                                      t.Object(
                                        {
                                          consumer: t.String({
                                            description:
                                              'Name of the consumer group for this trigger (REQUIRED)',
                                          }),
                                          initialDelaySeconds: t.Optional(
                                            t.Number({
                                              description:
                                                "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          maxConcurrency: t.Optional(
                                            t.Number({
                                              description:
                                                "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          maxDeliveries: t.Optional(
                                            t.Number({
                                              description:
                                                "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          retryAfterSeconds: t.Optional(
                                            t.Number({
                                              description:
                                                "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          topic: t.String({
                                            description:
                                              'Name of the queue topic to consume from (REQUIRED)',
                                          }),
                                          type: t.Literal('queue/v1beta', {
                                            description:
                                              'Event type - must be "queue/v1beta" (REQUIRED)',
                                          }),
                                        },
                                        {
                                          description:
                                            'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                        },
                                      ),
                                      t.Object(
                                        {
                                          initialDelaySeconds: t.Optional(
                                            t.Number({
                                              description:
                                                "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          maxConcurrency: t.Optional(
                                            t.Number({
                                              description:
                                                "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          maxDeliveries: t.Optional(
                                            t.Number({
                                              description:
                                                "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          retryAfterSeconds: t.Optional(
                                            t.Number({
                                              description:
                                                "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          topic: t.String({
                                            description:
                                              'Name of the queue topic to consume from (REQUIRED)',
                                          }),
                                          type: t.Literal('queue/v2beta', {
                                            description:
                                              'Event type - must be "queue/v2beta" (REQUIRED)',
                                          }),
                                        },
                                        {
                                          description:
                                            'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                        },
                                      ),
                                      t.Object({
                                        type: t.Literal('schedule/v1beta', {
                                          description:
                                            'Event type - must be "schedule/v1beta" (REQUIRED)',
                                        }),
                                      }),
                                    ]),
                                  ),
                                ),
                                functionFailoverRegions: t.Optional(t.Array(t.String())),
                                includeFiles: t.Optional(t.String()),
                                installCommand: t.Optional(
                                  t.String({
                                    description:
                                      'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                  }),
                                ),
                                maxConcurrency: t.Optional(t.Number()),
                                maxDuration: t.Optional(t.Union([t.Number(), t.Literal('max')])),
                                memory: t.Optional(t.Number()),
                                perimeter: t.Optional(t.String()),
                                regions: t.Optional(t.Array(t.String())),
                                runtime: t.Optional(t.String()),
                                supportsCancellation: t.Optional(
                                  t.Union([t.Literal(false), t.Literal(true)]),
                                ),
                              }),
                            ),
                          ),
                          helpers: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          import: t.Optional(t.Record(t.String(), t.String())),
                          includeFiles: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                          installCommand: t.Optional(t.String()),
                          ldsflags: t.Optional(t.String()),
                          maxLambdaSize: t.Optional(t.String()),
                          middleware: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          middlewareMatcher: t.Optional(
                            t.Union([
                              t.String(),
                              t.Array(t.String(), {
                                description:
                                  'Matcher supplied outside of the middleware source module.',
                              }),
                            ]),
                          ),
                          middlewareRuntime: t.Optional(
                            t.Literal('nodejs', {
                              description:
                                'Enforced runtime for explicitly configured Routing Middleware.',
                            }),
                          ),
                          nodeVersion: t.Optional(t.String()),
                          outputDirectory: t.Optional(t.String()),
                          projectSettings: t.Optional(
                            t.Object({
                              autoExposeSystemEnvs: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)]),
                              ),
                              buildCommand: t.Optional(t.Union([t.String(), t.Null()])),
                              commandForIgnoringBuildStep: t.Optional(
                                t.Union([t.String(), t.Null()]),
                              ),
                              createdAt: t.Optional(t.Number()),
                              devCommand: t.Optional(t.Union([t.String(), t.Null()])),
                              directoryListing: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)]),
                              ),
                              framework: t.Optional(t.Union([t.String(), t.Null()])),
                              gitForkProtection: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)]),
                              ),
                              installCommand: t.Optional(t.Union([t.String(), t.Null()])),
                              monorepoManager: t.Optional(t.Union([t.String(), t.Null()])),
                              nodeVersion: t.Optional(t.String()),
                              outputDirectory: t.Optional(t.Union([t.String(), t.Null()])),
                              rootDirectory: t.Optional(t.Union([t.String(), t.Null()])),
                              sourceFilesOutsideRootDirectory: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)]),
                              ),
                              vercelFlags: t.Optional(
                                t.Object({ enabledAt: t.Optional(t.Number()) }),
                              ),
                            }),
                          ),
                          rust: t.Optional(t.String()),
                          schedulesEntrypoint: t.Optional(
                            t.Union([t.Literal(false), t.Literal(true)], {
                              description:
                                "Set when this build serves a JavaScript or TypeScript schedule: the entrypoint's default export runs each firing, and its `export const config` sets the schedule.",
                            }),
                          ),
                          schedulesModule: t.Optional(
                            t.Object(
                              { module: t.String() },
                              {
                                description:
                                  "Set when this build serves a Python schedule's module: the `@schedule` handlers that importing `module` registers.",
                              },
                            ),
                          ),
                          serviceName: t.Optional(
                            t.String({
                              description:
                                'Owning service name; scopes per-function config such as the v2beta consumer.',
                            }),
                          ),
                          zeroConfig: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        }),
                      ),
                      src: t.Optional(t.String()),
                      use: t.String(),
                    },
                    { description: 'Builder selected by the resolver.' },
                  ),
                  cleanUrls: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  command: t.Optional(
                    t.Array(t.String(), {
                      description: 'Command override for `runtime: "container"` services.',
                    }),
                  ),
                  devCommand: t.Optional(t.String()),
                  entrypoint: t.Optional(
                    t.String({ description: 'Resolved entrypoint, relative to the service root.' }),
                  ),
                  framework: t.Optional(t.String()),
                  functions: t.Optional(
                    t.Record(
                      t.String(),
                      t.Object(
                        {
                          affinity: t.Optional(t.Object({ mode: t.Literal('strict') })),
                          architecture: t.Optional(
                            t.UnionEnum(['arm64', 'x86_64'], { default: undefined }),
                          ),
                          excludeFiles: t.Optional(t.String()),
                          experimentalTriggers: t.Optional(
                            t.Array(
                              t.Union([
                                t.Object(
                                  {
                                    consumer: t.String({
                                      description:
                                        'Name of the consumer group for this trigger (REQUIRED)',
                                    }),
                                    initialDelaySeconds: t.Optional(
                                      t.Number({
                                        description:
                                          "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                      }),
                                    ),
                                    maxConcurrency: t.Optional(
                                      t.Number({
                                        description:
                                          "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                      }),
                                    ),
                                    maxDeliveries: t.Optional(
                                      t.Number({
                                        description:
                                          "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                      }),
                                    ),
                                    retryAfterSeconds: t.Optional(
                                      t.Number({
                                        description:
                                          "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                      }),
                                    ),
                                    topic: t.String({
                                      description:
                                        'Name of the queue topic to consume from (REQUIRED)',
                                    }),
                                    type: t.Literal('queue/v1beta', {
                                      description: 'Event type - must be "queue/v1beta" (REQUIRED)',
                                    }),
                                  },
                                  {
                                    description:
                                      'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                  },
                                ),
                                t.Object(
                                  {
                                    initialDelaySeconds: t.Optional(
                                      t.Number({
                                        description:
                                          "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                      }),
                                    ),
                                    maxConcurrency: t.Optional(
                                      t.Number({
                                        description:
                                          "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                      }),
                                    ),
                                    maxDeliveries: t.Optional(
                                      t.Number({
                                        description:
                                          "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                      }),
                                    ),
                                    retryAfterSeconds: t.Optional(
                                      t.Number({
                                        description:
                                          "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                      }),
                                    ),
                                    topic: t.String({
                                      description:
                                        'Name of the queue topic to consume from (REQUIRED)',
                                    }),
                                    type: t.Literal('queue/v2beta', {
                                      description: 'Event type - must be "queue/v2beta" (REQUIRED)',
                                    }),
                                  },
                                  {
                                    description:
                                      'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                  },
                                ),
                                t.Object({
                                  type: t.Literal('schedule/v1beta', {
                                    description:
                                      'Event type - must be "schedule/v1beta" (REQUIRED)',
                                  }),
                                }),
                              ]),
                            ),
                          ),
                          functionFailoverRegions: t.Optional(t.Array(t.String())),
                          includeFiles: t.Optional(t.String()),
                          installCommand: t.Optional(
                            t.String({
                              description:
                                'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                            }),
                          ),
                          maxConcurrency: t.Optional(t.Number()),
                          maxDuration: t.Optional(t.Union([t.Number(), t.Literal('max')])),
                          memory: t.Optional(t.Number()),
                          perimeter: t.Optional(t.String()),
                          regions: t.Optional(t.Array(t.String())),
                          runtime: t.Optional(t.String()),
                          supportsCancellation: t.Optional(
                            t.Union([t.Literal(false), t.Literal(true)]),
                          ),
                        },
                        { description: 'Function configuration scoped to this service.' },
                      ),
                      { description: 'Function configuration scoped to this service.' },
                    ),
                  ),
                  headers: t.Optional(
                    t.Array(
                      t.Object({
                        has: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                type: t.Literal('host'),
                                value: t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
                                    lt: t.Optional(t.Number()),
                                    lte: t.Optional(t.Number()),
                                    neq: t.Optional(t.String()),
                                    ninc: t.Optional(t.Array(t.String())),
                                    pre: t.Optional(t.String()),
                                    re: t.Optional(t.String()),
                                    suf: t.Optional(t.String()),
                                  }),
                                ]),
                              }),
                              t.Object({
                                key: t.String(),
                                type: t.UnionEnum(['cookie', 'header', 'query'], {
                                  default: undefined,
                                }),
                                value: t.Optional(
                                  t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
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
                            ]),
                          ),
                        ),
                        headers: t.Array(t.Object({ key: t.String(), value: t.String() })),
                        missing: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                type: t.Literal('host'),
                                value: t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
                                    lt: t.Optional(t.Number()),
                                    lte: t.Optional(t.Number()),
                                    neq: t.Optional(t.String()),
                                    ninc: t.Optional(t.Array(t.String())),
                                    pre: t.Optional(t.String()),
                                    re: t.Optional(t.String()),
                                    suf: t.Optional(t.String()),
                                  }),
                                ]),
                              }),
                              t.Object({
                                key: t.String(),
                                type: t.UnionEnum(['cookie', 'header', 'query'], {
                                  default: undefined,
                                }),
                                value: t.Optional(
                                  t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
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
                            ]),
                          ),
                        ),
                        source: t.String(),
                      }),
                    ),
                  ),
                  ignoreCommand: t.Optional(t.String()),
                  image: t.Optional(
                    t.String({
                      description: 'Prebuilt image the service runs instead of building one.',
                    }),
                  ),
                  installCommand: t.Optional(t.String()),
                  name: t.String(),
                  outputDirectory: t.Optional(t.String()),
                  proxy: t.Optional(
                    t.Object(
                      {
                        entrypoint: t.String({
                          description:
                            "A `.js` or `.ts` file path, or a Python `module:attr` entrypoint. Relative to the project root for the top-level `proxy`, and to the service's `root` for a service's `proxy`.",
                        }),
                        matcher: t.Optional(
                          t.Union([
                            t.String(),
                            t.Array(t.String(), {
                              description:
                                'Path matcher or matchers that select requests for the proxy.',
                            }),
                          ]),
                        ),
                      },
                      { description: 'Routing Middleware for this service.' },
                    ),
                  ),
                  redirects: t.Optional(
                    t.Array(
                      t.Object({
                        destination: t.String(),
                        env: t.Optional(t.Array(t.String())),
                        has: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                type: t.Literal('host'),
                                value: t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
                                    lt: t.Optional(t.Number()),
                                    lte: t.Optional(t.Number()),
                                    neq: t.Optional(t.String()),
                                    ninc: t.Optional(t.Array(t.String())),
                                    pre: t.Optional(t.String()),
                                    re: t.Optional(t.String()),
                                    suf: t.Optional(t.String()),
                                  }),
                                ]),
                              }),
                              t.Object({
                                key: t.String(),
                                type: t.UnionEnum(['cookie', 'header', 'query'], {
                                  default: undefined,
                                }),
                                value: t.Optional(
                                  t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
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
                            ]),
                          ),
                        ),
                        missing: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                type: t.Literal('host'),
                                value: t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
                                    lt: t.Optional(t.Number()),
                                    lte: t.Optional(t.Number()),
                                    neq: t.Optional(t.String()),
                                    ninc: t.Optional(t.Array(t.String())),
                                    pre: t.Optional(t.String()),
                                    re: t.Optional(t.String()),
                                    suf: t.Optional(t.String()),
                                  }),
                                ]),
                              }),
                              t.Object({
                                key: t.String(),
                                type: t.UnionEnum(['cookie', 'header', 'query'], {
                                  default: undefined,
                                }),
                                value: t.Optional(
                                  t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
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
                            ]),
                          ),
                        ),
                        permanent: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                        source: t.String(),
                        statusCode: t.Optional(t.Number()),
                      }),
                    ),
                  ),
                  rewrites: t.Optional(
                    t.Array(
                      t.Object({
                        destination: t.Union([
                          t.String(),
                          t.Object({
                            path: t.Optional(
                              t.String({
                                description:
                                  'Routing-only path used to select a route inside the target service.',
                              }),
                            ),
                            service: t.String(),
                            type: t.Optional(
                              t.Literal('service', {
                                description:
                                  'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                              }),
                            ),
                          }),
                        ]),
                        env: t.Optional(t.Array(t.String())),
                        has: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                type: t.Literal('host'),
                                value: t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
                                    lt: t.Optional(t.Number()),
                                    lte: t.Optional(t.Number()),
                                    neq: t.Optional(t.String()),
                                    ninc: t.Optional(t.Array(t.String())),
                                    pre: t.Optional(t.String()),
                                    re: t.Optional(t.String()),
                                    suf: t.Optional(t.String()),
                                  }),
                                ]),
                              }),
                              t.Object({
                                key: t.String(),
                                type: t.UnionEnum(['cookie', 'header', 'query'], {
                                  default: undefined,
                                }),
                                value: t.Optional(
                                  t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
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
                            ]),
                          ),
                        ),
                        missing: t.Optional(
                          t.Array(
                            t.Union([
                              t.Object({
                                type: t.Literal('host'),
                                value: t.Union([
                                  t.String(),
                                  t.Object({
                                    eq: t.Optional(t.Union([t.String(), t.Number()])),
                                    gt: t.Optional(t.Number()),
                                    gte: t.Optional(t.Number()),
                                    inc: t.Optional(t.Array(t.String())),
                                    lt: t.Optional(t.Number()),
                                    lte: t.Optional(t.Number()),
                                    neq: t.Optional(t.String()),
                                    ninc: t.Optional(t.Array(t.String())),
                                    pre: t.Optional(t.String()),
                                    re: t.Optional(t.String()),
                                    suf: t.Optional(t.String()),
                                  }),
                                ]),
                              }),
                              t.Object({
                                key: t.String(),
                                type: t.UnionEnum(['cookie', 'header', 'query'], {
                                  default: undefined,
                                }),
                                value: t.Optional(
                                  t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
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
                            ]),
                          ),
                        ),
                        respectOriginCacheControl: t.Optional(
                          t.Union([t.Literal(false), t.Literal(true)]),
                        ),
                        source: t.String(),
                        statusCode: t.Optional(t.Number()),
                        transforms: t.Optional(
                          t.Array(
                            t.Object({
                              args: t.String(),
                              env: t.Optional(t.Array(t.String())),
                              fallback: t.Optional(
                                t.Union([t.Literal(false), t.Literal(true)], {
                                  description:
                                    'Keep an earlier request.path value. Builders use this for fallback routes.',
                                }),
                              ),
                              op: t.Literal('set'),
                              type: t.Literal('request.path'),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  root: t.String({
                    description: 'Path to the service root, relative to the project root.',
                  }),
                  routes: t.Optional(
                    t.Array(
                      t.Union([
                        t.Object({
                          caseSensitive: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          check: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          continue: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          dest: t.Optional(t.String()),
                          destination: t.Optional(
                            t.Union([
                              t.String(),
                              t.Object({
                                path: t.Optional(
                                  t.String({
                                    description:
                                      'Routing-only path used to select a route inside the target service.',
                                  }),
                                ),
                                service: t.String(),
                                type: t.Optional(
                                  t.Literal('service', {
                                    description:
                                      'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                                  }),
                                ),
                              }),
                            ]),
                          ),
                          env: t.Optional(t.Array(t.String())),
                          has: t.Optional(
                            t.Array(
                              t.Union([
                                t.Object({
                                  type: t.Literal('host'),
                                  value: t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
                                      lt: t.Optional(t.Number()),
                                      lte: t.Optional(t.Number()),
                                      neq: t.Optional(t.String()),
                                      ninc: t.Optional(t.Array(t.String())),
                                      pre: t.Optional(t.String()),
                                      re: t.Optional(t.String()),
                                      suf: t.Optional(t.String()),
                                    }),
                                  ]),
                                }),
                                t.Object({
                                  key: t.String(),
                                  type: t.UnionEnum(['cookie', 'header', 'query'], {
                                    default: undefined,
                                  }),
                                  value: t.Optional(
                                    t.Union([
                                      t.String(),
                                      t.Object({
                                        eq: t.Optional(t.Union([t.String(), t.Number()])),
                                        gt: t.Optional(t.Number()),
                                        gte: t.Optional(t.Number()),
                                        inc: t.Optional(t.Array(t.String())),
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
                              ]),
                            ),
                          ),
                          headers: t.Optional(t.Record(t.String(), t.String())),
                          important: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          locale: t.Optional(
                            t.Object({
                              cookie: t.Optional(t.String()),
                              redirect: t.Optional(t.Record(t.String(), t.String())),
                            }),
                          ),
                          methods: t.Optional(t.Array(t.String())),
                          middleware: t.Optional(
                            t.Number({
                              description:
                                'A middleware index in the `middleware` key under the build result',
                            }),
                          ),
                          middlewarePath: t.Optional(
                            t.String({
                              description:
                                'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                            }),
                          ),
                          middlewareRawSrc: t.Optional(
                            t.Array(t.String(), {
                              description: 'The original middleware matchers.',
                            }),
                          ),
                          missing: t.Optional(
                            t.Array(
                              t.Union([
                                t.Object({
                                  type: t.Literal('host'),
                                  value: t.Union([
                                    t.String(),
                                    t.Object({
                                      eq: t.Optional(t.Union([t.String(), t.Number()])),
                                      gt: t.Optional(t.Number()),
                                      gte: t.Optional(t.Number()),
                                      inc: t.Optional(t.Array(t.String())),
                                      lt: t.Optional(t.Number()),
                                      lte: t.Optional(t.Number()),
                                      neq: t.Optional(t.String()),
                                      ninc: t.Optional(t.Array(t.String())),
                                      pre: t.Optional(t.String()),
                                      re: t.Optional(t.String()),
                                      suf: t.Optional(t.String()),
                                    }),
                                  ]),
                                }),
                                t.Object({
                                  key: t.String(),
                                  type: t.UnionEnum(['cookie', 'header', 'query'], {
                                    default: undefined,
                                  }),
                                  value: t.Optional(
                                    t.Union([
                                      t.String(),
                                      t.Object({
                                        eq: t.Optional(t.Union([t.String(), t.Number()])),
                                        gt: t.Optional(t.Number()),
                                        gte: t.Optional(t.Number()),
                                        inc: t.Optional(t.Array(t.String())),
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
                              ]),
                            ),
                          ),
                          mitigate: t.Optional(
                            t.Object({
                              action: t.UnionEnum(['challenge', 'deny'], { default: undefined }),
                            }),
                          ),
                          override: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                          respectOriginCacheControl: t.Optional(
                            t.Union([t.Literal(false), t.Literal(true)]),
                          ),
                          source: t.Optional(
                            t.String({
                              description:
                                "Aliases for `src`, `dest`, and `status`. These provide consistency with the `rewrites`, `redirects`, and `headers` fields which use `source`, `destination`, and `statusCode`. During normalization, the string forms are converted to their canonical forms (`src`, `dest`, `status`) and stripped from the route object. `destination` may also be a service-targeted object, in which case routing is delegated into the named service's internal route table and the object is preserved as-is (not folded into `dest`).",
                            }),
                          ),
                          src: t.String(),
                          status: t.Optional(t.Number()),
                          statusCode: t.Optional(t.Number()),
                          transforms: t.Optional(
                            t.Array(
                              t.Union([
                                t.Object({
                                  args: t.Optional(t.Union([t.String(), t.Array(t.String())])),
                                  env: t.Optional(t.Array(t.String())),
                                  op: t.UnionEnum(['append', 'delete', 'set'], {
                                    default: undefined,
                                  }),
                                  target: t.Object({
                                    key: t.Union([
                                      t.String(),
                                      t.Object({
                                        eq: t.Optional(t.Union([t.String(), t.Number()])),
                                        gt: t.Optional(t.Number()),
                                        gte: t.Optional(t.Number()),
                                        inc: t.Optional(t.Array(t.String())),
                                        lt: t.Optional(t.Number()),
                                        lte: t.Optional(t.Number()),
                                        neq: t.Optional(t.String()),
                                        ninc: t.Optional(t.Array(t.String())),
                                        pre: t.Optional(t.String()),
                                        suf: t.Optional(t.String()),
                                      }),
                                    ]),
                                  }),
                                  type: t.UnionEnum(
                                    ['request.headers', 'request.query', 'response.headers'],
                                    { default: undefined },
                                  ),
                                }),
                                t.Object({
                                  args: t.String(),
                                  env: t.Optional(t.Array(t.String())),
                                  fallback: t.Optional(
                                    t.Union([t.Literal(false), t.Literal(true)], {
                                      description:
                                        'Keep an earlier request.path value. Builders use this for fallback routes.',
                                    }),
                                  ),
                                  op: t.Literal('set'),
                                  type: t.Literal('request.path'),
                                }),
                              ]),
                            ),
                          ),
                        }),
                        t.Object({
                          dest: t.Optional(t.String()),
                          handle: t.UnionEnum(
                            ['error', 'filesystem', 'hit', 'miss', 'resource', 'rewrite'],
                            { default: undefined },
                          ),
                          src: t.Optional(t.String()),
                          status: t.Optional(t.Number()),
                        }),
                      ]),
                    ),
                  ),
                  runtime: t.Optional(t.String()),
                  schema: t.Literal('experimentalServicesV2'),
                  trailingSlash: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                },
                {
                  description:
                    'Services detected during build from vercel.json experimentalServices or auto-detected from project structure. Used to inject service URLs as environment variables at runtime.',
                },
              ),
            ]),
            {
              description:
                'Services detected during build from vercel.json experimentalServices or auto-detected from project structure. Used to inject service URLs as environment variables at runtime.',
            },
          ),
        ),
        softDeletedByRetention: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            example: 'true',
            description: 'flag to indicate if the deployment was deleted by retention policy',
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
            {
              example: 'cli',
              description:
                'Where was the deployment created from. Best-effort guess for metrics only — not authoritative; do not gate behavior on it.',
              default: undefined,
            },
          ),
        ),
        status: t.UnionEnum(
          ['BLOCKED', 'BUILDING', 'CANCELED', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY'],
          { default: undefined },
        ),
        target: t.Optional(
          t.Union([
            t.Union([t.Literal('production'), t.Literal('staging'), t.Null()], {
              example: null,
              description:
                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
            }),
            t.Null(),
          ]),
        ),
        team: t.Optional(
          t.Object(
            { avatar: t.Optional(t.String()), id: t.String(), name: t.String(), slug: t.String() },
            { description: 'The team that owns the deployment if any' },
          ),
        ),
        ttyBuildLogs: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
        type: t.Literal('LAMBDAS'),
        undeletedAt: t.Optional(
          t.Number({
            example: 1540257589405,
            description:
              'A number containing the date when the deployment was undeleted at milliseconds',
          }),
        ),
        url: t.String({
          example: 'my-instant-deployment-3ij3cxz9qr.now.sh',
          description: 'A string with the unique URL of the deployment',
        }),
        userAliases: t.Optional(
          t.Array(t.String(), {
            example: ['sub1.example.com', 'sub2.example.com'],
            description:
              'An array of domains that were provided by the user when creating the Deployment.',
          }),
        ),
        userConfiguredDeploymentId: t.Optional(
          t.String({
            example: 'abc123',
            description:
              "Since January 2025 User-configured deployment ID for skew protection with pre-built deployments. This is set when users configure a custom deploymentId in their next.config.js file. This allows Next.js to use skew protection even when deployments are pre-built outside of Vercel's build system.",
          }),
        ),
        version: t.Literal(2, {
          example: 2,
          description: 'The platform version that was used to create the deployment.',
        }),
      },
      {
        description:
          'Returns the newly created deployment object. Poll `readyState` to track build progress. See https://vercel.com/docs/deployments/deployment-states for possible states.',
      },
    ),
  ]),
  deleteDeploymentParams: t.Object({
    idOrUrl: t.String({
      example: 'dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd',
      description: 'The ID of the deployment to be deleted',
    }),
  }),
  deleteDeploymentQuery: t.Object({
    url: t.Optional(
      t.String({
        example: 'https://files-orcin-xi.vercel.app/',
        description: 'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteDeploymentResponse200: t.Object({
    state: t.Literal('DELETED', {
      description: 'A constant with the final state of the deployment.',
    }),
    uid: t.String({
      example: 'dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd',
      description: 'The removed deployment ID.',
    }),
  }),
} as const

export type V13Model = { [k in keyof typeof V13Model]: UnwrapSchema<(typeof V13Model)[k]> }
