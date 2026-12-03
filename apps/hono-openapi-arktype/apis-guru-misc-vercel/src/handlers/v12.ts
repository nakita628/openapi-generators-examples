import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v12Handler = new Hono().patch(
  '/v12/deployments/:id/cancel',
  describeRoute({
    description:
      'This endpoint allows you to cancel a deployment which is currently building, by supplying its `id` in the URL.',
    operationId: 'cancelDeployment',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                alias: type('string[]').describe(
                  'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                ),
                aliasAssigned: type('boolean').describe(
                  'A boolean that will be true when the aliases from the alias property were assigned successfully',
                ),
                'aliasAssignedAt?': 'number | boolean | null',
                'aliasError?': type(type({ code: 'string', message: 'string' }))
                  .or('null')
                  .describe(
                    'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                  ),
                'aliasFinal?': 'string | null',
                'aliasWarning?': type(
                  type({
                    'action?': 'string',
                    code: 'string',
                    'link?': 'string',
                    message: 'string',
                  }),
                ).or('null'),
                'automaticAliases?': 'string[]',
                bootedAt: 'number',
                build: type({
                  env: type('string[]').describe(
                    'The keys of the environment variables that were assigned during the build phase.',
                  ),
                }),
                'buildErrorAt?': 'number',
                buildingAt: 'number',
                'builds?': type(
                  type({
                    'config?': type({
                      '[string]': type('string').describe(
                        "An object containing the deployment's metadata",
                      ),
                    }).describe("An object containing the deployment's metadata"),
                    'src?': 'string',
                    use: 'string',
                  }),
                ).array(),
                'canceledAt?': 'number',
                'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
                'checksState?': "'registered' | 'running' | 'completed'",
                createdAt: type('number').describe(
                  'A number containing the date when the deployment was created in milliseconds',
                ),
                createdIn: type('string').describe(
                  'The region where the deployment was first created',
                ),
                creator: type({
                  uid: type('string').describe('The ID of the user that created the deployment'),
                  'username?': type('string').describe(
                    'The username of the user that created the deployment',
                  ),
                }).describe('Information about the deployment creator'),
                env: type('string[]').describe(
                  'The keys of the environment variables that were assigned during runtime',
                ),
                'errorCode?': 'string',
                'errorLink?': 'string',
                'errorMessage?': 'string | null',
                'errorStep?': 'string',
                'functions?': type(
                  type({
                    '[string]': type({
                      'excludeFiles?': 'string',
                      'includeFiles?': 'string',
                      'maxDuration?': 'number',
                      'memory?': 'number',
                      'runtime?': 'string',
                    }).describe('An object used to configure your Serverless Functions'),
                  }),
                )
                  .or('null')
                  .describe('An object used to configure your Serverless Functions'),
                'gitRepo?': type(
                  type(
                    type(
                      type({
                        defaultBranch: 'string',
                        name: 'string',
                        namespace: 'string',
                        ownerType: "'user' | 'team'",
                        path: 'string',
                        private: 'boolean',
                        projectId: 'number',
                        type: "'gitlab'",
                        url: 'string',
                      }),
                    ).or(
                      type({
                        defaultBranch: 'string',
                        name: 'string',
                        org: 'string',
                        ownerType: "'user' | 'team'",
                        path: 'string',
                        private: 'boolean',
                        repo: 'string',
                        repoId: 'number',
                        repoOwnerId: 'string',
                        type: "'github'",
                      }),
                    ),
                  ).or(
                    type({
                      defaultBranch: 'string',
                      name: 'string',
                      owner: 'string',
                      ownerType: "'user' | 'team'",
                      path: 'string',
                      private: 'boolean',
                      repoUuid: 'string',
                      slug: 'string',
                      type: "'bitbucket'",
                      workspaceUuid: 'string',
                    }),
                  ),
                ).or('null'),
                'gitSource?': type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type({
                                  'prId?': 'number | null',
                                  'ref?': 'string | null',
                                  repoId: 'string | number',
                                  'sha?': 'string',
                                  type: "'github'",
                                }),
                              ).or(
                                type({
                                  org: 'string',
                                  'prId?': 'number | null',
                                  'ref?': 'string | null',
                                  repo: 'string',
                                  'sha?': 'string',
                                  type: "'github'",
                                }),
                              ),
                            ).or(
                              type({
                                'prId?': 'number | null',
                                projectId: 'string | number',
                                'ref?': 'string | null',
                                'sha?': 'string',
                                type: "'gitlab'",
                              }),
                            ),
                          ).or(
                            type({
                              'prId?': 'number | null',
                              'ref?': 'string | null',
                              repoUuid: 'string',
                              'sha?': 'string',
                              type: "'bitbucket'",
                              'workspaceUuid?': 'string',
                            }),
                          ),
                        ).or(
                          type({
                            owner: 'string',
                            'prId?': 'number | null',
                            'ref?': 'string | null',
                            'sha?': 'string',
                            slug: 'string',
                            type: "'bitbucket'",
                          }),
                        ),
                      ).or(
                        type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" }),
                      ),
                    ).or(
                      type({
                        'org?': 'string',
                        ref: 'string',
                        'repo?': 'string',
                        repoId: 'number',
                        sha: 'string',
                        type: "'github'",
                      }),
                    ),
                  ).or(
                    type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" }),
                  ),
                ).or(
                  type({
                    'owner?': 'string',
                    ref: 'string',
                    repoUuid: 'string',
                    sha: 'string',
                    'slug?': 'string',
                    type: "'bitbucket'",
                    workspaceUuid: 'string',
                  }),
                ),
                id: type('string').describe('A string holding the unique ID of the deployment'),
                inspectorUrl: type('string | null').describe(
                  'Vercel URL to inspect the deployment.',
                ),
                isInConcurrentBuildsQueue: type('boolean').describe(
                  'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
                ),
                'lambdas?': type(
                  type({
                    'createdAt?': 'number',
                    'entrypoint?': 'string | null',
                    id: 'string',
                    output: type(type({ functionName: 'string', path: 'string' })).array(),
                    'readyState?': "'INITIALIZING' | 'BUILDING' | 'READY' | 'ERROR'",
                    'readyStateAt?': 'number',
                  }),
                ).array(),
                meta: type({
                  '[string]': type('string').describe(
                    "An object containing the deployment's metadata",
                  ),
                }).describe("An object containing the deployment's metadata"),
                'monorepoManager?': type('string | null').describe(
                  'An monorepo manager that was used for the deployment',
                ),
                name: type('string').describe(
                  'The name of the project associated with the deployment at the time that the deployment was created',
                ),
                ownerId: type('string').describe(
                  'The unique ID of the user or team the deployment belongs to',
                ),
                plan: type("'hobby' | 'enterprise' | 'pro' | 'oss'").describe(
                  'The pricing plan the deployment was made under',
                ),
                'previewCommentsEnabled?': type('boolean').describe(
                  'Whether or not preview comments are enabled for the deployment',
                ),
                projectId: type('string').describe(
                  'The ID of the project the deployment is associated with',
                ),
                public: type('boolean').describe(
                  'A boolean representing if the deployment is public or not. By default this is `false`',
                ),
                readyState: type(
                  "'INITIALIZING' | 'BUILDING' | 'READY' | 'ERROR' | 'QUEUED' | 'CANCELED'",
                ).describe(
                  'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                ),
                regions: type('string[]').describe('The regions the deployment exists in'),
                routes: type(
                  type(
                    type(
                      type(
                        type({
                          'caseSensitive?': 'boolean',
                          'check?': 'boolean',
                          'continue?': 'boolean',
                          'dest?': 'string',
                          'has?': type(
                            type(type({ type: "'host'", value: 'string' })).or(
                              type({
                                key: 'string',
                                type: "'header' | 'cookie' | 'query'",
                                'value?': 'string',
                              }),
                            ),
                          ).array(),
                          'headers?': type({ '[string]': 'string' }),
                          'important?': 'boolean',
                          'locale?': type({
                            'cookie?': 'string',
                            'redirect?': type({ '[string]': 'string' }).describe(
                              'Construct a type with a set of properties K of type T',
                            ),
                          }),
                          'methods?': 'string[]',
                          'middleware?': type('number').describe(
                            'A middleware index in the `middleware` key under the build result',
                          ),
                          'middlewarePath?': type('string').describe(
                            'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                          ),
                          'middlewareRawSrc?': type('string[]').describe(
                            'The original middleware matchers.',
                          ),
                          'missing?': type(
                            type(type({ type: "'host'", value: 'string' })).or(
                              type({
                                key: 'string',
                                type: "'header' | 'cookie' | 'query'",
                                'value?': 'string',
                              }),
                            ),
                          ).array(),
                          'override?': 'boolean',
                          src: 'string',
                          'status?': 'number',
                        }).describe(
                          'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                        ),
                      ).or(
                        type({
                          'dest?': 'string',
                          handle:
                            "'filesystem' | 'hit' | 'miss' | 'rewrite' | 'error' | 'resource'",
                          'src?': 'string',
                          'status?': 'number',
                        }).describe(
                          'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                        ),
                      ),
                    ).or(
                      type({ continue: 'boolean', middleware: '0', src: 'string' }).describe(
                        'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                      ),
                    ),
                  ).array(),
                )
                  .or('null')
                  .describe(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
                  'Where was the deployment created from',
                ),
                'target?': type("'staging' | 'production' | null").describe(
                  'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                ),
                'team?': type({
                  id: type('string').describe('The ID of the team owner'),
                  name: type('string').describe('The name of the team owner'),
                  slug: type('string').describe('The slug of the team owner'),
                }).describe('The team that owns the deployment if any'),
                type: "'LAMBDAS'",
                url: type('string').describe('A string with the unique URL of the deployment'),
                'userAliases?': type('string[]').describe(
                  'An array of domains that were provided by the user when creating the Deployment.',
                ),
                version: type('2').describe(
                  'The platform version that was used to create the deployment.',
                ),
              }),
            ),
          },
        },
        description: '',
      },
      '400': { description: 'One of the provided values in the request query is invalid.' },
      '403': { description: 'You do not have permission to access this resource.' },
      '404': { description: '' },
    },
    security: [{ bearerToken: [] }],
    summary: 'Cancel a deployment',
    tags: ['deployments'],
  }),
  validator(
    'param',
    type({ id: type('string').describe('The unique identifier of the deployment.') }),
  ),
  validator('query', type({ 'teamId?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
