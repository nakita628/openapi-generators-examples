import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FlagJSONValueSchema } from '../components'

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

export const v13Handler = new Hono()
  .get(
    '/v13/deployments/:idOrUrl',
    describeRoute({
      description:
        'Retrieves information for a deployment either by supplying its ID (`id` property) or Hostname (`url` property). Additional details will be included when the authenticated user or team is an owner of the deployment.',
      operationId: 'getDeployment',
      security: [{ bearerToken: [] }],
      summary: 'Get a deployment by ID or URL',
      tags: ['deployments'],
      responses: {
        '200': {
          description:
            'Returns a reduced view of the deployment with public information only. Private fields are omitted when the requester is not the deployment owner.\nReturns the reduced deployment view for anonymous (`vcn_`) callers. Pool-team details are withheld.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        alias: Type.Optional(Type.Array(Type.String())),
                        aliasAssigned: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        aliasError: Type.Optional(
                          Type.Union([
                            Type.Object(
                              { code: Type.String(), message: Type.String() },
                              {
                                description:
                                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                                examples: [null],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        aliasWarning: Type.Optional(
                          Type.Union([
                            Type.Object({
                              action: Type.Optional(Type.String()),
                              code: Type.String(),
                              link: Type.Optional(Type.String()),
                              message: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        duration: Type.Object({
                          endTime: Type.Optional(
                            Type.Number({
                              description:
                                'Unix timestamp in milliseconds when the build container exited.',
                            }),
                          ),
                          endTimeCapped: Type.Optional(
                            Type.Number({
                              description:
                                'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
                            }),
                          ),
                          startTime: Type.Optional(
                            Type.Number({
                              description:
                                'Unix timestamp in milliseconds when the deployment entered BUILDING.',
                            }),
                          ),
                          timeForBilling: Type.Optional(
                            Type.Number({
                              description:
                                'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
                            }),
                          ),
                          timeToContainerExit: Type.Optional(
                            Type.Number({
                              description:
                                'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
                            }),
                          ),
                          timeToContainerExitCapped: Type.Optional(
                            Type.Number({
                              description:
                                'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
                            }),
                          ),
                          timeToReady: Type.Optional(
                            Type.Number({
                              description:
                                'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
                            }),
                          ),
                        }),
                        errorCode: Type.Optional(Type.String()),
                        errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        id: Type.String({
                          description: 'A string holding the unique ID of the deployment',
                          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                        }),
                        readyState: Type.Union(
                          [
                            Type.Literal('BLOCKED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('CANCELED'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                          ],
                          {
                            description:
                              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
                            examples: ['READY'],
                          },
                        ),
                        target: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                              description:
                                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
                              examples: [null],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Returns the reduced deployment view for anonymous (`vcn_`) callers. Pool-team details are withheld.',
                      },
                    ),
                    Type.Object({
                      alias: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                          examples: [[]],
                        }),
                      ),
                      aliasAssigned: Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description:
                          'A boolean that will be true when the aliases from the alias property were assigned successfully',
                        examples: [true],
                      }),
                      aliasAssignedAt: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Number(),
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                      aliasError: Type.Optional(
                        Type.Union([
                          Type.Object(
                            { code: Type.String(), message: Type.String() },
                            {
                              description:
                                'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                              examples: [null],
                            },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      aliasWarning: Type.Optional(
                        Type.Union([
                          Type.Object({
                            action: Type.Optional(Type.String()),
                            code: Type.String(),
                            link: Type.Optional(Type.String()),
                            message: Type.String(),
                          }),
                          Type.Null(),
                        ]),
                      ),
                      alwaysRefuseToBuild: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      atproto: Type.Optional(
                        Type.Union([
                          Type.Object({ enabled: Type.Literal(false) }),
                          Type.Object({
                            enabled: Type.Literal(true),
                            subscription: Type.Object({
                              collections: Type.Array(Type.String()),
                              dids: Type.Optional(Type.Array(Type.String())),
                              kinds: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Literal('account'),
                                    Type.Literal('commit'),
                                    Type.Literal('identity'),
                                    Type.Literal('sync'),
                                  ]),
                                ),
                              ),
                              path: Type.String(),
                            }),
                          }),
                        ]),
                      ),
                      attribution: Type.Optional(
                        Type.Object(
                          {
                            commitMeta: Type.Optional(
                              Type.Object(
                                {
                                  email: Type.Optional(
                                    Type.String({ description: 'Email from git commit author' }),
                                  ),
                                  isVerified: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether the commit was signed/verified (GitHub only, others return undefined)',
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({ description: 'Name from git commit author' }),
                                  ),
                                },
                                { description: 'Commit metadata from the git commit author' },
                              ),
                            ),
                            gitUser: Type.Optional(
                              Type.Object(
                                {
                                  id: Type.Union([Type.String(), Type.Number()]),
                                  login: Type.String({
                                    description: 'Git provider username/login',
                                  }),
                                  provider: Type.Optional(
                                    Type.String({
                                      description: 'The git provider (github, gitlab, bitbucket)',
                                    }),
                                  ),
                                  type: Type.Optional(Type.String({ description: 'User type' })),
                                },
                                {
                                  description:
                                    'Git provider user associated with the commit author email (only set if resolved)',
                                },
                              ),
                            ),
                            vercelUser: Type.Optional(
                              Type.Object(
                                {
                                  id: Type.String({ description: 'Vercel user ID' }),
                                  teamRoles: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description: 'Team roles at time of deployment',
                                    }),
                                  ),
                                  username: Type.String({ description: 'Vercel username' }),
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
                      autoAssignCustomDomains: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description: 'applies to custom domains only, defaults to `true`',
                        }),
                      ),
                      automaticAliases: Type.Optional(Type.Array(Type.String())),
                      bootedAt: Type.Number(),
                      build: Type.Object({ env: Type.Array(Type.String()) }),
                      buildArtifactUrls: Type.Optional(Type.Array(Type.String())),
                      buildContainerFinishedAt: Type.Optional(
                        Type.Number({
                          description:
                            'Since April 2025 it necessary for On-Demand Concurrency Minutes calculation',
                        }),
                      ),
                      buildErrorAt: Type.Optional(Type.Number()),
                      buildingAt: Type.Number(),
                      builds: Type.Optional(
                        Type.Array(
                          Type.Object({
                            config: Type.Optional(Type.Any()),
                            src: Type.Optional(Type.String()),
                            use: Type.String(),
                          }),
                        ),
                      ),
                      buildSkipped: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      canceledAt: Type.Optional(Type.Number()),
                      checks: Type.Optional(
                        Type.Object({
                          'deployment-alias': Type.Object({
                            completedAt: Type.Optional(Type.Number()),
                            startedAt: Type.Number(),
                            state: Type.Union([
                              Type.Literal('failed'),
                              Type.Literal('pending'),
                              Type.Literal('succeeded'),
                            ]),
                          }),
                        }),
                      ),
                      checksConclusion: Type.Optional(
                        Type.Union([
                          Type.Literal('canceled'),
                          Type.Literal('failed'),
                          Type.Literal('skipped'),
                          Type.Literal('succeeded'),
                        ]),
                      ),
                      checksState: Type.Optional(
                        Type.Union([
                          Type.Literal('completed'),
                          Type.Literal('registered'),
                          Type.Literal('running'),
                        ]),
                      ),
                      config: Type.Optional(
                        Type.Object(
                          {
                            functionMemoryType: Type.Union([
                              Type.Literal('performance'),
                              Type.Literal('performance_xl'),
                              Type.Literal('standard'),
                              Type.Literal('standard_legacy'),
                            ]),
                            functionTimeout: Type.Union([Type.Number(), Type.Null()]),
                            functionType: Type.Union([
                              Type.Literal('fluid'),
                              Type.Literal('standard'),
                            ]),
                            isUsingActiveCPU: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            resourceConfig: Type.Optional(
                              Type.Object(
                                {
                                  buildQueue: Type.Optional(
                                    Type.Object(
                                      {
                                        configuration: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                              Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                                            ],
                                            {
                                              description:
                                                'Build resource configuration snapshot for this deployment.',
                                            },
                                          ),
                                        ),
                                      },
                                      {
                                        description:
                                          'Build resource configuration snapshot for this deployment.',
                                      },
                                    ),
                                  ),
                                  elasticConcurrency: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('PROJECT_SETTING'),
                                        Type.Literal('SKIP_QUEUE'),
                                        Type.Literal('TEAM_SETTING'),
                                      ],
                                      {
                                        description:
                                          'When elastic concurrency is used for this deployment, a value is set. The value tells the reason where the setting was coming from. - TEAM_SETTING: Inherited from team settings - PROJECT_SETTING: Inherited from project settings - SKIP_QUEUE: Manually triggered by user to skip the queues',
                                      },
                                    ),
                                  ),
                                  buildMachine: Type.Optional(
                                    Type.Object({
                                      purchaseType: Type.Optional(
                                        Type.Union([
                                          Type.Union(
                                            [
                                              Type.Literal('14cpu-28gb'),
                                              Type.Literal('basic'),
                                              Type.Literal('enhanced'),
                                              Type.Literal('standard'),
                                              Type.Literal('turbo'),
                                            ],
                                            {
                                              description:
                                                'Machine type that was used for the build.',
                                            },
                                          ),
                                          Type.Null(),
                                        ]),
                                      ),
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'Build resource configuration snapshot for this deployment.',
                                },
                              ),
                            ),
                            secureComputeFallbackRegion: Type.Union([Type.String(), Type.Null()]),
                            secureComputePrimaryRegion: Type.Union([Type.String(), Type.Null()]),
                            version: Type.Optional(Type.Number()),
                          },
                          {
                            description:
                              'Since February 2025 the configuration must include snapshot data at the time of deployment creation to capture properties for the /deployments/:id/config endpoint utilized for displaying Deployment Configuration on the frontend This is optional because older deployments may not have this data captured',
                          },
                        ),
                      ),
                      connectBuildsEnabled: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      connectConfigurationId: Type.Optional(Type.String()),
                      createdAt: Type.Number({
                        description:
                          'A number containing the date when the deployment was created in milliseconds',
                        examples: [1540257589405],
                      }),
                      createdIn: Type.String(),
                      creator: Type.Object(
                        {
                          avatar: Type.Optional(
                            Type.String({
                              description: 'The avatar of the user that created the deployment',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('app'),
                                Type.Literal('integration'),
                                Type.Literal('project'),
                                Type.Literal('system'),
                                Type.Literal('user'),
                              ],
                              { description: 'Principal type of the deployment creator.' },
                            ),
                          ),
                          uid: Type.String({
                            description:
                              'Stable creator id across principal types (user id, app id, integration configuration id, or `system`).',
                            examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                          }),
                          username: Type.Optional(
                            Type.String({
                              description: 'The username of the user that created the deployment',
                              examples: ['john-doe'],
                            }),
                          ),
                        },
                        { description: 'Information about the deployment creator' },
                      ),
                      crons: Type.Optional(
                        Type.Array(Type.Object({ path: Type.String(), schedule: Type.String() })),
                      ),
                      customEnvironment: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              branchMatcher: Type.Optional(
                                Type.Object(
                                  {
                                    pattern: Type.String({
                                      description: 'The pattern to match against branch names',
                                    }),
                                    type: Type.Union(
                                      [
                                        Type.Literal('endsWith'),
                                        Type.Literal('equals'),
                                        Type.Literal('startsWith'),
                                      ],
                                      { description: 'The type of matching to perform' },
                                    ),
                                  },
                                  {
                                    description:
                                      'Configuration for matching git branches to this environment',
                                  },
                                ),
                              ),
                              createdAt: Type.Number({
                                description: 'Timestamp when the environment was created',
                              }),
                              currentDeploymentAliases: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'List of aliases for the current deployment',
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({
                                  description: "Optional description of the environment's purpose",
                                }),
                              ),
                              domains: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      apexName: Type.String(),
                                      createdAt: Type.Optional(Type.Number()),
                                      customEnvironmentId: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      gitBranch: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      name: Type.String(),
                                      projectId: Type.String(),
                                      redirect: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      redirectStatusCode: Type.Optional(
                                        Type.Union([
                                          Type.Union([
                                            Type.Literal(301),
                                            Type.Literal(302),
                                            Type.Literal(307),
                                            Type.Literal(308),
                                          ]),
                                          Type.Null(),
                                        ]),
                                      ),
                                      updatedAt: Type.Optional(Type.Number()),
                                      verification: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              domain: Type.String(),
                                              reason: Type.String(),
                                              type: Type.String(),
                                              value: Type.String(),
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
                                      verified: Type.Union(
                                        [Type.Literal(false), Type.Literal(true)],
                                        {
                                          description:
                                            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                                        },
                                      ),
                                    },
                                    {
                                      description:
                                        'List of domains associated with this environment',
                                    },
                                  ),
                                  {
                                    description: 'List of domains associated with this environment',
                                  },
                                ),
                              ),
                              id: Type.String({
                                description:
                                  'Unique identifier for the custom environment (format: env_*)',
                              }),
                              slug: Type.String({
                                description: 'URL-friendly name of the environment',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('production'),
                                ],
                                {
                                  description:
                                    'The type of environment (production, preview, or development)',
                                },
                              ),
                              updatedAt: Type.Number({
                                description: 'Timestamp when the environment was last updated',
                              }),
                            },
                            {
                              description:
                                'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
                            },
                          ),
                          Type.Object(
                            { id: Type.String() },
                            {
                              description:
                                'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
                            },
                          ),
                        ]),
                      ),
                      defaultRoute: Type.Optional(
                        Type.String({
                          description:
                            'Computed field that is only available for deployments with a microfrontend configuration.',
                        }),
                      ),
                      deletedAt: Type.Optional(
                        Type.Union([
                          Type.Number({
                            description:
                              'A number containing the date when the deployment was deleted at milliseconds',
                            examples: [1540257589405],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      duration: Type.Object({
                        endTime: Type.Optional(
                          Type.Number({
                            description:
                              'Unix timestamp in milliseconds when the build container exited.',
                          }),
                        ),
                        endTimeCapped: Type.Optional(
                          Type.Number({
                            description:
                              'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
                          }),
                        ),
                        startTime: Type.Optional(
                          Type.Number({
                            description:
                              'Unix timestamp in milliseconds when the deployment entered BUILDING.',
                          }),
                        ),
                        timeForBilling: Type.Optional(
                          Type.Number({
                            description:
                              'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
                          }),
                        ),
                        timeToContainerExit: Type.Optional(
                          Type.Number({
                            description:
                              'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
                          }),
                        ),
                        timeToContainerExitCapped: Type.Optional(
                          Type.Number({
                            description:
                              'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
                          }),
                        ),
                        timeToReady: Type.Optional(
                          Type.Number({
                            description:
                              'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
                          }),
                        ),
                      }),
                      env: Type.Array(Type.String()),
                      errorCode: Type.Optional(Type.String()),
                      errorLink: Type.Optional(Type.String()),
                      errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      errorStep: Type.Optional(Type.String()),
                      flags: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              definitions: Type.Record(
                                Type.String(),
                                Type.Object({
                                  description: Type.Optional(Type.String()),
                                  options: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        label: Type.Optional(Type.String()),
                                        value: FlagJSONValueSchema,
                                      }),
                                    ),
                                  ),
                                  url: Type.Optional(Type.String()),
                                }),
                              ),
                            },
                            {
                              description:
                                'Flags defined in the Build Output API, used by this deployment. Primarily used by the Toolbar to know about the used flags.',
                            },
                          ),
                          Type.Array(
                            Type.Object(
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
                      functions: Type.Optional(
                        Type.Union([
                          Type.Record(
                            Type.String(),
                            Type.Object({
                              affinity: Type.Optional(
                                Type.Object({ mode: Type.Literal('strict') }),
                              ),
                              architecture: Type.Optional(
                                Type.Union([Type.Literal('arm64'), Type.Literal('x86_64')]),
                              ),
                              excludeFiles: Type.Optional(Type.String()),
                              experimentalTriggers: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Object(
                                      {
                                        consumer: Type.String({
                                          description:
                                            'Name of the consumer group for this trigger (REQUIRED)',
                                        }),
                                        initialDelaySeconds: Type.Optional(
                                          Type.Number({
                                            description:
                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxConcurrency: Type.Optional(
                                          Type.Number({
                                            description:
                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxDeliveries: Type.Optional(
                                          Type.Number({
                                            description:
                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        retryAfterSeconds: Type.Optional(
                                          Type.Number({
                                            description:
                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        topic: Type.String({
                                          description:
                                            'Name of the queue topic to consume from (REQUIRED)',
                                        }),
                                        type: Type.Literal('queue/v1beta', {
                                          description:
                                            'Event type - must be "queue/v1beta" (REQUIRED)',
                                        }),
                                      },
                                      {
                                        description:
                                          'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        initialDelaySeconds: Type.Optional(
                                          Type.Number({
                                            description:
                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxConcurrency: Type.Optional(
                                          Type.Number({
                                            description:
                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        maxDeliveries: Type.Optional(
                                          Type.Number({
                                            description:
                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        retryAfterSeconds: Type.Optional(
                                          Type.Number({
                                            description:
                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                          }),
                                        ),
                                        topic: Type.String({
                                          description:
                                            'Name of the queue topic to consume from (REQUIRED)',
                                        }),
                                        type: Type.Literal('queue/v2beta', {
                                          description:
                                            'Event type - must be "queue/v2beta" (REQUIRED)',
                                        }),
                                      },
                                      {
                                        description:
                                          'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                      },
                                    ),
                                    Type.Object({
                                      type: Type.Literal('schedule/v1beta', {
                                        description:
                                          'Event type - must be "schedule/v1beta" (REQUIRED)',
                                      }),
                                    }),
                                  ]),
                                ),
                              ),
                              functionFailoverRegions: Type.Optional(Type.Array(Type.String())),
                              includeFiles: Type.Optional(Type.String()),
                              installCommand: Type.Optional(
                                Type.String({
                                  description:
                                    'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                }),
                              ),
                              maxConcurrency: Type.Optional(Type.Number()),
                              maxDuration: Type.Optional(
                                Type.Union([Type.Number(), Type.Literal('max')]),
                              ),
                              memory: Type.Optional(Type.Number()),
                              perimeter: Type.Optional(Type.String()),
                              regions: Type.Optional(Type.Array(Type.String())),
                              runtime: Type.Optional(Type.String()),
                              supportsCancellation: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                            }),
                          ),
                          Type.Null(),
                        ]),
                      ),
                      gitRepo: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Object({
                              defaultBranch: Type.String(),
                              name: Type.String(),
                              namespace: Type.String(),
                              ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                              path: Type.String(),
                              private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              projectId: Type.Number(),
                              type: Type.Literal('gitlab'),
                              url: Type.String(),
                            }),
                            Type.Object({
                              defaultBranch: Type.String(),
                              name: Type.String(),
                              org: Type.String(),
                              ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                              path: Type.String(),
                              private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              repo: Type.String(),
                              repoId: Type.Number(),
                              repoOwnerId: Type.Number(),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              defaultBranch: Type.String(),
                              name: Type.String(),
                              owner: Type.String(),
                              ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                              path: Type.String(),
                              private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              repoUuid: Type.String(),
                              slug: Type.String(),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.String(),
                            }),
                            Type.Object({
                              defaultBranch: Type.String(),
                              name: Type.String(),
                              org: Type.String(),
                              ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                              path: Type.String(),
                              private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              repo: Type.String(),
                              type: Type.Literal('vercel'),
                            }),
                            Type.Object({
                              defaultBranch: Type.String(),
                              name: Type.String(),
                              owner: Type.String({ description: 'Owner (namespace) slug.' }),
                              ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                              path: Type.String(),
                              private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              repo: Type.String(),
                              repoId: Type.String({ description: 'Origin repository id.' }),
                              type: Type.Literal('cursor-origin'),
                            }),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                      gitSource: Type.Optional(
                        Type.Union([
                          Type.Object({
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repoId: Type.Union([Type.String(), Type.Number()]),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('github'),
                          }),
                          Type.Object({
                            org: Type.String(),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repo: Type.String(),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('github'),
                          }),
                          Type.Object({
                            host: Type.String(),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repoId: Type.Union([Type.String(), Type.Number()]),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('github-custom-host'),
                          }),
                          Type.Object({
                            host: Type.String(),
                            org: Type.String(),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repo: Type.String(),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('github-custom-host'),
                          }),
                          Type.Object({
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repoId: Type.Union([Type.String(), Type.Number()]),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('github-limited'),
                          }),
                          Type.Object({
                            org: Type.String(),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repo: Type.String(),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('github-limited'),
                          }),
                          Type.Object({
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            projectId: Type.Union([Type.String(), Type.Number()]),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('gitlab'),
                          }),
                          Type.Object({
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repoUuid: Type.String(),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('bitbucket'),
                            workspaceUuid: Type.Optional(Type.String()),
                          }),
                          Type.Object({
                            owner: Type.String(),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            sha: Type.Optional(Type.String()),
                            slug: Type.String(),
                            type: Type.Literal('bitbucket'),
                          }),
                          Type.Object({
                            commitMetadata: Type.Optional(
                              Type.Object({
                                author: Type.Object({
                                  date: Type.String(),
                                  email: Type.String(),
                                  name: Type.String(),
                                }),
                                committer: Type.Object({
                                  date: Type.String(),
                                  email: Type.String(),
                                  name: Type.String(),
                                }),
                                message: Type.String(),
                              }),
                            ),
                            org: Type.Optional(Type.String()),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repo: Type.Optional(Type.String()),
                            repoId: Type.String(),
                            repoPushedAt: Type.Optional(Type.Number()),
                            sha: Type.String(),
                            type: Type.Literal('vercel'),
                          }),
                          Type.Object({
                            owner: Type.Optional(
                              Type.String({ description: 'Owner (namespace) slug.' }),
                            ),
                            prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                            ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            repo: Type.Optional(Type.String()),
                            repoId: Type.String({ description: 'Origin repository id.' }),
                            sha: Type.Optional(Type.String()),
                            type: Type.Literal('cursor-origin'),
                          }),
                          Type.Object(
                            {
                              gitUrl: Type.String(),
                              ref: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('custom'),
                            },
                            {
                              description:
                                'Allows custom git sources (local folder mounted to the container) in test mode',
                            },
                          ),
                          Type.Object({
                            org: Type.Optional(Type.String()),
                            ref: Type.String(),
                            repo: Type.Optional(Type.String()),
                            repoId: Type.Number(),
                            sha: Type.String(),
                            type: Type.Literal('github'),
                          }),
                          Type.Object({
                            host: Type.String(),
                            org: Type.Optional(Type.String()),
                            ref: Type.String(),
                            repo: Type.Optional(Type.String()),
                            repoId: Type.Number(),
                            sha: Type.String(),
                            type: Type.Literal('github-custom-host'),
                          }),
                          Type.Object({
                            org: Type.Optional(Type.String()),
                            ref: Type.String(),
                            repo: Type.Optional(Type.String()),
                            repoId: Type.Number(),
                            sha: Type.String(),
                            type: Type.Literal('github-limited'),
                          }),
                          Type.Object({
                            projectId: Type.Number(),
                            ref: Type.String(),
                            sha: Type.String(),
                            type: Type.Literal('gitlab'),
                          }),
                          Type.Object({
                            owner: Type.Optional(Type.String()),
                            ref: Type.String(),
                            repoUuid: Type.String(),
                            sha: Type.String(),
                            slug: Type.Optional(Type.String()),
                            type: Type.Literal('bitbucket'),
                            workspaceUuid: Type.String(),
                          }),
                          Type.Object({
                            commitMetadata: Type.Optional(
                              Type.Object({
                                author: Type.Object({
                                  date: Type.String(),
                                  email: Type.String(),
                                  name: Type.String(),
                                }),
                                committer: Type.Object({
                                  date: Type.String(),
                                  email: Type.String(),
                                  name: Type.String(),
                                }),
                                message: Type.String(),
                              }),
                            ),
                            org: Type.String(),
                            ref: Type.String(),
                            repo: Type.String(),
                            repoId: Type.Optional(Type.String()),
                            repoPushedAt: Type.Optional(Type.Number()),
                            sha: Type.String(),
                            type: Type.Literal('vercel'),
                          }),
                          Type.Object({
                            owner: Type.String(),
                            ref: Type.String(),
                            repo: Type.String(),
                            repoId: Type.String(),
                            sha: Type.String(),
                            type: Type.Literal('cursor-origin'),
                          }),
                        ]),
                      ),
                      id: Type.String({
                        description: 'A string holding the unique ID of the deployment',
                        examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                      }),
                      images: Type.Optional(
                        Type.Object({
                          contentDispositionType: Type.Optional(
                            Type.Union([Type.Literal('attachment'), Type.Literal('inline')]),
                          ),
                          contentSecurityPolicy: Type.Optional(Type.String()),
                          dangerouslyAllowSVG: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          domains: Type.Optional(Type.Array(Type.String())),
                          formats: Type.Optional(
                            Type.Array(
                              Type.Union([Type.Literal('image/avif'), Type.Literal('image/webp')]),
                            ),
                          ),
                          localPatterns: Type.Optional(
                            Type.Array(
                              Type.Object({
                                pathname: Type.Optional(
                                  Type.String({
                                    description:
                                      'Can be literal or wildcard. Single `*` matches a single path segment. Double `**` matches any number of path segments.',
                                  }),
                                ),
                                search: Type.Optional(
                                  Type.String({
                                    description:
                                      'Can be literal query string such as `?v=1` or empty string meaning no query string.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          minimumCacheTTL: Type.Optional(Type.Number()),
                          qualities: Type.Optional(Type.Array(Type.Number())),
                          remotePatterns: Type.Optional(
                            Type.Array(
                              Type.Object({
                                hostname: Type.String({
                                  description:
                                    'Can be literal or wildcard. Single `*` matches a single subdomain. Double `**` matches any number of subdomains.',
                                }),
                                pathname: Type.Optional(
                                  Type.String({
                                    description:
                                      'Can be literal or wildcard. Single `*` matches a single path segment. Double `**` matches any number of path segments.',
                                  }),
                                ),
                                port: Type.Optional(
                                  Type.String({
                                    description:
                                      'Can be literal port such as `8080` or empty string meaning no port.',
                                  }),
                                ),
                                protocol: Type.Optional(
                                  Type.Union([Type.Literal('http'), Type.Literal('https')], {
                                    description: 'Must be `http` or `https`.',
                                  }),
                                ),
                                search: Type.Optional(
                                  Type.String({
                                    description:
                                      'Can be literal query string such as `?v=1` or empty string meaning no query string.',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          sizes: Type.Optional(Type.Array(Type.Number())),
                        }),
                      ),
                      initReadyAt: Type.Optional(Type.Number()),
                      inspectorUrl: Type.Union([Type.String(), Type.Null()]),
                      integrations: Type.Optional(
                        Type.Object({
                          claimedAt: Type.Optional(Type.Number()),
                          completedAt: Type.Optional(Type.Number()),
                          skippedAt: Type.Optional(Type.Number()),
                          skippedBy: Type.Optional(Type.String()),
                          startedAt: Type.Number(),
                          status: Type.Union([
                            Type.Literal('error'),
                            Type.Literal('pending'),
                            Type.Literal('ready'),
                            Type.Literal('skipped'),
                            Type.Literal('timeout'),
                          ]),
                        }),
                      ),
                      isFirstBranchDeployment: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      isInConcurrentBuildsQueue: Type.Union([
                        Type.Literal(false),
                        Type.Literal(true),
                      ]),
                      isInstantStatic: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Whether this deployment completed through the instant static fast path.',
                        }),
                      ),
                      isInSystemBuildsQueue: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      lambdas: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              createdAt: Type.Optional(Type.Number()),
                              entrypoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              id: Type.String(),
                              readyState: Type.Optional(
                                Type.Union([
                                  Type.Literal('BUILDING'),
                                  Type.Literal('ERROR'),
                                  Type.Literal('INITIALIZING'),
                                  Type.Literal('READY'),
                                ]),
                              ),
                              readyStateAt: Type.Optional(Type.Number()),
                              output: Type.Array(
                                Type.Object({ functionName: Type.String(), path: Type.String() }),
                              ),
                            },
                            {
                              description:
                                'A partial representation of a Build used by the deployment endpoint.',
                            },
                          ),
                        ),
                      ),
                      manualProvisioning: Type.Optional(
                        Type.Object(
                          {
                            completedAt: Type.Optional(
                              Type.Number({
                                description: 'Timestamp when manual provisioning completed',
                              }),
                            ),
                            state: Type.Union(
                              [
                                Type.Literal('COMPLETE'),
                                Type.Literal('PENDING'),
                                Type.Literal('TIMEOUT'),
                              ],
                              { description: 'Current provisioning state' },
                            ),
                          },
                          {
                            description:
                              'Present when deployment was created with manual provisioning enabled, either explicitly or via the experimental BYOC git flow. The deployment stays in INITIALIZING until /continue is called.',
                          },
                        ),
                      ),
                      meta: Type.Record(Type.String(), Type.String()),
                      microfrontends: Type.Optional(
                        Type.Union([
                          Type.Object({
                            defaultAppProjectName: Type.String({
                              description:
                                "The project name of the default app of this deployment's microfrontends group.",
                            }),
                            defaultRoute: Type.Optional(
                              Type.String({
                                description:
                                  'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI.',
                              }),
                            ),
                            groupIds: Type.Array(Type.String(), {
                              minItems: 1,
                              description:
                                'The group of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                            }),
                            isDefaultApp: Type.Optional(Type.Literal(false)),
                          }),
                          Type.Object({
                            defaultAppProjectName: Type.String({
                              description:
                                "The project name of the default app of this deployment's microfrontends group.",
                            }),
                            defaultRoute: Type.Optional(
                              Type.String({
                                description:
                                  'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI.',
                              }),
                            ),
                            groupIds: Type.Array(Type.String(), {
                              minItems: 1,
                              description:
                                'The group of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                            }),
                            isDefaultApp: Type.Literal(true),
                            mfeConfigUploadState: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('no_config'),
                                  Type.Literal('success'),
                                  Type.Literal('waiting_on_build'),
                                ],
                                {
                                  description:
                                    "The result of the microfrontends config upload during deployment creation / build. Only set for default app deployments. The config upload is attempted during deployment create, and then again during the build. If the config is not in the root directory, or the deployment is prebuilt, the config cannot be uploaded during deployment create. The upload during deployment build finds the config even if it's not in the root directory, as it has access to all files. Uploading the config during create is ideal, as then all child deployments are guaranteed to have access to the default app deployment config even if the default app has not yet started building. If the config is not uploaded, the child app will show as building until the config has been uploaded during the default app build. - `success` - The config was uploaded successfully, either when the deployment was created or during the build. - `waiting_on_build` - The config could not be uploaded during deployment create, will be attempted again during the build. - `no_config` - No config was found. Only set once the build has not found the config in any of the deployment's files. - `undefined` - Legacy deployments, or there was an error uploading the config during deployment create.",
                                },
                              ),
                            ),
                          }),
                        ]),
                      ),
                      monorepoManager: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      name: Type.String({
                        description:
                          'The name of the project associated with the deployment at the time that the deployment was created',
                        examples: ['my-project'],
                      }),
                      nodeVersion: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('10.x'),
                            Type.Literal('12.x'),
                            Type.Literal('14.x'),
                            Type.Literal('16.x'),
                            Type.Literal('18.x'),
                            Type.Literal('20.x'),
                            Type.Literal('22.x'),
                            Type.Literal('24.x'),
                            Type.Literal('26.x'),
                            Type.Literal('8.10.x'),
                          ],
                          {
                            description:
                              'If set it overrides the `projectSettings.nodeVersion` for this deployment.',
                          },
                        ),
                      ),
                      oidcTokenClaims: Type.Optional(
                        Type.Object({
                          aud: Type.String(),
                          custom_environment_id: Type.Optional(Type.String()),
                          deployment_id: Type.Optional(Type.String()),
                          environment: Type.String(),
                          iss: Type.String(),
                          mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                          owner: Type.String(),
                          owner_id: Type.String(),
                          plan: Type.Optional(Type.String()),
                          project: Type.String(),
                          project_id: Type.String(),
                          scope: Type.String(),
                          sub: Type.String(),
                        }),
                      ),
                      oomReport: Type.Optional(Type.Literal('out-of-memory')),
                      originCacheRegion: Type.Optional(Type.String()),
                      ownerId: Type.String(),
                      passiveConnectConfigurationId: Type.Optional(
                        Type.String({
                          description:
                            'Since November 2023 this field defines a Secure Compute network that will only be used to deploy passive lambdas to (as in passiveRegions)',
                        }),
                      ),
                      passiveRegions: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'Since November 2023 this field defines a set of regions that we will deploy the lambda to passively Lambdas will be deployed to these regions but only invoked if all of the primary `regions` are marked as out of service',
                        }),
                      ),
                      plan: Type.Union([
                        Type.Literal('enterprise'),
                        Type.Literal('hobby'),
                        Type.Literal('pro'),
                      ]),
                      platform: Type.Optional(
                        Type.Object(
                          {
                            creator: Type.Object(
                              {
                                avatar: Type.Optional(
                                  Type.String({
                                    description: "URL of the platform user's avatar image.",
                                  }),
                                ),
                                name: Type.String({
                                  description: 'Display name of the platform user.',
                                }),
                              },
                              {
                                description:
                                  'The user on the external platform who triggered the deployment.',
                              },
                            ),
                            meta: Type.Optional(
                              Type.Record(Type.String(), Type.String(), {
                                description:
                                  'Arbitrary key-value metadata provided by the platform.',
                              }),
                            ),
                            origin: Type.Object(
                              {
                                type: Type.Union([Type.Literal('id'), Type.Literal('url')], {
                                  description:
                                    'Whether the value is an opaque identifier or a URL.',
                                }),
                                value: Type.String({
                                  description:
                                    'The identifier or URL pointing to the originating entity.',
                                }),
                              },
                              {
                                description:
                                  'Reference back to the entity on the platform that initiated the deployment.',
                              },
                            ),
                            source: Type.Object(
                              {
                                name: Type.String({ description: 'Display name of the platform.' }),
                              },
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
                      prebuilt: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      previewCommentsEnabled: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Whether or not preview comments are enabled for the deployment',
                          examples: [false],
                        }),
                      ),
                      project: Type.Optional(
                        Type.Object(
                          {
                            framework: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            id: Type.String(),
                            name: Type.String(),
                          },
                          {
                            description:
                              'The public project information associated with the deployment.',
                          },
                        ),
                      ),
                      projectId: Type.String(),
                      projectSettings: Type.Object({
                        buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        commandForIgnoringBuildStep: Type.Optional(
                          Type.Union([Type.String(), Type.Null()]),
                        ),
                        devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        framework: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Literal('actix-web'),
                              Type.Literal('angular'),
                              Type.Literal('ash'),
                              Type.Literal('astro'),
                              Type.Literal('axum'),
                              Type.Literal('blitzjs'),
                              Type.Literal('brunch'),
                              Type.Literal('bun'),
                              Type.Literal('container'),
                              Type.Literal('create-react-app'),
                              Type.Literal('django'),
                              Type.Literal('docusaurus'),
                              Type.Literal('docusaurus-2'),
                              Type.Literal('dojo'),
                              Type.Literal('eleventy'),
                              Type.Literal('elysia'),
                              Type.Literal('ember'),
                              Type.Literal('eve'),
                              Type.Literal('express'),
                              Type.Literal('factory-eve'),
                              Type.Literal('fastapi'),
                              Type.Literal('fasthtml'),
                              Type.Literal('fastify'),
                              Type.Literal('flask'),
                              Type.Literal('gatsby'),
                              Type.Literal('go'),
                              Type.Literal('gridsome'),
                              Type.Literal('h3'),
                              Type.Literal('hexo'),
                              Type.Literal('hono'),
                              Type.Literal('hugo'),
                              Type.Literal('hydrogen'),
                              Type.Literal('ionic-angular'),
                              Type.Literal('ionic-react'),
                              Type.Literal('jekyll'),
                              Type.Literal('koa'),
                              Type.Literal('mastra'),
                              Type.Literal('middleman'),
                              Type.Literal('nestjs'),
                              Type.Literal('nextjs'),
                              Type.Literal('nitro'),
                              Type.Literal('node'),
                              Type.Literal('nuxtjs'),
                              Type.Literal('parcel'),
                              Type.Literal('polymer'),
                              Type.Literal('preact'),
                              Type.Literal('python'),
                              Type.Literal('react-router'),
                              Type.Literal('redwoodjs'),
                              Type.Literal('remix'),
                              Type.Literal('ruby'),
                              Type.Literal('rust'),
                              Type.Literal('saber'),
                              Type.Literal('sanity'),
                              Type.Literal('sanity-v2'),
                              Type.Literal('sapper'),
                              Type.Literal('scully'),
                              Type.Literal('services'),
                              Type.Literal('solidstart'),
                              Type.Literal('solidstart-1'),
                              Type.Literal('stencil'),
                              Type.Literal('storybook'),
                              Type.Literal('svelte'),
                              Type.Literal('sveltekit'),
                              Type.Literal('sveltekit-1'),
                              Type.Literal('tanstack-start'),
                              Type.Literal('tanstack-start-lovable'),
                              Type.Literal('umijs'),
                              Type.Literal('vite'),
                              Type.Literal('vitepress'),
                              Type.Literal('vue'),
                              Type.Literal('vuepress'),
                              Type.Literal('xmcp'),
                              Type.Literal('zola'),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        nodeVersion: Type.Optional(
                          Type.Union([
                            Type.Literal('10.x'),
                            Type.Literal('12.x'),
                            Type.Literal('14.x'),
                            Type.Literal('16.x'),
                            Type.Literal('18.x'),
                            Type.Literal('20.x'),
                            Type.Literal('22.x'),
                            Type.Literal('24.x'),
                            Type.Literal('26.x'),
                            Type.Literal('8.10.x'),
                          ]),
                        ),
                        outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        speedInsights: Type.Optional(
                          Type.Object({
                            canceledAt: Type.Optional(Type.Number()),
                            dataReceivedAt: Type.Optional(
                              Type.Number({
                                description:
                                  'When the first free (not Speed Insights Plus) production data point was observed, in ms. Set once by subscriber-analytics-events; projects that already had data before this field shipped get it backfilled on their next batch, so it reads "first free data point observed", not necessarily "first ever".',
                              }),
                            ),
                            disabledAt: Type.Optional(Type.Number()),
                            enabledAt: Type.Optional(Type.Number()),
                            hasData: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            id: Type.String(),
                            paidAt: Type.Optional(Type.Number()),
                          }),
                        ),
                        vercelFlags: Type.Optional(
                          Type.Object(
                            { enabledAt: Type.Optional(Type.Number()) },
                            {
                              description:
                                'Vercel Flags activation metadata copied from the project at deployment creation.',
                            },
                          ),
                        ),
                        webAnalytics: Type.Optional(
                          Type.Object({
                            canceledAt: Type.Optional(Type.Number()),
                            disabledAt: Type.Optional(Type.Number()),
                            enabledAt: Type.Optional(Type.Number()),
                            hasData: Type.Optional(Type.Literal(true)),
                            id: Type.String(),
                          }),
                        ),
                      }),
                      public: Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description:
                          'A boolean representing if the deployment is public or not. By default this is `false`',
                        examples: [false],
                      }),
                      ready: Type.Optional(Type.Number()),
                      readyState: Type.Union(
                        [
                          Type.Literal('BLOCKED'),
                          Type.Literal('BUILDING'),
                          Type.Literal('CANCELED'),
                          Type.Literal('ERROR'),
                          Type.Literal('INITIALIZING'),
                          Type.Literal('QUEUED'),
                          Type.Literal('READY'),
                        ],
                        {
                          description:
                            'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
                          examples: ['READY'],
                        },
                      ),
                      readyStateReason: Type.Optional(Type.String()),
                      readySubstate: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('PROMOTED'),
                            Type.Literal('ROLLING'),
                            Type.Literal('STAGED'),
                          ],
                          {
                            description:
                              'The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.',
                          },
                        ),
                      ),
                      regions: Type.Array(Type.String(), {
                        description: 'The regions the deployment exists in',
                        examples: [['sfo1']],
                      }),
                      resourceConfig: Type.Optional(
                        Type.Object({
                          buildMachine: Type.Optional(
                            Type.Union([
                              Type.Object({
                                machineSelectionType: Type.Literal('elastic', {
                                  description:
                                    'The build ran on an elastic machine. Drives billing.',
                                }),
                                purchaseType: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('14cpu-28gb'),
                                      Type.Literal('basic'),
                                      Type.Literal('enhanced'),
                                      Type.Literal('standard'),
                                      Type.Literal('turbo'),
                                    ],
                                    {
                                      description:
                                        'Machine type purchased for this build. `basic` is the 2vCPU tier, recorded so the build pipeline can detect a basic build without consulting the project.',
                                    },
                                  ),
                                ),
                                cores: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Build cores. Deployment creation sets the requested value; dispatch replaces it with the cores assigned by routing.',
                                  }),
                                ),
                                defaultPurchaseType: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('basic'),
                                      Type.Literal('enhanced'),
                                      Type.Literal('none'),
                                      Type.Literal('standard'),
                                    ],
                                    {
                                      description:
                                        "The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.",
                                    },
                                  ),
                                ),
                                memory: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Build memory, in MiB. Deployment creation sets the requested value; dispatch replaces it with the memory assigned by routing.',
                                  }),
                                ),
                                selectionSource: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('deployment-override'),
                                      Type.Literal('elastic-algorithm'),
                                      Type.Literal('plan-default'),
                                      Type.Literal('project-setting'),
                                      Type.Literal('team-entitlement'),
                                      Type.Literal('team-setting'),
                                    ],
                                    {
                                      description:
                                        'The setting which selected the build machine when the deployment was created. Frozen here so later project or team changes do not rewrite its history.',
                                    },
                                  ),
                                ),
                              }),
                              Type.Object({
                                machineSelectionType: Type.Optional(
                                  Type.Literal('fixed', {
                                    description:
                                      'The build ran on a fixed machine. Drives billing.',
                                  }),
                                ),
                                purchaseType: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('basic'),
                                      Type.Literal('enhanced'),
                                      Type.Literal('standard'),
                                      Type.Literal('turbo'),
                                    ],
                                    { description: 'Machine type purchased for this build.' },
                                  ),
                                ),
                                cores: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Build cores. Deployment creation sets the requested value; dispatch replaces it with the cores assigned by routing.',
                                  }),
                                ),
                                defaultPurchaseType: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('basic'),
                                      Type.Literal('enhanced'),
                                      Type.Literal('none'),
                                      Type.Literal('standard'),
                                    ],
                                    {
                                      description:
                                        "The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.",
                                    },
                                  ),
                                ),
                                memory: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Build memory, in MiB. Deployment creation sets the requested value; dispatch replaces it with the memory assigned by routing.',
                                  }),
                                ),
                                selectionSource: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('deployment-override'),
                                      Type.Literal('elastic-algorithm'),
                                      Type.Literal('plan-default'),
                                      Type.Literal('project-setting'),
                                      Type.Literal('team-entitlement'),
                                      Type.Literal('team-setting'),
                                    ],
                                    {
                                      description:
                                        'The setting which selected the build machine when the deployment was created. Frozen here so later project or team changes do not rewrite its history.',
                                    },
                                  ),
                                ),
                              }),
                            ]),
                          ),
                        }),
                      ),
                      routes: Type.Union([
                        Type.Array(
                          Type.Union([
                            Type.Object({
                              caseSensitive: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              check: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              continue: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              dest: Type.Optional(Type.String()),
                              destination: Type.Optional(
                                Type.Union([
                                  Type.String(),
                                  Type.Object({
                                    path: Type.Optional(
                                      Type.String({
                                        description:
                                          'Routing-only path used to select a route inside the target service.',
                                      }),
                                    ),
                                    service: Type.String(),
                                    type: Type.Optional(
                                      Type.Literal('service', {
                                        description:
                                          'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                                      }),
                                    ),
                                  }),
                                ]),
                              ),
                              env: Type.Optional(Type.Array(Type.String())),
                              has: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Object({
                                      type: Type.Literal('host'),
                                      value: Type.Union([
                                        Type.String(),
                                        Type.Object({
                                          eq: Type.Optional(
                                            Type.Union([Type.String(), Type.Number()]),
                                          ),
                                          gt: Type.Optional(Type.Number()),
                                          gte: Type.Optional(Type.Number()),
                                          inc: Type.Optional(Type.Array(Type.String())),
                                          lt: Type.Optional(Type.Number()),
                                          lte: Type.Optional(Type.Number()),
                                          neq: Type.Optional(Type.String()),
                                          ninc: Type.Optional(Type.Array(Type.String())),
                                          pre: Type.Optional(Type.String()),
                                          re: Type.Optional(Type.String()),
                                          suf: Type.Optional(Type.String()),
                                        }),
                                      ]),
                                    }),
                                    Type.Object({
                                      key: Type.String(),
                                      type: Type.Union([
                                        Type.Literal('cookie'),
                                        Type.Literal('header'),
                                        Type.Literal('query'),
                                      ]),
                                      value: Type.Optional(
                                        Type.Union([
                                          Type.String(),
                                          Type.Object({
                                            eq: Type.Optional(
                                              Type.Union([Type.String(), Type.Number()]),
                                            ),
                                            gt: Type.Optional(Type.Number()),
                                            gte: Type.Optional(Type.Number()),
                                            inc: Type.Optional(Type.Array(Type.String())),
                                            lt: Type.Optional(Type.Number()),
                                            lte: Type.Optional(Type.Number()),
                                            neq: Type.Optional(Type.String()),
                                            ninc: Type.Optional(Type.Array(Type.String())),
                                            pre: Type.Optional(Type.String()),
                                            re: Type.Optional(Type.String()),
                                            suf: Type.Optional(Type.String()),
                                          }),
                                        ]),
                                      ),
                                    }),
                                  ]),
                                ),
                              ),
                              headers: Type.Optional(Type.Record(Type.String(), Type.String())),
                              important: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              locale: Type.Optional(
                                Type.Object({
                                  cookie: Type.Optional(Type.String()),
                                  redirect: Type.Optional(
                                    Type.Record(Type.String(), Type.String()),
                                  ),
                                }),
                              ),
                              methods: Type.Optional(Type.Array(Type.String())),
                              middleware: Type.Optional(
                                Type.Number({
                                  description:
                                    'A middleware index in the `middleware` key under the build result',
                                }),
                              ),
                              middlewarePath: Type.Optional(
                                Type.String({
                                  description:
                                    'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                }),
                              ),
                              middlewareRawSrc: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'The original middleware matchers.',
                                }),
                              ),
                              missing: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Object({
                                      type: Type.Literal('host'),
                                      value: Type.Union([
                                        Type.String(),
                                        Type.Object({
                                          eq: Type.Optional(
                                            Type.Union([Type.String(), Type.Number()]),
                                          ),
                                          gt: Type.Optional(Type.Number()),
                                          gte: Type.Optional(Type.Number()),
                                          inc: Type.Optional(Type.Array(Type.String())),
                                          lt: Type.Optional(Type.Number()),
                                          lte: Type.Optional(Type.Number()),
                                          neq: Type.Optional(Type.String()),
                                          ninc: Type.Optional(Type.Array(Type.String())),
                                          pre: Type.Optional(Type.String()),
                                          re: Type.Optional(Type.String()),
                                          suf: Type.Optional(Type.String()),
                                        }),
                                      ]),
                                    }),
                                    Type.Object({
                                      key: Type.String(),
                                      type: Type.Union([
                                        Type.Literal('cookie'),
                                        Type.Literal('header'),
                                        Type.Literal('query'),
                                      ]),
                                      value: Type.Optional(
                                        Type.Union([
                                          Type.String(),
                                          Type.Object({
                                            eq: Type.Optional(
                                              Type.Union([Type.String(), Type.Number()]),
                                            ),
                                            gt: Type.Optional(Type.Number()),
                                            gte: Type.Optional(Type.Number()),
                                            inc: Type.Optional(Type.Array(Type.String())),
                                            lt: Type.Optional(Type.Number()),
                                            lte: Type.Optional(Type.Number()),
                                            neq: Type.Optional(Type.String()),
                                            ninc: Type.Optional(Type.Array(Type.String())),
                                            pre: Type.Optional(Type.String()),
                                            re: Type.Optional(Type.String()),
                                            suf: Type.Optional(Type.String()),
                                          }),
                                        ]),
                                      ),
                                    }),
                                  ]),
                                ),
                              ),
                              mitigate: Type.Optional(
                                Type.Object({
                                  action: Type.Union([
                                    Type.Literal('challenge'),
                                    Type.Literal('deny'),
                                  ]),
                                }),
                              ),
                              override: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              respectOriginCacheControl: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              source: Type.Optional(
                                Type.String({
                                  description:
                                    "Aliases for `src`, `dest`, and `status`. These provide consistency with the `rewrites`, `redirects`, and `headers` fields which use `source`, `destination`, and `statusCode`. During normalization, the string forms are converted to their canonical forms (`src`, `dest`, `status`) and stripped from the route object. `destination` may also be a service-targeted object, in which case routing is delegated into the named service's internal route table and the object is preserved as-is (not folded into `dest`).",
                                }),
                              ),
                              src: Type.String(),
                              status: Type.Optional(Type.Number()),
                              statusCode: Type.Optional(Type.Number()),
                              transforms: Type.Optional(
                                Type.Array(
                                  Type.Union([
                                    Type.Object({
                                      args: Type.Optional(
                                        Type.Union([Type.String(), Type.Array(Type.String())]),
                                      ),
                                      env: Type.Optional(Type.Array(Type.String())),
                                      op: Type.Union([
                                        Type.Literal('append'),
                                        Type.Literal('delete'),
                                        Type.Literal('set'),
                                      ]),
                                      target: Type.Object({
                                        key: Type.Union([
                                          Type.String(),
                                          Type.Object({
                                            eq: Type.Optional(
                                              Type.Union([Type.String(), Type.Number()]),
                                            ),
                                            gt: Type.Optional(Type.Number()),
                                            gte: Type.Optional(Type.Number()),
                                            inc: Type.Optional(Type.Array(Type.String())),
                                            lt: Type.Optional(Type.Number()),
                                            lte: Type.Optional(Type.Number()),
                                            neq: Type.Optional(Type.String()),
                                            ninc: Type.Optional(Type.Array(Type.String())),
                                            pre: Type.Optional(Type.String()),
                                            suf: Type.Optional(Type.String()),
                                          }),
                                        ]),
                                      }),
                                      type: Type.Union([
                                        Type.Literal('request.headers'),
                                        Type.Literal('request.query'),
                                        Type.Literal('response.headers'),
                                      ]),
                                    }),
                                    Type.Object({
                                      args: Type.String(),
                                      env: Type.Optional(Type.Array(Type.String())),
                                      fallback: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                                          description:
                                            'Keep an earlier request.path value. Builders use this for fallback routes.',
                                        }),
                                      ),
                                      op: Type.Literal('set'),
                                      type: Type.Literal('request.path'),
                                    }),
                                  ]),
                                ),
                              ),
                            }),
                            Type.Object({
                              dest: Type.Optional(Type.String()),
                              handle: Type.Union([
                                Type.Literal('error'),
                                Type.Literal('filesystem'),
                                Type.Literal('hit'),
                                Type.Literal('miss'),
                                Type.Literal('resource'),
                                Type.Literal('rewrite'),
                              ]),
                              src: Type.Optional(Type.String()),
                              status: Type.Optional(Type.Number()),
                            }),
                            Type.Object({
                              continue: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              middleware: Type.Literal(0),
                              src: Type.String(),
                            }),
                          ]),
                        ),
                        Type.Null(),
                      ]),
                      seatBlock: Type.Optional(
                        Type.Object(
                          {
                            blockCode: Type.Union(
                              [
                                Type.Literal('COMMIT_AUTHOR_REQUIRED'),
                                Type.Literal('TEAM_ACCESS_REQUIRED'),
                              ],
                              {
                                description:
                                  'The NSNB decision code for the seat block. TODO: We should consolidate block types.',
                              },
                            ),
                            gitProvider: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('bitbucket'),
                                  Type.Literal('github'),
                                  Type.Literal('gitlab'),
                                ],
                                { description: 'The git provider type associated with gitUserId.' },
                              ),
                            ),
                            gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                            isVerified: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description:
                                  'Determines if the user was verified during the block. In the git integration case, the commit sender was the author.',
                              }),
                            ),
                            userId: Type.Optional(
                              Type.String({ description: 'The blocked vercel user ID.' }),
                            ),
                          },
                          { description: 'NSNB Blocked metadata' },
                        ),
                      ),
                      services: Type.Optional(
                        Type.Array(
                          Type.Union([
                            Type.Object(
                              {
                                buildCommand: Type.Optional(Type.String()),
                                builder: Type.Object({
                                  config: Type.Optional(
                                    Type.Object({
                                      buildCommand: Type.Optional(Type.String()),
                                      buildpack: Type.Optional(
                                        Type.String({
                                          description: 'Buildpack runtime slug (e.g. "ruby").',
                                        }),
                                      ),
                                      bundle: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                      bunVersion: Type.Optional(Type.String()),
                                      daemon: Type.Optional(
                                        Type.Object(
                                          {
                                            bindings: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    env: Type.String({
                                                      description:
                                                        'Environment variable name that will store the generated value',
                                                    }),
                                                    format: Type.Literal('url', {
                                                      description:
                                                        'Generated value shape, must be `"url"`.',
                                                    }),
                                                    service: Type.String({
                                                      description:
                                                        'Target service name from `services`.',
                                                    }),
                                                    type: Type.Optional(
                                                      Type.Literal('service', {
                                                        description:
                                                          'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'Bindings to services in the same deployment.',
                                                  },
                                                ),
                                                {
                                                  description:
                                                    'Bindings to services in the same deployment.',
                                                },
                                              ),
                                            ),
                                            command: Type.Optional(Type.Array(Type.String())),
                                            entrypoint: Type.Optional(Type.String()),
                                            image: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Prebuilt Vercel Container Registry image to run instead of building one.',
                                              }),
                                            ),
                                            instances: Type.Optional(
                                              Type.Record(Type.String(), Type.Number(), {
                                                description: 'Instance counts by region.',
                                              }),
                                            ),
                                            livenessProbe: Type.Optional(
                                              Type.Object(
                                                {
                                                  failureThreshold: Type.Optional(Type.Number()),
                                                  httpGet: Type.Object({
                                                    host: Type.Optional(Type.String()),
                                                    httpHeaders: Type.Optional(
                                                      Type.Array(
                                                        Type.Object({
                                                          name: Type.String(),
                                                          value: Type.String(),
                                                        }),
                                                      ),
                                                    ),
                                                    path: Type.Optional(Type.String()),
                                                    port: Type.Number(),
                                                    scheme: Type.Optional(
                                                      Type.Union([
                                                        Type.Literal('HTTP'),
                                                        Type.Literal('HTTPS'),
                                                      ]),
                                                    ),
                                                  }),
                                                  initialDelaySeconds: Type.Optional(Type.Number()),
                                                  periodSeconds: Type.Optional(Type.Number()),
                                                  successThreshold: Type.Optional(Type.Number()),
                                                  timeoutSeconds: Type.Optional(Type.Number()),
                                                },
                                                {
                                                  description:
                                                    'A Kubernetes-style HTTP liveness probe.',
                                                },
                                              ),
                                            ),
                                            replicas: Type.Optional(
                                              Type.Record(Type.String(), Type.Number(), {
                                                description: 'Instance counts by region.',
                                              }),
                                            ),
                                            resources: Type.Optional(
                                              Type.Object({
                                                requests: Type.Object({
                                                  memory: Type.Union([
                                                    Type.Literal('1Gi'),
                                                    Type.Literal('2Gi'),
                                                    Type.Literal('4Gi'),
                                                    Type.Literal('8Gi'),
                                                  ]),
                                                }),
                                              }),
                                            ),
                                            root: Type.Optional(Type.String()),
                                            terminationGracePeriodSeconds: Type.Optional(
                                              Type.Number(),
                                            ),
                                            buildTarget: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.',
                                              }),
                                            ),
                                            name: Type.String(),
                                          },
                                          {
                                            description:
                                              'Set when this build produces the named daemon.',
                                          },
                                        ),
                                      ),
                                      debug: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                      devCommand: Type.Optional(Type.String()),
                                      excludeFiles: Type.Optional(
                                        Type.Union([Type.String(), Type.Array(Type.String())]),
                                      ),
                                      framework: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      functions: Type.Optional(
                                        Type.Record(
                                          Type.String(),
                                          Type.Object({
                                            affinity: Type.Optional(
                                              Type.Object({ mode: Type.Literal('strict') }),
                                            ),
                                            architecture: Type.Optional(
                                              Type.Union([
                                                Type.Literal('arm64'),
                                                Type.Literal('x86_64'),
                                              ]),
                                            ),
                                            excludeFiles: Type.Optional(Type.String()),
                                            experimentalTriggers: Type.Optional(
                                              Type.Array(
                                                Type.Union([
                                                  Type.Object(
                                                    {
                                                      consumer: Type.String({
                                                        description:
                                                          'Name of the consumer group for this trigger (REQUIRED)',
                                                      }),
                                                      initialDelaySeconds: Type.Optional(
                                                        Type.Number({
                                                          description:
                                                            "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                        }),
                                                      ),
                                                      maxConcurrency: Type.Optional(
                                                        Type.Number({
                                                          description:
                                                            "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                        }),
                                                      ),
                                                      maxDeliveries: Type.Optional(
                                                        Type.Number({
                                                          description:
                                                            "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                        }),
                                                      ),
                                                      retryAfterSeconds: Type.Optional(
                                                        Type.Number({
                                                          description:
                                                            "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                        }),
                                                      ),
                                                      topic: Type.String({
                                                        description:
                                                          'Name of the queue topic to consume from (REQUIRED)',
                                                      }),
                                                      type: Type.Literal('queue/v1beta', {
                                                        description:
                                                          'Event type - must be "queue/v1beta" (REQUIRED)',
                                                      }),
                                                    },
                                                    {
                                                      description:
                                                        'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                                    },
                                                  ),
                                                  Type.Object(
                                                    {
                                                      initialDelaySeconds: Type.Optional(
                                                        Type.Number({
                                                          description:
                                                            "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                        }),
                                                      ),
                                                      maxConcurrency: Type.Optional(
                                                        Type.Number({
                                                          description:
                                                            "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                        }),
                                                      ),
                                                      maxDeliveries: Type.Optional(
                                                        Type.Number({
                                                          description:
                                                            "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                        }),
                                                      ),
                                                      retryAfterSeconds: Type.Optional(
                                                        Type.Number({
                                                          description:
                                                            "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                        }),
                                                      ),
                                                      topic: Type.String({
                                                        description:
                                                          'Name of the queue topic to consume from (REQUIRED)',
                                                      }),
                                                      type: Type.Literal('queue/v2beta', {
                                                        description:
                                                          'Event type - must be "queue/v2beta" (REQUIRED)',
                                                      }),
                                                    },
                                                    {
                                                      description:
                                                        'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                                    },
                                                  ),
                                                  Type.Object({
                                                    type: Type.Literal('schedule/v1beta', {
                                                      description:
                                                        'Event type - must be "schedule/v1beta" (REQUIRED)',
                                                    }),
                                                  }),
                                                ]),
                                              ),
                                            ),
                                            functionFailoverRegions: Type.Optional(
                                              Type.Array(Type.String()),
                                            ),
                                            includeFiles: Type.Optional(Type.String()),
                                            installCommand: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                              }),
                                            ),
                                            maxConcurrency: Type.Optional(Type.Number()),
                                            maxDuration: Type.Optional(
                                              Type.Union([Type.Number(), Type.Literal('max')]),
                                            ),
                                            memory: Type.Optional(Type.Number()),
                                            perimeter: Type.Optional(Type.String()),
                                            regions: Type.Optional(Type.Array(Type.String())),
                                            runtime: Type.Optional(Type.String()),
                                            supportsCancellation: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                          }),
                                        ),
                                      ),
                                      helpers: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                      import: Type.Optional(
                                        Type.Record(Type.String(), Type.String()),
                                      ),
                                      includeFiles: Type.Optional(
                                        Type.Union([Type.String(), Type.Array(Type.String())]),
                                      ),
                                      installCommand: Type.Optional(Type.String()),
                                      ldsflags: Type.Optional(Type.String()),
                                      maxLambdaSize: Type.Optional(Type.String()),
                                      middleware: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                      middlewareMatcher: Type.Optional(
                                        Type.Union([
                                          Type.String(),
                                          Type.Array(Type.String(), {
                                            description:
                                              'Matcher supplied outside of the middleware source module.',
                                          }),
                                        ]),
                                      ),
                                      middlewareRuntime: Type.Optional(
                                        Type.Literal('nodejs', {
                                          description:
                                            'Enforced runtime for explicitly configured Routing Middleware.',
                                        }),
                                      ),
                                      nodeVersion: Type.Optional(Type.String()),
                                      outputDirectory: Type.Optional(Type.String()),
                                      projectSettings: Type.Optional(
                                        Type.Object({
                                          autoExposeSystemEnvs: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          buildCommand: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          commandForIgnoringBuildStep: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          createdAt: Type.Optional(Type.Number()),
                                          devCommand: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          directoryListing: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          framework: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          gitForkProtection: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          installCommand: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          monorepoManager: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          nodeVersion: Type.Optional(Type.String()),
                                          outputDirectory: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          rootDirectory: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          sourceFilesOutsideRootDirectory: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          vercelFlags: Type.Optional(
                                            Type.Object({
                                              enabledAt: Type.Optional(Type.Number()),
                                            }),
                                          ),
                                        }),
                                      ),
                                      rust: Type.Optional(Type.String()),
                                      schedulesEntrypoint: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                                          description:
                                            "Set when this build serves a JavaScript or TypeScript schedule: the entrypoint's default export runs each firing, and its `export const config` sets the schedule.",
                                        }),
                                      ),
                                      schedulesModule: Type.Optional(
                                        Type.Object(
                                          { module: Type.String() },
                                          {
                                            description:
                                              "Set when this build serves a Python schedule's module: the `@schedule` handlers that importing `module` registers.",
                                          },
                                        ),
                                      ),
                                      serviceName: Type.Optional(
                                        Type.String({
                                          description:
                                            'Owning service name; scopes per-function config such as the v2beta consumer.',
                                        }),
                                      ),
                                      zeroConfig: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                    }),
                                  ),
                                  src: Type.Optional(Type.String()),
                                  use: Type.String(),
                                }),
                                entrypoint: Type.Optional(Type.String()),
                                env: Type.Optional(
                                  Type.Record(
                                    Type.String(),
                                    Type.Object({
                                      service: Type.String(),
                                      type: Type.Literal('service-ref'),
                                    }),
                                  ),
                                ),
                                framework: Type.Optional(Type.String()),
                                group: Type.Optional(Type.String()),
                                handlerFunction: Type.Optional(Type.String()),
                                installCommand: Type.Optional(Type.String()),
                                name: Type.String(),
                                preDeployCommand: Type.Optional(Type.String()),
                                routePrefix: Type.Optional(Type.String()),
                                routePrefixSource: Type.Optional(
                                  Type.Union([
                                    Type.Literal('configured'),
                                    Type.Literal('generated'),
                                  ]),
                                ),
                                runtime: Type.Optional(Type.String()),
                                schedule: Type.Optional(
                                  Type.Union([Type.String(), Type.Array(Type.String())]),
                                ),
                                schema: Type.Literal('experimentalServices'),
                                subdomain: Type.Optional(Type.String()),
                                topics: Type.Optional(
                                  Type.Union([
                                    Type.Array(Type.String()),
                                    Type.Array(
                                      Type.Object({
                                        initialDelaySeconds: Type.Optional(Type.Number()),
                                        retryAfterSeconds: Type.Optional(Type.Number()),
                                        topic: Type.String(),
                                      }),
                                    ),
                                  ]),
                                ),
                                trigger: Type.Optional(
                                  Type.Union([
                                    Type.Literal('queue'),
                                    Type.Literal('schedule'),
                                    Type.Literal('workflow'),
                                  ]),
                                ),
                                type: Type.Union([
                                  Type.Literal('cron'),
                                  Type.Literal('job'),
                                  Type.Literal('web'),
                                  Type.Literal('worker'),
                                ]),
                                workspace: Type.String(),
                              },
                              {
                                description:
                                  'Services detected during build from vercel.json experimentalServices or auto-detected from project structure. Used to inject service URLs as environment variables at runtime.',
                              },
                            ),
                            Type.Object(
                              {
                                bindings: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        env: Type.String({
                                          description:
                                            'Environment variable name that will store the generated value',
                                        }),
                                        format: Type.Literal('url', {
                                          description: 'Generated value shape, must be `"url"`.',
                                        }),
                                        service: Type.String({
                                          description: 'Target service name from `services`.',
                                        }),
                                        type: Type.Optional(
                                          Type.Literal('service', {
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
                                buildCommand: Type.Optional(Type.String()),
                                builder: Type.Object(
                                  {
                                    config: Type.Optional(
                                      Type.Object({
                                        buildCommand: Type.Optional(Type.String()),
                                        buildpack: Type.Optional(
                                          Type.String({
                                            description: 'Buildpack runtime slug (e.g. "ruby").',
                                          }),
                                        ),
                                        bundle: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        bunVersion: Type.Optional(Type.String()),
                                        daemon: Type.Optional(
                                          Type.Object(
                                            {
                                              bindings: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      env: Type.String({
                                                        description:
                                                          'Environment variable name that will store the generated value',
                                                      }),
                                                      format: Type.Literal('url', {
                                                        description:
                                                          'Generated value shape, must be `"url"`.',
                                                      }),
                                                      service: Type.String({
                                                        description:
                                                          'Target service name from `services`.',
                                                      }),
                                                      type: Type.Optional(
                                                        Type.Literal('service', {
                                                          description:
                                                            'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                                                        }),
                                                      ),
                                                    },
                                                    {
                                                      description:
                                                        'Bindings to services in the same deployment.',
                                                    },
                                                  ),
                                                  {
                                                    description:
                                                      'Bindings to services in the same deployment.',
                                                  },
                                                ),
                                              ),
                                              command: Type.Optional(Type.Array(Type.String())),
                                              entrypoint: Type.Optional(Type.String()),
                                              image: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Prebuilt Vercel Container Registry image to run instead of building one.',
                                                }),
                                              ),
                                              instances: Type.Optional(
                                                Type.Record(Type.String(), Type.Number(), {
                                                  description: 'Instance counts by region.',
                                                }),
                                              ),
                                              livenessProbe: Type.Optional(
                                                Type.Object(
                                                  {
                                                    failureThreshold: Type.Optional(Type.Number()),
                                                    httpGet: Type.Object({
                                                      host: Type.Optional(Type.String()),
                                                      httpHeaders: Type.Optional(
                                                        Type.Array(
                                                          Type.Object({
                                                            name: Type.String(),
                                                            value: Type.String(),
                                                          }),
                                                        ),
                                                      ),
                                                      path: Type.Optional(Type.String()),
                                                      port: Type.Number(),
                                                      scheme: Type.Optional(
                                                        Type.Union([
                                                          Type.Literal('HTTP'),
                                                          Type.Literal('HTTPS'),
                                                        ]),
                                                      ),
                                                    }),
                                                    initialDelaySeconds: Type.Optional(
                                                      Type.Number(),
                                                    ),
                                                    periodSeconds: Type.Optional(Type.Number()),
                                                    successThreshold: Type.Optional(Type.Number()),
                                                    timeoutSeconds: Type.Optional(Type.Number()),
                                                  },
                                                  {
                                                    description:
                                                      'A Kubernetes-style HTTP liveness probe.',
                                                  },
                                                ),
                                              ),
                                              replicas: Type.Optional(
                                                Type.Record(Type.String(), Type.Number(), {
                                                  description: 'Instance counts by region.',
                                                }),
                                              ),
                                              resources: Type.Optional(
                                                Type.Object({
                                                  requests: Type.Object({
                                                    memory: Type.Union([
                                                      Type.Literal('1Gi'),
                                                      Type.Literal('2Gi'),
                                                      Type.Literal('4Gi'),
                                                      Type.Literal('8Gi'),
                                                    ]),
                                                  }),
                                                }),
                                              ),
                                              root: Type.Optional(Type.String()),
                                              terminationGracePeriodSeconds: Type.Optional(
                                                Type.Number(),
                                              ),
                                              buildTarget: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.',
                                                }),
                                              ),
                                              name: Type.String(),
                                            },
                                            {
                                              description:
                                                'Set when this build produces the named daemon.',
                                            },
                                          ),
                                        ),
                                        debug: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        devCommand: Type.Optional(Type.String()),
                                        excludeFiles: Type.Optional(
                                          Type.Union([Type.String(), Type.Array(Type.String())]),
                                        ),
                                        framework: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                        functions: Type.Optional(
                                          Type.Record(
                                            Type.String(),
                                            Type.Object({
                                              affinity: Type.Optional(
                                                Type.Object({ mode: Type.Literal('strict') }),
                                              ),
                                              architecture: Type.Optional(
                                                Type.Union([
                                                  Type.Literal('arm64'),
                                                  Type.Literal('x86_64'),
                                                ]),
                                              ),
                                              excludeFiles: Type.Optional(Type.String()),
                                              experimentalTriggers: Type.Optional(
                                                Type.Array(
                                                  Type.Union([
                                                    Type.Object(
                                                      {
                                                        consumer: Type.String({
                                                          description:
                                                            'Name of the consumer group for this trigger (REQUIRED)',
                                                        }),
                                                        initialDelaySeconds: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        maxConcurrency: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        maxDeliveries: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        retryAfterSeconds: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        topic: Type.String({
                                                          description:
                                                            'Name of the queue topic to consume from (REQUIRED)',
                                                        }),
                                                        type: Type.Literal('queue/v1beta', {
                                                          description:
                                                            'Event type - must be "queue/v1beta" (REQUIRED)',
                                                        }),
                                                      },
                                                      {
                                                        description:
                                                          'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                                      },
                                                    ),
                                                    Type.Object(
                                                      {
                                                        initialDelaySeconds: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        maxConcurrency: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        maxDeliveries: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        retryAfterSeconds: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        topic: Type.String({
                                                          description:
                                                            'Name of the queue topic to consume from (REQUIRED)',
                                                        }),
                                                        type: Type.Literal('queue/v2beta', {
                                                          description:
                                                            'Event type - must be "queue/v2beta" (REQUIRED)',
                                                        }),
                                                      },
                                                      {
                                                        description:
                                                          'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                                      },
                                                    ),
                                                    Type.Object({
                                                      type: Type.Literal('schedule/v1beta', {
                                                        description:
                                                          'Event type - must be "schedule/v1beta" (REQUIRED)',
                                                      }),
                                                    }),
                                                  ]),
                                                ),
                                              ),
                                              functionFailoverRegions: Type.Optional(
                                                Type.Array(Type.String()),
                                              ),
                                              includeFiles: Type.Optional(Type.String()),
                                              installCommand: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                                }),
                                              ),
                                              maxConcurrency: Type.Optional(Type.Number()),
                                              maxDuration: Type.Optional(
                                                Type.Union([Type.Number(), Type.Literal('max')]),
                                              ),
                                              memory: Type.Optional(Type.Number()),
                                              perimeter: Type.Optional(Type.String()),
                                              regions: Type.Optional(Type.Array(Type.String())),
                                              runtime: Type.Optional(Type.String()),
                                              supportsCancellation: Type.Optional(
                                                Type.Union([
                                                  Type.Literal(false),
                                                  Type.Literal(true),
                                                ]),
                                              ),
                                            }),
                                          ),
                                        ),
                                        helpers: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        import: Type.Optional(
                                          Type.Record(Type.String(), Type.String()),
                                        ),
                                        includeFiles: Type.Optional(
                                          Type.Union([Type.String(), Type.Array(Type.String())]),
                                        ),
                                        installCommand: Type.Optional(Type.String()),
                                        ldsflags: Type.Optional(Type.String()),
                                        maxLambdaSize: Type.Optional(Type.String()),
                                        middleware: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        middlewareMatcher: Type.Optional(
                                          Type.Union([
                                            Type.String(),
                                            Type.Array(Type.String(), {
                                              description:
                                                'Matcher supplied outside of the middleware source module.',
                                            }),
                                          ]),
                                        ),
                                        middlewareRuntime: Type.Optional(
                                          Type.Literal('nodejs', {
                                            description:
                                              'Enforced runtime for explicitly configured Routing Middleware.',
                                          }),
                                        ),
                                        nodeVersion: Type.Optional(Type.String()),
                                        outputDirectory: Type.Optional(Type.String()),
                                        projectSettings: Type.Optional(
                                          Type.Object({
                                            autoExposeSystemEnvs: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                            buildCommand: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            commandForIgnoringBuildStep: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            createdAt: Type.Optional(Type.Number()),
                                            devCommand: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            directoryListing: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                            framework: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            gitForkProtection: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                            installCommand: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            monorepoManager: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            nodeVersion: Type.Optional(Type.String()),
                                            outputDirectory: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            rootDirectory: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            sourceFilesOutsideRootDirectory: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                            vercelFlags: Type.Optional(
                                              Type.Object({
                                                enabledAt: Type.Optional(Type.Number()),
                                              }),
                                            ),
                                          }),
                                        ),
                                        rust: Type.Optional(Type.String()),
                                        schedulesEntrypoint: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                                            description:
                                              "Set when this build serves a JavaScript or TypeScript schedule: the entrypoint's default export runs each firing, and its `export const config` sets the schedule.",
                                          }),
                                        ),
                                        schedulesModule: Type.Optional(
                                          Type.Object(
                                            { module: Type.String() },
                                            {
                                              description:
                                                "Set when this build serves a Python schedule's module: the `@schedule` handlers that importing `module` registers.",
                                            },
                                          ),
                                        ),
                                        serviceName: Type.Optional(
                                          Type.String({
                                            description:
                                              'Owning service name; scopes per-function config such as the v2beta consumer.',
                                          }),
                                        ),
                                        zeroConfig: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                      }),
                                    ),
                                    src: Type.Optional(Type.String()),
                                    use: Type.String(),
                                  },
                                  { description: 'Builder selected by the resolver.' },
                                ),
                                cleanUrls: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                command: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'Command override for `runtime: "container"` services.',
                                  }),
                                ),
                                devCommand: Type.Optional(Type.String()),
                                entrypoint: Type.Optional(
                                  Type.String({
                                    description:
                                      'Resolved entrypoint, relative to the service root.',
                                  }),
                                ),
                                framework: Type.Optional(Type.String()),
                                functions: Type.Optional(
                                  Type.Record(
                                    Type.String(),
                                    Type.Object(
                                      {
                                        affinity: Type.Optional(
                                          Type.Object({ mode: Type.Literal('strict') }),
                                        ),
                                        architecture: Type.Optional(
                                          Type.Union([
                                            Type.Literal('arm64'),
                                            Type.Literal('x86_64'),
                                          ]),
                                        ),
                                        excludeFiles: Type.Optional(Type.String()),
                                        experimentalTriggers: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object(
                                                {
                                                  consumer: Type.String({
                                                    description:
                                                      'Name of the consumer group for this trigger (REQUIRED)',
                                                  }),
                                                  initialDelaySeconds: Type.Optional(
                                                    Type.Number({
                                                      description:
                                                        "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                    }),
                                                  ),
                                                  maxConcurrency: Type.Optional(
                                                    Type.Number({
                                                      description:
                                                        "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                    }),
                                                  ),
                                                  maxDeliveries: Type.Optional(
                                                    Type.Number({
                                                      description:
                                                        "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                    }),
                                                  ),
                                                  retryAfterSeconds: Type.Optional(
                                                    Type.Number({
                                                      description:
                                                        "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                    }),
                                                  ),
                                                  topic: Type.String({
                                                    description:
                                                      'Name of the queue topic to consume from (REQUIRED)',
                                                  }),
                                                  type: Type.Literal('queue/v1beta', {
                                                    description:
                                                      'Event type - must be "queue/v1beta" (REQUIRED)',
                                                  }),
                                                },
                                                {
                                                  description:
                                                    'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                                },
                                              ),
                                              Type.Object(
                                                {
                                                  initialDelaySeconds: Type.Optional(
                                                    Type.Number({
                                                      description:
                                                        "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                    }),
                                                  ),
                                                  maxConcurrency: Type.Optional(
                                                    Type.Number({
                                                      description:
                                                        "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                    }),
                                                  ),
                                                  maxDeliveries: Type.Optional(
                                                    Type.Number({
                                                      description:
                                                        "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                    }),
                                                  ),
                                                  retryAfterSeconds: Type.Optional(
                                                    Type.Number({
                                                      description:
                                                        "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                    }),
                                                  ),
                                                  topic: Type.String({
                                                    description:
                                                      'Name of the queue topic to consume from (REQUIRED)',
                                                  }),
                                                  type: Type.Literal('queue/v2beta', {
                                                    description:
                                                      'Event type - must be "queue/v2beta" (REQUIRED)',
                                                  }),
                                                },
                                                {
                                                  description:
                                                    'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                                },
                                              ),
                                              Type.Object({
                                                type: Type.Literal('schedule/v1beta', {
                                                  description:
                                                    'Event type - must be "schedule/v1beta" (REQUIRED)',
                                                }),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        functionFailoverRegions: Type.Optional(
                                          Type.Array(Type.String()),
                                        ),
                                        includeFiles: Type.Optional(Type.String()),
                                        installCommand: Type.Optional(
                                          Type.String({
                                            description:
                                              'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                          }),
                                        ),
                                        maxConcurrency: Type.Optional(Type.Number()),
                                        maxDuration: Type.Optional(
                                          Type.Union([Type.Number(), Type.Literal('max')]),
                                        ),
                                        memory: Type.Optional(Type.Number()),
                                        perimeter: Type.Optional(Type.String()),
                                        regions: Type.Optional(Type.Array(Type.String())),
                                        runtime: Type.Optional(Type.String()),
                                        supportsCancellation: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                      },
                                      {
                                        description:
                                          'Function configuration scoped to this service.',
                                      },
                                    ),
                                    {
                                      description: 'Function configuration scoped to this service.',
                                    },
                                  ),
                                ),
                                headers: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      has: Type.Optional(
                                        Type.Array(
                                          Type.Union([
                                            Type.Object({
                                              type: Type.Literal('host'),
                                              value: Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(
                                                    Type.Union([Type.String(), Type.Number()]),
                                                  ),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  lt: Type.Optional(Type.Number()),
                                                  lte: Type.Optional(Type.Number()),
                                                  neq: Type.Optional(Type.String()),
                                                  ninc: Type.Optional(Type.Array(Type.String())),
                                                  pre: Type.Optional(Type.String()),
                                                  re: Type.Optional(Type.String()),
                                                  suf: Type.Optional(Type.String()),
                                                }),
                                              ]),
                                            }),
                                            Type.Object({
                                              key: Type.String(),
                                              type: Type.Union([
                                                Type.Literal('cookie'),
                                                Type.Literal('header'),
                                                Type.Literal('query'),
                                              ]),
                                              value: Type.Optional(
                                                Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              ),
                                            }),
                                          ]),
                                        ),
                                      ),
                                      headers: Type.Array(
                                        Type.Object({ key: Type.String(), value: Type.String() }),
                                      ),
                                      missing: Type.Optional(
                                        Type.Array(
                                          Type.Union([
                                            Type.Object({
                                              type: Type.Literal('host'),
                                              value: Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(
                                                    Type.Union([Type.String(), Type.Number()]),
                                                  ),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  lt: Type.Optional(Type.Number()),
                                                  lte: Type.Optional(Type.Number()),
                                                  neq: Type.Optional(Type.String()),
                                                  ninc: Type.Optional(Type.Array(Type.String())),
                                                  pre: Type.Optional(Type.String()),
                                                  re: Type.Optional(Type.String()),
                                                  suf: Type.Optional(Type.String()),
                                                }),
                                              ]),
                                            }),
                                            Type.Object({
                                              key: Type.String(),
                                              type: Type.Union([
                                                Type.Literal('cookie'),
                                                Type.Literal('header'),
                                                Type.Literal('query'),
                                              ]),
                                              value: Type.Optional(
                                                Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              ),
                                            }),
                                          ]),
                                        ),
                                      ),
                                      source: Type.String(),
                                    }),
                                  ),
                                ),
                                ignoreCommand: Type.Optional(Type.String()),
                                image: Type.Optional(
                                  Type.String({
                                    description:
                                      'Prebuilt image the service runs instead of building one.',
                                  }),
                                ),
                                installCommand: Type.Optional(Type.String()),
                                name: Type.String(),
                                outputDirectory: Type.Optional(Type.String()),
                                proxy: Type.Optional(
                                  Type.Object(
                                    {
                                      entrypoint: Type.String({
                                        description:
                                          "A `.js` or `.ts` file path, or a Python `module:attr` entrypoint. Relative to the project root for the top-level `proxy`, and to the service's `root` for a service's `proxy`.",
                                      }),
                                      matcher: Type.Optional(
                                        Type.Union([
                                          Type.String(),
                                          Type.Array(Type.String(), {
                                            description:
                                              'Path matcher or matchers that select requests for the proxy.',
                                          }),
                                        ]),
                                      ),
                                    },
                                    { description: 'Routing Middleware for this service.' },
                                  ),
                                ),
                                redirects: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      destination: Type.String(),
                                      env: Type.Optional(Type.Array(Type.String())),
                                      has: Type.Optional(
                                        Type.Array(
                                          Type.Union([
                                            Type.Object({
                                              type: Type.Literal('host'),
                                              value: Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(
                                                    Type.Union([Type.String(), Type.Number()]),
                                                  ),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  lt: Type.Optional(Type.Number()),
                                                  lte: Type.Optional(Type.Number()),
                                                  neq: Type.Optional(Type.String()),
                                                  ninc: Type.Optional(Type.Array(Type.String())),
                                                  pre: Type.Optional(Type.String()),
                                                  re: Type.Optional(Type.String()),
                                                  suf: Type.Optional(Type.String()),
                                                }),
                                              ]),
                                            }),
                                            Type.Object({
                                              key: Type.String(),
                                              type: Type.Union([
                                                Type.Literal('cookie'),
                                                Type.Literal('header'),
                                                Type.Literal('query'),
                                              ]),
                                              value: Type.Optional(
                                                Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              ),
                                            }),
                                          ]),
                                        ),
                                      ),
                                      missing: Type.Optional(
                                        Type.Array(
                                          Type.Union([
                                            Type.Object({
                                              type: Type.Literal('host'),
                                              value: Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(
                                                    Type.Union([Type.String(), Type.Number()]),
                                                  ),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  lt: Type.Optional(Type.Number()),
                                                  lte: Type.Optional(Type.Number()),
                                                  neq: Type.Optional(Type.String()),
                                                  ninc: Type.Optional(Type.Array(Type.String())),
                                                  pre: Type.Optional(Type.String()),
                                                  re: Type.Optional(Type.String()),
                                                  suf: Type.Optional(Type.String()),
                                                }),
                                              ]),
                                            }),
                                            Type.Object({
                                              key: Type.String(),
                                              type: Type.Union([
                                                Type.Literal('cookie'),
                                                Type.Literal('header'),
                                                Type.Literal('query'),
                                              ]),
                                              value: Type.Optional(
                                                Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              ),
                                            }),
                                          ]),
                                        ),
                                      ),
                                      permanent: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                      source: Type.String(),
                                      statusCode: Type.Optional(Type.Number()),
                                    }),
                                  ),
                                ),
                                rewrites: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      destination: Type.Union([
                                        Type.String(),
                                        Type.Object({
                                          path: Type.Optional(
                                            Type.String({
                                              description:
                                                'Routing-only path used to select a route inside the target service.',
                                            }),
                                          ),
                                          service: Type.String(),
                                          type: Type.Optional(
                                            Type.Literal('service', {
                                              description:
                                                'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                                            }),
                                          ),
                                        }),
                                      ]),
                                      env: Type.Optional(Type.Array(Type.String())),
                                      has: Type.Optional(
                                        Type.Array(
                                          Type.Union([
                                            Type.Object({
                                              type: Type.Literal('host'),
                                              value: Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(
                                                    Type.Union([Type.String(), Type.Number()]),
                                                  ),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  lt: Type.Optional(Type.Number()),
                                                  lte: Type.Optional(Type.Number()),
                                                  neq: Type.Optional(Type.String()),
                                                  ninc: Type.Optional(Type.Array(Type.String())),
                                                  pre: Type.Optional(Type.String()),
                                                  re: Type.Optional(Type.String()),
                                                  suf: Type.Optional(Type.String()),
                                                }),
                                              ]),
                                            }),
                                            Type.Object({
                                              key: Type.String(),
                                              type: Type.Union([
                                                Type.Literal('cookie'),
                                                Type.Literal('header'),
                                                Type.Literal('query'),
                                              ]),
                                              value: Type.Optional(
                                                Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              ),
                                            }),
                                          ]),
                                        ),
                                      ),
                                      missing: Type.Optional(
                                        Type.Array(
                                          Type.Union([
                                            Type.Object({
                                              type: Type.Literal('host'),
                                              value: Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(
                                                    Type.Union([Type.String(), Type.Number()]),
                                                  ),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  lt: Type.Optional(Type.Number()),
                                                  lte: Type.Optional(Type.Number()),
                                                  neq: Type.Optional(Type.String()),
                                                  ninc: Type.Optional(Type.Array(Type.String())),
                                                  pre: Type.Optional(Type.String()),
                                                  re: Type.Optional(Type.String()),
                                                  suf: Type.Optional(Type.String()),
                                                }),
                                              ]),
                                            }),
                                            Type.Object({
                                              key: Type.String(),
                                              type: Type.Union([
                                                Type.Literal('cookie'),
                                                Type.Literal('header'),
                                                Type.Literal('query'),
                                              ]),
                                              value: Type.Optional(
                                                Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              ),
                                            }),
                                          ]),
                                        ),
                                      ),
                                      respectOriginCacheControl: Type.Optional(
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                      ),
                                      source: Type.String(),
                                      statusCode: Type.Optional(Type.Number()),
                                      transforms: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            args: Type.String(),
                                            env: Type.Optional(Type.Array(Type.String())),
                                            fallback: Type.Optional(
                                              Type.Union(
                                                [Type.Literal(false), Type.Literal(true)],
                                                {
                                                  description:
                                                    'Keep an earlier request.path value. Builders use this for fallback routes.',
                                                },
                                              ),
                                            ),
                                            op: Type.Literal('set'),
                                            type: Type.Literal('request.path'),
                                          }),
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                root: Type.String({
                                  description:
                                    'Path to the service root, relative to the project root.',
                                }),
                                routes: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Object({
                                        caseSensitive: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        check: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        continue: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        dest: Type.Optional(Type.String()),
                                        destination: Type.Optional(
                                          Type.Union([
                                            Type.String(),
                                            Type.Object({
                                              path: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Routing-only path used to select a route inside the target service.',
                                                }),
                                              ),
                                              service: Type.String(),
                                              type: Type.Optional(
                                                Type.Literal('service', {
                                                  description:
                                                    'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                                                }),
                                              ),
                                            }),
                                          ]),
                                        ),
                                        env: Type.Optional(Type.Array(Type.String())),
                                        has: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                type: Type.Literal('host'),
                                                value: Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              }),
                                              Type.Object({
                                                key: Type.String(),
                                                type: Type.Union([
                                                  Type.Literal('cookie'),
                                                  Type.Literal('header'),
                                                  Type.Literal('query'),
                                                ]),
                                                value: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                ),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        headers: Type.Optional(
                                          Type.Record(Type.String(), Type.String()),
                                        ),
                                        important: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        locale: Type.Optional(
                                          Type.Object({
                                            cookie: Type.Optional(Type.String()),
                                            redirect: Type.Optional(
                                              Type.Record(Type.String(), Type.String()),
                                            ),
                                          }),
                                        ),
                                        methods: Type.Optional(Type.Array(Type.String())),
                                        middleware: Type.Optional(
                                          Type.Number({
                                            description:
                                              'A middleware index in the `middleware` key under the build result',
                                          }),
                                        ),
                                        middlewarePath: Type.Optional(
                                          Type.String({
                                            description:
                                              'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                          }),
                                        ),
                                        middlewareRawSrc: Type.Optional(
                                          Type.Array(Type.String(), {
                                            description: 'The original middleware matchers.',
                                          }),
                                        ),
                                        missing: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                type: Type.Literal('host'),
                                                value: Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              }),
                                              Type.Object({
                                                key: Type.String(),
                                                type: Type.Union([
                                                  Type.Literal('cookie'),
                                                  Type.Literal('header'),
                                                  Type.Literal('query'),
                                                ]),
                                                value: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                ),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        mitigate: Type.Optional(
                                          Type.Object({
                                            action: Type.Union([
                                              Type.Literal('challenge'),
                                              Type.Literal('deny'),
                                            ]),
                                          }),
                                        ),
                                        override: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        respectOriginCacheControl: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        source: Type.Optional(
                                          Type.String({
                                            description:
                                              "Aliases for `src`, `dest`, and `status`. These provide consistency with the `rewrites`, `redirects`, and `headers` fields which use `source`, `destination`, and `statusCode`. During normalization, the string forms are converted to their canonical forms (`src`, `dest`, `status`) and stripped from the route object. `destination` may also be a service-targeted object, in which case routing is delegated into the named service's internal route table and the object is preserved as-is (not folded into `dest`).",
                                          }),
                                        ),
                                        src: Type.String(),
                                        status: Type.Optional(Type.Number()),
                                        statusCode: Type.Optional(Type.Number()),
                                        transforms: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                args: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Array(Type.String()),
                                                  ]),
                                                ),
                                                env: Type.Optional(Type.Array(Type.String())),
                                                op: Type.Union([
                                                  Type.Literal('append'),
                                                  Type.Literal('delete'),
                                                  Type.Literal('set'),
                                                ]),
                                                target: Type.Object({
                                                  key: Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                }),
                                                type: Type.Union([
                                                  Type.Literal('request.headers'),
                                                  Type.Literal('request.query'),
                                                  Type.Literal('response.headers'),
                                                ]),
                                              }),
                                              Type.Object({
                                                args: Type.String(),
                                                env: Type.Optional(Type.Array(Type.String())),
                                                fallback: Type.Optional(
                                                  Type.Union(
                                                    [Type.Literal(false), Type.Literal(true)],
                                                    {
                                                      description:
                                                        'Keep an earlier request.path value. Builders use this for fallback routes.',
                                                    },
                                                  ),
                                                ),
                                                op: Type.Literal('set'),
                                                type: Type.Literal('request.path'),
                                              }),
                                            ]),
                                          ),
                                        ),
                                      }),
                                      Type.Object({
                                        dest: Type.Optional(Type.String()),
                                        handle: Type.Union([
                                          Type.Literal('error'),
                                          Type.Literal('filesystem'),
                                          Type.Literal('hit'),
                                          Type.Literal('miss'),
                                          Type.Literal('resource'),
                                          Type.Literal('rewrite'),
                                        ]),
                                        src: Type.Optional(Type.String()),
                                        status: Type.Optional(Type.Number()),
                                      }),
                                    ]),
                                  ),
                                ),
                                runtime: Type.Optional(Type.String()),
                                schema: Type.Literal('experimentalServicesV2'),
                                trailingSlash: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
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
                      softDeletedByRetention: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'flag to indicate if the deployment was deleted by retention policy',
                          examples: ['true'],
                        }),
                      ),
                      source: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('api-trigger-git-deploy'),
                            Type.Literal('cli'),
                            Type.Literal('clone/repo'),
                            Type.Literal('drop'),
                            Type.Literal('git'),
                            Type.Literal('git-deploy-hook'),
                            Type.Literal('import'),
                            Type.Literal('import/repo'),
                            Type.Literal('redeploy'),
                            Type.Literal('v0-web'),
                          ],
                          {
                            description:
                              'Where was the deployment created from. Best-effort guess for metrics only — not authoritative; do not gate behavior on it.',
                            examples: ['cli'],
                          },
                        ),
                      ),
                      status: Type.Union([
                        Type.Literal('BLOCKED'),
                        Type.Literal('BUILDING'),
                        Type.Literal('CANCELED'),
                        Type.Literal('ERROR'),
                        Type.Literal('INITIALIZING'),
                        Type.Literal('QUEUED'),
                        Type.Literal('READY'),
                      ]),
                      target: Type.Optional(
                        Type.Union([
                          Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                            description:
                              'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
                            examples: [null],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      team: Type.Optional(
                        Type.Object(
                          {
                            avatar: Type.Optional(Type.String()),
                            id: Type.String(),
                            name: Type.String(),
                            slug: Type.String(),
                          },
                          { description: 'The team that owns the deployment if any' },
                        ),
                      ),
                      ttyBuildLogs: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      type: Type.Literal('LAMBDAS'),
                      undeletedAt: Type.Optional(
                        Type.Number({
                          description:
                            'A number containing the date when the deployment was undeleted at milliseconds',
                          examples: [1540257589405],
                        }),
                      ),
                      url: Type.String({
                        description: 'A string with the unique URL of the deployment',
                        examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                      }),
                      userAliases: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'An array of domains that were provided by the user when creating the Deployment.',
                          examples: [['sub1.example.com', 'sub2.example.com']],
                        }),
                      ),
                      userConfiguredDeploymentId: Type.Optional(
                        Type.String({
                          description:
                            "Since January 2025 User-configured deployment ID for skew protection with pre-built deployments. This is set when users configure a custom deploymentId in their next.config.js file. This allows Next.js to use skew protection even when deployments are pre-built outside of Vercel's build system.",
                          examples: ['abc123'],
                        }),
                      ),
                      version: Type.Literal(2, {
                        description: 'The platform version that was used to create the deployment.',
                        examples: [2],
                      }),
                    }),
                    Type.Object(
                      {
                        alias: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                            examples: [[]],
                          }),
                        ),
                        aliasAssigned: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'A boolean that will be true when the aliases from the alias property were assigned successfully',
                          examples: [true],
                        }),
                        aliasError: Type.Optional(
                          Type.Union([
                            Type.Object(
                              { code: Type.String(), message: Type.String() },
                              {
                                description:
                                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                                examples: [null],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        aliasWarning: Type.Optional(
                          Type.Union([
                            Type.Object({
                              action: Type.Optional(Type.String()),
                              code: Type.String(),
                              link: Type.Optional(Type.String()),
                              message: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        autoAssignCustomDomains: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description: 'applies to custom domains only, defaults to `true`',
                          }),
                        ),
                        automaticAliases: Type.Optional(Type.Array(Type.String())),
                        bootedAt: Type.Number(),
                        buildContainerFinishedAt: Type.Optional(
                          Type.Number({
                            description:
                              'Since April 2025 it necessary for On-Demand Concurrency Minutes calculation',
                          }),
                        ),
                        buildErrorAt: Type.Optional(Type.Number()),
                        buildingAt: Type.Number(),
                        buildSkipped: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        canceledAt: Type.Optional(Type.Number()),
                        checksConclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('skipped'),
                            Type.Literal('succeeded'),
                          ]),
                        ),
                        checksState: Type.Optional(
                          Type.Union([
                            Type.Literal('completed'),
                            Type.Literal('registered'),
                            Type.Literal('running'),
                          ]),
                        ),
                        createdAt: Type.Number({
                          description:
                            'A number containing the date when the deployment was created in milliseconds',
                          examples: [1540257589405],
                        }),
                        creator: Type.Object(
                          {
                            avatar: Type.Optional(
                              Type.String({
                                description: 'The avatar of the user that created the deployment',
                              }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('app'),
                                  Type.Literal('integration'),
                                  Type.Literal('project'),
                                  Type.Literal('system'),
                                  Type.Literal('user'),
                                ],
                                { description: 'Principal type of the deployment creator.' },
                              ),
                            ),
                            uid: Type.String({
                              description:
                                'Stable creator id across principal types (user id, app id, integration configuration id, or `system`).',
                              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                            }),
                            username: Type.Optional(
                              Type.String({
                                description: 'The username of the user that created the deployment',
                                examples: ['john-doe'],
                              }),
                            ),
                          },
                          { description: 'Information about the deployment creator' },
                        ),
                        customEnvironment: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                branchMatcher: Type.Optional(
                                  Type.Object(
                                    {
                                      pattern: Type.String({
                                        description: 'The pattern to match against branch names',
                                      }),
                                      type: Type.Union(
                                        [
                                          Type.Literal('endsWith'),
                                          Type.Literal('equals'),
                                          Type.Literal('startsWith'),
                                        ],
                                        { description: 'The type of matching to perform' },
                                      ),
                                    },
                                    {
                                      description:
                                        'Configuration for matching git branches to this environment',
                                    },
                                  ),
                                ),
                                createdAt: Type.Number({
                                  description: 'Timestamp when the environment was created',
                                }),
                                currentDeploymentAliases: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'List of aliases for the current deployment',
                                  }),
                                ),
                                description: Type.Optional(
                                  Type.String({
                                    description:
                                      "Optional description of the environment's purpose",
                                  }),
                                ),
                                domains: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        apexName: Type.String(),
                                        createdAt: Type.Optional(Type.Number()),
                                        customEnvironmentId: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                        gitBranch: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                        name: Type.String(),
                                        projectId: Type.String(),
                                        redirect: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                        redirectStatusCode: Type.Optional(
                                          Type.Union([
                                            Type.Union([
                                              Type.Literal(301),
                                              Type.Literal(302),
                                              Type.Literal(307),
                                              Type.Literal(308),
                                            ]),
                                            Type.Null(),
                                          ]),
                                        ),
                                        updatedAt: Type.Optional(Type.Number()),
                                        verification: Type.Optional(
                                          Type.Array(
                                            Type.Object(
                                              {
                                                domain: Type.String(),
                                                reason: Type.String(),
                                                type: Type.String(),
                                                value: Type.String(),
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
                                        verified: Type.Union(
                                          [Type.Literal(false), Type.Literal(true)],
                                          {
                                            description:
                                              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                                          },
                                        ),
                                      },
                                      {
                                        description:
                                          'List of domains associated with this environment',
                                      },
                                    ),
                                    {
                                      description:
                                        'List of domains associated with this environment',
                                    },
                                  ),
                                ),
                                id: Type.String({
                                  description:
                                    'Unique identifier for the custom environment (format: env_*)',
                                }),
                                slug: Type.String({
                                  description: 'URL-friendly name of the environment',
                                }),
                                type: Type.Union(
                                  [
                                    Type.Literal('development'),
                                    Type.Literal('preview'),
                                    Type.Literal('production'),
                                  ],
                                  {
                                    description:
                                      'The type of environment (production, preview, or development)',
                                  },
                                ),
                                updatedAt: Type.Number({
                                  description: 'Timestamp when the environment was last updated',
                                }),
                              },
                              {
                                description:
                                  'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
                              },
                            ),
                            Type.Object(
                              { id: Type.String() },
                              {
                                description:
                                  'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
                              },
                            ),
                          ]),
                        ),
                        defaultRoute: Type.Optional(
                          Type.String({
                            description:
                              'Computed field that is only available for deployments with a microfrontend configuration.',
                          }),
                        ),
                        deletedAt: Type.Optional(
                          Type.Union([
                            Type.Number({
                              description:
                                'A number containing the date when the deployment was deleted at milliseconds',
                              examples: [1540257589405],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        duration: Type.Object(
                          {
                            endTime: Type.Optional(
                              Type.Number({
                                description:
                                  'Unix timestamp in milliseconds when the build container exited.',
                              }),
                            ),
                            endTimeCapped: Type.Optional(
                              Type.Number({
                                description:
                                  'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
                              }),
                            ),
                            startTime: Type.Optional(
                              Type.Number({
                                description:
                                  'Unix timestamp in milliseconds when the deployment entered BUILDING.',
                              }),
                            ),
                            timeForBilling: Type.Optional(
                              Type.Number({
                                description:
                                  'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
                              }),
                            ),
                            timeToContainerExit: Type.Optional(
                              Type.Number({
                                description:
                                  'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
                              }),
                            ),
                            timeToContainerExitCapped: Type.Optional(
                              Type.Number({
                                description:
                                  'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
                              }),
                            ),
                            timeToReady: Type.Optional(
                              Type.Number({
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
                        errorCode: Type.Optional(Type.String()),
                        errorLink: Type.Optional(Type.String()),
                        errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        errorStep: Type.Optional(Type.String()),
                        gitSource: Type.Optional(
                          Type.Union([
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoId: Type.Union([Type.String(), Type.Number()]),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              org: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              host: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoId: Type.Union([Type.String(), Type.Number()]),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github-custom-host'),
                            }),
                            Type.Object({
                              host: Type.String(),
                              org: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github-custom-host'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoId: Type.Union([Type.String(), Type.Number()]),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github-limited'),
                            }),
                            Type.Object({
                              org: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github-limited'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              projectId: Type.Union([Type.String(), Type.Number()]),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('gitlab'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoUuid: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.Optional(Type.String()),
                            }),
                            Type.Object({
                              owner: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              sha: Type.Optional(Type.String()),
                              slug: Type.String(),
                              type: Type.Literal('bitbucket'),
                            }),
                            Type.Object({
                              commitMetadata: Type.Optional(
                                Type.Object({
                                  author: Type.Object({
                                    date: Type.String(),
                                    email: Type.String(),
                                    name: Type.String(),
                                  }),
                                  committer: Type.Object({
                                    date: Type.String(),
                                    email: Type.String(),
                                    name: Type.String(),
                                  }),
                                  message: Type.String(),
                                }),
                              ),
                              org: Type.Optional(Type.String()),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.String(),
                              repoPushedAt: Type.Optional(Type.Number()),
                              sha: Type.String(),
                              type: Type.Literal('vercel'),
                            }),
                            Type.Object({
                              owner: Type.Optional(
                                Type.String({ description: 'Owner (namespace) slug.' }),
                              ),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.String({ description: 'Origin repository id.' }),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('cursor-origin'),
                            }),
                            Type.Object(
                              {
                                gitUrl: Type.String(),
                                ref: Type.String(),
                                sha: Type.String(),
                                type: Type.Literal('custom'),
                              },
                              {
                                description:
                                  'Allows custom git sources (local folder mounted to the container) in test mode',
                              },
                            ),
                            Type.Object({
                              org: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Number(),
                              sha: Type.String(),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              host: Type.String(),
                              org: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Number(),
                              sha: Type.String(),
                              type: Type.Literal('github-custom-host'),
                            }),
                            Type.Object({
                              org: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Number(),
                              sha: Type.String(),
                              type: Type.Literal('github-limited'),
                            }),
                            Type.Object({
                              projectId: Type.Number(),
                              ref: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('gitlab'),
                            }),
                            Type.Object({
                              owner: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repoUuid: Type.String(),
                              sha: Type.String(),
                              slug: Type.Optional(Type.String()),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.String(),
                            }),
                            Type.Object({
                              commitMetadata: Type.Optional(
                                Type.Object({
                                  author: Type.Object({
                                    date: Type.String(),
                                    email: Type.String(),
                                    name: Type.String(),
                                  }),
                                  committer: Type.Object({
                                    date: Type.String(),
                                    email: Type.String(),
                                    name: Type.String(),
                                  }),
                                  message: Type.String(),
                                }),
                              ),
                              org: Type.String(),
                              ref: Type.String(),
                              repo: Type.String(),
                              repoId: Type.Optional(Type.String()),
                              repoPushedAt: Type.Optional(Type.Number()),
                              sha: Type.String(),
                              type: Type.Literal('vercel'),
                            }),
                            Type.Object({
                              owner: Type.String(),
                              ref: Type.String(),
                              repo: Type.String(),
                              repoId: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('cursor-origin'),
                            }),
                          ]),
                        ),
                        id: Type.String({
                          description: 'A string holding the unique ID of the deployment',
                          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                        }),
                        initReadyAt: Type.Optional(Type.Number()),
                        isFirstBranchDeployment: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        lambdas: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                createdAt: Type.Optional(Type.Number()),
                                entrypoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                id: Type.String(),
                                readyState: Type.Optional(
                                  Type.Union([
                                    Type.Literal('BUILDING'),
                                    Type.Literal('ERROR'),
                                    Type.Literal('INITIALIZING'),
                                    Type.Literal('READY'),
                                  ]),
                                ),
                                readyStateAt: Type.Optional(Type.Number()),
                                output: Type.Array(
                                  Type.Object({ functionName: Type.String(), path: Type.String() }),
                                ),
                              },
                              {
                                description:
                                  'A partial representation of a Build used by the deployment endpoint.',
                              },
                            ),
                          ),
                        ),
                        manualProvisioning: Type.Optional(
                          Type.Object(
                            {
                              completedAt: Type.Optional(
                                Type.Number({
                                  description: 'Timestamp when manual provisioning completed',
                                }),
                              ),
                              state: Type.Union(
                                [
                                  Type.Literal('COMPLETE'),
                                  Type.Literal('PENDING'),
                                  Type.Literal('TIMEOUT'),
                                ],
                                { description: 'Current provisioning state' },
                              ),
                            },
                            {
                              description:
                                'Present when deployment was created with manual provisioning enabled, either explicitly or via the experimental BYOC git flow. The deployment stays in INITIALIZING until /continue is called.',
                            },
                          ),
                        ),
                        meta: Type.Record(Type.String(), Type.String()),
                        name: Type.String({
                          description:
                            'The name of the project associated with the deployment at the time that the deployment was created',
                          examples: ['my-project'],
                        }),
                        nodeVersion: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('10.x'),
                              Type.Literal('12.x'),
                              Type.Literal('14.x'),
                              Type.Literal('16.x'),
                              Type.Literal('18.x'),
                              Type.Literal('20.x'),
                              Type.Literal('22.x'),
                              Type.Literal('24.x'),
                              Type.Literal('26.x'),
                              Type.Literal('8.10.x'),
                            ],
                            {
                              description:
                                'If set it overrides the `projectSettings.nodeVersion` for this deployment.',
                            },
                          ),
                        ),
                        oidcTokenClaims: Type.Optional(
                          Type.Object({
                            aud: Type.String(),
                            custom_environment_id: Type.Optional(Type.String()),
                            deployment_id: Type.Optional(Type.String()),
                            environment: Type.String(),
                            iss: Type.String(),
                            mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                            owner: Type.String(),
                            owner_id: Type.String(),
                            plan: Type.Optional(Type.String()),
                            project: Type.String(),
                            project_id: Type.String(),
                            scope: Type.String(),
                            sub: Type.String(),
                          }),
                        ),
                        oomReport: Type.Optional(Type.Literal('out-of-memory')),
                        originCacheRegion: Type.Optional(Type.String()),
                        passiveRegions: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Since November 2023 this field defines a set of regions that we will deploy the lambda to passively Lambdas will be deployed to these regions but only invoked if all of the primary `regions` are marked as out of service',
                          }),
                        ),
                        prebuilt: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        previewCommentsEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether or not preview comments are enabled for the deployment',
                            examples: [false],
                          }),
                        ),
                        project: Type.Optional(
                          Type.Object(
                            {
                              framework: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              id: Type.String(),
                              name: Type.String(),
                            },
                            {
                              description:
                                'The public project information associated with the deployment.',
                            },
                          ),
                        ),
                        public: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'A boolean representing if the deployment is public or not. By default this is `false`',
                          examples: [false],
                        }),
                        ready: Type.Optional(Type.Number()),
                        readyState: Type.Union(
                          [
                            Type.Literal('BLOCKED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('CANCELED'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                          ],
                          {
                            description:
                              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
                            examples: ['READY'],
                          },
                        ),
                        readyStateReason: Type.Optional(Type.String()),
                        readySubstate: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('PROMOTED'),
                              Type.Literal('ROLLING'),
                              Type.Literal('STAGED'),
                            ],
                            {
                              description:
                                'The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.',
                            },
                          ),
                        ),
                        regions: Type.Array(Type.String(), {
                          description: 'The regions the deployment exists in',
                          examples: [['sfo1']],
                        }),
                        softDeletedByRetention: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'flag to indicate if the deployment was deleted by retention policy',
                            examples: ['true'],
                          }),
                        ),
                        source: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('api-trigger-git-deploy'),
                              Type.Literal('cli'),
                              Type.Literal('clone/repo'),
                              Type.Literal('drop'),
                              Type.Literal('git'),
                              Type.Literal('git-deploy-hook'),
                              Type.Literal('import'),
                              Type.Literal('import/repo'),
                              Type.Literal('redeploy'),
                              Type.Literal('v0-web'),
                            ],
                            {
                              description:
                                'Where was the deployment created from. Best-effort guess for metrics only — not authoritative; do not gate behavior on it.',
                              examples: ['cli'],
                            },
                          ),
                        ),
                        status: Type.Union([
                          Type.Literal('BLOCKED'),
                          Type.Literal('BUILDING'),
                          Type.Literal('CANCELED'),
                          Type.Literal('ERROR'),
                          Type.Literal('INITIALIZING'),
                          Type.Literal('QUEUED'),
                          Type.Literal('READY'),
                        ]),
                        target: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                              description:
                                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
                              examples: [null],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        team: Type.Optional(
                          Type.Object(
                            {
                              avatar: Type.Optional(Type.String()),
                              id: Type.String(),
                              name: Type.String(),
                              slug: Type.String(),
                            },
                            { description: 'The team that owns the deployment if any' },
                          ),
                        ),
                        ttyBuildLogs: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        type: Type.Literal('LAMBDAS'),
                        undeletedAt: Type.Optional(
                          Type.Number({
                            description:
                              'A number containing the date when the deployment was undeleted at milliseconds',
                            examples: [1540257589405],
                          }),
                        ),
                        url: Type.String({
                          description: 'A string with the unique URL of the deployment',
                          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                        }),
                        userAliases: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'An array of domains that were provided by the user when creating the Deployment.',
                            examples: [['sub1.example.com', 'sub2.example.com']],
                          }),
                        ),
                        userConfiguredDeploymentId: Type.Optional(
                          Type.String({
                            description:
                              "Since January 2025 User-configured deployment ID for skew protection with pre-built deployments. This is set when users configure a custom deploymentId in their next.config.js file. This allows Next.js to use skew protection even when deployments are pre-built outside of Vercel's build system.",
                            examples: ['abc123'],
                          }),
                        ),
                        version: Type.Literal(2, {
                          description:
                            'The platform version that was used to create the deployment.',
                          examples: [2],
                        }),
                      },
                      {
                        description:
                          'Returns a reduced view of the deployment with public information only. Private fields are omitted when the requester is not the deployment owner.',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: '' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
        '410': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrUrl: Type.String({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          withGitRepoInfo: Type.Optional(
            Type.String({
              description:
                'When `true`, the response includes the `gitSource` object with the commit SHA, branch name, and connected repository metadata. Defaults to `false`.',
              examples: ['true'],
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v13/deployments',
    describeRoute({
      description:
        'Creates a new deployment for the authenticated team or user. For non-git deployments, upload files first via the file upload API, then reference them here by SHA — or inline small files directly in the request body. To redeploy an existing deployment, provide its `deploymentId`; all settings are inherited unless explicitly overridden. The deployment begins building immediately and transitions through `QUEUED` → `INITIALIZING` → `BUILDING` before reaching `READY` or `ERROR`.',
      operationId: 'createDeployment',
      security: [{ bearerToken: [] }],
      summary: 'Create a new deployment',
      tags: ['deployments'],
      responses: {
        '200': {
          description:
            'Returns the newly created deployment object. Poll `readyState` to track build progress. See https://vercel.com/docs/deployments/deployment-states for possible states.\nReturns the reduced deployment view for anonymous (`vcn_`) callers. Pool-team details are withheld.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        alias: Type.Optional(Type.Array(Type.String())),
                        aliasAssigned: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        aliasError: Type.Optional(
                          Type.Union([
                            Type.Object(
                              { code: Type.String(), message: Type.String() },
                              {
                                description:
                                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                                examples: [null],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        aliasWarning: Type.Optional(
                          Type.Union([
                            Type.Object({
                              action: Type.Optional(Type.String()),
                              code: Type.String(),
                              link: Type.Optional(Type.String()),
                              message: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        duration: Type.Object({
                          endTime: Type.Optional(
                            Type.Number({
                              description:
                                'Unix timestamp in milliseconds when the build container exited.',
                            }),
                          ),
                          endTimeCapped: Type.Optional(
                            Type.Number({
                              description:
                                'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
                            }),
                          ),
                          startTime: Type.Optional(
                            Type.Number({
                              description:
                                'Unix timestamp in milliseconds when the deployment entered BUILDING.',
                            }),
                          ),
                          timeForBilling: Type.Optional(
                            Type.Number({
                              description:
                                'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
                            }),
                          ),
                          timeToContainerExit: Type.Optional(
                            Type.Number({
                              description:
                                'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
                            }),
                          ),
                          timeToContainerExitCapped: Type.Optional(
                            Type.Number({
                              description:
                                'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
                            }),
                          ),
                          timeToReady: Type.Optional(
                            Type.Number({
                              description:
                                'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
                            }),
                          ),
                        }),
                        errorCode: Type.Optional(Type.String()),
                        errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        id: Type.String({
                          description: 'A string holding the unique ID of the deployment',
                          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                        }),
                        readyState: Type.Union(
                          [
                            Type.Literal('BLOCKED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('CANCELED'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                          ],
                          {
                            description:
                              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
                            examples: ['READY'],
                          },
                        ),
                        target: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                              description:
                                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
                              examples: [null],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      },
                      {
                        description:
                          'Returns the reduced deployment view for anonymous (`vcn_`) callers. Pool-team details are withheld.',
                      },
                    ),
                    Type.Object(
                      {
                        alias: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                            examples: [[]],
                          }),
                        ),
                        aliasAssigned: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'A boolean that will be true when the aliases from the alias property were assigned successfully',
                          examples: [true],
                        }),
                        aliasAssignedAt: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Number(),
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        aliasError: Type.Optional(
                          Type.Union([
                            Type.Object(
                              { code: Type.String(), message: Type.String() },
                              {
                                description:
                                  'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                                examples: [null],
                              },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        aliasWarning: Type.Optional(
                          Type.Union([
                            Type.Object({
                              action: Type.Optional(Type.String()),
                              code: Type.String(),
                              link: Type.Optional(Type.String()),
                              message: Type.String(),
                            }),
                            Type.Null(),
                          ]),
                        ),
                        alwaysRefuseToBuild: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        atproto: Type.Optional(
                          Type.Union([
                            Type.Object({ enabled: Type.Literal(false) }),
                            Type.Object({
                              enabled: Type.Literal(true),
                              subscription: Type.Object({
                                collections: Type.Array(Type.String()),
                                dids: Type.Optional(Type.Array(Type.String())),
                                kinds: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Literal('account'),
                                      Type.Literal('commit'),
                                      Type.Literal('identity'),
                                      Type.Literal('sync'),
                                    ]),
                                  ),
                                ),
                                path: Type.String(),
                              }),
                            }),
                          ]),
                        ),
                        attribution: Type.Optional(
                          Type.Object(
                            {
                              commitMeta: Type.Optional(
                                Type.Object(
                                  {
                                    email: Type.Optional(
                                      Type.String({ description: 'Email from git commit author' }),
                                    ),
                                    isVerified: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether the commit was signed/verified (GitHub only, others return undefined)',
                                      }),
                                    ),
                                    name: Type.Optional(
                                      Type.String({ description: 'Name from git commit author' }),
                                    ),
                                  },
                                  { description: 'Commit metadata from the git commit author' },
                                ),
                              ),
                              gitUser: Type.Optional(
                                Type.Object(
                                  {
                                    id: Type.Union([Type.String(), Type.Number()]),
                                    login: Type.String({
                                      description: 'Git provider username/login',
                                    }),
                                    provider: Type.Optional(
                                      Type.String({
                                        description: 'The git provider (github, gitlab, bitbucket)',
                                      }),
                                    ),
                                    type: Type.Optional(Type.String({ description: 'User type' })),
                                  },
                                  {
                                    description:
                                      'Git provider user associated with the commit author email (only set if resolved)',
                                  },
                                ),
                              ),
                              vercelUser: Type.Optional(
                                Type.Object(
                                  {
                                    id: Type.String({ description: 'Vercel user ID' }),
                                    teamRoles: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description: 'Team roles at time of deployment',
                                      }),
                                    ),
                                    username: Type.String({ description: 'Vercel username' }),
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
                        autoAssignCustomDomains: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description: 'applies to custom domains only, defaults to `true`',
                          }),
                        ),
                        automaticAliases: Type.Optional(Type.Array(Type.String())),
                        bootedAt: Type.Number(),
                        build: Type.Object({ env: Type.Array(Type.String()) }),
                        buildArtifactUrls: Type.Optional(Type.Array(Type.String())),
                        buildContainerFinishedAt: Type.Optional(
                          Type.Number({
                            description:
                              'Since April 2025 it necessary for On-Demand Concurrency Minutes calculation',
                          }),
                        ),
                        buildErrorAt: Type.Optional(Type.Number()),
                        buildingAt: Type.Number(),
                        builds: Type.Optional(
                          Type.Array(
                            Type.Object({
                              config: Type.Optional(Type.Any()),
                              src: Type.Optional(Type.String()),
                              use: Type.String(),
                            }),
                          ),
                        ),
                        buildSkipped: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        canceledAt: Type.Optional(Type.Number()),
                        checks: Type.Optional(
                          Type.Object({
                            'deployment-alias': Type.Object({
                              completedAt: Type.Optional(Type.Number()),
                              startedAt: Type.Number(),
                              state: Type.Union([
                                Type.Literal('failed'),
                                Type.Literal('pending'),
                                Type.Literal('succeeded'),
                              ]),
                            }),
                          }),
                        ),
                        checksConclusion: Type.Optional(
                          Type.Union([
                            Type.Literal('canceled'),
                            Type.Literal('failed'),
                            Type.Literal('skipped'),
                            Type.Literal('succeeded'),
                          ]),
                        ),
                        checksState: Type.Optional(
                          Type.Union([
                            Type.Literal('completed'),
                            Type.Literal('registered'),
                            Type.Literal('running'),
                          ]),
                        ),
                        config: Type.Optional(
                          Type.Object(
                            {
                              functionMemoryType: Type.Union([
                                Type.Literal('performance'),
                                Type.Literal('performance_xl'),
                                Type.Literal('standard'),
                                Type.Literal('standard_legacy'),
                              ]),
                              functionTimeout: Type.Union([Type.Number(), Type.Null()]),
                              functionType: Type.Union([
                                Type.Literal('fluid'),
                                Type.Literal('standard'),
                              ]),
                              isUsingActiveCPU: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              resourceConfig: Type.Optional(
                                Type.Object(
                                  {
                                    buildQueue: Type.Optional(
                                      Type.Object(
                                        {
                                          configuration: Type.Optional(
                                            Type.Union(
                                              [
                                                Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                                Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                                              ],
                                              {
                                                description:
                                                  'Build resource configuration snapshot for this deployment.',
                                              },
                                            ),
                                          ),
                                        },
                                        {
                                          description:
                                            'Build resource configuration snapshot for this deployment.',
                                        },
                                      ),
                                    ),
                                    elasticConcurrency: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('PROJECT_SETTING'),
                                          Type.Literal('SKIP_QUEUE'),
                                          Type.Literal('TEAM_SETTING'),
                                        ],
                                        {
                                          description:
                                            'When elastic concurrency is used for this deployment, a value is set. The value tells the reason where the setting was coming from. - TEAM_SETTING: Inherited from team settings - PROJECT_SETTING: Inherited from project settings - SKIP_QUEUE: Manually triggered by user to skip the queues',
                                        },
                                      ),
                                    ),
                                    buildMachine: Type.Optional(
                                      Type.Object({
                                        purchaseType: Type.Optional(
                                          Type.Union([
                                            Type.Union(
                                              [
                                                Type.Literal('14cpu-28gb'),
                                                Type.Literal('basic'),
                                                Type.Literal('enhanced'),
                                                Type.Literal('standard'),
                                                Type.Literal('turbo'),
                                              ],
                                              {
                                                description:
                                                  'Machine type that was used for the build.',
                                              },
                                            ),
                                            Type.Null(),
                                          ]),
                                        ),
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'Build resource configuration snapshot for this deployment.',
                                  },
                                ),
                              ),
                              secureComputeFallbackRegion: Type.Union([Type.String(), Type.Null()]),
                              secureComputePrimaryRegion: Type.Union([Type.String(), Type.Null()]),
                              version: Type.Optional(Type.Number()),
                            },
                            {
                              description:
                                'Since February 2025 the configuration must include snapshot data at the time of deployment creation to capture properties for the /deployments/:id/config endpoint utilized for displaying Deployment Configuration on the frontend This is optional because older deployments may not have this data captured',
                            },
                          ),
                        ),
                        connectBuildsEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        connectConfigurationId: Type.Optional(Type.String()),
                        createdAt: Type.Number({
                          description:
                            'A number containing the date when the deployment was created in milliseconds',
                          examples: [1540257589405],
                        }),
                        createdIn: Type.String(),
                        creator: Type.Object(
                          {
                            avatar: Type.Optional(
                              Type.String({
                                description: 'The avatar of the user that created the deployment',
                              }),
                            ),
                            type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('app'),
                                  Type.Literal('integration'),
                                  Type.Literal('project'),
                                  Type.Literal('system'),
                                  Type.Literal('user'),
                                ],
                                { description: 'Principal type of the deployment creator.' },
                              ),
                            ),
                            uid: Type.String({
                              description:
                                'Stable creator id across principal types (user id, app id, integration configuration id, or `system`).',
                              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                            }),
                            username: Type.Optional(
                              Type.String({
                                description: 'The username of the user that created the deployment',
                                examples: ['john-doe'],
                              }),
                            ),
                          },
                          { description: 'Information about the deployment creator' },
                        ),
                        crons: Type.Optional(
                          Type.Array(Type.Object({ path: Type.String(), schedule: Type.String() })),
                        ),
                        customEnvironment: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                branchMatcher: Type.Optional(
                                  Type.Object(
                                    {
                                      pattern: Type.String({
                                        description: 'The pattern to match against branch names',
                                      }),
                                      type: Type.Union(
                                        [
                                          Type.Literal('endsWith'),
                                          Type.Literal('equals'),
                                          Type.Literal('startsWith'),
                                        ],
                                        { description: 'The type of matching to perform' },
                                      ),
                                    },
                                    {
                                      description:
                                        'Configuration for matching git branches to this environment',
                                    },
                                  ),
                                ),
                                createdAt: Type.Number({
                                  description: 'Timestamp when the environment was created',
                                }),
                                currentDeploymentAliases: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'List of aliases for the current deployment',
                                  }),
                                ),
                                description: Type.Optional(
                                  Type.String({
                                    description:
                                      "Optional description of the environment's purpose",
                                  }),
                                ),
                                domains: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        apexName: Type.String(),
                                        createdAt: Type.Optional(Type.Number()),
                                        customEnvironmentId: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                        gitBranch: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                        name: Type.String(),
                                        projectId: Type.String(),
                                        redirect: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                        redirectStatusCode: Type.Optional(
                                          Type.Union([
                                            Type.Union([
                                              Type.Literal(301),
                                              Type.Literal(302),
                                              Type.Literal(307),
                                              Type.Literal(308),
                                            ]),
                                            Type.Null(),
                                          ]),
                                        ),
                                        updatedAt: Type.Optional(Type.Number()),
                                        verification: Type.Optional(
                                          Type.Array(
                                            Type.Object(
                                              {
                                                domain: Type.String(),
                                                reason: Type.String(),
                                                type: Type.String(),
                                                value: Type.String(),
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
                                        verified: Type.Union(
                                          [Type.Literal(false), Type.Literal(true)],
                                          {
                                            description:
                                              '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                                          },
                                        ),
                                      },
                                      {
                                        description:
                                          'List of domains associated with this environment',
                                      },
                                    ),
                                    {
                                      description:
                                        'List of domains associated with this environment',
                                    },
                                  ),
                                ),
                                id: Type.String({
                                  description:
                                    'Unique identifier for the custom environment (format: env_*)',
                                }),
                                slug: Type.String({
                                  description: 'URL-friendly name of the environment',
                                }),
                                type: Type.Union(
                                  [
                                    Type.Literal('development'),
                                    Type.Literal('preview'),
                                    Type.Literal('production'),
                                  ],
                                  {
                                    description:
                                      'The type of environment (production, preview, or development)',
                                  },
                                ),
                                updatedAt: Type.Number({
                                  description: 'Timestamp when the environment was last updated',
                                }),
                              },
                              {
                                description:
                                  'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
                              },
                            ),
                            Type.Object(
                              { id: Type.String() },
                              {
                                description:
                                  'If the deployment was created using a Custom Environment, then this property contains information regarding the environment used.',
                              },
                            ),
                          ]),
                        ),
                        defaultRoute: Type.Optional(
                          Type.String({
                            description:
                              'Computed field that is only available for deployments with a microfrontend configuration.',
                          }),
                        ),
                        deletedAt: Type.Optional(
                          Type.Union([
                            Type.Number({
                              description:
                                'A number containing the date when the deployment was deleted at milliseconds',
                              examples: [1540257589405],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        duration: Type.Object({
                          endTime: Type.Optional(
                            Type.Number({
                              description:
                                'Unix timestamp in milliseconds when the build container exited.',
                            }),
                          ),
                          endTimeCapped: Type.Optional(
                            Type.Number({
                              description:
                                'Build-container exit Unix timestamp in milliseconds, capped at 45 minutes after `startTime`.',
                            }),
                          ),
                          startTime: Type.Optional(
                            Type.Number({
                              description:
                                'Unix timestamp in milliseconds when the deployment entered BUILDING.',
                            }),
                          ),
                          timeForBilling: Type.Optional(
                            Type.Number({
                              description:
                                'Billable build-container duration in milliseconds, capped at 45 minutes, rounded up to a whole minute, with a one-minute minimum.',
                            }),
                          ),
                          timeToContainerExit: Type.Optional(
                            Type.Number({
                              description:
                                'Milliseconds from entering BUILDING until the build container exited, without the billing cap.',
                            }),
                          ),
                          timeToContainerExitCapped: Type.Optional(
                            Type.Number({
                              description:
                                'Build-container duration in milliseconds, capped at 45 minutes and without billing rounding.',
                            }),
                          ),
                          timeToReady: Type.Optional(
                            Type.Number({
                              description:
                                'Milliseconds from entering BUILDING until the deployment reached its current ready state.',
                            }),
                          ),
                        }),
                        env: Type.Array(Type.String()),
                        errorCode: Type.Optional(Type.String()),
                        errorLink: Type.Optional(Type.String()),
                        errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        errorStep: Type.Optional(Type.String()),
                        flags: Type.Optional(
                          Type.Union([
                            Type.Object(
                              {
                                definitions: Type.Record(
                                  Type.String(),
                                  Type.Object({
                                    description: Type.Optional(Type.String()),
                                    options: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          label: Type.Optional(Type.String()),
                                          value: FlagJSONValueSchema,
                                        }),
                                      ),
                                    ),
                                    url: Type.Optional(Type.String()),
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Flags defined in the Build Output API, used by this deployment. Primarily used by the Toolbar to know about the used flags.',
                              },
                            ),
                            Type.Array(
                              Type.Object(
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
                        functions: Type.Optional(
                          Type.Union([
                            Type.Record(
                              Type.String(),
                              Type.Object({
                                affinity: Type.Optional(
                                  Type.Object({ mode: Type.Literal('strict') }),
                                ),
                                architecture: Type.Optional(
                                  Type.Union([Type.Literal('arm64'), Type.Literal('x86_64')]),
                                ),
                                excludeFiles: Type.Optional(Type.String()),
                                experimentalTriggers: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          consumer: Type.String({
                                            description:
                                              'Name of the consumer group for this trigger (REQUIRED)',
                                          }),
                                          initialDelaySeconds: Type.Optional(
                                            Type.Number({
                                              description:
                                                "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          maxConcurrency: Type.Optional(
                                            Type.Number({
                                              description:
                                                "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          maxDeliveries: Type.Optional(
                                            Type.Number({
                                              description:
                                                "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          retryAfterSeconds: Type.Optional(
                                            Type.Number({
                                              description:
                                                "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          topic: Type.String({
                                            description:
                                              'Name of the queue topic to consume from (REQUIRED)',
                                          }),
                                          type: Type.Literal('queue/v1beta', {
                                            description:
                                              'Event type - must be "queue/v1beta" (REQUIRED)',
                                          }),
                                        },
                                        {
                                          description:
                                            'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                        },
                                      ),
                                      Type.Object(
                                        {
                                          initialDelaySeconds: Type.Optional(
                                            Type.Number({
                                              description:
                                                "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          maxConcurrency: Type.Optional(
                                            Type.Number({
                                              description:
                                                "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          maxDeliveries: Type.Optional(
                                            Type.Number({
                                              description:
                                                "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          retryAfterSeconds: Type.Optional(
                                            Type.Number({
                                              description:
                                                "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                            }),
                                          ),
                                          topic: Type.String({
                                            description:
                                              'Name of the queue topic to consume from (REQUIRED)',
                                          }),
                                          type: Type.Literal('queue/v2beta', {
                                            description:
                                              'Event type - must be "queue/v2beta" (REQUIRED)',
                                          }),
                                        },
                                        {
                                          description:
                                            'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                        },
                                      ),
                                      Type.Object({
                                        type: Type.Literal('schedule/v1beta', {
                                          description:
                                            'Event type - must be "schedule/v1beta" (REQUIRED)',
                                        }),
                                      }),
                                    ]),
                                  ),
                                ),
                                functionFailoverRegions: Type.Optional(Type.Array(Type.String())),
                                includeFiles: Type.Optional(Type.String()),
                                installCommand: Type.Optional(
                                  Type.String({
                                    description:
                                      'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                  }),
                                ),
                                maxConcurrency: Type.Optional(Type.Number()),
                                maxDuration: Type.Optional(
                                  Type.Union([Type.Number(), Type.Literal('max')]),
                                ),
                                memory: Type.Optional(Type.Number()),
                                perimeter: Type.Optional(Type.String()),
                                regions: Type.Optional(Type.Array(Type.String())),
                                runtime: Type.Optional(Type.String()),
                                supportsCancellation: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                              }),
                            ),
                            Type.Null(),
                          ]),
                        ),
                        gitRepo: Type.Optional(
                          Type.Union([
                            Type.Union([
                              Type.Object({
                                defaultBranch: Type.String(),
                                name: Type.String(),
                                namespace: Type.String(),
                                ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                                path: Type.String(),
                                private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                projectId: Type.Number(),
                                type: Type.Literal('gitlab'),
                                url: Type.String(),
                              }),
                              Type.Object({
                                defaultBranch: Type.String(),
                                name: Type.String(),
                                org: Type.String(),
                                ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                                path: Type.String(),
                                private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                repo: Type.String(),
                                repoId: Type.Number(),
                                repoOwnerId: Type.Number(),
                                type: Type.Literal('github'),
                              }),
                              Type.Object({
                                defaultBranch: Type.String(),
                                name: Type.String(),
                                owner: Type.String(),
                                ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                                path: Type.String(),
                                private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                repoUuid: Type.String(),
                                slug: Type.String(),
                                type: Type.Literal('bitbucket'),
                                workspaceUuid: Type.String(),
                              }),
                              Type.Object({
                                defaultBranch: Type.String(),
                                name: Type.String(),
                                org: Type.String(),
                                ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                                path: Type.String(),
                                private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                repo: Type.String(),
                                type: Type.Literal('vercel'),
                              }),
                              Type.Object({
                                defaultBranch: Type.String(),
                                name: Type.String(),
                                owner: Type.String({ description: 'Owner (namespace) slug.' }),
                                ownerType: Type.Union([Type.Literal('team'), Type.Literal('user')]),
                                path: Type.String(),
                                private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                repo: Type.String(),
                                repoId: Type.String({ description: 'Origin repository id.' }),
                                type: Type.Literal('cursor-origin'),
                              }),
                            ]),
                            Type.Null(),
                          ]),
                        ),
                        gitSource: Type.Optional(
                          Type.Union([
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoId: Type.Union([Type.String(), Type.Number()]),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              org: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              host: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoId: Type.Union([Type.String(), Type.Number()]),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github-custom-host'),
                            }),
                            Type.Object({
                              host: Type.String(),
                              org: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github-custom-host'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoId: Type.Union([Type.String(), Type.Number()]),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github-limited'),
                            }),
                            Type.Object({
                              org: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('github-limited'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              projectId: Type.Union([Type.String(), Type.Number()]),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('gitlab'),
                            }),
                            Type.Object({
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repoUuid: Type.String(),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.Optional(Type.String()),
                            }),
                            Type.Object({
                              owner: Type.String(),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              sha: Type.Optional(Type.String()),
                              slug: Type.String(),
                              type: Type.Literal('bitbucket'),
                            }),
                            Type.Object({
                              commitMetadata: Type.Optional(
                                Type.Object({
                                  author: Type.Object({
                                    date: Type.String(),
                                    email: Type.String(),
                                    name: Type.String(),
                                  }),
                                  committer: Type.Object({
                                    date: Type.String(),
                                    email: Type.String(),
                                    name: Type.String(),
                                  }),
                                  message: Type.String(),
                                }),
                              ),
                              org: Type.Optional(Type.String()),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.String(),
                              repoPushedAt: Type.Optional(Type.Number()),
                              sha: Type.String(),
                              type: Type.Literal('vercel'),
                            }),
                            Type.Object({
                              owner: Type.Optional(
                                Type.String({ description: 'Owner (namespace) slug.' }),
                              ),
                              prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              ref: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.String({ description: 'Origin repository id.' }),
                              sha: Type.Optional(Type.String()),
                              type: Type.Literal('cursor-origin'),
                            }),
                            Type.Object(
                              {
                                gitUrl: Type.String(),
                                ref: Type.String(),
                                sha: Type.String(),
                                type: Type.Literal('custom'),
                              },
                              {
                                description:
                                  'Allows custom git sources (local folder mounted to the container) in test mode',
                              },
                            ),
                            Type.Object({
                              org: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Number(),
                              sha: Type.String(),
                              type: Type.Literal('github'),
                            }),
                            Type.Object({
                              host: Type.String(),
                              org: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Number(),
                              sha: Type.String(),
                              type: Type.Literal('github-custom-host'),
                            }),
                            Type.Object({
                              org: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repo: Type.Optional(Type.String()),
                              repoId: Type.Number(),
                              sha: Type.String(),
                              type: Type.Literal('github-limited'),
                            }),
                            Type.Object({
                              projectId: Type.Number(),
                              ref: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('gitlab'),
                            }),
                            Type.Object({
                              owner: Type.Optional(Type.String()),
                              ref: Type.String(),
                              repoUuid: Type.String(),
                              sha: Type.String(),
                              slug: Type.Optional(Type.String()),
                              type: Type.Literal('bitbucket'),
                              workspaceUuid: Type.String(),
                            }),
                            Type.Object({
                              commitMetadata: Type.Optional(
                                Type.Object({
                                  author: Type.Object({
                                    date: Type.String(),
                                    email: Type.String(),
                                    name: Type.String(),
                                  }),
                                  committer: Type.Object({
                                    date: Type.String(),
                                    email: Type.String(),
                                    name: Type.String(),
                                  }),
                                  message: Type.String(),
                                }),
                              ),
                              org: Type.String(),
                              ref: Type.String(),
                              repo: Type.String(),
                              repoId: Type.Optional(Type.String()),
                              repoPushedAt: Type.Optional(Type.Number()),
                              sha: Type.String(),
                              type: Type.Literal('vercel'),
                            }),
                            Type.Object({
                              owner: Type.String(),
                              ref: Type.String(),
                              repo: Type.String(),
                              repoId: Type.String(),
                              sha: Type.String(),
                              type: Type.Literal('cursor-origin'),
                            }),
                          ]),
                        ),
                        id: Type.String({
                          description: 'A string holding the unique ID of the deployment',
                          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                        }),
                        images: Type.Optional(
                          Type.Object({
                            contentDispositionType: Type.Optional(
                              Type.Union([Type.Literal('attachment'), Type.Literal('inline')]),
                            ),
                            contentSecurityPolicy: Type.Optional(Type.String()),
                            dangerouslyAllowSVG: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            domains: Type.Optional(Type.Array(Type.String())),
                            formats: Type.Optional(
                              Type.Array(
                                Type.Union([
                                  Type.Literal('image/avif'),
                                  Type.Literal('image/webp'),
                                ]),
                              ),
                            ),
                            localPatterns: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  pathname: Type.Optional(
                                    Type.String({
                                      description:
                                        'Can be literal or wildcard. Single `*` matches a single path segment. Double `**` matches any number of path segments.',
                                    }),
                                  ),
                                  search: Type.Optional(
                                    Type.String({
                                      description:
                                        'Can be literal query string such as `?v=1` or empty string meaning no query string.',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                            minimumCacheTTL: Type.Optional(Type.Number()),
                            qualities: Type.Optional(Type.Array(Type.Number())),
                            remotePatterns: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  hostname: Type.String({
                                    description:
                                      'Can be literal or wildcard. Single `*` matches a single subdomain. Double `**` matches any number of subdomains.',
                                  }),
                                  pathname: Type.Optional(
                                    Type.String({
                                      description:
                                        'Can be literal or wildcard. Single `*` matches a single path segment. Double `**` matches any number of path segments.',
                                    }),
                                  ),
                                  port: Type.Optional(
                                    Type.String({
                                      description:
                                        'Can be literal port such as `8080` or empty string meaning no port.',
                                    }),
                                  ),
                                  protocol: Type.Optional(
                                    Type.Union([Type.Literal('http'), Type.Literal('https')], {
                                      description: 'Must be `http` or `https`.',
                                    }),
                                  ),
                                  search: Type.Optional(
                                    Type.String({
                                      description:
                                        'Can be literal query string such as `?v=1` or empty string meaning no query string.',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                            sizes: Type.Optional(Type.Array(Type.Number())),
                          }),
                        ),
                        initReadyAt: Type.Optional(Type.Number()),
                        inspectorUrl: Type.Union([Type.String(), Type.Null()]),
                        integrations: Type.Optional(
                          Type.Object({
                            claimedAt: Type.Optional(Type.Number()),
                            completedAt: Type.Optional(Type.Number()),
                            skippedAt: Type.Optional(Type.Number()),
                            skippedBy: Type.Optional(Type.String()),
                            startedAt: Type.Number(),
                            status: Type.Union([
                              Type.Literal('error'),
                              Type.Literal('pending'),
                              Type.Literal('ready'),
                              Type.Literal('skipped'),
                              Type.Literal('timeout'),
                            ]),
                          }),
                        ),
                        isFirstBranchDeployment: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        isInConcurrentBuildsQueue: Type.Union([
                          Type.Literal(false),
                          Type.Literal(true),
                        ]),
                        isInstantStatic: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether this deployment completed through the instant static fast path.',
                          }),
                        ),
                        isInSystemBuildsQueue: Type.Union([
                          Type.Literal(false),
                          Type.Literal(true),
                        ]),
                        lambdas: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                createdAt: Type.Optional(Type.Number()),
                                entrypoint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                id: Type.String(),
                                readyState: Type.Optional(
                                  Type.Union([
                                    Type.Literal('BUILDING'),
                                    Type.Literal('ERROR'),
                                    Type.Literal('INITIALIZING'),
                                    Type.Literal('READY'),
                                  ]),
                                ),
                                readyStateAt: Type.Optional(Type.Number()),
                                output: Type.Array(
                                  Type.Object({ functionName: Type.String(), path: Type.String() }),
                                ),
                              },
                              {
                                description:
                                  'A partial representation of a Build used by the deployment endpoint.',
                              },
                            ),
                          ),
                        ),
                        manualProvisioning: Type.Optional(
                          Type.Object(
                            {
                              completedAt: Type.Optional(
                                Type.Number({
                                  description: 'Timestamp when manual provisioning completed',
                                }),
                              ),
                              state: Type.Union(
                                [
                                  Type.Literal('COMPLETE'),
                                  Type.Literal('PENDING'),
                                  Type.Literal('TIMEOUT'),
                                ],
                                { description: 'Current provisioning state' },
                              ),
                            },
                            {
                              description:
                                'Present when deployment was created with manual provisioning enabled, either explicitly or via the experimental BYOC git flow. The deployment stays in INITIALIZING until /continue is called.',
                            },
                          ),
                        ),
                        meta: Type.Record(Type.String(), Type.String()),
                        microfrontends: Type.Optional(
                          Type.Union([
                            Type.Object({
                              defaultAppProjectName: Type.String({
                                description:
                                  "The project name of the default app of this deployment's microfrontends group.",
                              }),
                              defaultRoute: Type.Optional(
                                Type.String({
                                  description:
                                    'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI.',
                                }),
                              ),
                              groupIds: Type.Array(Type.String(), {
                                minItems: 1,
                                description:
                                  'The group of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                              }),
                              isDefaultApp: Type.Optional(Type.Literal(false)),
                            }),
                            Type.Object({
                              defaultAppProjectName: Type.String({
                                description:
                                  "The project name of the default app of this deployment's microfrontends group.",
                              }),
                              defaultRoute: Type.Optional(
                                Type.String({
                                  description:
                                    'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI.',
                                }),
                              ),
                              groupIds: Type.Array(Type.String(), {
                                minItems: 1,
                                description:
                                  'The group of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                              }),
                              isDefaultApp: Type.Literal(true),
                              mfeConfigUploadState: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('no_config'),
                                    Type.Literal('success'),
                                    Type.Literal('waiting_on_build'),
                                  ],
                                  {
                                    description:
                                      "The result of the microfrontends config upload during deployment creation / build. Only set for default app deployments. The config upload is attempted during deployment create, and then again during the build. If the config is not in the root directory, or the deployment is prebuilt, the config cannot be uploaded during deployment create. The upload during deployment build finds the config even if it's not in the root directory, as it has access to all files. Uploading the config during create is ideal, as then all child deployments are guaranteed to have access to the default app deployment config even if the default app has not yet started building. If the config is not uploaded, the child app will show as building until the config has been uploaded during the default app build. - `success` - The config was uploaded successfully, either when the deployment was created or during the build. - `waiting_on_build` - The config could not be uploaded during deployment create, will be attempted again during the build. - `no_config` - No config was found. Only set once the build has not found the config in any of the deployment's files. - `undefined` - Legacy deployments, or there was an error uploading the config during deployment create.",
                                  },
                                ),
                              ),
                            }),
                          ]),
                        ),
                        monorepoManager: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        name: Type.String({
                          description:
                            'The name of the project associated with the deployment at the time that the deployment was created',
                          examples: ['my-project'],
                        }),
                        nodeVersion: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('10.x'),
                              Type.Literal('12.x'),
                              Type.Literal('14.x'),
                              Type.Literal('16.x'),
                              Type.Literal('18.x'),
                              Type.Literal('20.x'),
                              Type.Literal('22.x'),
                              Type.Literal('24.x'),
                              Type.Literal('26.x'),
                              Type.Literal('8.10.x'),
                            ],
                            {
                              description:
                                'If set it overrides the `projectSettings.nodeVersion` for this deployment.',
                            },
                          ),
                        ),
                        oidcTokenClaims: Type.Optional(
                          Type.Object({
                            aud: Type.String(),
                            custom_environment_id: Type.Optional(Type.String()),
                            deployment_id: Type.Optional(Type.String()),
                            environment: Type.String(),
                            iss: Type.String(),
                            mfe_group_ids: Type.Optional(Type.Array(Type.String())),
                            owner: Type.String(),
                            owner_id: Type.String(),
                            plan: Type.Optional(Type.String()),
                            project: Type.String(),
                            project_id: Type.String(),
                            scope: Type.String(),
                            sub: Type.String(),
                          }),
                        ),
                        oomReport: Type.Optional(Type.Literal('out-of-memory')),
                        originCacheRegion: Type.Optional(Type.String()),
                        ownerId: Type.String(),
                        passiveConnectConfigurationId: Type.Optional(
                          Type.String({
                            description:
                              'Since November 2023 this field defines a Secure Compute network that will only be used to deploy passive lambdas to (as in passiveRegions)',
                          }),
                        ),
                        passiveRegions: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Since November 2023 this field defines a set of regions that we will deploy the lambda to passively Lambdas will be deployed to these regions but only invoked if all of the primary `regions` are marked as out of service',
                          }),
                        ),
                        plan: Type.Union([
                          Type.Literal('enterprise'),
                          Type.Literal('hobby'),
                          Type.Literal('pro'),
                        ]),
                        platform: Type.Optional(
                          Type.Object(
                            {
                              creator: Type.Object(
                                {
                                  avatar: Type.Optional(
                                    Type.String({
                                      description: "URL of the platform user's avatar image.",
                                    }),
                                  ),
                                  name: Type.String({
                                    description: 'Display name of the platform user.',
                                  }),
                                },
                                {
                                  description:
                                    'The user on the external platform who triggered the deployment.',
                                },
                              ),
                              meta: Type.Optional(
                                Type.Record(Type.String(), Type.String(), {
                                  description:
                                    'Arbitrary key-value metadata provided by the platform.',
                                }),
                              ),
                              origin: Type.Object(
                                {
                                  type: Type.Union([Type.Literal('id'), Type.Literal('url')], {
                                    description:
                                      'Whether the value is an opaque identifier or a URL.',
                                  }),
                                  value: Type.String({
                                    description:
                                      'The identifier or URL pointing to the originating entity.',
                                  }),
                                },
                                {
                                  description:
                                    'Reference back to the entity on the platform that initiated the deployment.',
                                },
                              ),
                              source: Type.Object(
                                {
                                  name: Type.String({
                                    description: 'Display name of the platform.',
                                  }),
                                },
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
                        prebuilt: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        previewCommentsEnabled: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'Whether or not preview comments are enabled for the deployment',
                            examples: [false],
                          }),
                        ),
                        project: Type.Optional(
                          Type.Object(
                            {
                              framework: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              id: Type.String(),
                              name: Type.String(),
                            },
                            {
                              description:
                                'The public project information associated with the deployment.',
                            },
                          ),
                        ),
                        projectId: Type.String(),
                        projectSettings: Type.Object({
                          buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          commandForIgnoringBuildStep: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          framework: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Literal('actix-web'),
                                Type.Literal('angular'),
                                Type.Literal('ash'),
                                Type.Literal('astro'),
                                Type.Literal('axum'),
                                Type.Literal('blitzjs'),
                                Type.Literal('brunch'),
                                Type.Literal('bun'),
                                Type.Literal('container'),
                                Type.Literal('create-react-app'),
                                Type.Literal('django'),
                                Type.Literal('docusaurus'),
                                Type.Literal('docusaurus-2'),
                                Type.Literal('dojo'),
                                Type.Literal('eleventy'),
                                Type.Literal('elysia'),
                                Type.Literal('ember'),
                                Type.Literal('eve'),
                                Type.Literal('express'),
                                Type.Literal('factory-eve'),
                                Type.Literal('fastapi'),
                                Type.Literal('fasthtml'),
                                Type.Literal('fastify'),
                                Type.Literal('flask'),
                                Type.Literal('gatsby'),
                                Type.Literal('go'),
                                Type.Literal('gridsome'),
                                Type.Literal('h3'),
                                Type.Literal('hexo'),
                                Type.Literal('hono'),
                                Type.Literal('hugo'),
                                Type.Literal('hydrogen'),
                                Type.Literal('ionic-angular'),
                                Type.Literal('ionic-react'),
                                Type.Literal('jekyll'),
                                Type.Literal('koa'),
                                Type.Literal('mastra'),
                                Type.Literal('middleman'),
                                Type.Literal('nestjs'),
                                Type.Literal('nextjs'),
                                Type.Literal('nitro'),
                                Type.Literal('node'),
                                Type.Literal('nuxtjs'),
                                Type.Literal('parcel'),
                                Type.Literal('polymer'),
                                Type.Literal('preact'),
                                Type.Literal('python'),
                                Type.Literal('react-router'),
                                Type.Literal('redwoodjs'),
                                Type.Literal('remix'),
                                Type.Literal('ruby'),
                                Type.Literal('rust'),
                                Type.Literal('saber'),
                                Type.Literal('sanity'),
                                Type.Literal('sanity-v2'),
                                Type.Literal('sapper'),
                                Type.Literal('scully'),
                                Type.Literal('services'),
                                Type.Literal('solidstart'),
                                Type.Literal('solidstart-1'),
                                Type.Literal('stencil'),
                                Type.Literal('storybook'),
                                Type.Literal('svelte'),
                                Type.Literal('sveltekit'),
                                Type.Literal('sveltekit-1'),
                                Type.Literal('tanstack-start'),
                                Type.Literal('tanstack-start-lovable'),
                                Type.Literal('umijs'),
                                Type.Literal('vite'),
                                Type.Literal('vitepress'),
                                Type.Literal('vue'),
                                Type.Literal('vuepress'),
                                Type.Literal('xmcp'),
                                Type.Literal('zola'),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          nodeVersion: Type.Optional(
                            Type.Union([
                              Type.Literal('10.x'),
                              Type.Literal('12.x'),
                              Type.Literal('14.x'),
                              Type.Literal('16.x'),
                              Type.Literal('18.x'),
                              Type.Literal('20.x'),
                              Type.Literal('22.x'),
                              Type.Literal('24.x'),
                              Type.Literal('26.x'),
                              Type.Literal('8.10.x'),
                            ]),
                          ),
                          outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          speedInsights: Type.Optional(
                            Type.Object({
                              canceledAt: Type.Optional(Type.Number()),
                              dataReceivedAt: Type.Optional(
                                Type.Number({
                                  description:
                                    'When the first free (not Speed Insights Plus) production data point was observed, in ms. Set once by subscriber-analytics-events; projects that already had data before this field shipped get it backfilled on their next batch, so it reads "first free data point observed", not necessarily "first ever".',
                                }),
                              ),
                              disabledAt: Type.Optional(Type.Number()),
                              enabledAt: Type.Optional(Type.Number()),
                              hasData: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              id: Type.String(),
                              paidAt: Type.Optional(Type.Number()),
                            }),
                          ),
                          vercelFlags: Type.Optional(
                            Type.Object(
                              { enabledAt: Type.Optional(Type.Number()) },
                              {
                                description:
                                  'Vercel Flags activation metadata copied from the project at deployment creation.',
                              },
                            ),
                          ),
                          webAnalytics: Type.Optional(
                            Type.Object({
                              canceledAt: Type.Optional(Type.Number()),
                              disabledAt: Type.Optional(Type.Number()),
                              enabledAt: Type.Optional(Type.Number()),
                              hasData: Type.Optional(Type.Literal(true)),
                              id: Type.String(),
                            }),
                          ),
                        }),
                        public: Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'A boolean representing if the deployment is public or not. By default this is `false`',
                          examples: [false],
                        }),
                        ready: Type.Optional(Type.Number()),
                        readyState: Type.Union(
                          [
                            Type.Literal('BLOCKED'),
                            Type.Literal('BUILDING'),
                            Type.Literal('CANCELED'),
                            Type.Literal('ERROR'),
                            Type.Literal('INITIALIZING'),
                            Type.Literal('QUEUED'),
                            Type.Literal('READY'),
                          ],
                          {
                            description:
                              'The state of the deployment. `READY` shows that the build is ready. `READY` does not show that production serves the deployment. A new production deployment starts to serve production traffic when `readySubstate` changes to `PROMOTED`.',
                            examples: ['READY'],
                          },
                        ),
                        readyStateReason: Type.Optional(Type.String()),
                        readySubstate: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('PROMOTED'),
                              Type.Literal('ROLLING'),
                              Type.Literal('STAGED'),
                            ],
                            {
                              description:
                                'The substate of a deployment when `readyState` is `READY`: - `STAGED`: production does not serve the deployment. - `ROLLING`: a rolling release sends part of the production traffic to the deployment. - `PROMOTED`: Vercel promoted the deployment to serve production traffic. The value stays after a newer deployment takes production.',
                            },
                          ),
                        ),
                        regions: Type.Array(Type.String(), {
                          description: 'The regions the deployment exists in',
                          examples: [['sfo1']],
                        }),
                        resourceConfig: Type.Optional(
                          Type.Object({
                            buildMachine: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  machineSelectionType: Type.Literal('elastic', {
                                    description:
                                      'The build ran on an elastic machine. Drives billing.',
                                  }),
                                  purchaseType: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('14cpu-28gb'),
                                        Type.Literal('basic'),
                                        Type.Literal('enhanced'),
                                        Type.Literal('standard'),
                                        Type.Literal('turbo'),
                                      ],
                                      {
                                        description:
                                          'Machine type purchased for this build. `basic` is the 2vCPU tier, recorded so the build pipeline can detect a basic build without consulting the project.',
                                      },
                                    ),
                                  ),
                                  cores: Type.Optional(
                                    Type.Number({
                                      description:
                                        'Build cores. Deployment creation sets the requested value; dispatch replaces it with the cores assigned by routing.',
                                    }),
                                  ),
                                  defaultPurchaseType: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('basic'),
                                        Type.Literal('enhanced'),
                                        Type.Literal('none'),
                                        Type.Literal('standard'),
                                      ],
                                      {
                                        description:
                                          "The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.",
                                      },
                                    ),
                                  ),
                                  memory: Type.Optional(
                                    Type.Number({
                                      description:
                                        'Build memory, in MiB. Deployment creation sets the requested value; dispatch replaces it with the memory assigned by routing.',
                                    }),
                                  ),
                                  selectionSource: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('deployment-override'),
                                        Type.Literal('elastic-algorithm'),
                                        Type.Literal('plan-default'),
                                        Type.Literal('project-setting'),
                                        Type.Literal('team-entitlement'),
                                        Type.Literal('team-setting'),
                                      ],
                                      {
                                        description:
                                          'The setting which selected the build machine when the deployment was created. Frozen here so later project or team changes do not rewrite its history.',
                                      },
                                    ),
                                  ),
                                }),
                                Type.Object({
                                  machineSelectionType: Type.Optional(
                                    Type.Literal('fixed', {
                                      description:
                                        'The build ran on a fixed machine. Drives billing.',
                                    }),
                                  ),
                                  purchaseType: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('basic'),
                                        Type.Literal('enhanced'),
                                        Type.Literal('standard'),
                                        Type.Literal('turbo'),
                                      ],
                                      { description: 'Machine type purchased for this build.' },
                                    ),
                                  ),
                                  cores: Type.Optional(
                                    Type.Number({
                                      description:
                                        'Build cores. Deployment creation sets the requested value; dispatch replaces it with the cores assigned by routing.',
                                    }),
                                  ),
                                  defaultPurchaseType: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('basic'),
                                        Type.Literal('enhanced'),
                                        Type.Literal('none'),
                                        Type.Literal('standard'),
                                      ],
                                      {
                                        description:
                                          "The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.",
                                      },
                                    ),
                                  ),
                                  memory: Type.Optional(
                                    Type.Number({
                                      description:
                                        'Build memory, in MiB. Deployment creation sets the requested value; dispatch replaces it with the memory assigned by routing.',
                                    }),
                                  ),
                                  selectionSource: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('deployment-override'),
                                        Type.Literal('elastic-algorithm'),
                                        Type.Literal('plan-default'),
                                        Type.Literal('project-setting'),
                                        Type.Literal('team-entitlement'),
                                        Type.Literal('team-setting'),
                                      ],
                                      {
                                        description:
                                          'The setting which selected the build machine when the deployment was created. Frozen here so later project or team changes do not rewrite its history.',
                                      },
                                    ),
                                  ),
                                }),
                              ]),
                            ),
                          }),
                        ),
                        routes: Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Object({
                                caseSensitive: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                check: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                continue: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                dest: Type.Optional(Type.String()),
                                destination: Type.Optional(
                                  Type.Union([
                                    Type.String(),
                                    Type.Object({
                                      path: Type.Optional(
                                        Type.String({
                                          description:
                                            'Routing-only path used to select a route inside the target service.',
                                        }),
                                      ),
                                      service: Type.String(),
                                      type: Type.Optional(
                                        Type.Literal('service', {
                                          description:
                                            'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                                        }),
                                      ),
                                    }),
                                  ]),
                                ),
                                env: Type.Optional(Type.Array(Type.String())),
                                has: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Object({
                                        type: Type.Literal('host'),
                                        value: Type.Union([
                                          Type.String(),
                                          Type.Object({
                                            eq: Type.Optional(
                                              Type.Union([Type.String(), Type.Number()]),
                                            ),
                                            gt: Type.Optional(Type.Number()),
                                            gte: Type.Optional(Type.Number()),
                                            inc: Type.Optional(Type.Array(Type.String())),
                                            lt: Type.Optional(Type.Number()),
                                            lte: Type.Optional(Type.Number()),
                                            neq: Type.Optional(Type.String()),
                                            ninc: Type.Optional(Type.Array(Type.String())),
                                            pre: Type.Optional(Type.String()),
                                            re: Type.Optional(Type.String()),
                                            suf: Type.Optional(Type.String()),
                                          }),
                                        ]),
                                      }),
                                      Type.Object({
                                        key: Type.String(),
                                        type: Type.Union([
                                          Type.Literal('cookie'),
                                          Type.Literal('header'),
                                          Type.Literal('query'),
                                        ]),
                                        value: Type.Optional(
                                          Type.Union([
                                            Type.String(),
                                            Type.Object({
                                              eq: Type.Optional(
                                                Type.Union([Type.String(), Type.Number()]),
                                              ),
                                              gt: Type.Optional(Type.Number()),
                                              gte: Type.Optional(Type.Number()),
                                              inc: Type.Optional(Type.Array(Type.String())),
                                              lt: Type.Optional(Type.Number()),
                                              lte: Type.Optional(Type.Number()),
                                              neq: Type.Optional(Type.String()),
                                              ninc: Type.Optional(Type.Array(Type.String())),
                                              pre: Type.Optional(Type.String()),
                                              re: Type.Optional(Type.String()),
                                              suf: Type.Optional(Type.String()),
                                            }),
                                          ]),
                                        ),
                                      }),
                                    ]),
                                  ),
                                ),
                                headers: Type.Optional(Type.Record(Type.String(), Type.String())),
                                important: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                locale: Type.Optional(
                                  Type.Object({
                                    cookie: Type.Optional(Type.String()),
                                    redirect: Type.Optional(
                                      Type.Record(Type.String(), Type.String()),
                                    ),
                                  }),
                                ),
                                methods: Type.Optional(Type.Array(Type.String())),
                                middleware: Type.Optional(
                                  Type.Number({
                                    description:
                                      'A middleware index in the `middleware` key under the build result',
                                  }),
                                ),
                                middlewarePath: Type.Optional(
                                  Type.String({
                                    description:
                                      'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                  }),
                                ),
                                middlewareRawSrc: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'The original middleware matchers.',
                                  }),
                                ),
                                missing: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Object({
                                        type: Type.Literal('host'),
                                        value: Type.Union([
                                          Type.String(),
                                          Type.Object({
                                            eq: Type.Optional(
                                              Type.Union([Type.String(), Type.Number()]),
                                            ),
                                            gt: Type.Optional(Type.Number()),
                                            gte: Type.Optional(Type.Number()),
                                            inc: Type.Optional(Type.Array(Type.String())),
                                            lt: Type.Optional(Type.Number()),
                                            lte: Type.Optional(Type.Number()),
                                            neq: Type.Optional(Type.String()),
                                            ninc: Type.Optional(Type.Array(Type.String())),
                                            pre: Type.Optional(Type.String()),
                                            re: Type.Optional(Type.String()),
                                            suf: Type.Optional(Type.String()),
                                          }),
                                        ]),
                                      }),
                                      Type.Object({
                                        key: Type.String(),
                                        type: Type.Union([
                                          Type.Literal('cookie'),
                                          Type.Literal('header'),
                                          Type.Literal('query'),
                                        ]),
                                        value: Type.Optional(
                                          Type.Union([
                                            Type.String(),
                                            Type.Object({
                                              eq: Type.Optional(
                                                Type.Union([Type.String(), Type.Number()]),
                                              ),
                                              gt: Type.Optional(Type.Number()),
                                              gte: Type.Optional(Type.Number()),
                                              inc: Type.Optional(Type.Array(Type.String())),
                                              lt: Type.Optional(Type.Number()),
                                              lte: Type.Optional(Type.Number()),
                                              neq: Type.Optional(Type.String()),
                                              ninc: Type.Optional(Type.Array(Type.String())),
                                              pre: Type.Optional(Type.String()),
                                              re: Type.Optional(Type.String()),
                                              suf: Type.Optional(Type.String()),
                                            }),
                                          ]),
                                        ),
                                      }),
                                    ]),
                                  ),
                                ),
                                mitigate: Type.Optional(
                                  Type.Object({
                                    action: Type.Union([
                                      Type.Literal('challenge'),
                                      Type.Literal('deny'),
                                    ]),
                                  }),
                                ),
                                override: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                respectOriginCacheControl: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                source: Type.Optional(
                                  Type.String({
                                    description:
                                      "Aliases for `src`, `dest`, and `status`. These provide consistency with the `rewrites`, `redirects`, and `headers` fields which use `source`, `destination`, and `statusCode`. During normalization, the string forms are converted to their canonical forms (`src`, `dest`, `status`) and stripped from the route object. `destination` may also be a service-targeted object, in which case routing is delegated into the named service's internal route table and the object is preserved as-is (not folded into `dest`).",
                                  }),
                                ),
                                src: Type.String(),
                                status: Type.Optional(Type.Number()),
                                statusCode: Type.Optional(Type.Number()),
                                transforms: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Object({
                                        args: Type.Optional(
                                          Type.Union([Type.String(), Type.Array(Type.String())]),
                                        ),
                                        env: Type.Optional(Type.Array(Type.String())),
                                        op: Type.Union([
                                          Type.Literal('append'),
                                          Type.Literal('delete'),
                                          Type.Literal('set'),
                                        ]),
                                        target: Type.Object({
                                          key: Type.Union([
                                            Type.String(),
                                            Type.Object({
                                              eq: Type.Optional(
                                                Type.Union([Type.String(), Type.Number()]),
                                              ),
                                              gt: Type.Optional(Type.Number()),
                                              gte: Type.Optional(Type.Number()),
                                              inc: Type.Optional(Type.Array(Type.String())),
                                              lt: Type.Optional(Type.Number()),
                                              lte: Type.Optional(Type.Number()),
                                              neq: Type.Optional(Type.String()),
                                              ninc: Type.Optional(Type.Array(Type.String())),
                                              pre: Type.Optional(Type.String()),
                                              suf: Type.Optional(Type.String()),
                                            }),
                                          ]),
                                        }),
                                        type: Type.Union([
                                          Type.Literal('request.headers'),
                                          Type.Literal('request.query'),
                                          Type.Literal('response.headers'),
                                        ]),
                                      }),
                                      Type.Object({
                                        args: Type.String(),
                                        env: Type.Optional(Type.Array(Type.String())),
                                        fallback: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                                            description:
                                              'Keep an earlier request.path value. Builders use this for fallback routes.',
                                          }),
                                        ),
                                        op: Type.Literal('set'),
                                        type: Type.Literal('request.path'),
                                      }),
                                    ]),
                                  ),
                                ),
                              }),
                              Type.Object({
                                dest: Type.Optional(Type.String()),
                                handle: Type.Union([
                                  Type.Literal('error'),
                                  Type.Literal('filesystem'),
                                  Type.Literal('hit'),
                                  Type.Literal('miss'),
                                  Type.Literal('resource'),
                                  Type.Literal('rewrite'),
                                ]),
                                src: Type.Optional(Type.String()),
                                status: Type.Optional(Type.Number()),
                              }),
                              Type.Object({
                                continue: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                middleware: Type.Literal(0),
                                src: Type.String(),
                              }),
                            ]),
                          ),
                          Type.Null(),
                        ]),
                        seatBlock: Type.Optional(
                          Type.Object(
                            {
                              blockCode: Type.Union(
                                [
                                  Type.Literal('COMMIT_AUTHOR_REQUIRED'),
                                  Type.Literal('TEAM_ACCESS_REQUIRED'),
                                ],
                                {
                                  description:
                                    'The NSNB decision code for the seat block. TODO: We should consolidate block types.',
                                },
                              ),
                              gitProvider: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('bitbucket'),
                                    Type.Literal('github'),
                                    Type.Literal('gitlab'),
                                  ],
                                  {
                                    description: 'The git provider type associated with gitUserId.',
                                  },
                                ),
                              ),
                              gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                              isVerified: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description:
                                    'Determines if the user was verified during the block. In the git integration case, the commit sender was the author.',
                                }),
                              ),
                              userId: Type.Optional(
                                Type.String({ description: 'The blocked vercel user ID.' }),
                              ),
                            },
                            { description: 'NSNB Blocked metadata' },
                          ),
                        ),
                        services: Type.Optional(
                          Type.Array(
                            Type.Union([
                              Type.Object(
                                {
                                  buildCommand: Type.Optional(Type.String()),
                                  builder: Type.Object({
                                    config: Type.Optional(
                                      Type.Object({
                                        buildCommand: Type.Optional(Type.String()),
                                        buildpack: Type.Optional(
                                          Type.String({
                                            description: 'Buildpack runtime slug (e.g. "ruby").',
                                          }),
                                        ),
                                        bundle: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        bunVersion: Type.Optional(Type.String()),
                                        daemon: Type.Optional(
                                          Type.Object(
                                            {
                                              bindings: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      env: Type.String({
                                                        description:
                                                          'Environment variable name that will store the generated value',
                                                      }),
                                                      format: Type.Literal('url', {
                                                        description:
                                                          'Generated value shape, must be `"url"`.',
                                                      }),
                                                      service: Type.String({
                                                        description:
                                                          'Target service name from `services`.',
                                                      }),
                                                      type: Type.Optional(
                                                        Type.Literal('service', {
                                                          description:
                                                            'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                                                        }),
                                                      ),
                                                    },
                                                    {
                                                      description:
                                                        'Bindings to services in the same deployment.',
                                                    },
                                                  ),
                                                  {
                                                    description:
                                                      'Bindings to services in the same deployment.',
                                                  },
                                                ),
                                              ),
                                              command: Type.Optional(Type.Array(Type.String())),
                                              entrypoint: Type.Optional(Type.String()),
                                              image: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Prebuilt Vercel Container Registry image to run instead of building one.',
                                                }),
                                              ),
                                              instances: Type.Optional(
                                                Type.Record(Type.String(), Type.Number(), {
                                                  description: 'Instance counts by region.',
                                                }),
                                              ),
                                              livenessProbe: Type.Optional(
                                                Type.Object(
                                                  {
                                                    failureThreshold: Type.Optional(Type.Number()),
                                                    httpGet: Type.Object({
                                                      host: Type.Optional(Type.String()),
                                                      httpHeaders: Type.Optional(
                                                        Type.Array(
                                                          Type.Object({
                                                            name: Type.String(),
                                                            value: Type.String(),
                                                          }),
                                                        ),
                                                      ),
                                                      path: Type.Optional(Type.String()),
                                                      port: Type.Number(),
                                                      scheme: Type.Optional(
                                                        Type.Union([
                                                          Type.Literal('HTTP'),
                                                          Type.Literal('HTTPS'),
                                                        ]),
                                                      ),
                                                    }),
                                                    initialDelaySeconds: Type.Optional(
                                                      Type.Number(),
                                                    ),
                                                    periodSeconds: Type.Optional(Type.Number()),
                                                    successThreshold: Type.Optional(Type.Number()),
                                                    timeoutSeconds: Type.Optional(Type.Number()),
                                                  },
                                                  {
                                                    description:
                                                      'A Kubernetes-style HTTP liveness probe.',
                                                  },
                                                ),
                                              ),
                                              replicas: Type.Optional(
                                                Type.Record(Type.String(), Type.Number(), {
                                                  description: 'Instance counts by region.',
                                                }),
                                              ),
                                              resources: Type.Optional(
                                                Type.Object({
                                                  requests: Type.Object({
                                                    memory: Type.Union([
                                                      Type.Literal('1Gi'),
                                                      Type.Literal('2Gi'),
                                                      Type.Literal('4Gi'),
                                                      Type.Literal('8Gi'),
                                                    ]),
                                                  }),
                                                }),
                                              ),
                                              root: Type.Optional(Type.String()),
                                              terminationGracePeriodSeconds: Type.Optional(
                                                Type.Number(),
                                              ),
                                              buildTarget: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.',
                                                }),
                                              ),
                                              name: Type.String(),
                                            },
                                            {
                                              description:
                                                'Set when this build produces the named daemon.',
                                            },
                                          ),
                                        ),
                                        debug: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        devCommand: Type.Optional(Type.String()),
                                        excludeFiles: Type.Optional(
                                          Type.Union([Type.String(), Type.Array(Type.String())]),
                                        ),
                                        framework: Type.Optional(
                                          Type.Union([Type.String(), Type.Null()]),
                                        ),
                                        functions: Type.Optional(
                                          Type.Record(
                                            Type.String(),
                                            Type.Object({
                                              affinity: Type.Optional(
                                                Type.Object({ mode: Type.Literal('strict') }),
                                              ),
                                              architecture: Type.Optional(
                                                Type.Union([
                                                  Type.Literal('arm64'),
                                                  Type.Literal('x86_64'),
                                                ]),
                                              ),
                                              excludeFiles: Type.Optional(Type.String()),
                                              experimentalTriggers: Type.Optional(
                                                Type.Array(
                                                  Type.Union([
                                                    Type.Object(
                                                      {
                                                        consumer: Type.String({
                                                          description:
                                                            'Name of the consumer group for this trigger (REQUIRED)',
                                                        }),
                                                        initialDelaySeconds: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        maxConcurrency: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        maxDeliveries: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        retryAfterSeconds: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        topic: Type.String({
                                                          description:
                                                            'Name of the queue topic to consume from (REQUIRED)',
                                                        }),
                                                        type: Type.Literal('queue/v1beta', {
                                                          description:
                                                            'Event type - must be "queue/v1beta" (REQUIRED)',
                                                        }),
                                                      },
                                                      {
                                                        description:
                                                          'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                                      },
                                                    ),
                                                    Type.Object(
                                                      {
                                                        initialDelaySeconds: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        maxConcurrency: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        maxDeliveries: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        retryAfterSeconds: Type.Optional(
                                                          Type.Number({
                                                            description:
                                                              "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                          }),
                                                        ),
                                                        topic: Type.String({
                                                          description:
                                                            'Name of the queue topic to consume from (REQUIRED)',
                                                        }),
                                                        type: Type.Literal('queue/v2beta', {
                                                          description:
                                                            'Event type - must be "queue/v2beta" (REQUIRED)',
                                                        }),
                                                      },
                                                      {
                                                        description:
                                                          'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                                      },
                                                    ),
                                                    Type.Object({
                                                      type: Type.Literal('schedule/v1beta', {
                                                        description:
                                                          'Event type - must be "schedule/v1beta" (REQUIRED)',
                                                      }),
                                                    }),
                                                  ]),
                                                ),
                                              ),
                                              functionFailoverRegions: Type.Optional(
                                                Type.Array(Type.String()),
                                              ),
                                              includeFiles: Type.Optional(Type.String()),
                                              installCommand: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                                }),
                                              ),
                                              maxConcurrency: Type.Optional(Type.Number()),
                                              maxDuration: Type.Optional(
                                                Type.Union([Type.Number(), Type.Literal('max')]),
                                              ),
                                              memory: Type.Optional(Type.Number()),
                                              perimeter: Type.Optional(Type.String()),
                                              regions: Type.Optional(Type.Array(Type.String())),
                                              runtime: Type.Optional(Type.String()),
                                              supportsCancellation: Type.Optional(
                                                Type.Union([
                                                  Type.Literal(false),
                                                  Type.Literal(true),
                                                ]),
                                              ),
                                            }),
                                          ),
                                        ),
                                        helpers: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        import: Type.Optional(
                                          Type.Record(Type.String(), Type.String()),
                                        ),
                                        includeFiles: Type.Optional(
                                          Type.Union([Type.String(), Type.Array(Type.String())]),
                                        ),
                                        installCommand: Type.Optional(Type.String()),
                                        ldsflags: Type.Optional(Type.String()),
                                        maxLambdaSize: Type.Optional(Type.String()),
                                        middleware: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        middlewareMatcher: Type.Optional(
                                          Type.Union([
                                            Type.String(),
                                            Type.Array(Type.String(), {
                                              description:
                                                'Matcher supplied outside of the middleware source module.',
                                            }),
                                          ]),
                                        ),
                                        middlewareRuntime: Type.Optional(
                                          Type.Literal('nodejs', {
                                            description:
                                              'Enforced runtime for explicitly configured Routing Middleware.',
                                          }),
                                        ),
                                        nodeVersion: Type.Optional(Type.String()),
                                        outputDirectory: Type.Optional(Type.String()),
                                        projectSettings: Type.Optional(
                                          Type.Object({
                                            autoExposeSystemEnvs: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                            buildCommand: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            commandForIgnoringBuildStep: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            createdAt: Type.Optional(Type.Number()),
                                            devCommand: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            directoryListing: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                            framework: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            gitForkProtection: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                            installCommand: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            monorepoManager: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            nodeVersion: Type.Optional(Type.String()),
                                            outputDirectory: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            rootDirectory: Type.Optional(
                                              Type.Union([Type.String(), Type.Null()]),
                                            ),
                                            sourceFilesOutsideRootDirectory: Type.Optional(
                                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                                            ),
                                            vercelFlags: Type.Optional(
                                              Type.Object({
                                                enabledAt: Type.Optional(Type.Number()),
                                              }),
                                            ),
                                          }),
                                        ),
                                        rust: Type.Optional(Type.String()),
                                        schedulesEntrypoint: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                                            description:
                                              "Set when this build serves a JavaScript or TypeScript schedule: the entrypoint's default export runs each firing, and its `export const config` sets the schedule.",
                                          }),
                                        ),
                                        schedulesModule: Type.Optional(
                                          Type.Object(
                                            { module: Type.String() },
                                            {
                                              description:
                                                "Set when this build serves a Python schedule's module: the `@schedule` handlers that importing `module` registers.",
                                            },
                                          ),
                                        ),
                                        serviceName: Type.Optional(
                                          Type.String({
                                            description:
                                              'Owning service name; scopes per-function config such as the v2beta consumer.',
                                          }),
                                        ),
                                        zeroConfig: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                      }),
                                    ),
                                    src: Type.Optional(Type.String()),
                                    use: Type.String(),
                                  }),
                                  entrypoint: Type.Optional(Type.String()),
                                  env: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.Object({
                                        service: Type.String(),
                                        type: Type.Literal('service-ref'),
                                      }),
                                    ),
                                  ),
                                  framework: Type.Optional(Type.String()),
                                  group: Type.Optional(Type.String()),
                                  handlerFunction: Type.Optional(Type.String()),
                                  installCommand: Type.Optional(Type.String()),
                                  name: Type.String(),
                                  preDeployCommand: Type.Optional(Type.String()),
                                  routePrefix: Type.Optional(Type.String()),
                                  routePrefixSource: Type.Optional(
                                    Type.Union([
                                      Type.Literal('configured'),
                                      Type.Literal('generated'),
                                    ]),
                                  ),
                                  runtime: Type.Optional(Type.String()),
                                  schedule: Type.Optional(
                                    Type.Union([Type.String(), Type.Array(Type.String())]),
                                  ),
                                  schema: Type.Literal('experimentalServices'),
                                  subdomain: Type.Optional(Type.String()),
                                  topics: Type.Optional(
                                    Type.Union([
                                      Type.Array(Type.String()),
                                      Type.Array(
                                        Type.Object({
                                          initialDelaySeconds: Type.Optional(Type.Number()),
                                          retryAfterSeconds: Type.Optional(Type.Number()),
                                          topic: Type.String(),
                                        }),
                                      ),
                                    ]),
                                  ),
                                  trigger: Type.Optional(
                                    Type.Union([
                                      Type.Literal('queue'),
                                      Type.Literal('schedule'),
                                      Type.Literal('workflow'),
                                    ]),
                                  ),
                                  type: Type.Union([
                                    Type.Literal('cron'),
                                    Type.Literal('job'),
                                    Type.Literal('web'),
                                    Type.Literal('worker'),
                                  ]),
                                  workspace: Type.String(),
                                },
                                {
                                  description:
                                    'Services detected during build from vercel.json experimentalServices or auto-detected from project structure. Used to inject service URLs as environment variables at runtime.',
                                },
                              ),
                              Type.Object(
                                {
                                  bindings: Type.Optional(
                                    Type.Array(
                                      Type.Object(
                                        {
                                          env: Type.String({
                                            description:
                                              'Environment variable name that will store the generated value',
                                          }),
                                          format: Type.Literal('url', {
                                            description: 'Generated value shape, must be `"url"`.',
                                          }),
                                          service: Type.String({
                                            description: 'Target service name from `services`.',
                                          }),
                                          type: Type.Optional(
                                            Type.Literal('service', {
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
                                  buildCommand: Type.Optional(Type.String()),
                                  builder: Type.Object(
                                    {
                                      config: Type.Optional(
                                        Type.Object({
                                          buildCommand: Type.Optional(Type.String()),
                                          buildpack: Type.Optional(
                                            Type.String({
                                              description: 'Buildpack runtime slug (e.g. "ruby").',
                                            }),
                                          ),
                                          bundle: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          bunVersion: Type.Optional(Type.String()),
                                          daemon: Type.Optional(
                                            Type.Object(
                                              {
                                                bindings: Type.Optional(
                                                  Type.Array(
                                                    Type.Object(
                                                      {
                                                        env: Type.String({
                                                          description:
                                                            'Environment variable name that will store the generated value',
                                                        }),
                                                        format: Type.Literal('url', {
                                                          description:
                                                            'Generated value shape, must be `"url"`.',
                                                        }),
                                                        service: Type.String({
                                                          description:
                                                            'Target service name from `services`.',
                                                        }),
                                                        type: Type.Optional(
                                                          Type.Literal('service', {
                                                            description:
                                                              'If present, must be `"service"` for Service-to-Service HTTP bindings.',
                                                          }),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Bindings to services in the same deployment.',
                                                      },
                                                    ),
                                                    {
                                                      description:
                                                        'Bindings to services in the same deployment.',
                                                    },
                                                  ),
                                                ),
                                                command: Type.Optional(Type.Array(Type.String())),
                                                entrypoint: Type.Optional(Type.String()),
                                                image: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Prebuilt Vercel Container Registry image to run instead of building one.',
                                                  }),
                                                ),
                                                instances: Type.Optional(
                                                  Type.Record(Type.String(), Type.Number(), {
                                                    description: 'Instance counts by region.',
                                                  }),
                                                ),
                                                livenessProbe: Type.Optional(
                                                  Type.Object(
                                                    {
                                                      failureThreshold: Type.Optional(
                                                        Type.Number(),
                                                      ),
                                                      httpGet: Type.Object({
                                                        host: Type.Optional(Type.String()),
                                                        httpHeaders: Type.Optional(
                                                          Type.Array(
                                                            Type.Object({
                                                              name: Type.String(),
                                                              value: Type.String(),
                                                            }),
                                                          ),
                                                        ),
                                                        path: Type.Optional(Type.String()),
                                                        port: Type.Number(),
                                                        scheme: Type.Optional(
                                                          Type.Union([
                                                            Type.Literal('HTTP'),
                                                            Type.Literal('HTTPS'),
                                                          ]),
                                                        ),
                                                      }),
                                                      initialDelaySeconds: Type.Optional(
                                                        Type.Number(),
                                                      ),
                                                      periodSeconds: Type.Optional(Type.Number()),
                                                      successThreshold: Type.Optional(
                                                        Type.Number(),
                                                      ),
                                                      timeoutSeconds: Type.Optional(Type.Number()),
                                                    },
                                                    {
                                                      description:
                                                        'A Kubernetes-style HTTP liveness probe.',
                                                    },
                                                  ),
                                                ),
                                                replicas: Type.Optional(
                                                  Type.Record(Type.String(), Type.Number(), {
                                                    description: 'Instance counts by region.',
                                                  }),
                                                ),
                                                resources: Type.Optional(
                                                  Type.Object({
                                                    requests: Type.Object({
                                                      memory: Type.Union([
                                                        Type.Literal('1Gi'),
                                                        Type.Literal('2Gi'),
                                                        Type.Literal('4Gi'),
                                                        Type.Literal('8Gi'),
                                                      ]),
                                                    }),
                                                  }),
                                                ),
                                                root: Type.Optional(Type.String()),
                                                terminationGracePeriodSeconds: Type.Optional(
                                                  Type.Number(),
                                                ),
                                                buildTarget: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Dockerfile stage from an `entrypoint` like `Dockerfile#worker`.',
                                                  }),
                                                ),
                                                name: Type.String(),
                                              },
                                              {
                                                description:
                                                  'Set when this build produces the named daemon.',
                                              },
                                            ),
                                          ),
                                          debug: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          devCommand: Type.Optional(Type.String()),
                                          excludeFiles: Type.Optional(
                                            Type.Union([Type.String(), Type.Array(Type.String())]),
                                          ),
                                          framework: Type.Optional(
                                            Type.Union([Type.String(), Type.Null()]),
                                          ),
                                          functions: Type.Optional(
                                            Type.Record(
                                              Type.String(),
                                              Type.Object({
                                                affinity: Type.Optional(
                                                  Type.Object({ mode: Type.Literal('strict') }),
                                                ),
                                                architecture: Type.Optional(
                                                  Type.Union([
                                                    Type.Literal('arm64'),
                                                    Type.Literal('x86_64'),
                                                  ]),
                                                ),
                                                excludeFiles: Type.Optional(Type.String()),
                                                experimentalTriggers: Type.Optional(
                                                  Type.Array(
                                                    Type.Union([
                                                      Type.Object(
                                                        {
                                                          consumer: Type.String({
                                                            description:
                                                              'Name of the consumer group for this trigger (REQUIRED)',
                                                          }),
                                                          initialDelaySeconds: Type.Optional(
                                                            Type.Number({
                                                              description:
                                                                "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                            }),
                                                          ),
                                                          maxConcurrency: Type.Optional(
                                                            Type.Number({
                                                              description:
                                                                "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                            }),
                                                          ),
                                                          maxDeliveries: Type.Optional(
                                                            Type.Number({
                                                              description:
                                                                "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                            }),
                                                          ),
                                                          retryAfterSeconds: Type.Optional(
                                                            Type.Number({
                                                              description:
                                                                "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                            }),
                                                          ),
                                                          topic: Type.String({
                                                            description:
                                                              'Name of the queue topic to consume from (REQUIRED)',
                                                          }),
                                                          type: Type.Literal('queue/v1beta', {
                                                            description:
                                                              'Event type - must be "queue/v1beta" (REQUIRED)',
                                                          }),
                                                        },
                                                        {
                                                          description:
                                                            'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                                        },
                                                      ),
                                                      Type.Object(
                                                        {
                                                          initialDelaySeconds: Type.Optional(
                                                            Type.Number({
                                                              description:
                                                                "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                            }),
                                                          ),
                                                          maxConcurrency: Type.Optional(
                                                            Type.Number({
                                                              description:
                                                                "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                            }),
                                                          ),
                                                          maxDeliveries: Type.Optional(
                                                            Type.Number({
                                                              description:
                                                                "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                            }),
                                                          ),
                                                          retryAfterSeconds: Type.Optional(
                                                            Type.Number({
                                                              description:
                                                                "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                            }),
                                                          ),
                                                          topic: Type.String({
                                                            description:
                                                              'Name of the queue topic to consume from (REQUIRED)',
                                                          }),
                                                          type: Type.Literal('queue/v2beta', {
                                                            description:
                                                              'Event type - must be "queue/v2beta" (REQUIRED)',
                                                          }),
                                                        },
                                                        {
                                                          description:
                                                            'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                                        },
                                                      ),
                                                      Type.Object({
                                                        type: Type.Literal('schedule/v1beta', {
                                                          description:
                                                            'Event type - must be "schedule/v1beta" (REQUIRED)',
                                                        }),
                                                      }),
                                                    ]),
                                                  ),
                                                ),
                                                functionFailoverRegions: Type.Optional(
                                                  Type.Array(Type.String()),
                                                ),
                                                includeFiles: Type.Optional(Type.String()),
                                                installCommand: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                                  }),
                                                ),
                                                maxConcurrency: Type.Optional(Type.Number()),
                                                maxDuration: Type.Optional(
                                                  Type.Union([Type.Number(), Type.Literal('max')]),
                                                ),
                                                memory: Type.Optional(Type.Number()),
                                                perimeter: Type.Optional(Type.String()),
                                                regions: Type.Optional(Type.Array(Type.String())),
                                                runtime: Type.Optional(Type.String()),
                                                supportsCancellation: Type.Optional(
                                                  Type.Union([
                                                    Type.Literal(false),
                                                    Type.Literal(true),
                                                  ]),
                                                ),
                                              }),
                                            ),
                                          ),
                                          helpers: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          import: Type.Optional(
                                            Type.Record(Type.String(), Type.String()),
                                          ),
                                          includeFiles: Type.Optional(
                                            Type.Union([Type.String(), Type.Array(Type.String())]),
                                          ),
                                          installCommand: Type.Optional(Type.String()),
                                          ldsflags: Type.Optional(Type.String()),
                                          maxLambdaSize: Type.Optional(Type.String()),
                                          middleware: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          middlewareMatcher: Type.Optional(
                                            Type.Union([
                                              Type.String(),
                                              Type.Array(Type.String(), {
                                                description:
                                                  'Matcher supplied outside of the middleware source module.',
                                              }),
                                            ]),
                                          ),
                                          middlewareRuntime: Type.Optional(
                                            Type.Literal('nodejs', {
                                              description:
                                                'Enforced runtime for explicitly configured Routing Middleware.',
                                            }),
                                          ),
                                          nodeVersion: Type.Optional(Type.String()),
                                          outputDirectory: Type.Optional(Type.String()),
                                          projectSettings: Type.Optional(
                                            Type.Object({
                                              autoExposeSystemEnvs: Type.Optional(
                                                Type.Union([
                                                  Type.Literal(false),
                                                  Type.Literal(true),
                                                ]),
                                              ),
                                              buildCommand: Type.Optional(
                                                Type.Union([Type.String(), Type.Null()]),
                                              ),
                                              commandForIgnoringBuildStep: Type.Optional(
                                                Type.Union([Type.String(), Type.Null()]),
                                              ),
                                              createdAt: Type.Optional(Type.Number()),
                                              devCommand: Type.Optional(
                                                Type.Union([Type.String(), Type.Null()]),
                                              ),
                                              directoryListing: Type.Optional(
                                                Type.Union([
                                                  Type.Literal(false),
                                                  Type.Literal(true),
                                                ]),
                                              ),
                                              framework: Type.Optional(
                                                Type.Union([Type.String(), Type.Null()]),
                                              ),
                                              gitForkProtection: Type.Optional(
                                                Type.Union([
                                                  Type.Literal(false),
                                                  Type.Literal(true),
                                                ]),
                                              ),
                                              installCommand: Type.Optional(
                                                Type.Union([Type.String(), Type.Null()]),
                                              ),
                                              monorepoManager: Type.Optional(
                                                Type.Union([Type.String(), Type.Null()]),
                                              ),
                                              nodeVersion: Type.Optional(Type.String()),
                                              outputDirectory: Type.Optional(
                                                Type.Union([Type.String(), Type.Null()]),
                                              ),
                                              rootDirectory: Type.Optional(
                                                Type.Union([Type.String(), Type.Null()]),
                                              ),
                                              sourceFilesOutsideRootDirectory: Type.Optional(
                                                Type.Union([
                                                  Type.Literal(false),
                                                  Type.Literal(true),
                                                ]),
                                              ),
                                              vercelFlags: Type.Optional(
                                                Type.Object({
                                                  enabledAt: Type.Optional(Type.Number()),
                                                }),
                                              ),
                                            }),
                                          ),
                                          rust: Type.Optional(Type.String()),
                                          schedulesEntrypoint: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)], {
                                              description:
                                                "Set when this build serves a JavaScript or TypeScript schedule: the entrypoint's default export runs each firing, and its `export const config` sets the schedule.",
                                            }),
                                          ),
                                          schedulesModule: Type.Optional(
                                            Type.Object(
                                              { module: Type.String() },
                                              {
                                                description:
                                                  "Set when this build serves a Python schedule's module: the `@schedule` handlers that importing `module` registers.",
                                              },
                                            ),
                                          ),
                                          serviceName: Type.Optional(
                                            Type.String({
                                              description:
                                                'Owning service name; scopes per-function config such as the v2beta consumer.',
                                            }),
                                          ),
                                          zeroConfig: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                        }),
                                      ),
                                      src: Type.Optional(Type.String()),
                                      use: Type.String(),
                                    },
                                    { description: 'Builder selected by the resolver.' },
                                  ),
                                  cleanUrls: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  command: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'Command override for `runtime: "container"` services.',
                                    }),
                                  ),
                                  devCommand: Type.Optional(Type.String()),
                                  entrypoint: Type.Optional(
                                    Type.String({
                                      description:
                                        'Resolved entrypoint, relative to the service root.',
                                    }),
                                  ),
                                  framework: Type.Optional(Type.String()),
                                  functions: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.Object(
                                        {
                                          affinity: Type.Optional(
                                            Type.Object({ mode: Type.Literal('strict') }),
                                          ),
                                          architecture: Type.Optional(
                                            Type.Union([
                                              Type.Literal('arm64'),
                                              Type.Literal('x86_64'),
                                            ]),
                                          ),
                                          excludeFiles: Type.Optional(Type.String()),
                                          experimentalTriggers: Type.Optional(
                                            Type.Array(
                                              Type.Union([
                                                Type.Object(
                                                  {
                                                    consumer: Type.String({
                                                      description:
                                                        'Name of the consumer group for this trigger (REQUIRED)',
                                                    }),
                                                    initialDelaySeconds: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                      }),
                                                    ),
                                                    maxConcurrency: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                      }),
                                                    ),
                                                    maxDeliveries: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                      }),
                                                    ),
                                                    retryAfterSeconds: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                      }),
                                                    ),
                                                    topic: Type.String({
                                                      description:
                                                        'Name of the queue topic to consume from (REQUIRED)',
                                                    }),
                                                    type: Type.Literal('queue/v1beta', {
                                                      description:
                                                        'Event type - must be "queue/v1beta" (REQUIRED)',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'Queue trigger input event for v1beta (from vercel.json config). Requires explicit consumer name.',
                                                  },
                                                ),
                                                Type.Object(
                                                  {
                                                    initialDelaySeconds: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          "Initial delay in seconds before first execution attempt (OPTIONAL) Must be 0 or greater. Use 0 for no initial delay. Behavior when not specified depends on the server's default configuration.",
                                                      }),
                                                    ),
                                                    maxConcurrency: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          "Maximum number of concurrent executions for this consumer (OPTIONAL) Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                      }),
                                                    ),
                                                    maxDeliveries: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          "Maximum number of delivery attempts for message processing (OPTIONAL) This represents the total number of times a message can be delivered, not the number of retries. Must be at least 1 if specified. Behavior when not specified depends on the server's default configuration.",
                                                      }),
                                                    ),
                                                    retryAfterSeconds: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          "Delay in seconds before retrying failed executions (OPTIONAL) Behavior when not specified depends on the server's default configuration.",
                                                      }),
                                                    ),
                                                    topic: Type.String({
                                                      description:
                                                        'Name of the queue topic to consume from (REQUIRED)',
                                                    }),
                                                    type: Type.Literal('queue/v2beta', {
                                                      description:
                                                        'Event type - must be "queue/v2beta" (REQUIRED)',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'Queue trigger input event for v2beta (from vercel.json config). Consumer name is implicitly derived from the function path. Only one trigger per function is allowed.',
                                                  },
                                                ),
                                                Type.Object({
                                                  type: Type.Literal('schedule/v1beta', {
                                                    description:
                                                      'Event type - must be "schedule/v1beta" (REQUIRED)',
                                                  }),
                                                }),
                                              ]),
                                            ),
                                          ),
                                          functionFailoverRegions: Type.Optional(
                                            Type.Array(Type.String()),
                                          ),
                                          includeFiles: Type.Optional(Type.String()),
                                          installCommand: Type.Optional(
                                            Type.String({
                                              description:
                                                'Overrides how dependencies are installed for this function. An empty string skips the install. Only honored by `@vercel/node`.',
                                            }),
                                          ),
                                          maxConcurrency: Type.Optional(Type.Number()),
                                          maxDuration: Type.Optional(
                                            Type.Union([Type.Number(), Type.Literal('max')]),
                                          ),
                                          memory: Type.Optional(Type.Number()),
                                          perimeter: Type.Optional(Type.String()),
                                          regions: Type.Optional(Type.Array(Type.String())),
                                          runtime: Type.Optional(Type.String()),
                                          supportsCancellation: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                        },
                                        {
                                          description:
                                            'Function configuration scoped to this service.',
                                        },
                                      ),
                                      {
                                        description:
                                          'Function configuration scoped to this service.',
                                      },
                                    ),
                                  ),
                                  headers: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        has: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                type: Type.Literal('host'),
                                                value: Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              }),
                                              Type.Object({
                                                key: Type.String(),
                                                type: Type.Union([
                                                  Type.Literal('cookie'),
                                                  Type.Literal('header'),
                                                  Type.Literal('query'),
                                                ]),
                                                value: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                ),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        headers: Type.Array(
                                          Type.Object({ key: Type.String(), value: Type.String() }),
                                        ),
                                        missing: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                type: Type.Literal('host'),
                                                value: Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              }),
                                              Type.Object({
                                                key: Type.String(),
                                                type: Type.Union([
                                                  Type.Literal('cookie'),
                                                  Type.Literal('header'),
                                                  Type.Literal('query'),
                                                ]),
                                                value: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                ),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        source: Type.String(),
                                      }),
                                    ),
                                  ),
                                  ignoreCommand: Type.Optional(Type.String()),
                                  image: Type.Optional(
                                    Type.String({
                                      description:
                                        'Prebuilt image the service runs instead of building one.',
                                    }),
                                  ),
                                  installCommand: Type.Optional(Type.String()),
                                  name: Type.String(),
                                  outputDirectory: Type.Optional(Type.String()),
                                  proxy: Type.Optional(
                                    Type.Object(
                                      {
                                        entrypoint: Type.String({
                                          description:
                                            "A `.js` or `.ts` file path, or a Python `module:attr` entrypoint. Relative to the project root for the top-level `proxy`, and to the service's `root` for a service's `proxy`.",
                                        }),
                                        matcher: Type.Optional(
                                          Type.Union([
                                            Type.String(),
                                            Type.Array(Type.String(), {
                                              description:
                                                'Path matcher or matchers that select requests for the proxy.',
                                            }),
                                          ]),
                                        ),
                                      },
                                      { description: 'Routing Middleware for this service.' },
                                    ),
                                  ),
                                  redirects: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        destination: Type.String(),
                                        env: Type.Optional(Type.Array(Type.String())),
                                        has: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                type: Type.Literal('host'),
                                                value: Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              }),
                                              Type.Object({
                                                key: Type.String(),
                                                type: Type.Union([
                                                  Type.Literal('cookie'),
                                                  Type.Literal('header'),
                                                  Type.Literal('query'),
                                                ]),
                                                value: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                ),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        missing: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                type: Type.Literal('host'),
                                                value: Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              }),
                                              Type.Object({
                                                key: Type.String(),
                                                type: Type.Union([
                                                  Type.Literal('cookie'),
                                                  Type.Literal('header'),
                                                  Type.Literal('query'),
                                                ]),
                                                value: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                ),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        permanent: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        source: Type.String(),
                                        statusCode: Type.Optional(Type.Number()),
                                      }),
                                    ),
                                  ),
                                  rewrites: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        destination: Type.Union([
                                          Type.String(),
                                          Type.Object({
                                            path: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Routing-only path used to select a route inside the target service.',
                                              }),
                                            ),
                                            service: Type.String(),
                                            type: Type.Optional(
                                              Type.Literal('service', {
                                                description:
                                                  'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                                              }),
                                            ),
                                          }),
                                        ]),
                                        env: Type.Optional(Type.Array(Type.String())),
                                        has: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                type: Type.Literal('host'),
                                                value: Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              }),
                                              Type.Object({
                                                key: Type.String(),
                                                type: Type.Union([
                                                  Type.Literal('cookie'),
                                                  Type.Literal('header'),
                                                  Type.Literal('query'),
                                                ]),
                                                value: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                ),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        missing: Type.Optional(
                                          Type.Array(
                                            Type.Union([
                                              Type.Object({
                                                type: Type.Literal('host'),
                                                value: Type.Union([
                                                  Type.String(),
                                                  Type.Object({
                                                    eq: Type.Optional(
                                                      Type.Union([Type.String(), Type.Number()]),
                                                    ),
                                                    gt: Type.Optional(Type.Number()),
                                                    gte: Type.Optional(Type.Number()),
                                                    inc: Type.Optional(Type.Array(Type.String())),
                                                    lt: Type.Optional(Type.Number()),
                                                    lte: Type.Optional(Type.Number()),
                                                    neq: Type.Optional(Type.String()),
                                                    ninc: Type.Optional(Type.Array(Type.String())),
                                                    pre: Type.Optional(Type.String()),
                                                    re: Type.Optional(Type.String()),
                                                    suf: Type.Optional(Type.String()),
                                                  }),
                                                ]),
                                              }),
                                              Type.Object({
                                                key: Type.String(),
                                                type: Type.Union([
                                                  Type.Literal('cookie'),
                                                  Type.Literal('header'),
                                                  Type.Literal('query'),
                                                ]),
                                                value: Type.Optional(
                                                  Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                ),
                                              }),
                                            ]),
                                          ),
                                        ),
                                        respectOriginCacheControl: Type.Optional(
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ),
                                        source: Type.String(),
                                        statusCode: Type.Optional(Type.Number()),
                                        transforms: Type.Optional(
                                          Type.Array(
                                            Type.Object({
                                              args: Type.String(),
                                              env: Type.Optional(Type.Array(Type.String())),
                                              fallback: Type.Optional(
                                                Type.Union(
                                                  [Type.Literal(false), Type.Literal(true)],
                                                  {
                                                    description:
                                                      'Keep an earlier request.path value. Builders use this for fallback routes.',
                                                  },
                                                ),
                                              ),
                                              op: Type.Literal('set'),
                                              type: Type.Literal('request.path'),
                                            }),
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                  root: Type.String({
                                    description:
                                      'Path to the service root, relative to the project root.',
                                  }),
                                  routes: Type.Optional(
                                    Type.Array(
                                      Type.Union([
                                        Type.Object({
                                          caseSensitive: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          check: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          continue: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          dest: Type.Optional(Type.String()),
                                          destination: Type.Optional(
                                            Type.Union([
                                              Type.String(),
                                              Type.Object({
                                                path: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Routing-only path used to select a route inside the target service.',
                                                  }),
                                                ),
                                                service: Type.String(),
                                                type: Type.Optional(
                                                  Type.Literal('service', {
                                                    description:
                                                      'Optional explicit format marker. The destination is identified by the presence of `service`, so `type` is no longer required.',
                                                  }),
                                                ),
                                              }),
                                            ]),
                                          ),
                                          env: Type.Optional(Type.Array(Type.String())),
                                          has: Type.Optional(
                                            Type.Array(
                                              Type.Union([
                                                Type.Object({
                                                  type: Type.Literal('host'),
                                                  value: Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                }),
                                                Type.Object({
                                                  key: Type.String(),
                                                  type: Type.Union([
                                                    Type.Literal('cookie'),
                                                    Type.Literal('header'),
                                                    Type.Literal('query'),
                                                  ]),
                                                  value: Type.Optional(
                                                    Type.Union([
                                                      Type.String(),
                                                      Type.Object({
                                                        eq: Type.Optional(
                                                          Type.Union([
                                                            Type.String(),
                                                            Type.Number(),
                                                          ]),
                                                        ),
                                                        gt: Type.Optional(Type.Number()),
                                                        gte: Type.Optional(Type.Number()),
                                                        inc: Type.Optional(
                                                          Type.Array(Type.String()),
                                                        ),
                                                        lt: Type.Optional(Type.Number()),
                                                        lte: Type.Optional(Type.Number()),
                                                        neq: Type.Optional(Type.String()),
                                                        ninc: Type.Optional(
                                                          Type.Array(Type.String()),
                                                        ),
                                                        pre: Type.Optional(Type.String()),
                                                        re: Type.Optional(Type.String()),
                                                        suf: Type.Optional(Type.String()),
                                                      }),
                                                    ]),
                                                  ),
                                                }),
                                              ]),
                                            ),
                                          ),
                                          headers: Type.Optional(
                                            Type.Record(Type.String(), Type.String()),
                                          ),
                                          important: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          locale: Type.Optional(
                                            Type.Object({
                                              cookie: Type.Optional(Type.String()),
                                              redirect: Type.Optional(
                                                Type.Record(Type.String(), Type.String()),
                                              ),
                                            }),
                                          ),
                                          methods: Type.Optional(Type.Array(Type.String())),
                                          middleware: Type.Optional(
                                            Type.Number({
                                              description:
                                                'A middleware index in the `middleware` key under the build result',
                                            }),
                                          ),
                                          middlewarePath: Type.Optional(
                                            Type.String({
                                              description:
                                                'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                            }),
                                          ),
                                          middlewareRawSrc: Type.Optional(
                                            Type.Array(Type.String(), {
                                              description: 'The original middleware matchers.',
                                            }),
                                          ),
                                          missing: Type.Optional(
                                            Type.Array(
                                              Type.Union([
                                                Type.Object({
                                                  type: Type.Literal('host'),
                                                  value: Type.Union([
                                                    Type.String(),
                                                    Type.Object({
                                                      eq: Type.Optional(
                                                        Type.Union([Type.String(), Type.Number()]),
                                                      ),
                                                      gt: Type.Optional(Type.Number()),
                                                      gte: Type.Optional(Type.Number()),
                                                      inc: Type.Optional(Type.Array(Type.String())),
                                                      lt: Type.Optional(Type.Number()),
                                                      lte: Type.Optional(Type.Number()),
                                                      neq: Type.Optional(Type.String()),
                                                      ninc: Type.Optional(
                                                        Type.Array(Type.String()),
                                                      ),
                                                      pre: Type.Optional(Type.String()),
                                                      re: Type.Optional(Type.String()),
                                                      suf: Type.Optional(Type.String()),
                                                    }),
                                                  ]),
                                                }),
                                                Type.Object({
                                                  key: Type.String(),
                                                  type: Type.Union([
                                                    Type.Literal('cookie'),
                                                    Type.Literal('header'),
                                                    Type.Literal('query'),
                                                  ]),
                                                  value: Type.Optional(
                                                    Type.Union([
                                                      Type.String(),
                                                      Type.Object({
                                                        eq: Type.Optional(
                                                          Type.Union([
                                                            Type.String(),
                                                            Type.Number(),
                                                          ]),
                                                        ),
                                                        gt: Type.Optional(Type.Number()),
                                                        gte: Type.Optional(Type.Number()),
                                                        inc: Type.Optional(
                                                          Type.Array(Type.String()),
                                                        ),
                                                        lt: Type.Optional(Type.Number()),
                                                        lte: Type.Optional(Type.Number()),
                                                        neq: Type.Optional(Type.String()),
                                                        ninc: Type.Optional(
                                                          Type.Array(Type.String()),
                                                        ),
                                                        pre: Type.Optional(Type.String()),
                                                        re: Type.Optional(Type.String()),
                                                        suf: Type.Optional(Type.String()),
                                                      }),
                                                    ]),
                                                  ),
                                                }),
                                              ]),
                                            ),
                                          ),
                                          mitigate: Type.Optional(
                                            Type.Object({
                                              action: Type.Union([
                                                Type.Literal('challenge'),
                                                Type.Literal('deny'),
                                              ]),
                                            }),
                                          ),
                                          override: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          respectOriginCacheControl: Type.Optional(
                                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          ),
                                          source: Type.Optional(
                                            Type.String({
                                              description:
                                                "Aliases for `src`, `dest`, and `status`. These provide consistency with the `rewrites`, `redirects`, and `headers` fields which use `source`, `destination`, and `statusCode`. During normalization, the string forms are converted to their canonical forms (`src`, `dest`, `status`) and stripped from the route object. `destination` may also be a service-targeted object, in which case routing is delegated into the named service's internal route table and the object is preserved as-is (not folded into `dest`).",
                                            }),
                                          ),
                                          src: Type.String(),
                                          status: Type.Optional(Type.Number()),
                                          statusCode: Type.Optional(Type.Number()),
                                          transforms: Type.Optional(
                                            Type.Array(
                                              Type.Union([
                                                Type.Object({
                                                  args: Type.Optional(
                                                    Type.Union([
                                                      Type.String(),
                                                      Type.Array(Type.String()),
                                                    ]),
                                                  ),
                                                  env: Type.Optional(Type.Array(Type.String())),
                                                  op: Type.Union([
                                                    Type.Literal('append'),
                                                    Type.Literal('delete'),
                                                    Type.Literal('set'),
                                                  ]),
                                                  target: Type.Object({
                                                    key: Type.Union([
                                                      Type.String(),
                                                      Type.Object({
                                                        eq: Type.Optional(
                                                          Type.Union([
                                                            Type.String(),
                                                            Type.Number(),
                                                          ]),
                                                        ),
                                                        gt: Type.Optional(Type.Number()),
                                                        gte: Type.Optional(Type.Number()),
                                                        inc: Type.Optional(
                                                          Type.Array(Type.String()),
                                                        ),
                                                        lt: Type.Optional(Type.Number()),
                                                        lte: Type.Optional(Type.Number()),
                                                        neq: Type.Optional(Type.String()),
                                                        ninc: Type.Optional(
                                                          Type.Array(Type.String()),
                                                        ),
                                                        pre: Type.Optional(Type.String()),
                                                        suf: Type.Optional(Type.String()),
                                                      }),
                                                    ]),
                                                  }),
                                                  type: Type.Union([
                                                    Type.Literal('request.headers'),
                                                    Type.Literal('request.query'),
                                                    Type.Literal('response.headers'),
                                                  ]),
                                                }),
                                                Type.Object({
                                                  args: Type.String(),
                                                  env: Type.Optional(Type.Array(Type.String())),
                                                  fallback: Type.Optional(
                                                    Type.Union(
                                                      [Type.Literal(false), Type.Literal(true)],
                                                      {
                                                        description:
                                                          'Keep an earlier request.path value. Builders use this for fallback routes.',
                                                      },
                                                    ),
                                                  ),
                                                  op: Type.Literal('set'),
                                                  type: Type.Literal('request.path'),
                                                }),
                                              ]),
                                            ),
                                          ),
                                        }),
                                        Type.Object({
                                          dest: Type.Optional(Type.String()),
                                          handle: Type.Union([
                                            Type.Literal('error'),
                                            Type.Literal('filesystem'),
                                            Type.Literal('hit'),
                                            Type.Literal('miss'),
                                            Type.Literal('resource'),
                                            Type.Literal('rewrite'),
                                          ]),
                                          src: Type.Optional(Type.String()),
                                          status: Type.Optional(Type.Number()),
                                        }),
                                      ]),
                                    ),
                                  ),
                                  runtime: Type.Optional(Type.String()),
                                  schema: Type.Literal('experimentalServicesV2'),
                                  trailingSlash: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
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
                        softDeletedByRetention: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)], {
                            description:
                              'flag to indicate if the deployment was deleted by retention policy',
                            examples: ['true'],
                          }),
                        ),
                        source: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('api-trigger-git-deploy'),
                              Type.Literal('cli'),
                              Type.Literal('clone/repo'),
                              Type.Literal('drop'),
                              Type.Literal('git'),
                              Type.Literal('git-deploy-hook'),
                              Type.Literal('import'),
                              Type.Literal('import/repo'),
                              Type.Literal('redeploy'),
                              Type.Literal('v0-web'),
                            ],
                            {
                              description:
                                'Where was the deployment created from. Best-effort guess for metrics only — not authoritative; do not gate behavior on it.',
                              examples: ['cli'],
                            },
                          ),
                        ),
                        status: Type.Union([
                          Type.Literal('BLOCKED'),
                          Type.Literal('BUILDING'),
                          Type.Literal('CANCELED'),
                          Type.Literal('ERROR'),
                          Type.Literal('INITIALIZING'),
                          Type.Literal('QUEUED'),
                          Type.Literal('READY'),
                        ]),
                        target: Type.Optional(
                          Type.Union([
                            Type.Union([Type.Literal('production'), Type.Literal('staging')], {
                              description:
                                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned. `null` value indicates the "preview" deployment.',
                              examples: [null],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        team: Type.Optional(
                          Type.Object(
                            {
                              avatar: Type.Optional(Type.String()),
                              id: Type.String(),
                              name: Type.String(),
                              slug: Type.String(),
                            },
                            { description: 'The team that owns the deployment if any' },
                          ),
                        ),
                        ttyBuildLogs: Type.Optional(
                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                        ),
                        type: Type.Literal('LAMBDAS'),
                        undeletedAt: Type.Optional(
                          Type.Number({
                            description:
                              'A number containing the date when the deployment was undeleted at milliseconds',
                            examples: [1540257589405],
                          }),
                        ),
                        url: Type.String({
                          description: 'A string with the unique URL of the deployment',
                          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                        }),
                        userAliases: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'An array of domains that were provided by the user when creating the Deployment.',
                            examples: [['sub1.example.com', 'sub2.example.com']],
                          }),
                        ),
                        userConfiguredDeploymentId: Type.Optional(
                          Type.String({
                            description:
                              "Since January 2025 User-configured deployment ID for skew protection with pre-built deployments. This is set when users configure a custom deploymentId in their next.config.js file. This allows Next.js to use skew protection even when deployments are pre-built outside of Vercel's build system.",
                            examples: ['abc123'],
                          }),
                        ),
                        version: Type.Literal(2, {
                          description:
                            'The platform version that was used to create the deployment.',
                          examples: [2],
                        }),
                      },
                      {
                        description:
                          'Returns the newly created deployment object. Poll `readyState` to track build progress. See https://vercel.com/docs/deployments/deployment-states for possible states.',
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description:
            'The account is missing a payment so payment method must be updated\nPro customers are allowed to deploy Serverless Functions to up to `proMaxRegions` regions, or if the project was created before the limit was introduced.\nDeploying to Serverless Functions to multiple regions requires a plan update',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: 'The deployment project is being transferred' },
        '410': { description: '' },
        '426': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
        '503': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          forceNew: Type.Optional(
            Type.Union([Type.Literal('0'), Type.Literal('1')], {
              description:
                'Forces a new deployment even if there is a previous similar deployment. Set to `1` to bypass deployment deduplication and always trigger a fresh build.',
              examples: ['1'],
            }),
          ),
          skipAutoDetectionConfirmation: Type.Optional(
            Type.Union([Type.Literal('0'), Type.Literal('1')], {
              description:
                'Set to `1` to skip framework auto-detection and proceed without confirmation. By default, if Vercel detects a framework that differs from the project setting, the API returns a `400` asking you to confirm. Use this to suppress that check in automated pipelines.',
              examples: ['1'],
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            buildMachine: Type.Optional(
              Type.Literal('turbo', {
                description:
                  'Selects a custom build machine for this deployment without changing project settings.',
              }),
            ),
            customEnvironmentSlugOrId: Type.Optional(
              Type.String({
                description:
                  'The slug or ID of a custom environment to deploy to, overriding the default target environment. When omitted, the deployment targets the environment inferred from the branch (production or preview).',
                examples: ['staging'],
              }),
            ),
            deploymentId: Type.Optional(
              Type.String({
                description:
                  'The ID of an existing deployment to redeploy. All project settings and environment variables are inherited from the original unless explicitly overridden in this request. The redeployment gets a new ID, URL, and build.',
                examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'],
              }),
            ),
            files: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Object(
                    {
                      data: Type.String({
                        description:
                          'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                      }),
                      encoding: Type.Optional(
                        Type.Union([Type.Literal('base64'), Type.Literal('utf-8')], {
                          description:
                            'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                        }),
                      ),
                      file: Type.String({
                        description: 'The file name including the whole path',
                        examples: ['folder/file.js'],
                      }),
                    },
                    {
                      additionalProperties: false,
                      description: 'Used in the case you want to inline a file inside the request',
                    },
                  ),
                  Type.Object(
                    {
                      file: Type.String({
                        description: 'The file path relative to the project root',
                        examples: ['folder/file.js'],
                      }),
                      sha: Type.Optional(
                        Type.String({
                          description:
                            'The file contents hashed with SHA1, used to check the integrity',
                        }),
                      ),
                      size: Type.Optional(Type.Integer({ description: 'The file size in bytes' })),
                    },
                    {
                      additionalProperties: false,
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
            gitAccessToken: Type.Optional(
              Type.String({
                maxLength: 1024,
                description:
                  'Available only to Vercel platform accounts. A read-only GitHub access token scoped to the requested repository. Use a token with a lifetime of 24 hours or less that remains valid until source retrieval completes.',
                writeOnly: true,
              }),
            ),
            gitMetadata: Type.Optional(
              Type.Object(
                {
                  remoteUrl: Type.Optional(
                    Type.String({
                      description: "The git repository's remote origin url",
                      examples: ['https://github.com/vercel/next.js'],
                    }),
                  ),
                  commitAuthorName: Type.Optional(
                    Type.String({
                      description: 'The name of the author of the commit',
                      examples: ['kyliau'],
                    }),
                  ),
                  commitAuthorEmail: Type.Optional(
                    Type.String({
                      description: 'The email of the author of the commit',
                      examples: ['kyliau@example.com'],
                    }),
                  ),
                  commitMessage: Type.Optional(
                    Type.String({
                      description: 'The commit message',
                      examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
                    }),
                  ),
                  commitRef: Type.Optional(
                    Type.String({
                      description: 'The branch on which the commit was made',
                      examples: ['main'],
                    }),
                  ),
                  commitSha: Type.Optional(
                    Type.String({
                      description: 'The hash of the commit',
                      examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'],
                    }),
                  ),
                  dirty: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether or not there have been modifications to the working tree since the latest commit',
                      examples: [true],
                    }),
                  ),
                  ci: Type.Optional(
                    Type.Boolean({
                      description: 'True if process.env.CI was set when deploying',
                      examples: [true],
                    }),
                  ),
                  ciType: Type.Optional(
                    Type.String({
                      description: 'The type of CI system used',
                      examples: ['github-actions'],
                    }),
                  ),
                  ciGitProviderUsername: Type.Optional(
                    Type.String({
                      description:
                        'The username used for the Git Provider (e.g. GitHub) if their CI (e.g. GitHub Actions) was used, if available',
                      examples: ['rauchg'],
                    }),
                  ),
                  ciGitRepoVisibility: Type.Optional(
                    Type.String({
                      description:
                        'The visibility of the Git repository if their CI (e.g. GitHub Actions) was used, if available',
                      examples: ['private'],
                    }),
                  ),
                  rootDirectory: Type.Optional(
                    Type.String({
                      description:
                        'Path of the deployed directory relative to the detected git repository root. Empty string when deploying from the repository root.',
                      examples: ['apps/web'],
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Populates initial git metadata for different git providers.',
                },
              ),
            ),
            gitSource: Type.Optional(
              Type.Union(
                [
                  Type.Object({
                    type: Type.Literal('vercel'),
                    repoId: Type.String({
                      description: 'The stable Vercel Git repository ID.',
                      examples: [123456789],
                    }),
                    sha: Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                  }),
                  Type.Object({
                    ref: Type.String({ examples: ['main'] }),
                    repoId: Type.Union([Type.Number(), Type.String()], { examples: [123456789] }),
                    sha: Type.Optional(
                      Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                    ),
                    type: Type.Literal('github'),
                  }),
                  Type.Object({
                    org: Type.String({ examples: ['vercel'] }),
                    ref: Type.String({ examples: ['main'] }),
                    repo: Type.String({ examples: ['next.js'] }),
                    sha: Type.Optional(
                      Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                    ),
                    type: Type.Literal('github'),
                  }),
                  Type.Object({
                    ref: Type.String({ examples: ['main'] }),
                    repoId: Type.Union([Type.Number(), Type.String()], { examples: [123456789] }),
                    sha: Type.Optional(
                      Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                    ),
                    type: Type.Literal('github-limited'),
                  }),
                  Type.Object({
                    org: Type.String({ examples: ['vercel'] }),
                    ref: Type.String({ examples: ['main'] }),
                    repo: Type.String({ examples: ['next.js'] }),
                    sha: Type.Optional(
                      Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                    ),
                    type: Type.Literal('github-limited'),
                  }),
                  Type.Object({
                    projectId: Type.Union([Type.Number(), Type.String()], {
                      examples: [987654321],
                    }),
                    ref: Type.String({ examples: ['main'] }),
                    sha: Type.Optional(
                      Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                    ),
                    type: Type.Literal('gitlab'),
                  }),
                  Type.Object({
                    ref: Type.String({ examples: ['main'] }),
                    repoUuid: Type.String({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
                    sha: Type.Optional(
                      Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                    ),
                    type: Type.Literal('bitbucket'),
                    workspaceUuid: Type.Optional(
                      Type.String({ examples: ['987e6543-e21b-12d3-a456-426614174000'] }),
                    ),
                  }),
                  Type.Object({
                    owner: Type.String({ examples: ['bitbucket_user'] }),
                    ref: Type.String({ examples: ['main'] }),
                    sha: Type.Optional(
                      Type.String({ examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'] }),
                    ),
                    slug: Type.String({ examples: ['my-awesome-project'] }),
                    type: Type.Literal('bitbucket'),
                  }),
                  Type.Object(
                    {
                      owner: Type.Optional(
                        Type.String({
                          description:
                            'The Origin workspace slug. Optional because Vercel resolves it from the linked project.',
                          examples: ['bitbucket_user'],
                        }),
                      ),
                      ref: Type.String({
                        description: 'The branch or Git reference to deploy.',
                        examples: ['main'],
                      }),
                      repo: Type.Optional(
                        Type.String({
                          description:
                            'The Origin repository name. Optional because Vercel resolves it from the linked project.',
                          examples: ['next.js'],
                        }),
                      ),
                      repoId: Type.String({
                        description:
                          'The stable Origin repository ID. Read it from the `link.repoId` field returned by the project API.',
                        examples: [123456789],
                      }),
                      sha: Type.Optional(
                        Type.String({
                          description:
                            'The commit SHA to deploy. When omitted, Vercel resolves the latest commit on `ref`.',
                          examples: ['a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0'],
                        }),
                      ),
                      type: Type.Literal('cursor-origin'),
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
            meta: Type.Optional(
              Type.Record(Type.String(), Type.String({ maxLength: 65536 }), {
                maxProperties: 100,
                description:
                  "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment. For deployments created with a Cursor Origin `gitSource`, Vercel automatically adds `cursorOriginDeployment`, `cursorOriginCommitSha`, `cursorOriginCommitRef`, `cursorOriginCommitMessage`, `cursorOriginCommitAuthorName`, `cursorOriginCommitAuthorEmail` when available, `cursorOriginOwner`, `cursorOriginRepo`, `cursorOriginRepoId`, and `cursorOriginPrId` for pull request deployments.",
                examples: [{ foo: 'bar' }],
              }),
            ),
            monorepoManager: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.String({
              description: 'A string with the project name used in the deployment URL',
              examples: ['my-instant-deployment'],
            }),
            project: Type.Optional(
              Type.String({
                description:
                  'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
                examples: ['my-deployment-project'],
              }),
            ),
            projectSettings: Type.Optional(
              Type.Object(
                {
                  buildCommand: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The build command for this project. When `null` is used this value will be automatically detected',
                        examples: ['next build'],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  commandForIgnoringBuildStep: Type.Optional(
                    Type.Union([Type.String({ maxLength: 256 }), Type.Null()]),
                  ),
                  devCommand: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The dev command for this project. When `null` is used this value will be automatically detected',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  framework: Type.Optional(
                    Type.Union([
                      Type.Union(
                        [
                          Type.Literal('services'),
                          Type.Literal('container'),
                          Type.Literal('blitzjs'),
                          Type.Literal('nextjs'),
                          Type.Literal('gatsby'),
                          Type.Literal('remix'),
                          Type.Literal('react-router'),
                          Type.Literal('astro'),
                          Type.Literal('hexo'),
                          Type.Literal('eleventy'),
                          Type.Literal('docusaurus-2'),
                          Type.Literal('docusaurus'),
                          Type.Literal('preact'),
                          Type.Literal('solidstart-1'),
                          Type.Literal('solidstart'),
                          Type.Literal('dojo'),
                          Type.Literal('ember'),
                          Type.Literal('vue'),
                          Type.Literal('scully'),
                          Type.Literal('ionic-angular'),
                          Type.Literal('angular'),
                          Type.Literal('polymer'),
                          Type.Literal('svelte'),
                          Type.Literal('sveltekit'),
                          Type.Literal('sveltekit-1'),
                          Type.Literal('ionic-react'),
                          Type.Literal('create-react-app'),
                          Type.Literal('gridsome'),
                          Type.Literal('umijs'),
                          Type.Literal('sapper'),
                          Type.Literal('saber'),
                          Type.Literal('stencil'),
                          Type.Literal('nuxtjs'),
                          Type.Literal('redwoodjs'),
                          Type.Literal('hugo'),
                          Type.Literal('jekyll'),
                          Type.Literal('brunch'),
                          Type.Literal('middleman'),
                          Type.Literal('zola'),
                          Type.Literal('hydrogen'),
                          Type.Literal('vite'),
                          Type.Literal('tanstack-start'),
                          Type.Literal('tanstack-start-lovable'),
                          Type.Literal('vitepress'),
                          Type.Literal('vuepress'),
                          Type.Literal('parcel'),
                          Type.Literal('fastapi'),
                          Type.Literal('flask'),
                          Type.Literal('fasthtml'),
                          Type.Literal('django'),
                          Type.Literal('ash'),
                          Type.Literal('factory-eve'),
                          Type.Literal('eve'),
                          Type.Literal('sanity'),
                          Type.Literal('sanity-v2'),
                          Type.Literal('storybook'),
                          Type.Literal('nitro'),
                          Type.Literal('hono'),
                          Type.Literal('express'),
                          Type.Literal('h3'),
                          Type.Literal('koa'),
                          Type.Literal('nestjs'),
                          Type.Literal('elysia'),
                          Type.Literal('fastify'),
                          Type.Literal('xmcp'),
                          Type.Literal('python'),
                          Type.Literal('ruby'),
                          Type.Literal('rust'),
                          Type.Literal('axum'),
                          Type.Literal('actix-web'),
                          Type.Literal('bun'),
                          Type.Literal('node'),
                          Type.Literal('go'),
                          Type.Literal('mastra'),
                        ],
                        {
                          description:
                            'The framework that is being used for this project. When `null` is used no framework is selected',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  installCommand: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The install command for this project. When `null` is used this value will be automatically detected',
                        examples: ['pnpm install'],
                      }),
                      Type.Null(),
                    ]),
                  ),
                  nodeVersion: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('26.x'),
                        Type.Literal('24.x'),
                        Type.Literal('22.x'),
                        Type.Literal('20.x'),
                        Type.Literal('18.x'),
                        Type.Literal('16.x'),
                        Type.Literal('14.x'),
                        Type.Literal('12.x'),
                        Type.Literal('10.x'),
                        Type.Literal('8.10.x'),
                      ],
                      {
                        description:
                          'Override the Node.js version that should be used for this deployment',
                      },
                    ),
                  ),
                  outputDirectory: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The output directory of the project. When `null` is used this value will be automatically detected',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  rootDirectory: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 256,
                        description:
                          'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  serverlessFunctionRegion: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 4,
                        description: 'The region to deploy Serverless Functions in this project',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  skipGitConnectDuringLink: Type.Optional(
                    Type.Boolean({
                      description:
                        'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                      deprecated: true,
                    }),
                  ),
                  sourceFilesOutsideRootDirectory: Type.Optional(
                    Type.Boolean({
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
            target: Type.Optional(
              Type.String({
                description:
                  'Either not defined, `staging`, `production`, or a custom environment identifier. If `staging`, a staging alias in the format `<project>-<team>.vercel.app` will be assigned. If `production`, any aliases defined in `alias` will be assigned. If omitted, the target will be `preview`.',
                examples: ['production'],
              }),
            ),
            withLatestCommit: Type.Optional(
              Type.Boolean({
                description:
                  "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v13/deployments/:id',
    describeRoute({
      description:
        'This API allows you to delete a deployment, either by supplying its `id` in the URL or the `url` of the deployment as a query parameter. You can obtain the ID, for example, by listing all deployments.',
      operationId: 'deleteDeployment',
      security: [{ bearerToken: [] }],
      summary: 'Delete a Deployment',
      tags: ['deployments'],
      responses: {
        '200': {
          description: 'The deployment was successfully deleted',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    state: Type.Literal('DELETED', {
                      description: 'A constant with the final state of the deployment.',
                    }),
                    uid: Type.String({
                      description: 'The removed deployment ID.',
                      examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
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
        '404': { description: 'The deployment was not found' },
        '409': { description: '' },
        '410': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            description: 'The ID of the deployment to be deleted',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          url: Type.Optional(
            Type.String({
              description:
                'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
              examples: ['https://files-orcin-xi.vercel.app/'],
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
