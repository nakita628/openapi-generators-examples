import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v13Handler = new Hono()
  .post(
    '/v13/deployments',
    describeRoute({
      description:
        'Create a new deployment with all the required and intended data. If the deployment is not a git deployment, all files must be provided with the request, either referenced or inlined. Additionally, a deployment id can be specified to redeploy a previous deployment.',
      operationId: 'createDeployment',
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
                  'builds?': type(type({})).array(),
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
                          ownerType: "'team' | 'user'",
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
                          ownerType: "'team' | 'user'",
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
                        ownerType: "'team' | 'user'",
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
                          type({
                            gitUrl: 'string',
                            ref: 'string',
                            sha: 'string',
                            type: "'custom'",
                          }),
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
                      'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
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
                    "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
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
                  'source?': type(
                    "'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'",
                  ).describe('Where was the deployment created from'),
                  'target?': type("'production' | 'staging' | null").describe(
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
                }).describe('The successfully created deployment'),
              ),
            },
          },
          description: 'The successfully created deployment',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated\nDeploying to Serverless Functions to multiple regions requires a plan update',
        },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: 'The deployment project is being transferred' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Create a new deployment',
      tags: ['deployments'],
    }),
    validator(
      'query',
      type({
        'forceNew?': type("'0' | '1'").describe(
          'Forces a new deployment even if there is a previous similar deployment',
        ),
        'skipAutoDetectionConfirmation?': type("'0' | '1'").describe(
          'Allows to skip framework detection so the API would not fail to ask for confirmation',
        ),
        'teamId?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        '$schema?': type('string').describe(
          'Ignored. Can be set to get completions, validations and documentation in some editors.',
        ),
        'alias?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 50'))
          .describe(
            'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
          ),
        'build?': type({
          'env?': type({
            '[string]': type('string').narrow(
              (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
            ),
          }).describe(
            "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
          ),
          '+': 'reject',
        }).describe(
          'An object containing another object with information to be passed to the Build Process',
        ),
        'buildCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        'builds?': type(
          type(
            type({
              'config?': type({}).describe(
                'Optionally, an object including arbitrary metadata to be passed to the Builder',
              ),
              'src?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe(
                  'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                ),
              use: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe(
                  'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('0 <= unknown[] <= 128'))
          .describe('A list of build descriptions whose src references valid source files.'),
        'cleanUrls?': type('boolean').describe(
          'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
        ),
        'crons?': type(
          type(
            type({
              path: type('string')
                .and(/^\/.*/)
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
              schedule: type('string').narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 20'))
          .describe('An array of cron jobs that should be created for production Deployments.'),
        'deploymentId?': type('string').describe(
          'An deployment id for an existing deployment to redeploy',
        ),
        'devCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        'env?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
        }).describe(
          "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
        ),
        'files?': type(
          type(
            type({
              data: type('string').describe(
                'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
              ),
              'encoding?': type("'base64' | 'utf-8'").describe(
                'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
              ),
              file: type('string').describe('The file name including the whole path'),
              '+': 'reject',
            }).describe('Used in the case you want to inline a file inside the request'),
          ).or(
            type({
              file: type('string').describe('The file path relative to the project root'),
              'sha?': type('string').describe(
                'The file contents hashed with SHA1, used to check the integrity',
              ),
              'size?': type('number.integer').describe('The file size in bytes'),
              '+': 'reject',
            }).describe('Used in the case you want to reference a file that was already uploaded'),
          ),
        )
          .array()
          .describe('A list of objects with the files to be deployed'),
        'framework?': type(
          type.enumerated(
            'blitzjs',
            'nextjs',
            'gatsby',
            'remix',
            'astro',
            'hexo',
            'eleventy',
            'docusaurus-2',
            'docusaurus',
            'preact',
            'solidstart',
            'dojo',
            'ember',
            'vue',
            'scully',
            'ionic-angular',
            'angular',
            'polymer',
            'svelte',
            'sveltekit',
            'sveltekit-1',
            'ionic-react',
            'create-react-app',
            'gridsome',
            'umijs',
            'sapper',
            'saber',
            'stencil',
            'nuxtjs',
            'redwoodjs',
            'hugo',
            'jekyll',
            'brunch',
            'middleman',
            'zola',
            'hydrogen',
            'vite',
            'vitepress',
            'vuepress',
            'parcel',
            'sanity',
          ),
        )
          .or('null')
          .describe(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        'functions?': type({
          '[string]': type({
            'excludeFiles?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
              ),
            'includeFiles?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
              ),
            'maxDuration?': type('number >= 1 & number <= 900').describe(
              'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
            ),
            'memory?': type('number >= 128 & number <= 3008').describe(
              'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
            ),
            'runtime?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('The npm package name of a Runtime, including its version'),
            '+': 'reject',
          }),
        }).describe(
          'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
        ),
        'git?': type({
          'deploymentEnabled?': type('boolean')
            .or(type({ '[string]': 'boolean' }))
            .describe(
              'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
            ),
        }),
        'gitMetadata?': type({
          'commitAuthorName?': type('string').describe('The name of the author of the commit'),
          'commitMessage?': type('string').describe('The commit message'),
          'commitRef?': type('string').describe('The branch on which the commit was made'),
          'commitSha?': type('string').describe('The hash of the commit'),
          'dirty?': type('boolean').describe(
            'Whether or not there have been modifications to the working tree since the latest commit',
          ),
          remoteUrl: type('string').describe("The git repository's remote origin url"),
          '+': 'reject',
        }).describe('Populates initial git metadata for different git providers.'),
        'gitSource?': type(
          type(
            type(
              type(
                type({
                  ref: 'string',
                  repoId: 'number | string',
                  'sha?': 'string',
                  type: "'github'",
                }),
              ).or(
                type({
                  org: 'string',
                  ref: 'string',
                  repo: 'string',
                  'sha?': 'string',
                  type: "'github'",
                }),
              ),
            ).or(
              type({
                projectId: 'number | string',
                ref: 'string',
                'sha?': 'string',
                type: "'gitlab'",
              }),
            ),
          ).or(
            type({
              ref: 'string',
              repoUuid: 'string',
              'sha?': 'string',
              type: "'bitbucket'",
              'workspaceUuid?': 'string',
            }),
          ),
        )
          .or(
            type({
              owner: 'string',
              ref: 'string',
              'sha?': 'string',
              slug: 'string',
              type: "'bitbucket'",
            }),
          )
          .describe(
            'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
          ),
        'headers?': type(
          type(
            type({
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              headers: type(
                type(
                  type({
                    key: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                    '+': 'reject',
                  }),
                ).array(),
              )
                .and(type('unknown[] <= 1024'))
                .describe('An array of key/value pairs representing each response header.'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring)'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of header definitions.'),
        'ignoreCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'installCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        'meta?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
        }).describe(
          "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
        ),
        'monorepoManager?': type('string | null').describe(
          'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
        ),
        name: type('string').describe('A string with the project name used in the deployment URL'),
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'project?': type('string').describe(
          'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
        ),
        'projectSettings?': type({
          'buildCommand?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The build command for this project. When `null` is used this value will be automatically detected',
            ),
          'commandForIgnoringBuildStep?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          ).or('null'),
          'devCommand?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The dev command for this project. When `null` is used this value will be automatically detected',
            ),
          'framework?': type(
            type.enumerated(
              'blitzjs',
              'nextjs',
              'gatsby',
              'remix',
              'astro',
              'hexo',
              'eleventy',
              'docusaurus-2',
              'docusaurus',
              'preact',
              'solidstart',
              'dojo',
              'ember',
              'vue',
              'scully',
              'ionic-angular',
              'angular',
              'polymer',
              'svelte',
              'sveltekit',
              'sveltekit-1',
              'ionic-react',
              'create-react-app',
              'gridsome',
              'umijs',
              'sapper',
              'saber',
              'stencil',
              'nuxtjs',
              'redwoodjs',
              'hugo',
              'jekyll',
              'brunch',
              'middleman',
              'zola',
              'hydrogen',
              'vite',
              'vitepress',
              'vuepress',
              'parcel',
              'sanity',
            ),
          )
            .or('null')
            .describe(
              'The framework that is being used for this project. When `null` is used no framework is selected',
            ),
          'installCommand?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          'outputDirectory?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The output directory of the project. When `null` is used this value will be automatically detected',
            ),
          'rootDirectory?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          )
            .or('null')
            .describe(
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
            ),
          'serverlessFunctionRegion?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
            ),
          )
            .or('null')
            .describe('The region to deploy Serverless Functions in this project'),
          'skipGitConnectDuringLink?': type('boolean').describe(
            'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
          ),
          'sourceFilesOutsideRootDirectory?': type('boolean').describe(
            'Indicates if there are source files outside of the root directory, typically used for monorepos',
          ),
          '+': 'reject',
        }).describe(
          'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
        ),
        'public?': type('boolean').describe(
          "Whether a deployment's source and logs are available publicly",
        ),
        'redirects?': type(
          type(
            type({
              destination: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe(
                  'A location destination defined as an absolute pathname or external URL.',
                ),
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'permanent?': type('boolean').describe(
                'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
              ),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring).'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of redirect definitions.'),
        'regions?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 1000'))
          .describe(
            "An array of the regions the deployment's Serverless Functions should be deployed to",
          ),
        'rewrites?': type(
          type(
            type({
              destination: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('An absolute pathname to an existing resource or an external URL.'),
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              source: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                )
                .describe('A pattern that matches each incoming pathname (excluding querystring).'),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe('A list of rewrite definitions.'),
        'routes?': type(
          type(
            type(
              type({
                'caseSensitive?': 'boolean',
                'check?': 'boolean',
                'continue?': 'boolean',
                'dest?': type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'has?': type(
                  type(
                    type(
                      type({
                        type: type("'host'").describe('The type of request element to check'),
                        value: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        key: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe('The name of the element contained in the particular type'),
                        type: type("'header' | 'cookie' | 'query'").describe(
                          'The type of request element to check',
                        ),
                        'value?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('An array of requirements that are needed to match'),
                'headers?': type({
                  '[string]': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
                'important?': 'boolean',
                'locale?': type({
                  'cookie?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'default?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'path?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  'redirect?': type({
                    '[string]': type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                  'value?': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  '+': 'reject',
                }).narrow((data) => Object.keys(data).length >= 1),
                'methods?': type(
                  type(
                    type('string').narrow(
                      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                    ),
                  ).array(),
                ).and(type('unknown[] <= 10')),
                'middleware?': 'number',
                'middlewarePath?': 'string',
                'middlewareRawSrc?': 'string[]',
                'missing?': type(
                  type(
                    type(
                      type({
                        type: type("'host'").describe('The type of request element to check'),
                        value: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        key: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe('The name of the element contained in the particular type'),
                        type: type("'header' | 'cookie' | 'query'").describe(
                          'The type of request element to check',
                        ),
                        'value?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          )
                          .describe(
                            'A regular expression used to match the value. Named groups can be used in the destination',
                          ),
                        '+': 'reject',
                      }),
                    ),
                  ).array(),
                )
                  .and(type('unknown[] <= 16'))
                  .describe('An array of requirements that are needed to match'),
                'override?': 'boolean',
                src: type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'status?': 'number.integer >= 100 & number.integer <= 999',
                'user?': 'boolean',
                '+': 'reject',
              }),
            ).or(
              type({
                handle: "'error' | 'filesystem' | 'hit' | 'miss' | 'resource' | 'rewrite'",
                '+': 'reject',
              }),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 1024'))
          .describe(
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          ),
        'target?': type("'staging' | 'production'").describe(
          'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
        ),
        'trailingSlash?': type('boolean').describe(
          'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
        ),
        'withLatestCommit?': type('boolean').describe(
          "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v13/deployments/:idOrUrl',
    describeRoute({
      description:
        'Retrieves information for a deployment either by supplying its ID (`id` property) or Hostname (`url` property). Additional details will be included when the authenticated user is an owner of the deployment.',
      operationId: 'getDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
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
                    'builds?': type(type({})).array(),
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
                      uid: type('string').describe(
                        'The ID of the user that created the deployment',
                      ),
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
                            ownerType: "'team' | 'user'",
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
                            ownerType: "'team' | 'user'",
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
                          ownerType: "'team' | 'user'",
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
                            type({
                              gitUrl: 'string',
                              ref: 'string',
                              sha: 'string',
                              type: "'custom'",
                            }),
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
                        type({
                          projectId: 'number',
                          ref: 'string',
                          sha: 'string',
                          type: "'gitlab'",
                        }),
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
                        'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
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
                      "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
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
                    'source?': type(
                      "'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'",
                    ).describe('Where was the deployment created from'),
                    'target?': type("'production' | 'staging' | null").describe(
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
                  }).describe('The deployment including both public and private information'),
                ).or(
                  type({
                    alias: type('string[]').describe(
                      'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                    ),
                    aliasAssigned: type('boolean').describe(
                      'A boolean that will be true when the aliases from the alias property were assigned successfully',
                    ),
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
                    'buildErrorAt?': 'number',
                    buildingAt: 'number',
                    'canceledAt?': 'number',
                    'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
                    'checksState?': "'registered' | 'running' | 'completed'",
                    createdAt: type('number').describe(
                      'A number containing the date when the deployment was created in milliseconds',
                    ),
                    creator: type({
                      uid: type('string').describe(
                        'The ID of the user that created the deployment',
                      ),
                      'username?': type('string').describe(
                        'The username of the user that created the deployment',
                      ),
                    }).describe('Information about the deployment creator'),
                    'errorCode?': 'string',
                    'errorLink?': 'string',
                    'errorMessage?': 'string | null',
                    'errorStep?': 'string',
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
                            type({
                              gitUrl: 'string',
                              ref: 'string',
                              sha: 'string',
                              type: "'custom'",
                            }),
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
                        type({
                          projectId: 'number',
                          ref: 'string',
                          sha: 'string',
                          type: "'gitlab'",
                        }),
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
                    'lambdas?': type(
                      type({
                        'createdAt?': 'number',
                        'entrypoint?': 'string | null',
                        id: 'string',
                        output: type(type({ functionName: 'string', path: 'string' })).array(),
                        'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
                        'readyStateAt?': 'number',
                      }),
                    ).array(),
                    meta: type({
                      '[string]': type('string').describe(
                        "An object containing the deployment's metadata",
                      ),
                    }).describe("An object containing the deployment's metadata"),
                    name: type('string').describe(
                      'The name of the project associated with the deployment at the time that the deployment was created',
                    ),
                    'previewCommentsEnabled?': type('boolean').describe(
                      'Whether or not preview comments are enabled for the deployment',
                    ),
                    public: type('boolean').describe(
                      'A boolean representing if the deployment is public or not. By default this is `false`',
                    ),
                    readyState: type(
                      "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
                    ).describe(
                      'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                    ),
                    regions: type('string[]').describe('The regions the deployment exists in'),
                    'source?': type(
                      "'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'",
                    ).describe('Where was the deployment created from'),
                    'target?': type("'production' | 'staging' | null").describe(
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
                  }).describe('The deployment including only public information'),
                ),
              ),
            },
          },
          description:
            'The deployment including only public information\nThe deployment including both public and private information',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get a deployment by ID or URL',
      tags: ['deployments'],
    }),
    validator(
      'param',
      type({
        idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
      }),
    ),
    validator(
      'query',
      type({
        'withGitRepoInfo?': type('string').describe('Whether to add in gitRepo information.'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v13/deployments/:id',
    describeRoute({
      description:
        'This API allows you to delete a deployment, either by supplying its `id` in the URL or the `url` of the deployment as a query parameter. You can obtain the ID, for example, by listing all deployments.',
      operationId: 'deleteDeployment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  state: type("'DELETED'").describe(
                    'A constant with the final state of the deployment.',
                  ),
                  uid: type('string').describe('The removed deployment ID.'),
                }),
              ),
            },
          },
          description: 'The deployment was successfully deleted',
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: 'The deployment was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Delete a Deployment',
      tags: ['deployments'],
    }),
    validator(
      'param',
      type({ id: type('string').describe('The ID of the deployment to be deleted') }),
    ),
    validator(
      'query',
      type({
        'url?': type('string').describe(
          'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
        ),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
