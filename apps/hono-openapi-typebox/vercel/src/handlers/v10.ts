import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginationSchema, ACLActionSchema } from '../components'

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

export const v10Handler = new Hono()
  .get(
    '/v10/projects',
    describeRoute({
      description:
        'Allows to retrieve the list of projects of the authenticated user or team. The list will be paginated and the provided query parameters allow filtering the returned projects.',
      operationId: 'getProjects',
      security: [{ bearerToken: [] }],
      summary: 'Retrieve a list of projects',
      tags: ['projects'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Union([
                      Type.Array(
                        Type.Object({
                          accountId: Type.String(),
                          alias: Type.Array(
                            Type.Object({
                              configuredBy: Type.Optional(
                                Type.Union([
                                  Type.Union([
                                    Type.Literal('A'),
                                    Type.Literal('CNAME'),
                                    Type.Literal('dns-01'),
                                    Type.Literal('http'),
                                  ]),
                                  Type.Null(),
                                ]),
                              ),
                              configuredChangedAt: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
                              createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              deployment: Type.Union([
                                Type.Object({
                                  alias: Type.Optional(Type.Array(Type.String())),
                                  aliasAssigned: Type.Optional(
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
                                      Type.Object({ code: Type.String(), message: Type.String() }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  aliasFinal: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  automaticAliases: Type.Optional(Type.Array(Type.String())),
                                  branchMatcher: Type.Optional(
                                    Type.Object({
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
                                    }),
                                  ),
                                  buildingAt: Type.Optional(Type.Number()),
                                  builds: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        dest: Type.Optional(Type.String()),
                                        src: Type.Optional(Type.String()),
                                        use: Type.String(),
                                      }),
                                    ),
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
                                  connectBuildsEnabled: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  connectConfigurationId: Type.Optional(Type.String()),
                                  createdAt: Type.Number(),
                                  createdIn: Type.String(),
                                  creator: Type.Union([
                                    Type.Object({
                                      email: Type.String(),
                                      githubLogin: Type.Optional(Type.String()),
                                      gitlabLogin: Type.Optional(Type.String()),
                                      uid: Type.String(),
                                      username: Type.String(),
                                    }),
                                    Type.Null(),
                                  ]),
                                  deletedAt: Type.Optional(Type.Number()),
                                  deploymentHostname: Type.String(),
                                  forced: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  id: Type.String(),
                                  meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  monorepoManager: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  name: Type.String(),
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
                                  plan: Type.Union([
                                    Type.Literal('enterprise'),
                                    Type.Literal('hobby'),
                                    Type.Literal('pro'),
                                  ]),
                                  previewCommentsEnabled: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether or not preview comments are enabled for the deployment',
                                      examples: [false],
                                    }),
                                  ),
                                  private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  readyAt: Type.Optional(Type.Number()),
                                  readyState: Type.Union([
                                    Type.Literal('BLOCKED'),
                                    Type.Literal('BUILDING'),
                                    Type.Literal('CANCELED'),
                                    Type.Literal('ERROR'),
                                    Type.Literal('INITIALIZING'),
                                    Type.Literal('QUEUED'),
                                    Type.Literal('READY'),
                                  ]),
                                  readySubstate: Type.Optional(
                                    Type.Union([
                                      Type.Literal('PROMOTED'),
                                      Type.Literal('ROLLING'),
                                      Type.Literal('STAGED'),
                                    ]),
                                  ),
                                  requestedAt: Type.Optional(Type.Number()),
                                  target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  type: Type.Literal('LAMBDAS'),
                                  url: Type.String(),
                                  userId: Type.Optional(
                                    Type.String({
                                      description:
                                        'Present for user creators; omitted for app/integration/system creators.',
                                    }),
                                  ),
                                  withCache: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                }),
                                Type.Null(),
                              ]),
                              domain: Type.String(),
                              environment: Type.Union([
                                Type.Literal('preview'),
                                Type.Literal('production'),
                              ]),
                              gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
                              target: Type.Union([
                                Type.Literal('PREVIEW'),
                                Type.Literal('PRODUCTION'),
                                Type.Literal('STAGING'),
                              ]),
                            }),
                          ),
                          analytics: Type.Optional(
                            Type.Object({
                              canceledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                              disabledAt: Type.Number(),
                              enabledAt: Type.Number(),
                              id: Type.String(),
                              paidAt: Type.Optional(Type.Number()),
                              sampleRatePercent: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
                              spendLimitInDollars: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
                            }),
                          ),
                          appliedCve55182Migration: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          autoAssignCustomDomains: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          autoAssignCustomDomainsUpdatedBy: Type.Optional(Type.String()),
                          autoExposeSystemEnvs: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          commandForIgnoringBuildStep: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          createdAt: Type.Optional(Type.Number()),
                          creator: Type.Optional(
                            Type.Union([
                              Type.Object({
                                type: Type.Literal('user'),
                                via: Type.Union([
                                  Type.Union([
                                    Type.Object(
                                      {
                                        app: Type.Object({
                                          clientId: Type.Optional(
                                            Type.String({
                                              description:
                                                'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                            }),
                                          ),
                                          id: Type.String({
                                            description:
                                              'The internal ID of the Vercel App backing this principal.',
                                          }),
                                        }),
                                        type: Type.Literal('app'),
                                      },
                                      {
                                        description:
                                          'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        integration: Type.Object({
                                          configurationId: Type.String(),
                                          integrationId: Type.String(),
                                        }),
                                        type: Type.Literal('integration'),
                                      },
                                      {
                                        description:
                                          'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                      },
                                    ),
                                  ]),
                                  Type.Null(),
                                ]),
                                user: Type.Object({ id: Type.String() }),
                              }),
                              Type.Object({
                                project: Type.Object({ id: Type.String() }),
                                type: Type.Literal('project'),
                              }),
                              Type.Object({
                                app: Type.Object({
                                  clientId: Type.Optional(
                                    Type.String({
                                      description:
                                        'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                    }),
                                  ),
                                  id: Type.String({
                                    description:
                                      'The internal ID of the Vercel App backing this principal.',
                                  }),
                                }),
                                type: Type.Literal('app'),
                              }),
                              Type.Object({
                                integration: Type.Object({
                                  configurationId: Type.String(),
                                  integrationId: Type.String(),
                                }),
                                type: Type.Literal('integration'),
                              }),
                              Type.Object({ type: Type.Literal('system') }),
                            ]),
                          ),
                          customerSupportCodeVisibility: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          deploymentExpiration: Type.Object(
                            {
                              deploymentsToKeep: Type.Optional(
                                Type.Number({
                                  description:
                                    'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
                                }),
                              ),
                              expirationDays: Type.Optional(
                                Type.Number({
                                  description:
                                    'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
                                }),
                              ),
                              expirationDaysCanceled: Type.Optional(
                                Type.Number({
                                  description:
                                    'Number of days to keep canceled deployments before soft deletion.',
                                }),
                              ),
                              expirationDaysErrored: Type.Optional(
                                Type.Number({
                                  description:
                                    'Number of days to keep errored deployments before soft deletion.',
                                }),
                              ),
                              expirationDaysProduction: Type.Optional(
                                Type.Number({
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
                          devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          directoryListing: Type.Union([Type.Literal(false), Type.Literal(true)]),
                          env: Type.Optional(
                            Type.Array(
                              Type.Object({
                                comment: Type.Optional(Type.String()),
                                configurationId: Type.Optional(
                                  Type.Union([Type.String(), Type.Null()]),
                                ),
                                contentHint: Type.Optional(
                                  Type.Union([
                                    Type.Union([
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('redis-url'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('redis-rest-api-url'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('redis-rest-api-token'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('redis-rest-api-read-only-token'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('blob-read-write-token'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('blob-store-id'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('blob-webhook-public-key'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('postgres-url'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('postgres-url-non-pooling'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('postgres-prisma-url'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('postgres-user'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('postgres-host'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('postgres-password'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('postgres-database'),
                                      }),
                                      Type.Object({
                                        storeId: Type.String(),
                                        type: Type.Literal('postgres-url-no-ssl'),
                                      }),
                                      Type.Object({
                                        integrationConfigurationId: Type.String(),
                                        integrationId: Type.String(),
                                        integrationProductId: Type.String(),
                                        storeId: Type.String(),
                                        type: Type.Literal('integration-store-secret'),
                                      }),
                                      Type.Object({
                                        projectId: Type.String(),
                                        type: Type.Literal('flags-connection-string'),
                                      }),
                                    ]),
                                    Type.Null(),
                                  ]),
                                ),
                                createdAt: Type.Optional(Type.Number()),
                                createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                                decrypted: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                edgeConfigId: Type.Optional(
                                  Type.Union([Type.String(), Type.Null()]),
                                ),
                                edgeConfigTokenId: Type.Optional(
                                  Type.Union([Type.String(), Type.Null()]),
                                ),
                                gitBranch: Type.Optional(Type.String()),
                                id: Type.Optional(Type.String()),
                                internalContentHint: Type.Optional(
                                  Type.Union([
                                    Type.Object(
                                      {
                                        encryptedValue: Type.String({
                                          description:
                                            'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                        }),
                                        type: Type.Literal('flags-secret'),
                                      },
                                      {
                                        description:
                                          'Similar to `contentHints`, but should not be exposed to the user.',
                                      },
                                    ),
                                    Type.Null(),
                                  ]),
                                ),
                                key: Type.String(),
                                legacyValue: Type.Optional(
                                  Type.String({
                                    description:
                                      'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                                  }),
                                ),
                                sunsetSecretId: Type.Optional(
                                  Type.String({
                                    description:
                                      'This is used to identify variables that have been migrated from type secret to sensitive.',
                                  }),
                                ),
                                target: Type.Optional(
                                  Type.Union([
                                    Type.Array(
                                      Type.Union([
                                        Type.Literal('development'),
                                        Type.Literal('development'),
                                        Type.Literal('preview'),
                                        Type.Literal('preview'),
                                        Type.Literal('production'),
                                      ]),
                                    ),
                                    Type.Union([
                                      Type.Literal('development'),
                                      Type.Literal('development'),
                                      Type.Literal('preview'),
                                      Type.Literal('preview'),
                                      Type.Literal('production'),
                                    ]),
                                  ]),
                                ),
                                type: Type.Union([
                                  Type.Literal('encrypted'),
                                  Type.Literal('plain'),
                                  Type.Literal('secret'),
                                  Type.Literal('sensitive'),
                                  Type.Literal('system'),
                                ]),
                                updatedAt: Type.Optional(Type.Number()),
                                updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                value: Type.String(),
                                visibility: Type.Optional(
                                  Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                                    description:
                                      'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                                  }),
                                ),
                                vsmValue: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                          expiration: Type.Optional(
                            Type.Union([
                              Type.Object({
                                expiresAt: Type.Number({
                                  description:
                                    'Unix ms timestamp when the project is scheduled to expire.',
                                }),
                              }),
                              Type.Object({
                                lockedAt: Type.Number({
                                  description: 'Unix ms timestamp when the project was locked.',
                                }),
                                lockedBy: Type.String({
                                  description:
                                    'ID of the user, app, or integration that locked the project, or `system`.',
                                }),
                              }),
                            ]),
                          ),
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
                          gitComments: Type.Optional(
                            Type.Object({
                              onCommit: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description: 'Whether the Vercel bot should comment on commits',
                              }),
                              onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                description: 'Whether the Vercel bot should comment on PRs',
                              }),
                            }),
                          ),
                          gitForkProtection: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          gitProviderOptions: Type.Optional(
                            Type.Object({
                              consolidatedGitCommitStatus: Type.Optional(
                                Type.Object(
                                  {
                                    enabled: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description: 'Whether consolidated commit status is enabled.',
                                    }),
                                    propagateFailures: Type.Union(
                                      [Type.Literal(false), Type.Literal(true)],
                                      {
                                        description:
                                          'Whether to propagate individual deployment failures to the consolidated status.',
                                      },
                                    ),
                                  },
                                  {
                                    description:
                                      'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
                                  },
                                ),
                              ),
                              createDeployments: Type.Union(
                                [Type.Literal('disabled'), Type.Literal('enabled')],
                                {
                                  description:
                                    'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
                                },
                              ),
                              disableRepositoryDispatchEvents: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description:
                                    'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
                                }),
                              ),
                              gitCommitStatus: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description:
                                    'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
                                }),
                              ),
                              requireVerifiedCommits: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description:
                                    'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
                                }),
                              ),
                            }),
                          ),
                          hasActiveBranches: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          id: Type.String(),
                          installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          internalRoutes: Type.Optional(
                            Type.Array(
                              Type.Union([
                                Type.Object({
                                  expiry: Type.Optional(Type.Number()),
                                  src: Type.String(),
                                  status: Type.Number(),
                                }),
                                Type.Object({
                                  has: Type.Array(
                                    Type.Union([
                                      Type.Object({
                                        key: Type.Literal('x-vercel-ip-country'),
                                        type: Type.Literal('header'),
                                        value: Type.Object({ eq: Type.String() }),
                                      }),
                                      Type.Object({
                                        type: Type.Literal('host'),
                                        value: Type.Object({ eq: Type.String() }),
                                      }),
                                    ]),
                                  ),
                                  mitigate: Type.Object({
                                    action: Type.Literal('block_legal_cwc'),
                                  }),
                                  src: Type.Optional(Type.String()),
                                }),
                              ]),
                            ),
                          ),
                          ipBuckets: Type.Optional(
                            Type.Array(
                              Type.Object({
                                bucket: Type.String(),
                                default: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                supportUntil: Type.Optional(Type.Number()),
                              }),
                            ),
                          ),
                          latestDeployments: Type.Optional(
                            Type.Array(
                              Type.Object({
                                alias: Type.Optional(Type.Array(Type.String())),
                                aliasAssigned: Type.Optional(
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
                                    Type.Object({ code: Type.String(), message: Type.String() }),
                                    Type.Null(),
                                  ]),
                                ),
                                aliasFinal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                automaticAliases: Type.Optional(Type.Array(Type.String())),
                                branchMatcher: Type.Optional(
                                  Type.Object({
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
                                  }),
                                ),
                                buildingAt: Type.Optional(Type.Number()),
                                builds: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      dest: Type.Optional(Type.String()),
                                      src: Type.Optional(Type.String()),
                                      use: Type.String(),
                                    }),
                                  ),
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
                                connectBuildsEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                connectConfigurationId: Type.Optional(Type.String()),
                                createdAt: Type.Number(),
                                createdIn: Type.String(),
                                creator: Type.Union([
                                  Type.Object({
                                    email: Type.String(),
                                    githubLogin: Type.Optional(Type.String()),
                                    gitlabLogin: Type.Optional(Type.String()),
                                    uid: Type.String(),
                                    username: Type.String(),
                                  }),
                                  Type.Null(),
                                ]),
                                deletedAt: Type.Optional(Type.Number()),
                                deploymentHostname: Type.String(),
                                forced: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                id: Type.String(),
                                meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                monorepoManager: Type.Optional(
                                  Type.Union([Type.String(), Type.Null()]),
                                ),
                                name: Type.String(),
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
                                plan: Type.Union([
                                  Type.Literal('enterprise'),
                                  Type.Literal('hobby'),
                                  Type.Literal('pro'),
                                ]),
                                previewCommentsEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether or not preview comments are enabled for the deployment',
                                    examples: [false],
                                  }),
                                ),
                                private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                readyAt: Type.Optional(Type.Number()),
                                readyState: Type.Union([
                                  Type.Literal('BLOCKED'),
                                  Type.Literal('BUILDING'),
                                  Type.Literal('CANCELED'),
                                  Type.Literal('ERROR'),
                                  Type.Literal('INITIALIZING'),
                                  Type.Literal('QUEUED'),
                                  Type.Literal('READY'),
                                ]),
                                readySubstate: Type.Optional(
                                  Type.Union([
                                    Type.Literal('PROMOTED'),
                                    Type.Literal('ROLLING'),
                                    Type.Literal('STAGED'),
                                  ]),
                                ),
                                requestedAt: Type.Optional(Type.Number()),
                                target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                type: Type.Literal('LAMBDAS'),
                                url: Type.String(),
                                userId: Type.Optional(
                                  Type.String({
                                    description:
                                      'Present for user creators; omitted for app/integration/system creators.',
                                  }),
                                ),
                                withCache: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                              }),
                            ),
                          ),
                          link: Type.Optional(
                            Type.Union([
                              Type.Object({
                                createdAt: Type.Optional(Type.Number()),
                                deployHooks: Type.Array(
                                  Type.Object({
                                    createdAt: Type.Optional(Type.Number()),
                                    id: Type.String(),
                                    name: Type.String(),
                                    ref: Type.String(),
                                    url: Type.String(),
                                  }),
                                ),
                                gitCredentialId: Type.String(),
                                org: Type.String(),
                                productionBranch: Type.String(),
                                repo: Type.Optional(Type.String()),
                                repoId: Type.Optional(Type.Number()),
                                repoOwnerId: Type.Optional(
                                  Type.Number({
                                    description:
                                      'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                  }),
                                ),
                                sourceless: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                type: Type.Literal('github'),
                                updatedAt: Type.Optional(Type.Number()),
                              }),
                              Type.Object({
                                createdAt: Type.Optional(Type.Number()),
                                deployHooks: Type.Array(
                                  Type.Object({
                                    createdAt: Type.Optional(Type.Number()),
                                    id: Type.String(),
                                    name: Type.String(),
                                    ref: Type.String(),
                                    url: Type.String(),
                                  }),
                                ),
                                gitCredentialId: Type.String(),
                                org: Type.String(),
                                productionBranch: Type.String(),
                                repo: Type.Optional(Type.String()),
                                repoId: Type.Optional(Type.Number()),
                                repoOwnerId: Type.Optional(
                                  Type.Number({
                                    description:
                                      'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                  }),
                                ),
                                sourceless: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                type: Type.Literal('github-limited'),
                                updatedAt: Type.Optional(Type.Number()),
                              }),
                              Type.Object({
                                createdAt: Type.Optional(Type.Number()),
                                deployHooks: Type.Array(
                                  Type.Object({
                                    createdAt: Type.Optional(Type.Number()),
                                    id: Type.String(),
                                    name: Type.String(),
                                    ref: Type.String(),
                                    url: Type.String(),
                                  }),
                                ),
                                gitCredentialId: Type.String(),
                                host: Type.String(),
                                org: Type.String(),
                                productionBranch: Type.String(),
                                repo: Type.Optional(Type.String()),
                                repoId: Type.Optional(Type.Number()),
                                repoOwnerId: Type.Optional(
                                  Type.Number({
                                    description:
                                      'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                  }),
                                ),
                                sourceless: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                type: Type.Literal('github-custom-host'),
                                updatedAt: Type.Optional(Type.Number()),
                              }),
                              Type.Object({
                                createdAt: Type.Optional(Type.Number()),
                                deployHooks: Type.Array(
                                  Type.Object({
                                    createdAt: Type.Optional(Type.Number()),
                                    id: Type.String(),
                                    name: Type.String(),
                                    ref: Type.String(),
                                    url: Type.String(),
                                  }),
                                ),
                                gitCredentialId: Type.String(),
                                productionBranch: Type.String(),
                                projectId: Type.String(),
                                projectName: Type.String(),
                                projectNamespace: Type.String(),
                                projectNameWithNamespace: Type.String(),
                                projectOwnerId: Type.Optional(
                                  Type.Number({
                                    description:
                                      'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
                                  }),
                                ),
                                projectUrl: Type.String(),
                                sourceless: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                type: Type.Literal('gitlab'),
                                updatedAt: Type.Optional(Type.Number()),
                              }),
                              Type.Object({
                                createdAt: Type.Optional(Type.Number()),
                                deployHooks: Type.Array(
                                  Type.Object({
                                    createdAt: Type.Optional(Type.Number()),
                                    id: Type.String(),
                                    name: Type.String(),
                                    ref: Type.String(),
                                    url: Type.String(),
                                  }),
                                ),
                                gitCredentialId: Type.String(),
                                name: Type.String(),
                                owner: Type.String(),
                                productionBranch: Type.String(),
                                slug: Type.String(),
                                sourceless: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                type: Type.Literal('bitbucket'),
                                updatedAt: Type.Optional(Type.Number()),
                                uuid: Type.String(),
                                workspaceUuid: Type.String(),
                              }),
                              Type.Object({
                                createdAt: Type.Optional(Type.Number()),
                                deployHooks: Type.Array(
                                  Type.Object({
                                    createdAt: Type.Optional(Type.Number()),
                                    id: Type.String(),
                                    name: Type.String(),
                                    ref: Type.String(),
                                    url: Type.String(),
                                  }),
                                ),
                                gitCredentialId: Type.String(),
                                org: Type.String(),
                                productionBranch: Type.String(),
                                repo: Type.String(),
                                repoId: Type.String(),
                                sourceless: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                type: Type.Literal('vercel'),
                                updatedAt: Type.Optional(Type.Number()),
                              }),
                              Type.Object({
                                createdAt: Type.Optional(Type.Number()),
                                deployHooks: Type.Array(
                                  Type.Object({
                                    createdAt: Type.Optional(Type.Number()),
                                    id: Type.String(),
                                    name: Type.String(),
                                    ref: Type.String(),
                                    url: Type.String(),
                                  }),
                                ),
                                gitCredentialId: Type.String(),
                                org: Type.String(),
                                productionBranch: Type.String(),
                                repo: Type.String(),
                                repoId: Type.String(),
                                sourceless: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                type: Type.Literal('v0'),
                                updatedAt: Type.Optional(Type.Number()),
                              }),
                              Type.Object({
                                createdAt: Type.Optional(Type.Number()),
                                deployHooks: Type.Array(
                                  Type.Object({
                                    createdAt: Type.Optional(Type.Number()),
                                    id: Type.String(),
                                    name: Type.String(),
                                    ref: Type.String(),
                                    url: Type.String(),
                                  }),
                                ),
                                gitCredentialId: Type.String(),
                                owner: Type.String({
                                  description: 'Owner (namespace) slug, e.g. `acme`.',
                                }),
                                ownerId: Type.String({
                                  description: 'Origin namespace id (`ns_…`) of the owner.',
                                }),
                                productionBranch: Type.String(),
                                repo: Type.String(),
                                repoId: Type.String({ description: 'Origin repository id.' }),
                                sourceless: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                type: Type.Literal('cursor-origin'),
                                updatedAt: Type.Optional(Type.Number()),
                              }),
                            ]),
                          ),
                          live: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          name: Type.String(),
                          nodeVersion: Type.Union([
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
                          oidcTokenConfig: Type.Optional(
                            Type.Object({
                              enabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description:
                                    'Whether or not to generate OpenID Connect JSON Web Tokens.',
                                }),
                              ),
                              issuerMode: Type.Optional(
                                Type.Union([Type.Literal('global'), Type.Literal('team')], {
                                  description:
                                    '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
                                }),
                              ),
                            }),
                          ),
                          outputDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          passport: Type.Optional(
                            Type.Union([
                              Type.Object({
                                connectorId: Type.String(),
                                deploymentType: Type.Union([
                                  Type.Literal('all'),
                                  Type.Literal('all_except_custom_domains'),
                                  Type.Literal('preview'),
                                  Type.Literal('prod_deployment_urls_and_all_previews'),
                                ]),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          passwordProtection: Type.Optional(
                            Type.Union([Type.Object({}), Type.Null()]),
                          ),
                          paused: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          resourceConfig: Type.Object(
                            {
                              buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                              buildMachineElasticReason: Type.Optional(
                                Type.Union([
                                  Type.Literal('basic-floor'),
                                  Type.Literal('build-timeout-failure'),
                                  Type.Literal('enospc-failure'),
                                  Type.Literal('enterprise-floor'),
                                  Type.Literal('high-peak-disk'),
                                  Type.Literal('high-peak-memory'),
                                  Type.Literal('long-build-duration'),
                                  Type.Literal('oom-failure'),
                                  Type.Literal('short-build-duration'),
                                  Type.Literal('sustained-high-cpu'),
                                ]),
                              ),
                              buildMachineElasticTransition: Type.Optional(
                                Type.Object({
                                  algorithmVersion: Type.String(),
                                  at: Type.Number(),
                                  direction: Type.Union([
                                    Type.Literal('downgrade'),
                                    Type.Literal('upgrade'),
                                  ]),
                                }),
                              ),
                              buildMachineSelection: Type.Optional(
                                Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                              ),
                              buildQueue: Type.Optional(
                                Type.Object({
                                  configuration: Type.Optional(
                                    Type.Union([
                                      Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                      Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                                    ]),
                                  ),
                                }),
                              ),
                              elasticBuildMachine: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      cores: Type.Literal(4),
                                      label: Type.Literal('standard'),
                                      memory: Type.Literal(8192),
                                    },
                                    {
                                      description:
                                        'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                    },
                                  ),
                                  Type.Object(
                                    {
                                      cores: Type.Literal(8),
                                      label: Type.Literal('enhanced'),
                                      memory: Type.Literal(16384),
                                    },
                                    {
                                      description:
                                        'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                    },
                                  ),
                                  Type.Object(
                                    {
                                      cores: Type.Literal(14),
                                      label: Type.Literal('14cpu-28gb'),
                                      memory: Type.Literal(28672),
                                    },
                                    {
                                      description:
                                        'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                    },
                                  ),
                                  Type.Object(
                                    {
                                      cores: Type.Literal(30),
                                      label: Type.Literal('turbo'),
                                      memory: Type.Literal(61440),
                                    },
                                    {
                                      description:
                                        'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                    },
                                  ),
                                ]),
                              ),
                              elasticConcurrencyEnabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              enableFunctionsBeta: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              fluid: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              functionDefaultMemoryType: Type.Optional(
                                Type.Union([
                                  Type.Literal('performance'),
                                  Type.Literal('performance_xl'),
                                  Type.Literal('standard'),
                                  Type.Literal('standard_legacy'),
                                ]),
                              ),
                              functionDefaultRegions: Type.Array(Type.String()),
                              functionDefaultTimeout: Type.Optional(Type.Number()),
                              functionZeroConfigFailover: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              isNSNBDisabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              buildMachineType: Type.Optional(
                                Type.Union([
                                  Type.Literal('basic'),
                                  Type.Literal('elastic'),
                                  Type.Literal('enhanced'),
                                  Type.Literal('standard'),
                                  Type.Literal('turbo'),
                                ]),
                              ),
                            },
                            {
                              description:
                                'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
                            },
                          ),
                          rollingRelease: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  canaryResponseHeader: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
                                      examples: [false],
                                    }),
                                  ),
                                  stages: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Object(
                                          {
                                            duration: Type.Optional(
                                              Type.Number({
                                                description:
                                                  'Duration in minutes for automatic advancement to the next stage',
                                                examples: [600],
                                              }),
                                            ),
                                            linearShift: Type.Optional(
                                              Type.Union(
                                                [Type.Literal(false), Type.Literal(true)],
                                                {
                                                  description:
                                                    'Whether to linearly shift traffic over the duration of this stage',
                                                  examples: [false],
                                                },
                                              ),
                                            ),
                                            requireApproval: Type.Optional(
                                              Type.Union(
                                                [Type.Literal(false), Type.Literal(true)],
                                                {
                                                  description:
                                                    'Whether or not this stage requires manual approval to proceed',
                                                  examples: [false],
                                                },
                                              ),
                                            ),
                                            targetPercentage: Type.Number({
                                              description:
                                                'The percentage of traffic to serve to the canary deployment (0-100)',
                                              examples: [25],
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
                                      Type.Null(),
                                    ]),
                                  ),
                                  target: Type.String({
                                    description:
                                      'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
                                    examples: ['production'],
                                  }),
                                },
                                {
                                  description:
                                    'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          security: Type.Optional(
                            Type.Object({
                              attackModeActiveUntil: Type.Optional(
                                Type.Union([Type.Number(), Type.Null()]),
                              ),
                              attackModeEnabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              attackModeUpdatedAt: Type.Optional(Type.Number()),
                              botIdEnabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              firewallBypassIps: Type.Optional(Type.Array(Type.String())),
                              firewallConfigVersion: Type.Optional(Type.Number()),
                              firewallEnabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              firewallRoutes: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    dest: Type.Optional(Type.String()),
                                    handle: Type.Optional(
                                      Type.Union([Type.Literal('finalize'), Type.Literal('init')]),
                                    ),
                                    has: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          key: Type.Optional(Type.String()),
                                          type: Type.Union([
                                            Type.Literal('cookie'),
                                            Type.Literal('domain_environment'),
                                            Type.Literal('environment'),
                                            Type.Literal('header'),
                                            Type.Literal('headers'),
                                            Type.Literal('host'),
                                            Type.Literal('initial_request_path'),
                                            Type.Literal('ip_address'),
                                            Type.Literal('method'),
                                            Type.Literal('path'),
                                            Type.Literal('protocol'),
                                            Type.Literal('query'),
                                            Type.Literal('region'),
                                            Type.Literal('scheme'),
                                            Type.Literal('trusted_source'),
                                          ]),
                                          value: Type.Optional(
                                            Type.Union([
                                              Type.String(),
                                              Type.Object({
                                                eq: Type.Optional(Type.String()),
                                                gt: Type.Optional(Type.Number()),
                                                gte: Type.Optional(Type.Number()),
                                                inc: Type.Optional(Type.Array(Type.String())),
                                                list: Type.Optional(Type.String()),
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
                                      ),
                                    ),
                                    missing: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          key: Type.Optional(Type.String()),
                                          type: Type.Union([
                                            Type.Literal('cookie'),
                                            Type.Literal('domain_environment'),
                                            Type.Literal('environment'),
                                            Type.Literal('header'),
                                            Type.Literal('headers'),
                                            Type.Literal('host'),
                                            Type.Literal('initial_request_path'),
                                            Type.Literal('ip_address'),
                                            Type.Literal('method'),
                                            Type.Literal('path'),
                                            Type.Literal('protocol'),
                                            Type.Literal('query'),
                                            Type.Literal('region'),
                                            Type.Literal('scheme'),
                                            Type.Literal('trusted_source'),
                                          ]),
                                          value: Type.Optional(
                                            Type.Union([
                                              Type.String(),
                                              Type.Object({
                                                eq: Type.Optional(Type.String()),
                                                gt: Type.Optional(Type.Number()),
                                                gte: Type.Optional(Type.Number()),
                                                inc: Type.Optional(Type.Array(Type.String())),
                                                list: Type.Optional(Type.String()),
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
                                      ),
                                    ),
                                    mitigate: Type.Optional(
                                      Type.Object({
                                        action: Type.Union([
                                          Type.Literal('bypass'),
                                          Type.Literal('challenge'),
                                          Type.Literal('deny'),
                                          Type.Literal('log'),
                                          Type.Literal('rate_limit'),
                                          Type.Literal('redirect'),
                                        ]),
                                        erl: Type.Optional(
                                          Type.Object({
                                            algo: Type.Union([
                                              Type.Literal('fixed_window'),
                                              Type.Literal('token_bucket'),
                                            ]),
                                            keys: Type.Array(Type.String()),
                                            limit: Type.Number(),
                                            window: Type.Number(),
                                          }),
                                        ),
                                        log_headers: Type.Optional(
                                          Type.Union([
                                            Type.Array(Type.String()),
                                            Type.Literal('*'),
                                          ]),
                                        ),
                                        rule_id: Type.String(),
                                        ttl: Type.Optional(Type.Number()),
                                      }),
                                    ),
                                    response_has: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          key: Type.Optional(Type.String()),
                                          type: Type.Union([
                                            Type.Literal('response_header'),
                                            Type.Literal('response_status'),
                                          ]),
                                          value: Type.Optional(
                                            Type.Union([
                                              Type.String(),
                                              Type.Object({
                                                eq: Type.Optional(Type.String()),
                                                gt: Type.Optional(Type.Number()),
                                                gte: Type.Optional(Type.Number()),
                                                inc: Type.Optional(Type.Array(Type.String())),
                                                list: Type.Optional(Type.String()),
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
                                      ),
                                    ),
                                    response_missing: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          key: Type.Optional(Type.String()),
                                          type: Type.Union([
                                            Type.Literal('response_header'),
                                            Type.Literal('response_status'),
                                          ]),
                                          value: Type.Optional(
                                            Type.Union([
                                              Type.String(),
                                              Type.Object({
                                                eq: Type.Optional(Type.String()),
                                                gt: Type.Optional(Type.Number()),
                                                gte: Type.Optional(Type.Number()),
                                                inc: Type.Optional(Type.Array(Type.String())),
                                                list: Type.Optional(Type.String()),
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
                                      ),
                                    ),
                                    src: Type.Optional(
                                      Type.Union([
                                        Type.String(),
                                        Type.Object({
                                          eq: Type.Optional(Type.String()),
                                          gt: Type.Optional(Type.Number()),
                                          gte: Type.Optional(Type.Number()),
                                          inc: Type.Optional(Type.Array(Type.String())),
                                          list: Type.Optional(Type.String()),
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
                                    status: Type.Optional(Type.Number()),
                                    tierRequirement: Type.Optional(Type.Literal('priority')),
                                    transforms: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          args: Type.String(),
                                          op: Type.Literal('append'),
                                          target: Type.Object({ key: Type.String() }),
                                          type: Type.Literal('request.headers'),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              firewallSeawallEnabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              firewallUpdatedAt: Type.Optional(Type.Number()),
                              ja3Enabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              ja4Enabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                              ),
                              log_headers: Type.Optional(
                                Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                              ),
                              managedRules: Type.Optional(
                                Type.Union([
                                  Type.Object({
                                    ai_bots: Type.Object({
                                      action: Type.Optional(
                                        Type.Union([
                                          Type.Literal('challenge'),
                                          Type.Literal('deny'),
                                          Type.Literal('log'),
                                        ]),
                                      ),
                                      active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    }),
                                    bot_filter: Type.Object({
                                      action: Type.Optional(
                                        Type.Union([
                                          Type.Literal('challenge'),
                                          Type.Literal('deny'),
                                          Type.Literal('log'),
                                        ]),
                                      ),
                                      active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    }),
                                    owasp: Type.Object({
                                      action: Type.Optional(
                                        Type.Union([
                                          Type.Literal('challenge'),
                                          Type.Literal('deny'),
                                          Type.Literal('log'),
                                        ]),
                                      ),
                                      active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    }),
                                    traffic_sources: Type.Object({
                                      action: Type.Optional(
                                        Type.Union([
                                          Type.Literal('challenge'),
                                          Type.Literal('deny'),
                                          Type.Literal('log'),
                                        ]),
                                      ),
                                      active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    }),
                                    vercel_ruleset: Type.Object({
                                      action: Type.Optional(
                                        Type.Union([
                                          Type.Literal('challenge'),
                                          Type.Literal('deny'),
                                          Type.Literal('log'),
                                        ]),
                                      ),
                                      active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    }),
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              pageIntegrityEnabled: Type.Optional(
                                Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description:
                                    'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
                                }),
                              ),
                              requestLogsKey: Type.Optional(Type.Array(Type.String())),
                              rulesets: Type.Optional(
                                Type.Record(
                                  Type.String(),
                                  Type.Object({
                                    action: Type.Union([
                                      Type.Literal('allow'),
                                      Type.Literal('bypass'),
                                      Type.Literal('challenge'),
                                      Type.Literal('deny'),
                                      Type.Literal('log'),
                                      Type.Literal('rate_limit'),
                                      Type.Literal('redirect'),
                                    ]),
                                    actionDuration: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    bypassSystem: Type.Optional(
                                      Type.Union([
                                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        Type.Null(),
                                      ]),
                                    ),
                                    logHeaders: Type.Optional(
                                      Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                                    ),
                                    rateLimit: Type.Optional(
                                      Type.Union([
                                        Type.Object({
                                          action: Type.Optional(
                                            Type.Union([
                                              Type.Union([
                                                Type.Literal('challenge'),
                                                Type.Literal('deny'),
                                                Type.Literal('log'),
                                                Type.Literal('rate_limit'),
                                              ]),
                                              Type.Null(),
                                            ]),
                                          ),
                                          algo: Type.Union([
                                            Type.Literal('fixed_window'),
                                            Type.Literal('token_bucket'),
                                          ]),
                                          keys: Type.Array(Type.String()),
                                          limit: Type.Number(),
                                          window: Type.Number(),
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    redirect: Type.Optional(
                                      Type.Union([
                                        Type.Object({
                                          location: Type.String(),
                                          permanent: Type.Union([
                                            Type.Literal(false),
                                            Type.Literal(true),
                                          ]),
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          serverlessFunctionRegion: Type.String(),
                          serverlessFunctionZeroConfigFailover: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          skipGitConnectDuringLink: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          sourceFilesOutsideRootDirectory: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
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
                          ssoProtection: Type.Optional(
                            Type.Union([
                              Type.Object({
                                april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                                  Type.Union([
                                    Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('all_except_custom_domains'),
                                      Type.Literal('preview'),
                                      Type.Literal('prod_deployment_urls_and_all_previews'),
                                    ]),
                                    Type.Null(),
                                  ]),
                                ),
                                cve55182MigrationAppliedFrom: Type.Optional(
                                  Type.Union([
                                    Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('all_except_custom_domains'),
                                      Type.Literal('preview'),
                                      Type.Literal('prod_deployment_urls_and_all_previews'),
                                    ]),
                                    Type.Null(),
                                  ]),
                                ),
                                deploymentType: Type.Union([
                                  Type.Literal('all'),
                                  Type.Literal('all_except_custom_domains'),
                                  Type.Literal('preview'),
                                  Type.Literal('prod_deployment_urls_and_all_previews'),
                                ]),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          targets: Type.Optional(
                            Type.Record(
                              Type.String(),
                              Type.Union([
                                Type.Object({
                                  alias: Type.Optional(Type.Array(Type.String())),
                                  aliasAssigned: Type.Optional(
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
                                      Type.Object({ code: Type.String(), message: Type.String() }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  aliasFinal: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  automaticAliases: Type.Optional(Type.Array(Type.String())),
                                  branchMatcher: Type.Optional(
                                    Type.Object({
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
                                    }),
                                  ),
                                  buildingAt: Type.Optional(Type.Number()),
                                  builds: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        dest: Type.Optional(Type.String()),
                                        src: Type.Optional(Type.String()),
                                        use: Type.String(),
                                      }),
                                    ),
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
                                  connectBuildsEnabled: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  connectConfigurationId: Type.Optional(Type.String()),
                                  createdAt: Type.Number(),
                                  createdIn: Type.String(),
                                  creator: Type.Union([
                                    Type.Object({
                                      email: Type.String(),
                                      githubLogin: Type.Optional(Type.String()),
                                      gitlabLogin: Type.Optional(Type.String()),
                                      uid: Type.String(),
                                      username: Type.String(),
                                    }),
                                    Type.Null(),
                                  ]),
                                  deletedAt: Type.Optional(Type.Number()),
                                  deploymentHostname: Type.String(),
                                  forced: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  id: Type.String(),
                                  meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  monorepoManager: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  name: Type.String(),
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
                                  plan: Type.Union([
                                    Type.Literal('enterprise'),
                                    Type.Literal('hobby'),
                                    Type.Literal('pro'),
                                  ]),
                                  previewCommentsEnabled: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether or not preview comments are enabled for the deployment',
                                      examples: [false],
                                    }),
                                  ),
                                  private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  readyAt: Type.Optional(Type.Number()),
                                  readyState: Type.Union([
                                    Type.Literal('BLOCKED'),
                                    Type.Literal('BUILDING'),
                                    Type.Literal('CANCELED'),
                                    Type.Literal('ERROR'),
                                    Type.Literal('INITIALIZING'),
                                    Type.Literal('QUEUED'),
                                    Type.Literal('READY'),
                                  ]),
                                  readySubstate: Type.Optional(
                                    Type.Union([
                                      Type.Literal('PROMOTED'),
                                      Type.Literal('ROLLING'),
                                      Type.Literal('STAGED'),
                                    ]),
                                  ),
                                  requestedAt: Type.Optional(Type.Number()),
                                  target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  type: Type.Literal('LAMBDAS'),
                                  url: Type.String(),
                                  userId: Type.Optional(
                                    Type.String({
                                      description:
                                        'Present for user creators; omitted for app/integration/system creators.',
                                    }),
                                  ),
                                  withCache: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                }),
                                Type.Null(),
                              ]),
                            ),
                          ),
                          tier: Type.Optional(
                            Type.Union([Type.Literal('critical'), Type.Literal('priority')]),
                          ),
                          transferCompletedAt: Type.Optional(Type.Number()),
                          transferredFromAccountId: Type.Optional(Type.String()),
                          transferStartedAt: Type.Optional(Type.Number()),
                          transferToAccountId: Type.Optional(Type.String()),
                          trustedSources: Type.Optional(
                            Type.Union([
                              Type.Object({
                                enableVercelCiSameRepository: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
                                  }),
                                ),
                                oidcProviders: Type.Optional(
                                  Type.Record(
                                    Type.String(),
                                    Type.Array(
                                      Type.Object({
                                        to: Type.Union([
                                          Type.Object(
                                            {
                                              preset: Type.Optional(Type.Literal('all-custom')),
                                              slugs: Type.Array(Type.String(), {
                                                description:
                                                  'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                              }),
                                            },
                                            {
                                              description:
                                                'The target envs on the current project that may be accessed.',
                                            },
                                          ),
                                          Type.Object(
                                            {
                                              preset: Type.Literal('all-custom'),
                                              slugs: Type.Optional(
                                                Type.Array(Type.String(), {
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
                                        claims: Type.Record(
                                          Type.String(),
                                          Type.Array(Type.String()),
                                        ),
                                        label: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                ),
                                projects: Type.Optional(
                                  Type.Record(
                                    Type.String(),
                                    Type.Object({
                                      customAllow: Type.Optional(
                                        Type.Array(
                                          Type.Object(
                                            {
                                              from: Type.Union([
                                                Type.Object(
                                                  {
                                                    preset: Type.Optional(
                                                      Type.Literal('all-custom'),
                                                    ),
                                                    slugs: Type.Array(Type.String(), {
                                                      description:
                                                        'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'The source envs on the trusted project that are allowed to access `to`.',
                                                  },
                                                ),
                                                Type.Object(
                                                  {
                                                    preset: Type.Literal('all-custom'),
                                                    slugs: Type.Optional(
                                                      Type.Array(Type.String(), {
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
                                              to: Type.Union([
                                                Type.Object(
                                                  {
                                                    preset: Type.Optional(
                                                      Type.Literal('all-custom'),
                                                    ),
                                                    slugs: Type.Array(Type.String(), {
                                                      description:
                                                        'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                                    }),
                                                  },
                                                  {
                                                    description:
                                                      'The target envs on the current project that may be accessed.',
                                                  },
                                                ),
                                                Type.Object(
                                                  {
                                                    preset: Type.Literal('all-custom'),
                                                    slugs: Type.Optional(
                                                      Type.Array(Type.String(), {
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
                                      label: Type.Optional(Type.String()),
                                    }),
                                  ),
                                ),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          updatedAt: Type.Optional(Type.Number()),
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
                      ),
                      Type.Object({
                        pagination: Type.Union([
                          Type.Object(
                            {
                              count: Type.Number({
                                description: 'Amount of items in the current page.',
                                examples: [20],
                              }),
                              next: Type.Union([
                                Type.String({
                                  description:
                                    'Continuation token that must be used to request the next page. Base32 encoded for safe URL transmission.',
                                  examples: ['JBSWY3DPEHPK3PXP'],
                                }),
                                Type.Null(),
                              ]),
                            },
                            {
                              description:
                                "This object contains information related to the pagination of the current request using continuation tokens. Since CosmosDB doesn't support going to previous pages, only count and next are provided.",
                            },
                          ),
                          PaginationSchema,
                        ]),
                        projects: Type.Array(
                          Type.Object({
                            accountId: Type.String(),
                            alias: Type.Array(
                              Type.Object({
                                configuredBy: Type.Optional(
                                  Type.Union([
                                    Type.Union([
                                      Type.Literal('A'),
                                      Type.Literal('CNAME'),
                                      Type.Literal('dns-01'),
                                      Type.Literal('http'),
                                    ]),
                                    Type.Null(),
                                  ]),
                                ),
                                configuredChangedAt: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                                createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                                deployment: Type.Union([
                                  Type.Object({
                                    alias: Type.Optional(Type.Array(Type.String())),
                                    aliasAssigned: Type.Optional(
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
                                        Type.Object({
                                          code: Type.String(),
                                          message: Type.String(),
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    aliasFinal: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    automaticAliases: Type.Optional(Type.Array(Type.String())),
                                    branchMatcher: Type.Optional(
                                      Type.Object({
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
                                      }),
                                    ),
                                    buildingAt: Type.Optional(Type.Number()),
                                    builds: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          dest: Type.Optional(Type.String()),
                                          src: Type.Optional(Type.String()),
                                          use: Type.String(),
                                        }),
                                      ),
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
                                    connectBuildsEnabled: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                    connectConfigurationId: Type.Optional(Type.String()),
                                    createdAt: Type.Number(),
                                    createdIn: Type.String(),
                                    creator: Type.Union([
                                      Type.Object({
                                        email: Type.String(),
                                        githubLogin: Type.Optional(Type.String()),
                                        gitlabLogin: Type.Optional(Type.String()),
                                        uid: Type.String(),
                                        username: Type.String(),
                                      }),
                                      Type.Null(),
                                    ]),
                                    deletedAt: Type.Optional(Type.Number()),
                                    deploymentHostname: Type.String(),
                                    forced: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                    id: Type.String(),
                                    meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                    monorepoManager: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    name: Type.String(),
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
                                    plan: Type.Union([
                                      Type.Literal('enterprise'),
                                      Type.Literal('hobby'),
                                      Type.Literal('pro'),
                                    ]),
                                    previewCommentsEnabled: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether or not preview comments are enabled for the deployment',
                                        examples: [false],
                                      }),
                                    ),
                                    private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    readyAt: Type.Optional(Type.Number()),
                                    readyState: Type.Union([
                                      Type.Literal('BLOCKED'),
                                      Type.Literal('BUILDING'),
                                      Type.Literal('CANCELED'),
                                      Type.Literal('ERROR'),
                                      Type.Literal('INITIALIZING'),
                                      Type.Literal('QUEUED'),
                                      Type.Literal('READY'),
                                    ]),
                                    readySubstate: Type.Optional(
                                      Type.Union([
                                        Type.Literal('PROMOTED'),
                                        Type.Literal('ROLLING'),
                                        Type.Literal('STAGED'),
                                      ]),
                                    ),
                                    requestedAt: Type.Optional(Type.Number()),
                                    target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    type: Type.Literal('LAMBDAS'),
                                    url: Type.String(),
                                    userId: Type.Optional(
                                      Type.String({
                                        description:
                                          'Present for user creators; omitted for app/integration/system creators.',
                                      }),
                                    ),
                                    withCache: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                  }),
                                  Type.Null(),
                                ]),
                                domain: Type.String(),
                                environment: Type.Union([
                                  Type.Literal('preview'),
                                  Type.Literal('production'),
                                ]),
                                gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
                                target: Type.Union([
                                  Type.Literal('PREVIEW'),
                                  Type.Literal('PRODUCTION'),
                                  Type.Literal('STAGING'),
                                ]),
                              }),
                            ),
                            analytics: Type.Optional(
                              Type.Object({
                                canceledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                                disabledAt: Type.Number(),
                                enabledAt: Type.Number(),
                                id: Type.String(),
                                paidAt: Type.Optional(Type.Number()),
                                sampleRatePercent: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                                spendLimitInDollars: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                              }),
                            ),
                            appliedCve55182Migration: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            autoAssignCustomDomains: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            autoAssignCustomDomainsUpdatedBy: Type.Optional(Type.String()),
                            autoExposeSystemEnvs: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            commandForIgnoringBuildStep: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            createdAt: Type.Optional(Type.Number()),
                            creator: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  type: Type.Literal('user'),
                                  via: Type.Union([
                                    Type.Union([
                                      Type.Object(
                                        {
                                          app: Type.Object({
                                            clientId: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                              }),
                                            ),
                                            id: Type.String({
                                              description:
                                                'The internal ID of the Vercel App backing this principal.',
                                            }),
                                          }),
                                          type: Type.Literal('app'),
                                        },
                                        {
                                          description:
                                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                        },
                                      ),
                                      Type.Object(
                                        {
                                          integration: Type.Object({
                                            configurationId: Type.String(),
                                            integrationId: Type.String(),
                                          }),
                                          type: Type.Literal('integration'),
                                        },
                                        {
                                          description:
                                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                        },
                                      ),
                                    ]),
                                    Type.Null(),
                                  ]),
                                  user: Type.Object({ id: Type.String() }),
                                }),
                                Type.Object({
                                  project: Type.Object({ id: Type.String() }),
                                  type: Type.Literal('project'),
                                }),
                                Type.Object({
                                  app: Type.Object({
                                    clientId: Type.Optional(
                                      Type.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: Type.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: Type.Literal('app'),
                                }),
                                Type.Object({
                                  integration: Type.Object({
                                    configurationId: Type.String(),
                                    integrationId: Type.String(),
                                  }),
                                  type: Type.Literal('integration'),
                                }),
                                Type.Object({ type: Type.Literal('system') }),
                              ]),
                            ),
                            customerSupportCodeVisibility: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            deploymentExpiration: Type.Object(
                              {
                                deploymentsToKeep: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
                                  }),
                                ),
                                expirationDays: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
                                  }),
                                ),
                                expirationDaysCanceled: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Number of days to keep canceled deployments before soft deletion.',
                                  }),
                                ),
                                expirationDaysErrored: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Number of days to keep errored deployments before soft deletion.',
                                  }),
                                ),
                                expirationDaysProduction: Type.Optional(
                                  Type.Number({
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
                            devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            directoryListing: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            env: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  comment: Type.Optional(Type.String()),
                                  configurationId: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  contentHint: Type.Optional(
                                    Type.Union([
                                      Type.Union([
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('redis-url'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('redis-rest-api-url'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('redis-rest-api-token'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('redis-rest-api-read-only-token'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('blob-read-write-token'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('blob-store-id'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('blob-webhook-public-key'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-url'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-url-non-pooling'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-prisma-url'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-user'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-host'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-password'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-database'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-url-no-ssl'),
                                        }),
                                        Type.Object({
                                          integrationConfigurationId: Type.String(),
                                          integrationId: Type.String(),
                                          integrationProductId: Type.String(),
                                          storeId: Type.String(),
                                          type: Type.Literal('integration-store-secret'),
                                        }),
                                        Type.Object({
                                          projectId: Type.String(),
                                          type: Type.Literal('flags-connection-string'),
                                        }),
                                      ]),
                                      Type.Null(),
                                    ]),
                                  ),
                                  createdAt: Type.Optional(Type.Number()),
                                  createdBy: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                                  decrypted: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  edgeConfigId: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  edgeConfigTokenId: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  gitBranch: Type.Optional(Type.String()),
                                  id: Type.Optional(Type.String()),
                                  internalContentHint: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          encryptedValue: Type.String({
                                            description:
                                              'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                          }),
                                          type: Type.Literal('flags-secret'),
                                        },
                                        {
                                          description:
                                            'Similar to `contentHints`, but should not be exposed to the user.',
                                        },
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  key: Type.String(),
                                  legacyValue: Type.Optional(
                                    Type.String({
                                      description:
                                        'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                                    }),
                                  ),
                                  sunsetSecretId: Type.Optional(
                                    Type.String({
                                      description:
                                        'This is used to identify variables that have been migrated from type secret to sensitive.',
                                    }),
                                  ),
                                  target: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Union([
                                          Type.Literal('development'),
                                          Type.Literal('development'),
                                          Type.Literal('preview'),
                                          Type.Literal('preview'),
                                          Type.Literal('production'),
                                        ]),
                                      ),
                                      Type.Union([
                                        Type.Literal('development'),
                                        Type.Literal('development'),
                                        Type.Literal('preview'),
                                        Type.Literal('preview'),
                                        Type.Literal('production'),
                                      ]),
                                    ]),
                                  ),
                                  type: Type.Union([
                                    Type.Literal('encrypted'),
                                    Type.Literal('plain'),
                                    Type.Literal('secret'),
                                    Type.Literal('sensitive'),
                                    Type.Literal('system'),
                                  ]),
                                  updatedAt: Type.Optional(Type.Number()),
                                  updatedBy: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  value: Type.String(),
                                  visibility: Type.Optional(
                                    Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                                      description:
                                        'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                                    }),
                                  ),
                                  vsmValue: Type.Optional(Type.String()),
                                }),
                              ),
                            ),
                            expiration: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  expiresAt: Type.Number({
                                    description:
                                      'Unix ms timestamp when the project is scheduled to expire.',
                                  }),
                                }),
                                Type.Object({
                                  lockedAt: Type.Number({
                                    description: 'Unix ms timestamp when the project was locked.',
                                  }),
                                  lockedBy: Type.String({
                                    description:
                                      'ID of the user, app, or integration that locked the project, or `system`.',
                                  }),
                                }),
                              ]),
                            ),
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
                            gitComments: Type.Optional(
                              Type.Object({
                                onCommit: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description: 'Whether the Vercel bot should comment on commits',
                                }),
                                onPullRequest: Type.Union(
                                  [Type.Literal(false), Type.Literal(true)],
                                  { description: 'Whether the Vercel bot should comment on PRs' },
                                ),
                              }),
                            ),
                            gitForkProtection: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            gitProviderOptions: Type.Optional(
                              Type.Object({
                                consolidatedGitCommitStatus: Type.Optional(
                                  Type.Object(
                                    {
                                      enabled: Type.Union(
                                        [Type.Literal(false), Type.Literal(true)],
                                        {
                                          description:
                                            'Whether consolidated commit status is enabled.',
                                        },
                                      ),
                                      propagateFailures: Type.Union(
                                        [Type.Literal(false), Type.Literal(true)],
                                        {
                                          description:
                                            'Whether to propagate individual deployment failures to the consolidated status.',
                                        },
                                      ),
                                    },
                                    {
                                      description:
                                        'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
                                    },
                                  ),
                                ),
                                createDeployments: Type.Union(
                                  [Type.Literal('disabled'), Type.Literal('enabled')],
                                  {
                                    description:
                                      'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
                                  },
                                ),
                                disableRepositoryDispatchEvents: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
                                  }),
                                ),
                                gitCommitStatus: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
                                  }),
                                ),
                                requireVerifiedCommits: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
                                  }),
                                ),
                              }),
                            ),
                            hasActiveBranches: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            id: Type.String(),
                            installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            internalRoutes: Type.Optional(
                              Type.Array(
                                Type.Union([
                                  Type.Object({
                                    expiry: Type.Optional(Type.Number()),
                                    src: Type.String(),
                                    status: Type.Number(),
                                  }),
                                  Type.Object({
                                    has: Type.Array(
                                      Type.Union([
                                        Type.Object({
                                          key: Type.Literal('x-vercel-ip-country'),
                                          type: Type.Literal('header'),
                                          value: Type.Object({ eq: Type.String() }),
                                        }),
                                        Type.Object({
                                          type: Type.Literal('host'),
                                          value: Type.Object({ eq: Type.String() }),
                                        }),
                                      ]),
                                    ),
                                    mitigate: Type.Object({
                                      action: Type.Literal('block_legal_cwc'),
                                    }),
                                    src: Type.Optional(Type.String()),
                                  }),
                                ]),
                              ),
                            ),
                            ipBuckets: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  bucket: Type.String(),
                                  default: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  supportUntil: Type.Optional(Type.Number()),
                                }),
                              ),
                            ),
                            latestDeployments: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  alias: Type.Optional(Type.Array(Type.String())),
                                  aliasAssigned: Type.Optional(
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
                                      Type.Object({ code: Type.String(), message: Type.String() }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  aliasFinal: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  automaticAliases: Type.Optional(Type.Array(Type.String())),
                                  branchMatcher: Type.Optional(
                                    Type.Object({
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
                                    }),
                                  ),
                                  buildingAt: Type.Optional(Type.Number()),
                                  builds: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        dest: Type.Optional(Type.String()),
                                        src: Type.Optional(Type.String()),
                                        use: Type.String(),
                                      }),
                                    ),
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
                                  connectBuildsEnabled: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  connectConfigurationId: Type.Optional(Type.String()),
                                  createdAt: Type.Number(),
                                  createdIn: Type.String(),
                                  creator: Type.Union([
                                    Type.Object({
                                      email: Type.String(),
                                      githubLogin: Type.Optional(Type.String()),
                                      gitlabLogin: Type.Optional(Type.String()),
                                      uid: Type.String(),
                                      username: Type.String(),
                                    }),
                                    Type.Null(),
                                  ]),
                                  deletedAt: Type.Optional(Type.Number()),
                                  deploymentHostname: Type.String(),
                                  forced: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  id: Type.String(),
                                  meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  monorepoManager: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  name: Type.String(),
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
                                  plan: Type.Union([
                                    Type.Literal('enterprise'),
                                    Type.Literal('hobby'),
                                    Type.Literal('pro'),
                                  ]),
                                  previewCommentsEnabled: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether or not preview comments are enabled for the deployment',
                                      examples: [false],
                                    }),
                                  ),
                                  private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  readyAt: Type.Optional(Type.Number()),
                                  readyState: Type.Union([
                                    Type.Literal('BLOCKED'),
                                    Type.Literal('BUILDING'),
                                    Type.Literal('CANCELED'),
                                    Type.Literal('ERROR'),
                                    Type.Literal('INITIALIZING'),
                                    Type.Literal('QUEUED'),
                                    Type.Literal('READY'),
                                  ]),
                                  readySubstate: Type.Optional(
                                    Type.Union([
                                      Type.Literal('PROMOTED'),
                                      Type.Literal('ROLLING'),
                                      Type.Literal('STAGED'),
                                    ]),
                                  ),
                                  requestedAt: Type.Optional(Type.Number()),
                                  target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  type: Type.Literal('LAMBDAS'),
                                  url: Type.String(),
                                  userId: Type.Optional(
                                    Type.String({
                                      description:
                                        'Present for user creators; omitted for app/integration/system creators.',
                                    }),
                                  ),
                                  withCache: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                }),
                              ),
                            ),
                            link: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.Optional(Type.String()),
                                  repoId: Type.Optional(Type.Number()),
                                  repoOwnerId: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                    }),
                                  ),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('github'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.Optional(Type.String()),
                                  repoId: Type.Optional(Type.Number()),
                                  repoOwnerId: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                    }),
                                  ),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('github-limited'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  host: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.Optional(Type.String()),
                                  repoId: Type.Optional(Type.Number()),
                                  repoOwnerId: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                    }),
                                  ),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('github-custom-host'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  productionBranch: Type.String(),
                                  projectId: Type.String(),
                                  projectName: Type.String(),
                                  projectNamespace: Type.String(),
                                  projectNameWithNamespace: Type.String(),
                                  projectOwnerId: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
                                    }),
                                  ),
                                  projectUrl: Type.String(),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('gitlab'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  name: Type.String(),
                                  owner: Type.String(),
                                  productionBranch: Type.String(),
                                  slug: Type.String(),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('bitbucket'),
                                  updatedAt: Type.Optional(Type.Number()),
                                  uuid: Type.String(),
                                  workspaceUuid: Type.String(),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.String(),
                                  repoId: Type.String(),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('vercel'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.String(),
                                  repoId: Type.String(),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('v0'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  owner: Type.String({
                                    description: 'Owner (namespace) slug, e.g. `acme`.',
                                  }),
                                  ownerId: Type.String({
                                    description: 'Origin namespace id (`ns_…`) of the owner.',
                                  }),
                                  productionBranch: Type.String(),
                                  repo: Type.String(),
                                  repoId: Type.String({ description: 'Origin repository id.' }),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('cursor-origin'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                              ]),
                            ),
                            live: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            name: Type.String(),
                            nodeVersion: Type.Union([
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
                            oidcTokenConfig: Type.Optional(
                              Type.Object({
                                enabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether or not to generate OpenID Connect JSON Web Tokens.',
                                  }),
                                ),
                                issuerMode: Type.Optional(
                                  Type.Union([Type.Literal('global'), Type.Literal('team')], {
                                    description:
                                      '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
                                  }),
                                ),
                              }),
                            ),
                            outputDirectory: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            passport: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  connectorId: Type.String(),
                                  deploymentType: Type.Union([
                                    Type.Literal('all'),
                                    Type.Literal('all_except_custom_domains'),
                                    Type.Literal('preview'),
                                    Type.Literal('prod_deployment_urls_and_all_previews'),
                                  ]),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            passwordProtection: Type.Optional(
                              Type.Union([Type.Object({}), Type.Null()]),
                            ),
                            paused: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            resourceConfig: Type.Object(
                              {
                                buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                                buildMachineElasticReason: Type.Optional(
                                  Type.Union([
                                    Type.Literal('basic-floor'),
                                    Type.Literal('build-timeout-failure'),
                                    Type.Literal('enospc-failure'),
                                    Type.Literal('enterprise-floor'),
                                    Type.Literal('high-peak-disk'),
                                    Type.Literal('high-peak-memory'),
                                    Type.Literal('long-build-duration'),
                                    Type.Literal('oom-failure'),
                                    Type.Literal('short-build-duration'),
                                    Type.Literal('sustained-high-cpu'),
                                  ]),
                                ),
                                buildMachineElasticTransition: Type.Optional(
                                  Type.Object({
                                    algorithmVersion: Type.String(),
                                    at: Type.Number(),
                                    direction: Type.Union([
                                      Type.Literal('downgrade'),
                                      Type.Literal('upgrade'),
                                    ]),
                                  }),
                                ),
                                buildMachineSelection: Type.Optional(
                                  Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                                ),
                                buildQueue: Type.Optional(
                                  Type.Object({
                                    configuration: Type.Optional(
                                      Type.Union([
                                        Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                        Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                                      ]),
                                    ),
                                  }),
                                ),
                                elasticBuildMachine: Type.Optional(
                                  Type.Union([
                                    Type.Object(
                                      {
                                        cores: Type.Literal(4),
                                        label: Type.Literal('standard'),
                                        memory: Type.Literal(8192),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(8),
                                        label: Type.Literal('enhanced'),
                                        memory: Type.Literal(16384),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(14),
                                        label: Type.Literal('14cpu-28gb'),
                                        memory: Type.Literal(28672),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(30),
                                        label: Type.Literal('turbo'),
                                        memory: Type.Literal(61440),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                  ]),
                                ),
                                elasticConcurrencyEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                enableFunctionsBeta: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                fluid: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                functionDefaultMemoryType: Type.Optional(
                                  Type.Union([
                                    Type.Literal('performance'),
                                    Type.Literal('performance_xl'),
                                    Type.Literal('standard'),
                                    Type.Literal('standard_legacy'),
                                  ]),
                                ),
                                functionDefaultRegions: Type.Array(Type.String()),
                                functionDefaultTimeout: Type.Optional(Type.Number()),
                                functionZeroConfigFailover: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                isNSNBDisabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                buildMachineType: Type.Optional(
                                  Type.Union([
                                    Type.Literal('basic'),
                                    Type.Literal('elastic'),
                                    Type.Literal('enhanced'),
                                    Type.Literal('standard'),
                                    Type.Literal('turbo'),
                                  ]),
                                ),
                              },
                              {
                                description:
                                  'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
                              },
                            ),
                            rollingRelease: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    canaryResponseHeader: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
                                        examples: [false],
                                      }),
                                    ),
                                    stages: Type.Optional(
                                      Type.Union([
                                        Type.Array(
                                          Type.Object(
                                            {
                                              duration: Type.Optional(
                                                Type.Number({
                                                  description:
                                                    'Duration in minutes for automatic advancement to the next stage',
                                                  examples: [600],
                                                }),
                                              ),
                                              linearShift: Type.Optional(
                                                Type.Union(
                                                  [Type.Literal(false), Type.Literal(true)],
                                                  {
                                                    description:
                                                      'Whether to linearly shift traffic over the duration of this stage',
                                                    examples: [false],
                                                  },
                                                ),
                                              ),
                                              requireApproval: Type.Optional(
                                                Type.Union(
                                                  [Type.Literal(false), Type.Literal(true)],
                                                  {
                                                    description:
                                                      'Whether or not this stage requires manual approval to proceed',
                                                    examples: [false],
                                                  },
                                                ),
                                              ),
                                              targetPercentage: Type.Number({
                                                description:
                                                  'The percentage of traffic to serve to the canary deployment (0-100)',
                                                examples: [25],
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
                                        Type.Null(),
                                      ]),
                                    ),
                                    target: Type.String({
                                      description:
                                        'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
                                      examples: ['production'],
                                    }),
                                  },
                                  {
                                    description:
                                      'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            security: Type.Optional(
                              Type.Object({
                                attackModeActiveUntil: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                                attackModeEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                attackModeUpdatedAt: Type.Optional(Type.Number()),
                                botIdEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                firewallBypassIps: Type.Optional(Type.Array(Type.String())),
                                firewallConfigVersion: Type.Optional(Type.Number()),
                                firewallEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                firewallRoutes: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      dest: Type.Optional(Type.String()),
                                      handle: Type.Optional(
                                        Type.Union([
                                          Type.Literal('finalize'),
                                          Type.Literal('init'),
                                        ]),
                                      ),
                                      has: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            key: Type.Optional(Type.String()),
                                            type: Type.Union([
                                              Type.Literal('cookie'),
                                              Type.Literal('domain_environment'),
                                              Type.Literal('environment'),
                                              Type.Literal('header'),
                                              Type.Literal('headers'),
                                              Type.Literal('host'),
                                              Type.Literal('initial_request_path'),
                                              Type.Literal('ip_address'),
                                              Type.Literal('method'),
                                              Type.Literal('path'),
                                              Type.Literal('protocol'),
                                              Type.Literal('query'),
                                              Type.Literal('region'),
                                              Type.Literal('scheme'),
                                              Type.Literal('trusted_source'),
                                            ]),
                                            value: Type.Optional(
                                              Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(Type.String()),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  list: Type.Optional(Type.String()),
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
                                        ),
                                      ),
                                      missing: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            key: Type.Optional(Type.String()),
                                            type: Type.Union([
                                              Type.Literal('cookie'),
                                              Type.Literal('domain_environment'),
                                              Type.Literal('environment'),
                                              Type.Literal('header'),
                                              Type.Literal('headers'),
                                              Type.Literal('host'),
                                              Type.Literal('initial_request_path'),
                                              Type.Literal('ip_address'),
                                              Type.Literal('method'),
                                              Type.Literal('path'),
                                              Type.Literal('protocol'),
                                              Type.Literal('query'),
                                              Type.Literal('region'),
                                              Type.Literal('scheme'),
                                              Type.Literal('trusted_source'),
                                            ]),
                                            value: Type.Optional(
                                              Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(Type.String()),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  list: Type.Optional(Type.String()),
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
                                        ),
                                      ),
                                      mitigate: Type.Optional(
                                        Type.Object({
                                          action: Type.Union([
                                            Type.Literal('bypass'),
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                            Type.Literal('rate_limit'),
                                            Type.Literal('redirect'),
                                          ]),
                                          erl: Type.Optional(
                                            Type.Object({
                                              algo: Type.Union([
                                                Type.Literal('fixed_window'),
                                                Type.Literal('token_bucket'),
                                              ]),
                                              keys: Type.Array(Type.String()),
                                              limit: Type.Number(),
                                              window: Type.Number(),
                                            }),
                                          ),
                                          log_headers: Type.Optional(
                                            Type.Union([
                                              Type.Array(Type.String()),
                                              Type.Literal('*'),
                                            ]),
                                          ),
                                          rule_id: Type.String(),
                                          ttl: Type.Optional(Type.Number()),
                                        }),
                                      ),
                                      response_has: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            key: Type.Optional(Type.String()),
                                            type: Type.Union([
                                              Type.Literal('response_header'),
                                              Type.Literal('response_status'),
                                            ]),
                                            value: Type.Optional(
                                              Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(Type.String()),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  list: Type.Optional(Type.String()),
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
                                        ),
                                      ),
                                      response_missing: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            key: Type.Optional(Type.String()),
                                            type: Type.Union([
                                              Type.Literal('response_header'),
                                              Type.Literal('response_status'),
                                            ]),
                                            value: Type.Optional(
                                              Type.Union([
                                                Type.String(),
                                                Type.Object({
                                                  eq: Type.Optional(Type.String()),
                                                  gt: Type.Optional(Type.Number()),
                                                  gte: Type.Optional(Type.Number()),
                                                  inc: Type.Optional(Type.Array(Type.String())),
                                                  list: Type.Optional(Type.String()),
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
                                        ),
                                      ),
                                      src: Type.Optional(
                                        Type.Union([
                                          Type.String(),
                                          Type.Object({
                                            eq: Type.Optional(Type.String()),
                                            gt: Type.Optional(Type.Number()),
                                            gte: Type.Optional(Type.Number()),
                                            inc: Type.Optional(Type.Array(Type.String())),
                                            list: Type.Optional(Type.String()),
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
                                      status: Type.Optional(Type.Number()),
                                      tierRequirement: Type.Optional(Type.Literal('priority')),
                                      transforms: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            args: Type.String(),
                                            op: Type.Literal('append'),
                                            target: Type.Object({ key: Type.String() }),
                                            type: Type.Literal('request.headers'),
                                          }),
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                firewallSeawallEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                firewallUpdatedAt: Type.Optional(Type.Number()),
                                ja3Enabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                ja4Enabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                log_headers: Type.Optional(
                                  Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                                ),
                                managedRules: Type.Optional(
                                  Type.Union([
                                    Type.Object({
                                      ai_bots: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                      bot_filter: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                      owasp: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                      traffic_sources: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                      vercel_ruleset: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                pageIntegrityEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
                                  }),
                                ),
                                requestLogsKey: Type.Optional(Type.Array(Type.String())),
                                rulesets: Type.Optional(
                                  Type.Record(
                                    Type.String(),
                                    Type.Object({
                                      action: Type.Union([
                                        Type.Literal('allow'),
                                        Type.Literal('bypass'),
                                        Type.Literal('challenge'),
                                        Type.Literal('deny'),
                                        Type.Literal('log'),
                                        Type.Literal('rate_limit'),
                                        Type.Literal('redirect'),
                                      ]),
                                      actionDuration: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      bypassSystem: Type.Optional(
                                        Type.Union([
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          Type.Null(),
                                        ]),
                                      ),
                                      logHeaders: Type.Optional(
                                        Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                                      ),
                                      rateLimit: Type.Optional(
                                        Type.Union([
                                          Type.Object({
                                            action: Type.Optional(
                                              Type.Union([
                                                Type.Union([
                                                  Type.Literal('challenge'),
                                                  Type.Literal('deny'),
                                                  Type.Literal('log'),
                                                  Type.Literal('rate_limit'),
                                                ]),
                                                Type.Null(),
                                              ]),
                                            ),
                                            algo: Type.Union([
                                              Type.Literal('fixed_window'),
                                              Type.Literal('token_bucket'),
                                            ]),
                                            keys: Type.Array(Type.String()),
                                            limit: Type.Number(),
                                            window: Type.Number(),
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      redirect: Type.Optional(
                                        Type.Union([
                                          Type.Object({
                                            location: Type.String(),
                                            permanent: Type.Union([
                                              Type.Literal(false),
                                              Type.Literal(true),
                                            ]),
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                            serverlessFunctionRegion: Type.String(),
                            serverlessFunctionZeroConfigFailover: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            skipGitConnectDuringLink: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            sourceFilesOutsideRootDirectory: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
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
                            ssoProtection: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                                    Type.Union([
                                      Type.Union([
                                        Type.Literal('all'),
                                        Type.Literal('all_except_custom_domains'),
                                        Type.Literal('preview'),
                                        Type.Literal('prod_deployment_urls_and_all_previews'),
                                      ]),
                                      Type.Null(),
                                    ]),
                                  ),
                                  cve55182MigrationAppliedFrom: Type.Optional(
                                    Type.Union([
                                      Type.Union([
                                        Type.Literal('all'),
                                        Type.Literal('all_except_custom_domains'),
                                        Type.Literal('preview'),
                                        Type.Literal('prod_deployment_urls_and_all_previews'),
                                      ]),
                                      Type.Null(),
                                    ]),
                                  ),
                                  deploymentType: Type.Union([
                                    Type.Literal('all'),
                                    Type.Literal('all_except_custom_domains'),
                                    Type.Literal('preview'),
                                    Type.Literal('prod_deployment_urls_and_all_previews'),
                                  ]),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            targets: Type.Optional(
                              Type.Record(
                                Type.String(),
                                Type.Union([
                                  Type.Object({
                                    alias: Type.Optional(Type.Array(Type.String())),
                                    aliasAssigned: Type.Optional(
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
                                        Type.Object({
                                          code: Type.String(),
                                          message: Type.String(),
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    aliasFinal: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    automaticAliases: Type.Optional(Type.Array(Type.String())),
                                    branchMatcher: Type.Optional(
                                      Type.Object({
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
                                      }),
                                    ),
                                    buildingAt: Type.Optional(Type.Number()),
                                    builds: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          dest: Type.Optional(Type.String()),
                                          src: Type.Optional(Type.String()),
                                          use: Type.String(),
                                        }),
                                      ),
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
                                    connectBuildsEnabled: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                    connectConfigurationId: Type.Optional(Type.String()),
                                    createdAt: Type.Number(),
                                    createdIn: Type.String(),
                                    creator: Type.Union([
                                      Type.Object({
                                        email: Type.String(),
                                        githubLogin: Type.Optional(Type.String()),
                                        gitlabLogin: Type.Optional(Type.String()),
                                        uid: Type.String(),
                                        username: Type.String(),
                                      }),
                                      Type.Null(),
                                    ]),
                                    deletedAt: Type.Optional(Type.Number()),
                                    deploymentHostname: Type.String(),
                                    forced: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                    id: Type.String(),
                                    meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                    monorepoManager: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    name: Type.String(),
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
                                    plan: Type.Union([
                                      Type.Literal('enterprise'),
                                      Type.Literal('hobby'),
                                      Type.Literal('pro'),
                                    ]),
                                    previewCommentsEnabled: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether or not preview comments are enabled for the deployment',
                                        examples: [false],
                                      }),
                                    ),
                                    private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    readyAt: Type.Optional(Type.Number()),
                                    readyState: Type.Union([
                                      Type.Literal('BLOCKED'),
                                      Type.Literal('BUILDING'),
                                      Type.Literal('CANCELED'),
                                      Type.Literal('ERROR'),
                                      Type.Literal('INITIALIZING'),
                                      Type.Literal('QUEUED'),
                                      Type.Literal('READY'),
                                    ]),
                                    readySubstate: Type.Optional(
                                      Type.Union([
                                        Type.Literal('PROMOTED'),
                                        Type.Literal('ROLLING'),
                                        Type.Literal('STAGED'),
                                      ]),
                                    ),
                                    requestedAt: Type.Optional(Type.Number()),
                                    target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    type: Type.Literal('LAMBDAS'),
                                    url: Type.String(),
                                    userId: Type.Optional(
                                      Type.String({
                                        description:
                                          'Present for user creators; omitted for app/integration/system creators.',
                                      }),
                                    ),
                                    withCache: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            ),
                            tier: Type.Optional(
                              Type.Union([Type.Literal('critical'), Type.Literal('priority')]),
                            ),
                            transferCompletedAt: Type.Optional(Type.Number()),
                            transferredFromAccountId: Type.Optional(Type.String()),
                            transferStartedAt: Type.Optional(Type.Number()),
                            transferToAccountId: Type.Optional(Type.String()),
                            trustedSources: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  enableVercelCiSameRepository: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
                                    }),
                                  ),
                                  oidcProviders: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.Array(
                                        Type.Object({
                                          to: Type.Union([
                                            Type.Object(
                                              {
                                                preset: Type.Optional(Type.Literal('all-custom')),
                                                slugs: Type.Array(Type.String(), {
                                                  description:
                                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                                }),
                                              },
                                              {
                                                description:
                                                  'The target envs on the current project that may be accessed.',
                                              },
                                            ),
                                            Type.Object(
                                              {
                                                preset: Type.Literal('all-custom'),
                                                slugs: Type.Optional(
                                                  Type.Array(Type.String(), {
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
                                          claims: Type.Record(
                                            Type.String(),
                                            Type.Array(Type.String()),
                                          ),
                                          label: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    ),
                                  ),
                                  projects: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.Object({
                                        customAllow: Type.Optional(
                                          Type.Array(
                                            Type.Object(
                                              {
                                                from: Type.Union([
                                                  Type.Object(
                                                    {
                                                      preset: Type.Optional(
                                                        Type.Literal('all-custom'),
                                                      ),
                                                      slugs: Type.Array(Type.String(), {
                                                        description:
                                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                                      }),
                                                    },
                                                    {
                                                      description:
                                                        'The source envs on the trusted project that are allowed to access `to`.',
                                                    },
                                                  ),
                                                  Type.Object(
                                                    {
                                                      preset: Type.Literal('all-custom'),
                                                      slugs: Type.Optional(
                                                        Type.Array(Type.String(), {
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
                                                to: Type.Union([
                                                  Type.Object(
                                                    {
                                                      preset: Type.Optional(
                                                        Type.Literal('all-custom'),
                                                      ),
                                                      slugs: Type.Array(Type.String(), {
                                                        description:
                                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                                      }),
                                                    },
                                                    {
                                                      description:
                                                        'The target envs on the current project that may be accessed.',
                                                    },
                                                  ),
                                                  Type.Object(
                                                    {
                                                      preset: Type.Literal('all-custom'),
                                                      slugs: Type.Optional(
                                                        Type.Array(Type.String(), {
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
                                        label: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            updatedAt: Type.Optional(Type.Number()),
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
                        ),
                      }),
                      Type.Object({
                        pagination: Type.Union([
                          Type.Object(
                            {
                              count: Type.Number({
                                description: 'Amount of items in the current page.',
                                examples: [20],
                              }),
                              next: Type.Union([
                                Type.String({
                                  description:
                                    'Continuation token that must be used to request the next page. Base32 encoded for safe URL transmission.',
                                  examples: ['JBSWY3DPEHPK3PXP'],
                                }),
                                Type.Null(),
                              ]),
                            },
                            {
                              description:
                                "This object contains information related to the pagination of the current request using continuation tokens. Since CosmosDB doesn't support going to previous pages, only count and next are provided.",
                            },
                          ),
                          PaginationSchema,
                        ]),
                        projects: Type.Array(
                          Type.Object({
                            accountId: Type.String(),
                            alias: Type.Array(
                              Type.Object({
                                configuredBy: Type.Optional(
                                  Type.Union([
                                    Type.Union([
                                      Type.Literal('A'),
                                      Type.Literal('CNAME'),
                                      Type.Literal('dns-01'),
                                      Type.Literal('http'),
                                    ]),
                                    Type.Null(),
                                  ]),
                                ),
                                configuredChangedAt: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                                createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                                deployment: Type.Union([
                                  Type.Object({
                                    alias: Type.Optional(Type.Array(Type.String())),
                                    aliasAssigned: Type.Optional(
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
                                        Type.Object({
                                          code: Type.String(),
                                          message: Type.String(),
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    aliasFinal: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    automaticAliases: Type.Optional(Type.Array(Type.String())),
                                    branchMatcher: Type.Optional(
                                      Type.Object({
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
                                      }),
                                    ),
                                    buildingAt: Type.Optional(Type.Number()),
                                    builds: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          dest: Type.Optional(Type.String()),
                                          src: Type.Optional(Type.String()),
                                          use: Type.String(),
                                        }),
                                      ),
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
                                    connectBuildsEnabled: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                    connectConfigurationId: Type.Optional(Type.String()),
                                    createdAt: Type.Number(),
                                    createdIn: Type.String(),
                                    creator: Type.Union([
                                      Type.Object({
                                        email: Type.String(),
                                        githubLogin: Type.Optional(Type.String()),
                                        gitlabLogin: Type.Optional(Type.String()),
                                        uid: Type.String(),
                                        username: Type.String(),
                                      }),
                                      Type.Null(),
                                    ]),
                                    deletedAt: Type.Optional(Type.Number()),
                                    deploymentHostname: Type.String(),
                                    forced: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                    id: Type.String(),
                                    meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                    monorepoManager: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    name: Type.String(),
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
                                    plan: Type.Union([
                                      Type.Literal('enterprise'),
                                      Type.Literal('hobby'),
                                      Type.Literal('pro'),
                                    ]),
                                    previewCommentsEnabled: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether or not preview comments are enabled for the deployment',
                                        examples: [false],
                                      }),
                                    ),
                                    private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    readyAt: Type.Optional(Type.Number()),
                                    readyState: Type.Union([
                                      Type.Literal('BLOCKED'),
                                      Type.Literal('BUILDING'),
                                      Type.Literal('CANCELED'),
                                      Type.Literal('ERROR'),
                                      Type.Literal('INITIALIZING'),
                                      Type.Literal('QUEUED'),
                                      Type.Literal('READY'),
                                    ]),
                                    readySubstate: Type.Optional(
                                      Type.Union([
                                        Type.Literal('PROMOTED'),
                                        Type.Literal('ROLLING'),
                                        Type.Literal('STAGED'),
                                      ]),
                                    ),
                                    requestedAt: Type.Optional(Type.Number()),
                                    target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    type: Type.Literal('LAMBDAS'),
                                    url: Type.String(),
                                    userId: Type.Optional(
                                      Type.String({
                                        description:
                                          'Present for user creators; omitted for app/integration/system creators.',
                                      }),
                                    ),
                                    withCache: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                  }),
                                  Type.Null(),
                                ]),
                                domain: Type.String(),
                                environment: Type.Union([
                                  Type.Literal('preview'),
                                  Type.Literal('production'),
                                ]),
                                gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
                                target: Type.Union([
                                  Type.Literal('PREVIEW'),
                                  Type.Literal('PRODUCTION'),
                                  Type.Literal('STAGING'),
                                ]),
                              }),
                            ),
                            analytics: Type.Optional(
                              Type.Object({
                                canceledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                                disabledAt: Type.Number(),
                                enabledAt: Type.Number(),
                                id: Type.String(),
                                paidAt: Type.Optional(Type.Number()),
                                sampleRatePercent: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                                spendLimitInDollars: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                              }),
                            ),
                            appliedCve55182Migration: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            autoAssignCustomDomains: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            autoAssignCustomDomainsUpdatedBy: Type.Optional(Type.String()),
                            autoExposeSystemEnvs: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            avatar: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            avatarDarkMode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            blobs: Type.Optional(
                              Type.Object({
                                isDefaultApp: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Marks the team-level, Vercel-managed default blob project (`vercel-blob-default-project`) that orphan blob stores are scoped to when connected without an explicit project. Set only by internal storage flows and immutable after creation — guards rely on it to protect the connected stores from being lost when the project is deleted or transferred.',
                                  }),
                                ),
                              }),
                            ),
                            buildCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            commandForIgnoringBuildStep: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            concurrencyBucketName: Type.Optional(Type.String()),
                            connectBuildsEnabled: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            connectConfigurationId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            connectConfigurations: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object({
                                    aws: Type.Optional(
                                      Type.Object({
                                        securityGroupId: Type.Optional(Type.String()),
                                        subnetIds: Type.Array(Type.String()),
                                      }),
                                    ),
                                    buildsEnabled: Type.Union([
                                      Type.Literal(false),
                                      Type.Literal(true),
                                    ]),
                                    connectConfigurationId: Type.String(),
                                    createdAt: Type.Number(),
                                    dc: Type.Optional(Type.String()),
                                    envId: Type.Union([
                                      Type.String(),
                                      Type.Union([
                                        Type.Literal('preview'),
                                        Type.Literal('production'),
                                      ]),
                                    ]),
                                    passive: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    updatedAt: Type.Number(),
                                  }),
                                ),
                                Type.Null(),
                              ]),
                            ),
                            createdAt: Type.Optional(Type.Number()),
                            creator: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  type: Type.Literal('user'),
                                  via: Type.Union([
                                    Type.Union([
                                      Type.Object(
                                        {
                                          app: Type.Object({
                                            clientId: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                              }),
                                            ),
                                            id: Type.String({
                                              description:
                                                'The internal ID of the Vercel App backing this principal.',
                                            }),
                                          }),
                                          type: Type.Literal('app'),
                                        },
                                        {
                                          description:
                                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                        },
                                      ),
                                      Type.Object(
                                        {
                                          integration: Type.Object({
                                            configurationId: Type.String(),
                                            integrationId: Type.String(),
                                          }),
                                          type: Type.Literal('integration'),
                                        },
                                        {
                                          description:
                                            'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                        },
                                      ),
                                    ]),
                                    Type.Null(),
                                  ]),
                                  user: Type.Object({ id: Type.String() }),
                                }),
                                Type.Object({
                                  project: Type.Object({ id: Type.String() }),
                                  type: Type.Literal('project'),
                                }),
                                Type.Object({
                                  app: Type.Object({
                                    clientId: Type.Optional(
                                      Type.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: Type.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: Type.Literal('app'),
                                }),
                                Type.Object({
                                  integration: Type.Object({
                                    configurationId: Type.String(),
                                    integrationId: Type.String(),
                                  }),
                                  type: Type.Literal('integration'),
                                }),
                                Type.Object({ type: Type.Literal('system') }),
                              ]),
                            ),
                            crons: Type.Optional(
                              Type.Object({
                                definitions: Type.Array(
                                  Type.Object({
                                    description: Type.Optional(
                                      Type.String({
                                        description:
                                          'A human-readable description of what this cron job does.',
                                      }),
                                    ),
                                    host: Type.String({
                                      description: 'The hostname that should be used.',
                                      examples: ['vercel.com'],
                                    }),
                                    hostInferred: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether the host was inferred from the production deployment URL rather than explicitly provided.',
                                      }),
                                    ),
                                    path: Type.String({
                                      description:
                                        'The path that should be called for the cronjob.',
                                      examples: ['/api/crons/sync-something?hello=world'],
                                    }),
                                    schedule: Type.String({
                                      description: 'The cron expression.',
                                      examples: ['0 0 * * *'],
                                    }),
                                    source: Type.Optional(
                                      Type.Literal('api', {
                                        description:
                                          "The origin of this definition. 'api' means created via the API. Undefined means it originated from a deployment (vercel.json).",
                                      }),
                                    ),
                                  }),
                                ),
                                deploymentId: Type.Union([
                                  Type.String({
                                    description:
                                      'The ID of the Deployment from which the definitions originated.',
                                  }),
                                  Type.Null(),
                                ]),
                                disabledAt: Type.Union([
                                  Type.Number({
                                    description:
                                      'The time the feature was disabled for this project.',
                                  }),
                                  Type.Null(),
                                ]),
                                enabledAt: Type.Number({
                                  description:
                                    'The time the feature was enabled for this project. Note: It enables automatically with the first Deployment that outputs cronjobs.',
                                }),
                                updatedAt: Type.Number(),
                              }),
                            ),
                            customEnvironments: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    branchMatcher: Type.Optional(
                                      Type.Object(
                                        {
                                          pattern: Type.String({
                                            description:
                                              'The pattern to match against branch names',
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
                                      description:
                                        'Timestamp when the environment was last updated',
                                    }),
                                  },
                                  {
                                    description:
                                      'Internal representation of a custom environment with all required properties',
                                  },
                                ),
                              ),
                            ),
                            customerSupportCodeVisibility: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            dataCache: Type.Optional(
                              Type.Object({
                                storageSizeBytes: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                                unlimited: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                userDisabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                              }),
                            ),
                            defaultResourceConfig: Type.Object(
                              {
                                buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                                buildMachineElasticReason: Type.Optional(
                                  Type.Union([
                                    Type.Literal('basic-floor'),
                                    Type.Literal('build-timeout-failure'),
                                    Type.Literal('enospc-failure'),
                                    Type.Literal('enterprise-floor'),
                                    Type.Literal('high-peak-disk'),
                                    Type.Literal('high-peak-memory'),
                                    Type.Literal('long-build-duration'),
                                    Type.Literal('oom-failure'),
                                    Type.Literal('short-build-duration'),
                                    Type.Literal('sustained-high-cpu'),
                                  ]),
                                ),
                                buildMachineElasticTransition: Type.Optional(
                                  Type.Object({
                                    algorithmVersion: Type.String(),
                                    at: Type.Number(),
                                    direction: Type.Union([
                                      Type.Literal('downgrade'),
                                      Type.Literal('upgrade'),
                                    ]),
                                  }),
                                ),
                                buildMachineSelection: Type.Optional(
                                  Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                                ),
                                buildQueue: Type.Optional(
                                  Type.Object({
                                    configuration: Type.Optional(
                                      Type.Union([
                                        Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                        Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                                      ]),
                                    ),
                                  }),
                                ),
                                elasticBuildMachine: Type.Optional(
                                  Type.Union([
                                    Type.Object(
                                      {
                                        cores: Type.Literal(4),
                                        label: Type.Literal('standard'),
                                        memory: Type.Literal(8192),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(8),
                                        label: Type.Literal('enhanced'),
                                        memory: Type.Literal(16384),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(14),
                                        label: Type.Literal('14cpu-28gb'),
                                        memory: Type.Literal(28672),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(30),
                                        label: Type.Literal('turbo'),
                                        memory: Type.Literal(61440),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                  ]),
                                ),
                                elasticConcurrencyEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                enableFunctionsBeta: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                fluid: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                functionDefaultMemoryType: Type.Optional(
                                  Type.Union([
                                    Type.Literal('performance'),
                                    Type.Literal('performance_xl'),
                                    Type.Literal('standard'),
                                    Type.Literal('standard_legacy'),
                                  ]),
                                ),
                                functionDefaultRegions: Type.Array(Type.String()),
                                functionDefaultTimeout: Type.Optional(Type.Number()),
                                functionZeroConfigFailover: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                isNSNBDisabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                buildMachineType: Type.Optional(
                                  Type.Union([
                                    Type.Literal('basic'),
                                    Type.Literal('elastic'),
                                    Type.Literal('enhanced'),
                                    Type.Literal('standard'),
                                    Type.Literal('turbo'),
                                  ]),
                                ),
                              },
                              {
                                description:
                                  'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
                              },
                            ),
                            deploymentExpiration: Type.Object(
                              {
                                deploymentsToKeep: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
                                  }),
                                ),
                                expirationDays: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
                                  }),
                                ),
                                expirationDaysCanceled: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Number of days to keep canceled deployments before soft deletion.',
                                  }),
                                ),
                                expirationDaysErrored: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Number of days to keep errored deployments before soft deletion.',
                                  }),
                                ),
                                expirationDaysProduction: Type.Optional(
                                  Type.Number({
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
                            deploymentPolicy: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    deploymentSources: Type.Optional(
                                      Type.Union([
                                        Type.Array(
                                          Type.Object(
                                            {
                                              enabled: Type.Union([
                                                Type.Literal(false),
                                                Type.Literal(true),
                                              ]),
                                              environments: Type.Array(
                                                Type.Union([
                                                  Type.Object({
                                                    target: Type.Union([
                                                      Type.Literal('preview'),
                                                      Type.Literal('production'),
                                                    ]),
                                                    type: Type.Literal('system'),
                                                  }),
                                                  Type.Object({
                                                    environmentId: Type.String(),
                                                    type: Type.Literal('custom'),
                                                  }),
                                                ]),
                                              ),
                                              sources: Type.Array(
                                                Type.Union(
                                                  [
                                                    Type.Literal('cli'),
                                                    Type.Literal('deploy-hook'),
                                                    Type.Literal('git'),
                                                    Type.Literal('integration'),
                                                    Type.Literal('rest-api'),
                                                    Type.Literal('v0'),
                                                  ],
                                                  {
                                                    description:
                                                      "Customer-configurable deployment sources. Every deploy classifies to exactly one. JSON schema in `packages/deployment-policy/schemas/body.ts` enumerates exactly these values. - `'git'` — git provider webhook. - `'cli'` — Vercel CLI (legacy classic-token CLI and SIWV CLI both). - `'rest-api'` — direct user/team-token REST upload. Does NOT cover deploy hooks, Marketplace integrations, or first-party app tokens. - `'deploy-hook'` — project deploy-hook URL. The URL is the credential. - `'integration'` — third-party Marketplace actor: Marketplace integration token, user-delegated OAuth from a Marketplace app, or an unrecognized third-party Vercel App. First-party Vercel Apps are never `'integration'`. - `'v0'` — the v0 product surface (entitlement-gated). v0 deploys through the CLI under the hood, but classifies as its own source so a team can allow or deny v0 independently of `'cli'`. First-party Vercel apps (Toolbar, etc.) classify as `'first-party'` — see `ClassifiedSource` in `./checks`. They're not in this union because they aren't customer-configurable; they bypass `checkDeploymentSources` entirely. v0 is intentionally NOT among them: like the CLI, it's a real product surface and is policy-controllable.",
                                                  },
                                                ),
                                              ),
                                            },
                                            {
                                              description:
                                                '`enabled: true` with empty `sources` is deny-all.',
                                            },
                                          ),
                                        ),
                                        Type.Null(),
                                      ]),
                                    ),
                                    gitSources: Type.Optional(
                                      Type.Union([
                                        Type.Array(
                                          Type.Object(
                                            {
                                              enabled: Type.Union([
                                                Type.Literal(false),
                                                Type.Literal(true),
                                              ]),
                                              environments: Type.Array(
                                                Type.Union([
                                                  Type.Object({
                                                    target: Type.Union([
                                                      Type.Literal('preview'),
                                                      Type.Literal('production'),
                                                    ]),
                                                    type: Type.Literal('system'),
                                                  }),
                                                  Type.Object({
                                                    environmentId: Type.String(),
                                                    type: Type.Literal('custom'),
                                                  }),
                                                ]),
                                              ),
                                              sources: Type.Array(
                                                Type.Union([
                                                  Type.Object(
                                                    {
                                                      org: Type.String(),
                                                      provider: Type.Union([
                                                        Type.Literal('bitbucket'),
                                                        Type.Literal('github'),
                                                      ]),
                                                      repo: Type.Optional(Type.String()),
                                                    },
                                                    {
                                                      description:
                                                        "Allowlist entry for GitHub and Bitbucket, whose repos are identified by a flat `org`/`repo` (Bitbucket's workspace/owner maps to `org`, its repo slug to `repo`). Omit `repo` to match any repo in the org. Org is matched case-insensitively.",
                                                    },
                                                  ),
                                                  Type.Object(
                                                    {
                                                      namespace: Type.String(),
                                                      project: Type.Optional(Type.String()),
                                                      provider: Type.Literal('gitlab'),
                                                    },
                                                    {
                                                      description:
                                                        'Allowlist entry for GitLab, which uses nested groups rather than a flat org/repo. `namespace` is the full group path (e.g. `group` or `group/subgroup`); `project` is the leaf project name. Omit `project` to match any project under the namespace. Namespace is matched case-insensitively.',
                                                    },
                                                  ),
                                                ]),
                                              ),
                                            },
                                            {
                                              description:
                                                '`enabled: true` with empty `sources` is deny-all.',
                                            },
                                          ),
                                        ),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  {
                                    description:
                                      "Project shape. `null` on a rule list clears the project's override for that rule type (fall back to team for every env); omitting is equivalent. Setting `deploymentPolicy` itself to `null` clears every override at once. Kept structurally distinct from {@link TeamDeploymentPolicy} so the two storage locations don't share a type by accident.",
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            devCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            directoryListing: Type.Union([Type.Literal(false), Type.Literal(true)]),
                            dismissedToasts: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  action: Type.Union([
                                    Type.Literal('accept'),
                                    Type.Literal('cancel'),
                                    Type.Literal('delete'),
                                  ]),
                                  dismissedAt: Type.Number(),
                                  key: Type.String(),
                                  value: Type.Union([
                                    Type.Union([
                                      Type.String(),
                                      Type.Number(),
                                      Type.Object({
                                        currentValue: Type.Union([
                                          Type.String(),
                                          Type.Number(),
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ]),
                                        previousValue: Type.Union([
                                          Type.String(),
                                          Type.Number(),
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                        ]),
                                      }),
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ]),
                                    Type.Null(),
                                  ]),
                                }),
                              ),
                            ),
                            enableAffectedProjectsDeployments: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            enableExternalRewriteCaching: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            enablePreviewFeedback: Type.Optional(
                              Type.Union([
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                                Type.Null(),
                              ]),
                            ),
                            enableProductionFeedback: Type.Optional(
                              Type.Union([
                                Type.Union([Type.Literal(false), Type.Literal(true)]),
                                Type.Null(),
                              ]),
                            ),
                            env: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  comment: Type.Optional(Type.String()),
                                  configurationId: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  contentHint: Type.Optional(
                                    Type.Union([
                                      Type.Union([
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('redis-url'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('redis-rest-api-url'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('redis-rest-api-token'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('redis-rest-api-read-only-token'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('blob-read-write-token'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('blob-store-id'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('blob-webhook-public-key'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-url'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-url-non-pooling'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-prisma-url'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-user'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-host'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-password'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-database'),
                                        }),
                                        Type.Object({
                                          storeId: Type.String(),
                                          type: Type.Literal('postgres-url-no-ssl'),
                                        }),
                                        Type.Object({
                                          integrationConfigurationId: Type.String(),
                                          integrationId: Type.String(),
                                          integrationProductId: Type.String(),
                                          storeId: Type.String(),
                                          type: Type.Literal('integration-store-secret'),
                                        }),
                                        Type.Object({
                                          projectId: Type.String(),
                                          type: Type.Literal('flags-connection-string'),
                                        }),
                                      ]),
                                      Type.Null(),
                                    ]),
                                  ),
                                  createdAt: Type.Optional(Type.Number()),
                                  createdBy: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                                  decrypted: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  edgeConfigId: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  edgeConfigTokenId: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  gitBranch: Type.Optional(Type.String()),
                                  id: Type.Optional(Type.String()),
                                  internalContentHint: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          encryptedValue: Type.String({
                                            description:
                                              'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                          }),
                                          type: Type.Literal('flags-secret'),
                                        },
                                        {
                                          description:
                                            'Similar to `contentHints`, but should not be exposed to the user.',
                                        },
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  key: Type.String(),
                                  legacyValue: Type.Optional(
                                    Type.String({
                                      description:
                                        'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                                    }),
                                  ),
                                  sunsetSecretId: Type.Optional(
                                    Type.String({
                                      description:
                                        'This is used to identify variables that have been migrated from type secret to sensitive.',
                                    }),
                                  ),
                                  target: Type.Optional(
                                    Type.Union([
                                      Type.Array(
                                        Type.Union([
                                          Type.Literal('development'),
                                          Type.Literal('development'),
                                          Type.Literal('preview'),
                                          Type.Literal('preview'),
                                          Type.Literal('production'),
                                        ]),
                                      ),
                                      Type.Union([
                                        Type.Literal('development'),
                                        Type.Literal('development'),
                                        Type.Literal('preview'),
                                        Type.Literal('preview'),
                                        Type.Literal('production'),
                                      ]),
                                    ]),
                                  ),
                                  type: Type.Union([
                                    Type.Literal('encrypted'),
                                    Type.Literal('plain'),
                                    Type.Literal('secret'),
                                    Type.Literal('sensitive'),
                                    Type.Literal('system'),
                                  ]),
                                  updatedAt: Type.Optional(Type.Number()),
                                  updatedBy: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  value: Type.String(),
                                  visibility: Type.Optional(
                                    Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                                      description:
                                        'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                                    }),
                                  ),
                                  vsmValue: Type.Optional(Type.String()),
                                }),
                              ),
                            ),
                            expiration: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  expiresAt: Type.Number({
                                    description:
                                      'Unix ms timestamp when the project is scheduled to expire.',
                                  }),
                                }),
                                Type.Object({
                                  lockedAt: Type.Number({
                                    description: 'Unix ms timestamp when the project was locked.',
                                  }),
                                  lockedBy: Type.String({
                                    description:
                                      'ID of the user, app, or integration that locked the project, or `system`.',
                                  }),
                                }),
                              ]),
                            ),
                            features: Type.Optional(
                              Type.Object({
                                webAnalytics: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                              }),
                            ),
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
                            gitComments: Type.Optional(
                              Type.Object({
                                onCommit: Type.Union([Type.Literal(false), Type.Literal(true)], {
                                  description: 'Whether the Vercel bot should comment on commits',
                                }),
                                onPullRequest: Type.Union(
                                  [Type.Literal(false), Type.Literal(true)],
                                  { description: 'Whether the Vercel bot should comment on PRs' },
                                ),
                              }),
                            ),
                            gitForkProtection: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            gitLFS: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            gitProviderOptions: Type.Optional(
                              Type.Object({
                                consolidatedGitCommitStatus: Type.Optional(
                                  Type.Object(
                                    {
                                      enabled: Type.Union(
                                        [Type.Literal(false), Type.Literal(true)],
                                        {
                                          description:
                                            'Whether consolidated commit status is enabled.',
                                        },
                                      ),
                                      propagateFailures: Type.Union(
                                        [Type.Literal(false), Type.Literal(true)],
                                        {
                                          description:
                                            'Whether to propagate individual deployment failures to the consolidated status.',
                                        },
                                      ),
                                    },
                                    {
                                      description:
                                        'Configuration for consolidated git commit status reporting. When enabled, Vercel will post a single consolidated commit status instead of individual statuses for each deployment.',
                                    },
                                  ),
                                ),
                                createDeployments: Type.Union(
                                  [Type.Literal('disabled'), Type.Literal('enabled')],
                                  {
                                    description:
                                      'Whether the Vercel bot should automatically create GitHub deployments https://docs.github.com/en/rest/deployments/deployments#about-deployments NOTE: repository-dispatch events should be used instead',
                                  },
                                ),
                                disableRepositoryDispatchEvents: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether the Vercel bot should not automatically create GitHub repository-dispatch events on deployment events. https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events - `true`: disable repository-dispatch events for this project (explicit override of the team setting). - `false`: enable repository-dispatch events for this project (explicit override of the team setting). - absent: inherit from `team.disableRepositoryDispatchEvents`.',
                                  }),
                                ),
                                gitCommitStatus: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether Vercel should post commit statuses for this project. When omitted, commit statuses remain enabled.',
                                  }),
                                ),
                                requireVerifiedCommits: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether the project requires commits to be signed & verified before deployments will be created. - `true`: require verified commits for this project (explicit override of the team setting). - `false`: do not require verified commits (explicit override of the team setting). - absent: inherit from `team.requireVerifiedCommits`.',
                                  }),
                                ),
                              }),
                            ),
                            hasActiveBranches: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            hasDeployments: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            id: Type.String(),
                            installCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            internalRoutes: Type.Optional(
                              Type.Array(
                                Type.Union([
                                  Type.Object({
                                    expiry: Type.Optional(Type.Number()),
                                    src: Type.String(),
                                    status: Type.Number(),
                                  }),
                                  Type.Object({
                                    has: Type.Array(
                                      Type.Union([
                                        Type.Object({
                                          key: Type.Literal('x-vercel-ip-country'),
                                          type: Type.Literal('header'),
                                          value: Type.Object({ eq: Type.String() }),
                                        }),
                                        Type.Object({
                                          type: Type.Literal('host'),
                                          value: Type.Object({ eq: Type.String() }),
                                        }),
                                      ]),
                                    ),
                                    mitigate: Type.Object({
                                      action: Type.Literal('block_legal_cwc'),
                                    }),
                                    src: Type.Optional(Type.String()),
                                  }),
                                ]),
                              ),
                            ),
                            ipBuckets: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  bucket: Type.String(),
                                  default: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  supportUntil: Type.Optional(Type.Number()),
                                }),
                              ),
                            ),
                            jobs: Type.Optional(
                              Type.Object({
                                'flag-definitions-present': Type.Optional(
                                  Type.Object({ targets: Type.Array(Type.String()) }),
                                ),
                                'health-check': Type.Optional(
                                  Type.Object({ targets: Type.Array(Type.String()) }),
                                ),
                                lint: Type.Optional(
                                  Type.Object({ targets: Type.Array(Type.String()) }),
                                ),
                                'mfe-config-present': Type.Optional(
                                  Type.Object({ targets: Type.Array(Type.String()) }),
                                ),
                                typecheck: Type.Optional(
                                  Type.Object({ targets: Type.Array(Type.String()) }),
                                ),
                              }),
                            ),
                            lastAliasRequest: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    fromDeploymentId: Type.Union([Type.String(), Type.Null()]),
                                    fromRollingReleaseId: Type.Optional(
                                      Type.String({
                                        description:
                                          'If rolling back from a rolling release, fromDeploymentId captures the "base" of that rolling release, and fromRollingReleaseId captures the "target" of that rolling release.',
                                      }),
                                    ),
                                    jobStatus: Type.Union([
                                      Type.Literal('failed'),
                                      Type.Literal('in-progress'),
                                      Type.Literal('pending'),
                                      Type.Literal('skipped'),
                                      Type.Literal('succeeded'),
                                    ]),
                                    requestedAt: Type.Number(),
                                    toDeploymentId: Type.String(),
                                    type: Type.Union([
                                      Type.Literal('promote'),
                                      Type.Literal('rollback'),
                                    ]),
                                  },
                                  {
                                    description:
                                      'The last promote or rollback request for the project and its job status. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response, even if a request exists.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            lastRollbackTarget: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'Legacy mirror of `lastAliasRequest` without `type`, kept for CLI compatibility. Only populated by `GET /v9/projects/{idOrName}` when called with `rollbackInfo=true`; `null` in every other response.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            latestDeployments: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  alias: Type.Optional(Type.Array(Type.String())),
                                  aliasAssigned: Type.Optional(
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
                                      Type.Object({ code: Type.String(), message: Type.String() }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  aliasFinal: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  automaticAliases: Type.Optional(Type.Array(Type.String())),
                                  branchMatcher: Type.Optional(
                                    Type.Object({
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
                                    }),
                                  ),
                                  buildingAt: Type.Optional(Type.Number()),
                                  builds: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        dest: Type.Optional(Type.String()),
                                        src: Type.Optional(Type.String()),
                                        use: Type.String(),
                                      }),
                                    ),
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
                                  connectBuildsEnabled: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  connectConfigurationId: Type.Optional(Type.String()),
                                  createdAt: Type.Number(),
                                  createdIn: Type.String(),
                                  creator: Type.Union([
                                    Type.Object({
                                      email: Type.String(),
                                      githubLogin: Type.Optional(Type.String()),
                                      gitlabLogin: Type.Optional(Type.String()),
                                      uid: Type.String(),
                                      username: Type.String(),
                                    }),
                                    Type.Null(),
                                  ]),
                                  deletedAt: Type.Optional(Type.Number()),
                                  deploymentHostname: Type.String(),
                                  forced: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  id: Type.String(),
                                  meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                  monorepoManager: Type.Optional(
                                    Type.Union([Type.String(), Type.Null()]),
                                  ),
                                  name: Type.String(),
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
                                  plan: Type.Union([
                                    Type.Literal('enterprise'),
                                    Type.Literal('hobby'),
                                    Type.Literal('pro'),
                                  ]),
                                  previewCommentsEnabled: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether or not preview comments are enabled for the deployment',
                                      examples: [false],
                                    }),
                                  ),
                                  private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  readyAt: Type.Optional(Type.Number()),
                                  readyState: Type.Union([
                                    Type.Literal('BLOCKED'),
                                    Type.Literal('BUILDING'),
                                    Type.Literal('CANCELED'),
                                    Type.Literal('ERROR'),
                                    Type.Literal('INITIALIZING'),
                                    Type.Literal('QUEUED'),
                                    Type.Literal('READY'),
                                  ]),
                                  readySubstate: Type.Optional(
                                    Type.Union([
                                      Type.Literal('PROMOTED'),
                                      Type.Literal('ROLLING'),
                                      Type.Literal('STAGED'),
                                    ]),
                                  ),
                                  requestedAt: Type.Optional(Type.Number()),
                                  target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  type: Type.Literal('LAMBDAS'),
                                  url: Type.String(),
                                  userId: Type.Optional(
                                    Type.String({
                                      description:
                                        'Present for user creators; omitted for app/integration/system creators.',
                                    }),
                                  ),
                                  withCache: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                }),
                              ),
                            ),
                            link: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.Optional(Type.String()),
                                  repoId: Type.Optional(Type.Number()),
                                  repoOwnerId: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                    }),
                                  ),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('github'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.Optional(Type.String()),
                                  repoId: Type.Optional(Type.Number()),
                                  repoOwnerId: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                    }),
                                  ),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('github-limited'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  host: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.Optional(Type.String()),
                                  repoId: Type.Optional(Type.Number()),
                                  repoOwnerId: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes.',
                                    }),
                                  ),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('github-custom-host'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  productionBranch: Type.String(),
                                  projectId: Type.String(),
                                  projectName: Type.String(),
                                  projectNamespace: Type.String(),
                                  projectNameWithNamespace: Type.String(),
                                  projectOwnerId: Type.Optional(
                                    Type.Number({
                                      description:
                                        'A new field, should be included in all new project links, is being added just in time when a deployment is created. This is needed for Protected Git scopes. This is the id of the top level group that a namespace belongs to. Gitlab supports group nesting (up to 20 levels).',
                                    }),
                                  ),
                                  projectUrl: Type.String(),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('gitlab'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  name: Type.String(),
                                  owner: Type.String(),
                                  productionBranch: Type.String(),
                                  slug: Type.String(),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('bitbucket'),
                                  updatedAt: Type.Optional(Type.Number()),
                                  uuid: Type.String(),
                                  workspaceUuid: Type.String(),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.String(),
                                  repoId: Type.String(),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('vercel'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  org: Type.String(),
                                  productionBranch: Type.String(),
                                  repo: Type.String(),
                                  repoId: Type.String(),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('v0'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                                Type.Object({
                                  createdAt: Type.Optional(Type.Number()),
                                  deployHooks: Type.Array(
                                    Type.Object({
                                      createdAt: Type.Optional(Type.Number()),
                                      id: Type.String(),
                                      name: Type.String(),
                                      ref: Type.String(),
                                      url: Type.String(),
                                    }),
                                  ),
                                  gitCredentialId: Type.String(),
                                  owner: Type.String({
                                    description: 'Owner (namespace) slug, e.g. `acme`.',
                                  }),
                                  ownerId: Type.String({
                                    description: 'Origin namespace id (`ns_…`) of the owner.',
                                  }),
                                  productionBranch: Type.String(),
                                  repo: Type.String(),
                                  repoId: Type.String({ description: 'Origin repository id.' }),
                                  sourceless: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  type: Type.Literal('cursor-origin'),
                                  updatedAt: Type.Optional(Type.Number()),
                                }),
                              ]),
                            ),
                            live: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            microfrontends: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  defaultRoute: Type.Optional(
                                    Type.String({
                                      description:
                                        'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                                    }),
                                  ),
                                  enabled: Type.Literal(true, {
                                    description:
                                      'Whether microfrontends are enabled for this project.',
                                  }),
                                  freeProjectForLegacyLimits: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                                    }),
                                  ),
                                  groupIds: Type.Array(Type.String(), {
                                    minItems: 1,
                                    description:
                                      'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                                  }),
                                  isDefaultApp: Type.Literal(true),
                                  updatedAt: Type.Number({
                                    description:
                                      'Timestamp when the microfrontends settings were last updated.',
                                  }),
                                }),
                                Type.Object({
                                  defaultRoute: Type.Optional(
                                    Type.String({
                                      description:
                                        'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                                    }),
                                  ),
                                  doNotInheritDefaultAppManagedRules: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
                                    }),
                                  ),
                                  doNotRouteWithMicrofrontendsRouting: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
                                    }),
                                  ),
                                  enabled: Type.Literal(true, {
                                    description:
                                      'Whether microfrontends are enabled for this project.',
                                  }),
                                  freeProjectForLegacyLimits: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                                    }),
                                  ),
                                  groupIds: Type.Array(Type.String(), {
                                    minItems: 1,
                                    description:
                                      'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                                  }),
                                  isDefaultApp: Type.Optional(Type.Literal(false)),
                                  routeObservabilityToThisProject: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        'Whether observability data should be routed to this microfrontend project or a root project.',
                                    }),
                                  ),
                                  updatedAt: Type.Number({
                                    description:
                                      'Timestamp when the microfrontends settings were last updated.',
                                  }),
                                }),
                                Type.Object({
                                  enabled: Type.Literal(false),
                                  freeProjectForLegacyLimits: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                                  ),
                                  groupIds: Type.Array(Type.Any(), { minItems: 0, maxItems: 0 }),
                                  updatedAt: Type.Number(),
                                }),
                              ]),
                            ),
                            name: Type.String(),
                            nodeVersion: Type.Union([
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
                            oidcTokenConfig: Type.Optional(
                              Type.Object({
                                enabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether or not to generate OpenID Connect JSON Web Tokens.',
                                  }),
                                ),
                                issuerMode: Type.Optional(
                                  Type.Union([Type.Literal('global'), Type.Literal('team')], {
                                    description:
                                      '- team: `https://oidc.vercel.com/[team_slug]` - global: `https://oidc.vercel.com`',
                                  }),
                                ),
                              }),
                            ),
                            optionsAllowlist: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  paths: Type.Array(Type.Object({ value: Type.String() })),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            outputDirectory: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            passiveConnectConfigurationId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            passport: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  connectorId: Type.String(),
                                  deploymentType: Type.Union([
                                    Type.Literal('all'),
                                    Type.Literal('all_except_custom_domains'),
                                    Type.Literal('preview'),
                                    Type.Literal('prod_deployment_urls_and_all_previews'),
                                  ]),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            passwordProtection: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    deploymentType: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('all_except_custom_domains'),
                                      Type.Literal('preview'),
                                      Type.Literal('prod_deployment_urls_and_all_previews'),
                                    ]),
                                  },
                                  {
                                    description:
                                      'Password protection settings returned without the secret password hash.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            paused: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            permissions: Type.Optional(
                              Type.Object(
                                {
                                  accessGroup: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  agent: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayApiKey: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayApiKeyBypassAll: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayApiKeyOwnedBySelf: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayApiKeySpendAttribution: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayApiKeyZdrExemption: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayBudget: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayBudgetOwnedBySelf: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayByokCredentials: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayCredits: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayGuardrails: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayPrivateModels: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayRules: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewaySettings: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayTranscripts: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayTranscriptsSettings: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayUsage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aiGatewayVirtualModelConfigs: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  alertRules: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  alerts: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aliasGlobal: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aliasProject: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  aliasProtectionBypass: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  analytics: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  analyticsSampling: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  analyticsUsage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  apiKey: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  apiKeyAiGateway: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  apiKeyOwnedBySelf: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  auditLog: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  automation: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingAddress: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingInformation: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingInvoice: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingInvoiceEmailRecipient: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingInvoiceLanguage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingPlan: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingPurchaseOrder: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingRefund: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  billingTaxId: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  blob: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  blobStoreTokenSet: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  budget: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  buildMachine: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  buildMachineDefault: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  bulkRedirects: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  cacheArtifact: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  cacheArtifactUsageEvent: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  ciInvocations: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  ciLogs: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  ciRepository: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  codeChecks: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  codeOwners: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  concurrentBuilds: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connect: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connectConfiguration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connectConfigurationLink: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connectLogs: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connexClient: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connexClientAccess: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connexClientProject: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connexContact: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connexInstallation: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  connexToken: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  cursorOriginInstallation: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  dataCacheBillingSettings: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  dataCacheNamespace: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  defaultDeploymentProtection: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deployment: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentBuildLogs: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentCheck: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentCheckPreview: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentCheckReRunFromProductionBranch: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentPolicy: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentPreview: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentPrivate: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentProductionGit: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentPromote: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentProtectionException: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentRollback: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  deploymentV0: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  desktopDevice: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domain: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domainAcceptDelegation: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domainAuthCodes: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domainCertificate: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domainCheckConfig: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domainMove: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domainPurchase: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domainRecord: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  domainTransferIn: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  drain: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  drive: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  edgeCacheNamespace: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  edgeConfig: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  edgeConfigItem: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  edgeConfigSchema: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  edgeConfigToken: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  emaSetup: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  endpointVerification: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  environments: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  event: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  fileUpload: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  flagsExplorerSubscription: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  gitCredentialGrant: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  githubUsage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  gitRepository: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  imageOptimizationNewPrice: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationAccount: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationConfiguration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationConfigurationProjects: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationConfigurationRole: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationConfigurationTransfer: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationDeploymentAction: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationEvent: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationLog: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationPullRequest: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationResource: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationResourceData: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationResourceReplCommand: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationResourceSecrets: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationSSOSession: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationStoreTokenSet: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationStrict: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  integrationVercelConfigurationOverride: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  ipBlocking: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  job: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  jobGlobal: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  kmsIssuer: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  kmsProjectGrant: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  logDrain: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  logs: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  logsPreset: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  marketplaceBillingData: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  marketplaceExperimentationEdgeConfigData: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  marketplaceExperimentationItem: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  marketplaceFlexCommit: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  marketplaceInstallationMember: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  marketplaceInvoice: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  marketplaceSettings: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  messageboard: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  messageboardChannel: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  messageboardMessage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  messageboardModeration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  messageboardReaction: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  messageboardTask: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  Monitoring: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  monitoringAlert: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  monitoringChart: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  monitoringQuery: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  monitoringSettings: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationCustomerBudget: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationDeploymentFailed: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationDomainConfiguration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationDomainExpire: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationDomainMoved: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationDomainPurchase: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationDomainRenewal: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationDomainTransfer: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationDomainUnverified: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  NotificationMonitoringAlert: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationPaymentFailed: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationPreferences: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationStatementOfReasons: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  notificationUsageAlert: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  oauth2Application: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  oauth2Connection: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  observabilityConfiguration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  observabilityData: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  observabilityFunnel: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  observabilityNotebook: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  oidcFederationPolicy: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  onDemandBuild: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  onDemandConcurrency: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  openTelemetryEndpoint: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  optionsAllowlist: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  organization: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  organizationAdmin: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  organizationDomain: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  organizationMember: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  organizationTeam: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  ownEvent: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  pageIntegrity: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  passwordProtection: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  passwordProtectionInvoiceItem: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  paymentMethod: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  perimeter: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  perimeterLink: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  permissions: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  postgres: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  postgresStoreTokenSet: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  previewDeploymentSuffix: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  privateCloudAccount: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  privateLinkEndpoint: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  privateNpmUsage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  productionAliasProtectionBypass: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  productionShareableLink: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  project: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectAccessGroup: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectAnalyticsSampling: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectAnalyticsUsage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectCheck: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectCheckRun: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectDeploymentExpiration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectDeploymentHook: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectDeploymentProtectionStrict: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectDomain: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectDomainCheckConfig: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectDomainMove: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectDomainVerify: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectEnvVars: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectEnvVarsProduction: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectEnvVarsUnownedByIntegration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectEvent: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectFlags: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectFlagsOverride: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectFlagsOverrideProduction: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectFlagsProduction: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectFlagsSdkKey: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectFromV0: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectId: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectIntegrationConfiguration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectLink: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectMember: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectMonitoring: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectOIDCToken: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectPermissions: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectProductionBranch: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectProtectionBypass: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectRollingRelease: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectRoutes: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectSetting: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectSupportCase: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectSupportCaseComment: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectTier: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectTransfer: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectTransferIn: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectTransferOut: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectTransferRequest: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  projectUsage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  proTrialOnboarding: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  rateLimit: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  redis: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  redisStoreTokenSet: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  remoteCaching: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  repository: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  samlConfig: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  schedule: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  schedulePreview: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  seawallConfig: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  secret: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  securityConfig: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  securityPlusConfiguration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  sensitiveEnvironmentVariablePolicy: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  setting: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  shareableLink: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  shareableLinkStrict: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  sharedEnvVarConnection: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  sharedEnvVars: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  sharedEnvVarsProduction: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  skewProtection: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  space: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  spaceRun: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  storeIsLocked: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  storeTokenSetSensitive: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  storeTransfer: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  supportCase: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  supportCaseComment: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  team: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamAccessRequest: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamFellowMembership: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamGitExclusivity: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamInvite: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamInviteCode: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamInviteLink: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamJoin: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamMemberMfaStatus: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamMicrofrontends: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamOwnMembership: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamOwnMembershipDisconnectSAML: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamSudo: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  teamTokenInvalidation: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  token: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  toolbarComment: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  trustedIps: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  trustedSources: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  usage: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  usageCycle: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  user: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  userConnection: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  userMfaConfiguration: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  userPreference: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  userSudo: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  v0Chat: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  vcrRepository: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  vercelAppInstallation: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  vercelAppInstallationRequest: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  vercelAuth: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  vercelRun: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  vpcPeeringConnection: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  webAnalytics: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  webAnalyticsPlan: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  webAuthn: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  webhook: Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  'webhook-event': Type.Optional(
                                    Type.Array(ACLActionSchema, {
                                      description:
                                        'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
                                    }),
                                  ),
                                  workflowRunData: Type.Optional(
                                    Type.Array(ACLActionSchema, {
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
                            productionDeploymentsFastLane: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            protectedSourcemaps: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            protectionBypass: Type.Optional(
                              Type.Record(
                                Type.String(),
                                Type.Union([
                                  Type.Object({
                                    configurationId: Type.String(),
                                    createdAt: Type.Number(),
                                    createdBy: Type.String(),
                                    integrationId: Type.String(),
                                    scope: Type.Literal('integration-automation-bypass'),
                                  }),
                                  Type.Object({
                                    createdAt: Type.Number(),
                                    createdBy: Type.String(),
                                    isEnvVar: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'When there was only one bypass, it was automatically set as an env var on deployments. With multiple bypasses, there is always one bypass that is selected as the default, and gets set as an env var on deployments. As this is a new field, undefined means that the bypass is the env var. If there are any automation bypasses, exactly one must be the env var.',
                                      }),
                                    ),
                                    note: Type.Optional(
                                      Type.String({
                                        description:
                                          'Optional note about the bypass to be displayed in the UI',
                                      }),
                                    ),
                                    scope: Type.Literal('automation-bypass'),
                                  }),
                                ]),
                              ),
                            ),
                            protectionConfig: Type.Optional(
                              Type.Object({
                                sandboxUrls: Type.Optional(
                                  Type.Object({
                                    inheritDeploymentProtection: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                  }),
                                ),
                              }),
                            ),
                            resourceConfig: Type.Object(
                              {
                                buildMachineElasticLastUpdated: Type.Optional(Type.Number()),
                                buildMachineElasticReason: Type.Optional(
                                  Type.Union([
                                    Type.Literal('basic-floor'),
                                    Type.Literal('build-timeout-failure'),
                                    Type.Literal('enospc-failure'),
                                    Type.Literal('enterprise-floor'),
                                    Type.Literal('high-peak-disk'),
                                    Type.Literal('high-peak-memory'),
                                    Type.Literal('long-build-duration'),
                                    Type.Literal('oom-failure'),
                                    Type.Literal('short-build-duration'),
                                    Type.Literal('sustained-high-cpu'),
                                  ]),
                                ),
                                buildMachineElasticTransition: Type.Optional(
                                  Type.Object({
                                    algorithmVersion: Type.String(),
                                    at: Type.Number(),
                                    direction: Type.Union([
                                      Type.Literal('downgrade'),
                                      Type.Literal('upgrade'),
                                    ]),
                                  }),
                                ),
                                buildMachineSelection: Type.Optional(
                                  Type.Union([Type.Literal('elastic'), Type.Literal('fixed')]),
                                ),
                                buildQueue: Type.Optional(
                                  Type.Object({
                                    configuration: Type.Optional(
                                      Type.Union([
                                        Type.Literal('SKIP_NAMESPACE_QUEUE'),
                                        Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
                                      ]),
                                    ),
                                  }),
                                ),
                                elasticBuildMachine: Type.Optional(
                                  Type.Union([
                                    Type.Object(
                                      {
                                        cores: Type.Literal(4),
                                        label: Type.Literal('standard'),
                                        memory: Type.Literal(8192),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(8),
                                        label: Type.Literal('enhanced'),
                                        memory: Type.Literal(16384),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(14),
                                        label: Type.Literal('14cpu-28gb'),
                                        memory: Type.Literal(28672),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                    Type.Object(
                                      {
                                        cores: Type.Literal(30),
                                        label: Type.Literal('turbo'),
                                        memory: Type.Literal(61440),
                                      },
                                      {
                                        description:
                                          'Server-owned Elastic assignment; responses may fall back to the legacy label. Not accepted as input. Memory is measured in MiB.',
                                      },
                                    ),
                                  ]),
                                ),
                                elasticConcurrencyEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                enableFunctionsBeta: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                fluid: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                functionDefaultMemoryType: Type.Optional(
                                  Type.Union([
                                    Type.Literal('performance'),
                                    Type.Literal('performance_xl'),
                                    Type.Literal('standard'),
                                    Type.Literal('standard_legacy'),
                                  ]),
                                ),
                                functionDefaultRegions: Type.Array(Type.String()),
                                functionDefaultTimeout: Type.Optional(Type.Number()),
                                functionZeroConfigFailover: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                isNSNBDisabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                buildMachineType: Type.Optional(
                                  Type.Union([
                                    Type.Literal('basic'),
                                    Type.Literal('elastic'),
                                    Type.Literal('enhanced'),
                                    Type.Literal('standard'),
                                    Type.Literal('turbo'),
                                  ]),
                                ),
                              },
                              {
                                description:
                                  'Project resource config returned by the API. `buildMachineType` is a fixed machine type or `elastic`; the active Elastic machine is reported through `elasticBuildMachine`.',
                              },
                            ),
                            rollbackDescription: Type.Optional(
                              Type.Object(
                                {
                                  createdAt: Type.Number({
                                    description: 'Timestamp of when the rollback was requested.',
                                  }),
                                  description: Type.String({
                                    description:
                                      'User-supplied explanation of why they rolled back the project. Limited to 250 characters.',
                                  }),
                                  principal: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          type: Type.Literal('user'),
                                          via: Type.Union([
                                            Type.Union([
                                              Type.Object(
                                                {
                                                  app: Type.Object({
                                                    clientId: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                                      }),
                                                    ),
                                                    id: Type.String({
                                                      description:
                                                        'The internal ID of the Vercel App backing this principal.',
                                                    }),
                                                  }),
                                                  type: Type.Literal('app'),
                                                },
                                                {
                                                  description:
                                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                                },
                                              ),
                                              Type.Object(
                                                {
                                                  integration: Type.Object({
                                                    configurationId: Type.String(),
                                                    integrationId: Type.String(),
                                                  }),
                                                  type: Type.Literal('integration'),
                                                },
                                                {
                                                  description:
                                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                                },
                                              ),
                                            ]),
                                            Type.Null(),
                                          ]),
                                          user: Type.Object({ id: Type.String() }),
                                        },
                                        {
                                          description:
                                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                        },
                                      ),
                                      Type.Object(
                                        {
                                          project: Type.Object({ id: Type.String() }),
                                          type: Type.Literal('project'),
                                        },
                                        {
                                          description:
                                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                        },
                                      ),
                                      Type.Object(
                                        {
                                          app: Type.Object({
                                            clientId: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                              }),
                                            ),
                                            id: Type.String({
                                              description:
                                                'The internal ID of the Vercel App backing this principal.',
                                            }),
                                          }),
                                          type: Type.Literal('app'),
                                        },
                                        {
                                          description:
                                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                        },
                                      ),
                                      Type.Object(
                                        {
                                          integration: Type.Object({
                                            configurationId: Type.String(),
                                            integrationId: Type.String(),
                                          }),
                                          type: Type.Literal('integration'),
                                        },
                                        {
                                          description:
                                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                        },
                                      ),
                                      Type.Object(
                                        { type: Type.Literal('system') },
                                        {
                                          description:
                                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                                        },
                                      ),
                                    ]),
                                  ),
                                  userId: Type.Optional(
                                    Type.String({
                                      description:
                                        'The ID of the user who rolled back the project, when the principal was a user.',
                                    }),
                                  ),
                                  username: Type.Optional(
                                    Type.String({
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
                            rollingRelease: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    canaryResponseHeader: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether the request served by a canary deployment should return a header indicating a canary was served. Defaults to `false` when omitted.',
                                        examples: [false],
                                      }),
                                    ),
                                    stages: Type.Optional(
                                      Type.Union([
                                        Type.Array(
                                          Type.Object(
                                            {
                                              duration: Type.Optional(
                                                Type.Number({
                                                  description:
                                                    'Duration in minutes for automatic advancement to the next stage',
                                                  examples: [600],
                                                }),
                                              ),
                                              linearShift: Type.Optional(
                                                Type.Union(
                                                  [Type.Literal(false), Type.Literal(true)],
                                                  {
                                                    description:
                                                      'Whether to linearly shift traffic over the duration of this stage',
                                                    examples: [false],
                                                  },
                                                ),
                                              ),
                                              requireApproval: Type.Optional(
                                                Type.Union(
                                                  [Type.Literal(false), Type.Literal(true)],
                                                  {
                                                    description:
                                                      'Whether or not this stage requires manual approval to proceed',
                                                    examples: [false],
                                                  },
                                                ),
                                              ),
                                              targetPercentage: Type.Number({
                                                description:
                                                  'The percentage of traffic to serve to the canary deployment (0-100)',
                                                examples: [25],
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
                                        Type.Null(),
                                      ]),
                                    ),
                                    target: Type.String({
                                      description:
                                        'The environment that the release targets, currently only supports production. Adding in case we want to configure with alias groups or custom environments.',
                                      examples: ['production'],
                                    }),
                                  },
                                  {
                                    description:
                                      'Project-level rolling release configuration that defines how deployments should be gradually rolled out',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            rootDirectory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            sandbox: Type.Optional(
                              Type.Object({
                                failoverRegions: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Literal('arn1'),
                                      Type.Literal('bom1'),
                                      Type.Literal('cdg1'),
                                      Type.Literal('cle1'),
                                      Type.Literal('cpt1'),
                                      Type.Literal('dub1'),
                                      Type.Literal('fra1'),
                                      Type.Literal('gru1'),
                                      Type.Literal('hkg1'),
                                      Type.Literal('hnd1'),
                                      Type.Literal('iad1'),
                                      Type.Literal('icn1'),
                                      Type.Literal('kix1'),
                                      Type.Literal('lhr1'),
                                      Type.Literal('pdx1'),
                                      Type.Literal('sfo1'),
                                      Type.Literal('sin1'),
                                      Type.Literal('syd1'),
                                      Type.Literal('yul1'),
                                    ]),
                                  ),
                                ),
                                region: Type.Optional(
                                  Type.Union([
                                    Type.Literal('arn1'),
                                    Type.Literal('bom1'),
                                    Type.Literal('cdg1'),
                                    Type.Literal('cle1'),
                                    Type.Literal('cpt1'),
                                    Type.Literal('dub1'),
                                    Type.Literal('fra1'),
                                    Type.Literal('gru1'),
                                    Type.Literal('hkg1'),
                                    Type.Literal('hnd1'),
                                    Type.Literal('iad1'),
                                    Type.Literal('icn1'),
                                    Type.Literal('kix1'),
                                    Type.Literal('lhr1'),
                                    Type.Literal('pdx1'),
                                    Type.Literal('sfo1'),
                                    Type.Literal('sin1'),
                                    Type.Literal('syd1'),
                                    Type.Literal('yul1'),
                                  ]),
                                ),
                              }),
                            ),
                            security: Type.Optional(
                              Type.Object({
                                attackModeActiveUntil: Type.Optional(
                                  Type.Union([Type.Number(), Type.Null()]),
                                ),
                                attackModeEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                attackModeUpdatedAt: Type.Optional(Type.Number()),
                                botIdEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                firewallBypassIps: Type.Optional(Type.Array(Type.String())),
                                firewallConfigVersion: Type.Optional(Type.Number()),
                                firewallEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                firewallSeawallEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                firewallUpdatedAt: Type.Optional(Type.Number()),
                                ja3Enabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                ja4Enabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                                ),
                                log_headers: Type.Optional(
                                  Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                                ),
                                managedRules: Type.Optional(
                                  Type.Union([
                                    Type.Object({
                                      ai_bots: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                      bot_filter: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                      owasp: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                      traffic_sources: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                      vercel_ruleset: Type.Object({
                                        action: Type.Optional(
                                          Type.Union([
                                            Type.Literal('challenge'),
                                            Type.Literal('deny'),
                                            Type.Literal('log'),
                                          ]),
                                        ),
                                        active: Type.Union([
                                          Type.Literal(false),
                                          Type.Literal(true),
                                        ]),
                                      }),
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                pageIntegrityEnabled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Whether Page Integrity is enabled for this project. Used by the metadata service to gate DynamoDB lookups against the page-integrity-inventory table.',
                                  }),
                                ),
                                rulesets: Type.Optional(
                                  Type.Record(
                                    Type.String(),
                                    Type.Object({
                                      action: Type.Union([
                                        Type.Literal('allow'),
                                        Type.Literal('bypass'),
                                        Type.Literal('challenge'),
                                        Type.Literal('deny'),
                                        Type.Literal('log'),
                                        Type.Literal('rate_limit'),
                                        Type.Literal('redirect'),
                                      ]),
                                      actionDuration: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      bypassSystem: Type.Optional(
                                        Type.Union([
                                          Type.Union([Type.Literal(false), Type.Literal(true)]),
                                          Type.Null(),
                                        ]),
                                      ),
                                      logHeaders: Type.Optional(
                                        Type.Union([Type.Array(Type.String()), Type.Literal('*')]),
                                      ),
                                      rateLimit: Type.Optional(
                                        Type.Union([
                                          Type.Object({
                                            action: Type.Optional(
                                              Type.Union([
                                                Type.Union([
                                                  Type.Literal('challenge'),
                                                  Type.Literal('deny'),
                                                  Type.Literal('log'),
                                                  Type.Literal('rate_limit'),
                                                ]),
                                                Type.Null(),
                                              ]),
                                            ),
                                            algo: Type.Union([
                                              Type.Literal('fixed_window'),
                                              Type.Literal('token_bucket'),
                                            ]),
                                            keys: Type.Array(Type.String()),
                                            limit: Type.Number(),
                                            window: Type.Number(),
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      redirect: Type.Optional(
                                        Type.Union([
                                          Type.Object({
                                            location: Type.String(),
                                            permanent: Type.Union([
                                              Type.Literal(false),
                                              Type.Literal(true),
                                            ]),
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                            serverlessFunctionZeroConfigFailover: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            services: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  framework: Type.Optional(
                                    Type.Union(
                                      [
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
                                      ],
                                      {
                                        description:
                                          'Framework slug, when the service has one (omitted otherwise).',
                                      },
                                    ),
                                  ),
                                  runtime: Type.Optional(
                                    Type.String({
                                      description:
                                        "Generic runtime, e.g. 'node' | 'python' | 'go' | 'ruby' | 'rust' (Service.runtime). Omitted for static builds.",
                                    }),
                                  ),
                                  serviceName: Type.String({
                                    description: 'Service name from the deployment (Service.name).',
                                  }),
                                  serviceType: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('cron'),
                                        Type.Literal('job'),
                                        Type.Literal('web'),
                                        Type.Literal('worker'),
                                      ],
                                      {
                                        description:
                                          'Service kind (Service.type). Omitted for schemas that do not define one.',
                                      },
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            skewProtectionAllowedDomains: Type.Optional(Type.Array(Type.String())),
                            skewProtectionBoundaryAt: Type.Optional(Type.Number()),
                            skewProtectionMaxAge: Type.Optional(Type.Number()),
                            skipGitConnectDuringLink: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            sourceFilesOutsideRootDirectory: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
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
                            ssoProtection: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                                    Type.Union([
                                      Type.Union([
                                        Type.Literal('all'),
                                        Type.Literal('all_except_custom_domains'),
                                        Type.Literal('preview'),
                                        Type.Literal('prod_deployment_urls_and_all_previews'),
                                      ]),
                                      Type.Null(),
                                    ]),
                                  ),
                                  cve55182MigrationAppliedFrom: Type.Optional(
                                    Type.Union([
                                      Type.Union([
                                        Type.Literal('all'),
                                        Type.Literal('all_except_custom_domains'),
                                        Type.Literal('preview'),
                                        Type.Literal('prod_deployment_urls_and_all_previews'),
                                      ]),
                                      Type.Null(),
                                    ]),
                                  ),
                                  deploymentType: Type.Union([
                                    Type.Literal('all'),
                                    Type.Literal('all_except_custom_domains'),
                                    Type.Literal('preview'),
                                    Type.Literal('prod_deployment_urls_and_all_previews'),
                                  ]),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            staticIps: Type.Optional(
                              Type.Object({
                                builds: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                regions: Type.Array(Type.String()),
                              }),
                            ),
                            targets: Type.Optional(
                              Type.Record(
                                Type.String(),
                                Type.Union([
                                  Type.Object({
                                    alias: Type.Optional(Type.Array(Type.String())),
                                    aliasAssigned: Type.Optional(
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
                                        Type.Object({
                                          code: Type.String(),
                                          message: Type.String(),
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    aliasFinal: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    automaticAliases: Type.Optional(Type.Array(Type.String())),
                                    branchMatcher: Type.Optional(
                                      Type.Object({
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
                                      }),
                                    ),
                                    buildingAt: Type.Optional(Type.Number()),
                                    builds: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          dest: Type.Optional(Type.String()),
                                          src: Type.Optional(Type.String()),
                                          use: Type.String(),
                                        }),
                                      ),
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
                                    connectBuildsEnabled: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                    connectConfigurationId: Type.Optional(Type.String()),
                                    createdAt: Type.Number(),
                                    createdIn: Type.String(),
                                    creator: Type.Union([
                                      Type.Object({
                                        email: Type.String(),
                                        githubLogin: Type.Optional(Type.String()),
                                        gitlabLogin: Type.Optional(Type.String()),
                                        uid: Type.String(),
                                        username: Type.String(),
                                      }),
                                      Type.Null(),
                                    ]),
                                    deletedAt: Type.Optional(Type.Number()),
                                    deploymentHostname: Type.String(),
                                    forced: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                    id: Type.String(),
                                    meta: Type.Optional(Type.Record(Type.String(), Type.String())),
                                    monorepoManager: Type.Optional(
                                      Type.Union([Type.String(), Type.Null()]),
                                    ),
                                    name: Type.String(),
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
                                    plan: Type.Union([
                                      Type.Literal('enterprise'),
                                      Type.Literal('hobby'),
                                      Type.Literal('pro'),
                                    ]),
                                    previewCommentsEnabled: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                                        description:
                                          'Whether or not preview comments are enabled for the deployment',
                                        examples: [false],
                                      }),
                                    ),
                                    private: Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    readyAt: Type.Optional(Type.Number()),
                                    readyState: Type.Union([
                                      Type.Literal('BLOCKED'),
                                      Type.Literal('BUILDING'),
                                      Type.Literal('CANCELED'),
                                      Type.Literal('ERROR'),
                                      Type.Literal('INITIALIZING'),
                                      Type.Literal('QUEUED'),
                                      Type.Literal('READY'),
                                    ]),
                                    readySubstate: Type.Optional(
                                      Type.Union([
                                        Type.Literal('PROMOTED'),
                                        Type.Literal('ROLLING'),
                                        Type.Literal('STAGED'),
                                      ]),
                                    ),
                                    requestedAt: Type.Optional(Type.Number()),
                                    target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    teamId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                    type: Type.Literal('LAMBDAS'),
                                    url: Type.String(),
                                    userId: Type.Optional(
                                      Type.String({
                                        description:
                                          'Present for user creators; omitted for app/integration/system creators.',
                                      }),
                                    ),
                                    withCache: Type.Optional(
                                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                                    ),
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            ),
                            tier: Type.Optional(
                              Type.Union([Type.Literal('critical'), Type.Literal('priority')]),
                            ),
                            tracing: Type.Optional(
                              Type.Object({
                                domains: Type.Optional(Type.String()),
                                ignorePaths: Type.Optional(Type.Array(Type.String())),
                                samplingRules: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      destination: Type.Optional(
                                        Type.Union(
                                          [Type.Literal('external'), Type.Literal('internal')],
                                          {
                                            description:
                                              "Which tracing destination this rule applies to. `internal` is the hidden Vercel production-tracing drain (internal delivery); `external` is any customer-configured drain. Derived from the owning drain's delivery type when project tracing is computed; absent on configs persisted before this field existed.",
                                          },
                                        ),
                                      ),
                                      env: Type.Optional(
                                        Type.Union([
                                          Type.Literal('preview'),
                                          Type.Literal('production'),
                                        ]),
                                      ),
                                      rate: Type.Number(),
                                      requestPath: Type.Optional(Type.String()),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                            transferCompletedAt: Type.Optional(Type.Number()),
                            transferredFromAccountId: Type.Optional(Type.String()),
                            transferStartedAt: Type.Optional(Type.Number()),
                            transferToAccountId: Type.Optional(Type.String()),
                            trustedIps: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Object({
                                    addresses: Type.Array(
                                      Type.Object({
                                        note: Type.Optional(Type.String()),
                                        value: Type.String(),
                                      }),
                                    ),
                                    deploymentType: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('all_except_custom_domains'),
                                      Type.Literal('preview'),
                                      Type.Literal('prod_deployment_urls_and_all_previews'),
                                      Type.Literal('production'),
                                    ]),
                                    protectionMode: Type.Union([
                                      Type.Literal('additional'),
                                      Type.Literal('exclusive'),
                                    ]),
                                  }),
                                  Type.Object({
                                    deploymentType: Type.Union([
                                      Type.Literal('all'),
                                      Type.Literal('all_except_custom_domains'),
                                      Type.Literal('preview'),
                                      Type.Literal('prod_deployment_urls_and_all_previews'),
                                      Type.Literal('production'),
                                    ]),
                                  }),
                                ]),
                                Type.Null(),
                              ]),
                            ),
                            trustedSources: Type.Optional(
                              Type.Union([
                                Type.Object({
                                  enableVercelCiSameRepository: Type.Optional(
                                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                                      description:
                                        "Allow same-team Vercel CI access to preview and production deployments built from the CI run's repository, using the deployment source rather than the current project repository link. Defaults to enabled when not stored; omitted or null Trusted Sources updates preserve the stored value.",
                                    }),
                                  ),
                                  oidcProviders: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.Array(
                                        Type.Object({
                                          to: Type.Union([
                                            Type.Object(
                                              {
                                                preset: Type.Optional(Type.Literal('all-custom')),
                                                slugs: Type.Array(Type.String(), {
                                                  description:
                                                    'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                                }),
                                              },
                                              {
                                                description:
                                                  'The target envs on the current project that may be accessed.',
                                              },
                                            ),
                                            Type.Object(
                                              {
                                                preset: Type.Literal('all-custom'),
                                                slugs: Type.Optional(
                                                  Type.Array(Type.String(), {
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
                                          claims: Type.Record(
                                            Type.String(),
                                            Type.Array(Type.String()),
                                          ),
                                          label: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    ),
                                  ),
                                  projects: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.Object({
                                        customAllow: Type.Optional(
                                          Type.Array(
                                            Type.Object(
                                              {
                                                from: Type.Union([
                                                  Type.Object(
                                                    {
                                                      preset: Type.Optional(
                                                        Type.Literal('all-custom'),
                                                      ),
                                                      slugs: Type.Array(Type.String(), {
                                                        description:
                                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                                      }),
                                                    },
                                                    {
                                                      description:
                                                        'The source envs on the trusted project that are allowed to access `to`.',
                                                    },
                                                  ),
                                                  Type.Object(
                                                    {
                                                      preset: Type.Literal('all-custom'),
                                                      slugs: Type.Optional(
                                                        Type.Array(Type.String(), {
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
                                                to: Type.Union([
                                                  Type.Object(
                                                    {
                                                      preset: Type.Optional(
                                                        Type.Literal('all-custom'),
                                                      ),
                                                      slugs: Type.Array(Type.String(), {
                                                        description:
                                                          'System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project.',
                                                      }),
                                                    },
                                                    {
                                                      description:
                                                        'The target envs on the current project that may be accessed.',
                                                    },
                                                  ),
                                                  Type.Object(
                                                    {
                                                      preset: Type.Literal('all-custom'),
                                                      slugs: Type.Optional(
                                                        Type.Array(Type.String(), {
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
                                        label: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            updatedAt: Type.Optional(Type.Number()),
                            usageStatus: Type.Optional(
                              Type.Object({
                                bypassThrottleUntil: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Timestamp until which throttling is bypassed (project pays list rates for overage).',
                                  }),
                                ),
                                exceededAllowanceUntil: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Timestamp until which the project has exceeded its CDN allowance.',
                                  }),
                                ),
                                kind: Type.Literal('flat', {
                                  description:
                                    "Billing mode. Always 'flat' for flat-rate projects.",
                                }),
                                teamThrottled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Synced from `team.billing.usageStatus.throttled`. When `true`, the team has throttled all of its projects regardless of `throttled`. The effective throttle the CDN enforces is `throttled || teamThrottled`.',
                                  }),
                                ),
                                throttled: Type.Optional(
                                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                                    description:
                                      'Per-project throttle, set explicitly for this project (e.g. via the per-project Flat Rate CDN endpoint).',
                                  }),
                                ),
                              }),
                            ),
                            v0: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            v0Created: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            vercelFlags: Type.Optional(
                              Type.Object({
                                enabledAt: Type.Optional(
                                  Type.Number({
                                    description:
                                      "When Flags were enabled for the project, taken from the Flags settings row's `createdAt`. Recorded by `@api/api-feature-flags` on flags sync.",
                                  }),
                                ),
                              }),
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
                        ),
                      }),
                    ]),
                    Type.Null(),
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Type.String({
              description:
                'Query only projects updated after the given timestamp or continuation token.',
            }),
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
          gitForkProtection: Type.Optional(
            Type.Union([Type.Literal('1'), Type.Literal('0')], {
              description:
                "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
              examples: ['1'],
            }),
          ),
          limit: Type.Optional(
            Type.String({ description: 'Limit the number of projects returned' }),
          ),
          search: Type.Optional(
            Type.String({ maxLength: 100, description: 'Search projects by the name field' }),
          ),
          repo: Type.Optional(
            Type.String({ description: 'Filter results by repo. Also used for project count' }),
          ),
          repoId: Type.Optional(Type.String({ description: 'Filter results by Repository ID.' })),
          repoUrl: Type.Optional(
            Type.String({
              description: 'Filter results by Repository URL.',
              examples: ['https://github.com/vercel/next.js'],
            }),
          ),
          excludeRepos: Type.Optional(
            Type.String({
              description: 'Filter results by excluding those projects that belong to a repo',
            }),
          ),
          edgeConfigId: Type.Optional(
            Type.String({ description: 'Filter results by connected Global Config ID' }),
          ),
          edgeConfigTokenId: Type.Optional(
            Type.String({ description: 'Filter results by connected Global Config Token ID' }),
          ),
          deprecated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          elasticConcurrencyEnabled: Type.Optional(
            Type.Union([Type.Literal('1'), Type.Literal('0')], {
              description: 'Filter results by projects with elastic concurrency enabled',
              examples: ['1'],
            }),
          ),
          staticIpsEnabled: Type.Optional(
            Type.Union([Type.Literal('0'), Type.Literal('1')], {
              description: 'Filter results by projects with Static IPs enabled',
              examples: ['1'],
            }),
          ),
          buildMachineTypes: Type.Optional(
            Type.String({
              description:
                'Filter results by effective build machine types. Accepts comma-separated values. Use \\"elastic\\" for projects with elastic selection and \\"default\\" for projects without a build machine type set.',
              examples: ['default,enhanced'],
            }),
          ),
          buildQueueConfiguration: Type.Optional(
            Type.Union(
              [Type.Literal('SKIP_NAMESPACE_QUEUE'), Type.Literal('WAIT_FOR_NAMESPACE_QUEUE')],
              {
                description:
                  'Filter results by build queue configuration. SKIP_NAMESPACE_QUEUE includes projects without a configuration set.',
                examples: ['SKIP_NAMESPACE_QUEUE'],
              },
            ),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v10/projects/:idOrName/domains',
    describeRoute({
      description:
        'Add a domain to the project by passing its domain name and by specifying the project by either passing the project `id` or `name` in the URL. If the domain is not yet verified to be used on this project, the request will return `verified = false`, and the domain will need to be verified according to the `verification` challenge via `POST /projects/:idOrName/domains/:domain/verify`. If the domain already exists on the project, the request will fail with a `400` status code.',
      operationId: 'addProjectDomain',
      security: [{ bearerToken: [] }],
      summary: 'Add a domain to a project',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The domain was successfully added to the project',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    apexName: Type.String(),
                    createdAt: Type.Optional(Type.Number()),
                    customEnvironmentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    gitBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    name: Type.String(),
                    projectId: Type.String(),
                    redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
                    verified: Type.Union([Type.Literal(false), Type.Literal(true)], {
                      description:
                        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            "One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe domain is not valid\nYou can't set both a git branch and a redirect for the domain\nThe domain can not be added because the latest production deployment for the project was not successful\nThe domain redirect is not valid\nA domain cannot redirect to itself\nYou can not set the production branch as a branch for your domain",
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            "You do not have permission to access this resource.\nYou don't have access to the domain you are adding",
        },
        '404': { description: '' },
        '409': {
          description:
            'The domain is already assigned to another Vercel project\nThe domain is already assigned to a project on this account.\nThe domain is not allowed to be used\nThe project is currently being transferred',
        },
        '410': { description: '' },
        '429': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'The project domain name',
            examples: ['www.example.com'],
          }),
          gitBranch: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 250,
                description: 'Git branch to link the project domain',
                examples: [null],
              }),
              Type.Null(),
            ]),
          ),
          customEnvironmentId: Type.Optional(
            Type.String({
              description: 'The unique custom environment identifier within the project',
            }),
          ),
          redirect: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Target destination domain for redirect',
                examples: ['foobar.com'],
              }),
              Type.Null(),
            ]),
          ),
          redirectStatusCode: Type.Optional(
            Type.Union([
              Type.Union(
                [Type.Literal(301), Type.Literal(302), Type.Literal(307), Type.Literal(308)],
                { description: 'Status code for domain redirect', examples: [307] },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v10/projects/:idOrName/env',
    describeRoute({
      description:
        'Retrieve the environment variables for a given project by passing either the project `id` or `name` in the URL.',
      operationId: 'filterProjectEnvs',
      security: [{ bearerToken: [] }],
      summary: 'Retrieve the environment variables of a project by id or name',
      tags: ['projects'],
      responses: {
        '200': {
          description: 'The list of environment variables for the given project',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      comment: Type.Optional(Type.String()),
                      configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      contentHint: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('redis-rest-api-read-only-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-read-write-token'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-store-id'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('blob-webhook-public-key'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url-non-pooling'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-prisma-url'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-user'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-host'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-password'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-database'),
                            }),
                            Type.Object({
                              storeId: Type.String(),
                              type: Type.Literal('postgres-url-no-ssl'),
                            }),
                            Type.Object({
                              integrationConfigurationId: Type.String(),
                              integrationId: Type.String(),
                              integrationProductId: Type.String(),
                              storeId: Type.String(),
                              type: Type.Literal('integration-store-secret'),
                            }),
                            Type.Object({
                              projectId: Type.String(),
                              type: Type.Literal('flags-connection-string'),
                            }),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                      createdAt: Type.Optional(Type.Number()),
                      createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                      decrypted: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      gitBranch: Type.Optional(Type.String()),
                      id: Type.Optional(Type.String()),
                      key: Type.String(),
                      securityIssues: Type.Array(
                        Type.Union([
                          Type.Literal('flags-secret-needs-split'),
                          Type.Literal('readable-secret'),
                        ]),
                      ),
                      sunsetSecretId: Type.Optional(
                        Type.String({
                          description:
                            'This is used to identify variables that have been migrated from type secret to sensitive.',
                        }),
                      ),
                      system: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                      target: Type.Optional(
                        Type.Union([
                          Type.Array(
                            Type.Union([
                              Type.Literal('development'),
                              Type.Literal('development'),
                              Type.Literal('preview'),
                              Type.Literal('preview'),
                              Type.Literal('production'),
                            ]),
                          ),
                          Type.Union([
                            Type.Literal('development'),
                            Type.Literal('development'),
                            Type.Literal('preview'),
                            Type.Literal('preview'),
                            Type.Literal('production'),
                          ]),
                        ]),
                      ),
                      type: Type.Union([
                        Type.Literal('encrypted'),
                        Type.Literal('plain'),
                        Type.Literal('secret'),
                        Type.Literal('sensitive'),
                        Type.Literal('system'),
                      ]),
                      updatedAt: Type.Optional(Type.Number()),
                      updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      value: Type.String(),
                      visibility: Type.Optional(
                        Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                          description:
                            'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                        }),
                      ),
                    }),
                    Type.Object({
                      envs: Type.Array(
                        Type.Object({
                          comment: Type.Optional(Type.String()),
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          contentHint: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-read-only-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-read-write-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-store-id'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-webhook-public-key'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-non-pooling'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-prisma-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-user'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-host'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-password'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-database'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-no-ssl'),
                                }),
                                Type.Object({
                                  integrationConfigurationId: Type.String(),
                                  integrationId: Type.String(),
                                  integrationProductId: Type.String(),
                                  storeId: Type.String(),
                                  type: Type.Literal('integration-store-secret'),
                                }),
                                Type.Object({
                                  projectId: Type.String(),
                                  type: Type.Literal('flags-connection-string'),
                                }),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                          decrypted: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          key: Type.String(),
                          securityIssues: Type.Array(
                            Type.Union([
                              Type.Literal('flags-secret-needs-split'),
                              Type.Literal('readable-secret'),
                            ]),
                          ),
                          sunsetSecretId: Type.Optional(
                            Type.String({
                              description:
                                'This is used to identify variables that have been migrated from type secret to sensitive.',
                            }),
                          ),
                          system: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('development'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('preview'),
                                  Type.Literal('production'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('development'),
                                Type.Literal('development'),
                                Type.Literal('preview'),
                                Type.Literal('preview'),
                                Type.Literal('production'),
                              ]),
                            ]),
                          ),
                          type: Type.Union([
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('secret'),
                            Type.Literal('sensitive'),
                            Type.Literal('system'),
                          ]),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.String(),
                          visibility: Type.Optional(
                            Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                              description:
                                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                            }),
                          ),
                        }),
                      ),
                      pagination: PaginationSchema,
                    }),
                    Type.Object(
                      {
                        envs: Type.Array(
                          Type.Object({
                            comment: Type.Optional(Type.String()),
                            configurationId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            contentHint: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('redis-url'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('redis-rest-api-url'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('redis-rest-api-token'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('redis-rest-api-read-only-token'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('blob-read-write-token'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('blob-store-id'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('blob-webhook-public-key'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-url'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-url-non-pooling'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-prisma-url'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-user'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-host'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-password'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-database'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-url-no-ssl'),
                                  }),
                                  Type.Object({
                                    integrationConfigurationId: Type.String(),
                                    integrationId: Type.String(),
                                    integrationProductId: Type.String(),
                                    storeId: Type.String(),
                                    type: Type.Literal('integration-store-secret'),
                                  }),
                                  Type.Object({
                                    projectId: Type.String(),
                                    type: Type.Literal('flags-connection-string'),
                                  }),
                                ]),
                                Type.Null(),
                              ]),
                            ),
                            createdAt: Type.Optional(Type.Number()),
                            createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                            decrypted: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            edgeConfigTokenId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            gitBranch: Type.Optional(Type.String()),
                            id: Type.Optional(Type.String()),
                            key: Type.String(),
                            securityIssues: Type.Array(
                              Type.Union([
                                Type.Literal('flags-secret-needs-split'),
                                Type.Literal('readable-secret'),
                              ]),
                            ),
                            sunsetSecretId: Type.Optional(
                              Type.String({
                                description:
                                  'This is used to identify variables that have been migrated from type secret to sensitive.',
                              }),
                            ),
                            system: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            target: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Union([
                                    Type.Literal('development'),
                                    Type.Literal('development'),
                                    Type.Literal('preview'),
                                    Type.Literal('preview'),
                                    Type.Literal('production'),
                                  ]),
                                ),
                                Type.Union([
                                  Type.Literal('development'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('preview'),
                                  Type.Literal('production'),
                                ]),
                              ]),
                            ),
                            type: Type.Union([
                              Type.Literal('encrypted'),
                              Type.Literal('plain'),
                              Type.Literal('secret'),
                              Type.Literal('sensitive'),
                              Type.Literal('system'),
                            ]),
                            updatedAt: Type.Optional(Type.Number()),
                            updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            value: Type.String(),
                            visibility: Type.Optional(
                              Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                                description:
                                  'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                              }),
                            ),
                          }),
                        ),
                        hiddenProductionEnvCount: Type.Number(),
                      },
                      { description: 'The list of environment variables for the given project' },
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
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          gitBranch: Type.Optional(
            Type.String({
              maxLength: 250,
              description:
                'If defined, the git branch of the environment variable to filter the results (must have target=preview)',
              examples: ['feature-1'],
            }),
          ),
          decrypt: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description: 'If true, the environment variable value will be decrypted',
              examples: ['true'],
              deprecated: true,
            }),
          ),
          source: Type.Optional(
            Type.String({
              description: 'The source that is calling the endpoint.',
              examples: ['vercel-cli:pull'],
            }),
          ),
          customEnvironmentId: Type.Optional(
            Type.String({
              description: 'The unique custom environment identifier within the project',
              examples: ['env_123abc4567'],
            }),
          ),
          customEnvironmentSlug: Type.Optional(
            Type.String({
              description: 'The custom environment slug (name) within the project',
              examples: ['my-custom-env'],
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
    '/v10/projects/:idOrName/env',
    describeRoute({
      description:
        "Create one or more environment variables for a project by passing its `key`, `value`, `type` and `target` and by specifying the project by either passing the project `id` or `name` in the URL. If you include `upsert=true` as a query parameter, a new environment variable will not be created if it already exists but, the existing variable's value will be updated.",
      operationId: 'createProjectEnv',
      security: [{ bearerToken: [] }],
      summary: 'Create one or more environment variables',
      tags: ['projects'],
      responses: {
        '201': {
          description: 'The environment variable was created successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    created: Type.Optional(
                      Type.Union([
                        Type.Object({
                          comment: Type.Optional(Type.String()),
                          configurationId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          contentHint: Type.Optional(
                            Type.Union([
                              Type.Union([
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('redis-rest-api-read-only-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-read-write-token'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-store-id'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('blob-webhook-public-key'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-non-pooling'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-prisma-url'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-user'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-host'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-password'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-database'),
                                }),
                                Type.Object({
                                  storeId: Type.String(),
                                  type: Type.Literal('postgres-url-no-ssl'),
                                }),
                                Type.Object({
                                  integrationConfigurationId: Type.String(),
                                  integrationId: Type.String(),
                                  integrationProductId: Type.String(),
                                  storeId: Type.String(),
                                  type: Type.Literal('integration-store-secret'),
                                }),
                                Type.Object({
                                  projectId: Type.String(),
                                  type: Type.Literal('flags-connection-string'),
                                }),
                              ]),
                              Type.Null(),
                            ]),
                          ),
                          createdAt: Type.Optional(Type.Number()),
                          createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                          decrypted: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                          edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          edgeConfigTokenId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          gitBranch: Type.Optional(Type.String()),
                          id: Type.Optional(Type.String()),
                          internalContentHint: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  encryptedValue: Type.String({
                                    description:
                                      'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                  }),
                                  type: Type.Literal('flags-secret'),
                                },
                                {
                                  description:
                                    'Similar to `contentHints`, but should not be exposed to the user.',
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          key: Type.String(),
                          legacyValue: Type.Optional(
                            Type.String({
                              description:
                                'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                            }),
                          ),
                          sunsetSecretId: Type.Optional(
                            Type.String({
                              description:
                                'This is used to identify variables that have been migrated from type secret to sensitive.',
                            }),
                          ),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('production'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          type: Type.Union([
                            Type.Literal('encrypted'),
                            Type.Literal('plain'),
                            Type.Literal('secret'),
                            Type.Literal('sensitive'),
                            Type.Literal('system'),
                          ]),
                          updatedAt: Type.Optional(Type.Number()),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          value: Type.String(),
                          visibility: Type.Optional(
                            Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                              description:
                                'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                            }),
                          ),
                          vsmValue: Type.Optional(Type.String()),
                          system: Type.Optional(
                            Type.Union([Type.Literal(false), Type.Literal(true)]),
                          ),
                        }),
                        Type.Array(
                          Type.Object({
                            comment: Type.Optional(Type.String()),
                            configurationId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            contentHint: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('redis-url'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('redis-rest-api-url'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('redis-rest-api-token'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('redis-rest-api-read-only-token'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('blob-read-write-token'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('blob-store-id'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('blob-webhook-public-key'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-url'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-url-non-pooling'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-prisma-url'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-user'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-host'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-password'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-database'),
                                  }),
                                  Type.Object({
                                    storeId: Type.String(),
                                    type: Type.Literal('postgres-url-no-ssl'),
                                  }),
                                  Type.Object({
                                    integrationConfigurationId: Type.String(),
                                    integrationId: Type.String(),
                                    integrationProductId: Type.String(),
                                    storeId: Type.String(),
                                    type: Type.Literal('integration-store-secret'),
                                  }),
                                  Type.Object({
                                    projectId: Type.String(),
                                    type: Type.Literal('flags-connection-string'),
                                  }),
                                ]),
                                Type.Null(),
                              ]),
                            ),
                            createdAt: Type.Optional(Type.Number()),
                            createdBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            customEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                            decrypted: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                            edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            edgeConfigTokenId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            gitBranch: Type.Optional(Type.String()),
                            id: Type.Optional(Type.String()),
                            internalContentHint: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    encryptedValue: Type.String({
                                      description:
                                        'Contains the `value` of the env variable, encrypted with a special key to make decryption possible in the subscriber Lambda.',
                                    }),
                                    type: Type.Literal('flags-secret'),
                                  },
                                  {
                                    description:
                                      'Similar to `contentHints`, but should not be exposed to the user.',
                                  },
                                ),
                                Type.Null(),
                              ]),
                            ),
                            key: Type.String(),
                            legacyValue: Type.Optional(
                              Type.String({
                                description:
                                  'Legacy now-encryption ciphertext, present after migration swaps value/vsmValue',
                              }),
                            ),
                            sunsetSecretId: Type.Optional(
                              Type.String({
                                description:
                                  'This is used to identify variables that have been migrated from type secret to sensitive.',
                              }),
                            ),
                            target: Type.Optional(
                              Type.Union([
                                Type.Array(Type.String()),
                                Type.Union([
                                  Type.Literal('production'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                ]),
                              ]),
                            ),
                            type: Type.Union([
                              Type.Literal('encrypted'),
                              Type.Literal('plain'),
                              Type.Literal('secret'),
                              Type.Literal('sensitive'),
                              Type.Literal('system'),
                            ]),
                            updatedAt: Type.Optional(Type.Number()),
                            updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            value: Type.String(),
                            visibility: Type.Optional(
                              Type.Union([Type.Literal('config'), Type.Literal('secret')], {
                                description:
                                  'User-facing config/secret model. When set, authoritative for new code paths. Legacy rows omit this field and callers fall back to existing `type` behavior.',
                              }),
                            ),
                            vsmValue: Type.Optional(Type.String()),
                            system: Type.Optional(
                              Type.Union([Type.Literal(false), Type.Literal(true)]),
                            ),
                          }),
                        ),
                      ]),
                    ),
                    failed: Type.Array(
                      Type.Object({
                        error: Type.Object({
                          action: Type.Optional(Type.String()),
                          code: Type.String(),
                          envVarId: Type.Optional(Type.String()),
                          envVarKey: Type.Optional(Type.String()),
                          gitBranch: Type.Optional(Type.String()),
                          key: Type.Optional(Type.String()),
                          link: Type.Optional(Type.String()),
                          message: Type.String(),
                          project: Type.Optional(Type.String()),
                          target: Type.Optional(
                            Type.Union([
                              Type.Array(
                                Type.Union([
                                  Type.Literal('development'),
                                  Type.Literal('development'),
                                  Type.Literal('preview'),
                                  Type.Literal('preview'),
                                  Type.Literal('production'),
                                ]),
                              ),
                              Type.Union([
                                Type.Literal('production'),
                                Type.Literal('preview'),
                                Type.Literal('development'),
                              ]),
                            ]),
                          ),
                          value: Type.Optional(
                            Type.Union([
                              Type.String(),
                              Type.Array(
                                Type.Union([
                                  Type.Literal('production'),
                                  Type.Literal('preview'),
                                  Type.Literal('development'),
                                ]),
                              ),
                            ]),
                          ),
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            "One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.\nThe environment variable coudn't be created because an ongoing update env update is already happening\nThe environment variable coudn't be created because project document is too large",
        },
        '401': { description: 'The request is not authorized.' },
        '402': {
          description: 'The account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'You do not have permission to access this resource.\nThe environment variable cannot be created because it already exists',
        },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          idOrName: Type.String({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          upsert: Type.Optional(
            Type.String({
              description: 'Allow override of environment variable if it already exists',
              examples: ['true'],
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
        Type.Union([
          Type.Union([Type.Any(), Type.Any()]),
          Type.Array(Type.Union([Type.Any(), Type.Any()])),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v10/projects/:projectId/promote/:deploymentId',
    describeRoute({
      description:
        'Promotes a deployment to production without a rebuild. This endpoint promotes only deployments with `target: "production"`. If the deployment has a different `target` (such as a preview deployment where `target` is `null`), the API returns `422` (`unprocessable_entity`). To deploy a preview to production, send `POST /v13/deployments` with `name`, `target: "production"`, and the preview ID as `deploymentId`. That request builds the deployment again with your production environment.',
      operationId: 'requestPromote',
      security: [{ bearerToken: [] }],
      summary: 'Point production traffic to a given deployment',
      tags: ['projects'],
      responses: {
        '201': { description: '' },
        '202': { description: '' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '422': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String(), deploymentId: Type.String() })),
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
