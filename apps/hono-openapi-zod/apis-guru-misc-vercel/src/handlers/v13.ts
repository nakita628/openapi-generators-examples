import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .object({
                    alias: z
                      .array(z.string())
                      .meta({
                        description:
                          'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                        examples: [[]],
                      }),
                    aliasAssigned: z
                      .boolean()
                      .meta({
                        description:
                          'A boolean that will be true when the aliases from the alias property were assigned successfully',
                        examples: [true],
                      }),
                    aliasAssignedAt: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
                    aliasError: z
                      .object({ code: z.string(), message: z.string() })
                      .nullable()
                      .meta({
                        description:
                          'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                        examples: [null],
                      })
                      .exactOptional(),
                    aliasFinal: z.string().nullable().exactOptional(),
                    aliasWarning: z
                      .object({
                        action: z.string().exactOptional(),
                        code: z.string(),
                        link: z.string().exactOptional(),
                        message: z.string(),
                      })
                      .nullable()
                      .exactOptional(),
                    automaticAliases: z.array(z.string()).exactOptional(),
                    bootedAt: z.number(),
                    build: z.object({
                      env: z
                        .array(z.string())
                        .meta({
                          description:
                            'The keys of the environment variables that were assigned during the build phase.',
                          examples: [['MY_ENV_VAR']],
                        }),
                    }),
                    buildErrorAt: z.number().exactOptional(),
                    buildingAt: z.number(),
                    builds: z.array(z.object({})).exactOptional(),
                    canceledAt: z.number().exactOptional(),
                    checksConclusion: z
                      .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                      .exactOptional(),
                    checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
                    createdAt: z
                      .number()
                      .meta({
                        description:
                          'A number containing the date when the deployment was created in milliseconds',
                        examples: [1540257589405],
                      }),
                    createdIn: z
                      .string()
                      .meta({
                        description: 'The region where the deployment was first created',
                        examples: ['sfo1'],
                      }),
                    creator: z
                      .object({
                        uid: z
                          .string()
                          .meta({
                            description: 'The ID of the user that created the deployment',
                            examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                          }),
                        username: z
                          .string()
                          .meta({
                            description: 'The username of the user that created the deployment',
                            examples: ['john-doe'],
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Information about the deployment creator' }),
                    env: z
                      .array(z.string())
                      .meta({
                        description:
                          'The keys of the environment variables that were assigned during runtime',
                        examples: [['MY_SECRET']],
                      }),
                    errorCode: z.string().exactOptional(),
                    errorLink: z.string().exactOptional(),
                    errorMessage: z.string().nullable().exactOptional(),
                    errorStep: z.string().exactOptional(),
                    functions: z
                      .record(
                        z.string(),
                        z
                          .object({
                            excludeFiles: z.string().exactOptional(),
                            includeFiles: z.string().exactOptional(),
                            maxDuration: z.number().exactOptional(),
                            memory: z.number().exactOptional(),
                            runtime: z.string().exactOptional(),
                          })
                          .meta({
                            description: 'An object used to configure your Serverless Functions',
                            examples: [{ 'api/test.js': { memory: 3008 } }],
                          }),
                      )
                      .nullable()
                      .meta({
                        description: 'An object used to configure your Serverless Functions',
                        examples: [{ 'api/test.js': { memory: 3008 } }],
                      })
                      .exactOptional(),
                    gitRepo: z
                      .xor([
                        z.object({
                          defaultBranch: z.string(),
                          name: z.string(),
                          namespace: z.string(),
                          ownerType: z.enum(['team', 'user']),
                          path: z.string(),
                          private: z.boolean(),
                          projectId: z.number(),
                          type: z.literal('gitlab'),
                          url: z.string(),
                        }),
                        z.object({
                          defaultBranch: z.string(),
                          name: z.string(),
                          org: z.string(),
                          ownerType: z.enum(['team', 'user']),
                          path: z.string(),
                          private: z.boolean(),
                          repo: z.string(),
                          repoId: z.number(),
                          repoOwnerId: z.string(),
                          type: z.literal('github'),
                        }),
                        z.object({
                          defaultBranch: z.string(),
                          name: z.string(),
                          owner: z.string(),
                          ownerType: z.enum(['team', 'user']),
                          path: z.string(),
                          private: z.boolean(),
                          repoUuid: z.string(),
                          slug: z.string(),
                          type: z.literal('bitbucket'),
                          workspaceUuid: z.string(),
                        }),
                      ])
                      .nullable()
                      .exactOptional(),
                    gitSource: z
                      .xor([
                        z.object({
                          prId: z.number().nullable().exactOptional(),
                          ref: z.string().nullable().exactOptional(),
                          repoId: z.xor([z.string(), z.number()]),
                          sha: z.string().exactOptional(),
                          type: z.literal('github'),
                        }),
                        z.object({
                          org: z.string(),
                          prId: z.number().nullable().exactOptional(),
                          ref: z.string().nullable().exactOptional(),
                          repo: z.string(),
                          sha: z.string().exactOptional(),
                          type: z.literal('github'),
                        }),
                        z.object({
                          prId: z.number().nullable().exactOptional(),
                          projectId: z.xor([z.string(), z.number()]),
                          ref: z.string().nullable().exactOptional(),
                          sha: z.string().exactOptional(),
                          type: z.literal('gitlab'),
                        }),
                        z.object({
                          prId: z.number().nullable().exactOptional(),
                          ref: z.string().nullable().exactOptional(),
                          repoUuid: z.string(),
                          sha: z.string().exactOptional(),
                          type: z.literal('bitbucket'),
                          workspaceUuid: z.string().exactOptional(),
                        }),
                        z.object({
                          owner: z.string(),
                          prId: z.number().nullable().exactOptional(),
                          ref: z.string().nullable().exactOptional(),
                          sha: z.string().exactOptional(),
                          slug: z.string(),
                          type: z.literal('bitbucket'),
                        }),
                        z.object({
                          gitUrl: z.string(),
                          ref: z.string(),
                          sha: z.string(),
                          type: z.literal('custom'),
                        }),
                        z.object({
                          org: z.string().exactOptional(),
                          ref: z.string(),
                          repo: z.string().exactOptional(),
                          repoId: z.number(),
                          sha: z.string(),
                          type: z.literal('github'),
                        }),
                        z.object({
                          projectId: z.number(),
                          ref: z.string(),
                          sha: z.string(),
                          type: z.literal('gitlab'),
                        }),
                        z.object({
                          owner: z.string().exactOptional(),
                          ref: z.string(),
                          repoUuid: z.string(),
                          sha: z.string(),
                          slug: z.string().exactOptional(),
                          type: z.literal('bitbucket'),
                          workspaceUuid: z.string(),
                        }),
                      ])
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description: 'A string holding the unique ID of the deployment',
                        examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                      }),
                    inspectorUrl: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'Vercel URL to inspect the deployment.',
                        examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
                      }),
                    isInConcurrentBuildsQueue: z
                      .boolean()
                      .meta({
                        description:
                          'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
                        examples: [false],
                      }),
                    lambdas: z
                      .array(
                        z.object({
                          createdAt: z.number().exactOptional(),
                          entrypoint: z.string().nullable().exactOptional(),
                          id: z.string(),
                          output: z.array(z.object({ functionName: z.string(), path: z.string() })),
                          readyState: z
                            .enum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])
                            .exactOptional(),
                          readyStateAt: z.number().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    meta: z
                      .record(
                        z.string(),
                        z
                          .string()
                          .meta({
                            description: "An object containing the deployment's metadata",
                            examples: [{ foo: 'bar' }],
                          }),
                      )
                      .meta({
                        description: "An object containing the deployment's metadata",
                        examples: [{ foo: 'bar' }],
                      }),
                    monorepoManager: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'An monorepo manager that was used for the deployment',
                        examples: ['turbo'],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({
                        description:
                          'The name of the project associated with the deployment at the time that the deployment was created',
                        examples: ['my-project'],
                      }),
                    ownerId: z
                      .string()
                      .meta({
                        description: 'The unique ID of the user or team the deployment belongs to',
                        examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                      }),
                    plan: z
                      .enum(['hobby', 'enterprise', 'pro', 'oss'])
                      .meta({
                        description: 'The pricing plan the deployment was made under',
                        examples: ['pro'],
                      }),
                    previewCommentsEnabled: z
                      .boolean()
                      .meta({
                        description:
                          'Whether or not preview comments are enabled for the deployment',
                        examples: [false],
                      })
                      .exactOptional(),
                    projectId: z
                      .string()
                      .meta({
                        description: 'The ID of the project the deployment is associated with',
                        examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                      }),
                    public: z
                      .boolean()
                      .meta({
                        description:
                          'A boolean representing if the deployment is public or not. By default this is `false`',
                        examples: [false],
                      }),
                    readyState: z
                      .enum(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'])
                      .meta({
                        description:
                          'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                        examples: ['READY'],
                      }),
                    regions: z
                      .array(z.string())
                      .meta({
                        description: 'The regions the deployment exists in',
                        examples: [['sfo1']],
                      }),
                    routes: z
                      .array(
                        z.xor([
                          z
                            .object({
                              caseSensitive: z.boolean().exactOptional(),
                              check: z.boolean().exactOptional(),
                              continue: z.boolean().exactOptional(),
                              dest: z.string().exactOptional(),
                              has: z
                                .array(
                                  z.xor([
                                    z.object({ type: z.literal('host'), value: z.string() }),
                                    z.object({
                                      key: z.string(),
                                      type: z.enum(['header', 'cookie', 'query']),
                                      value: z.string().exactOptional(),
                                    }),
                                  ]),
                                )
                                .exactOptional(),
                              headers: z.record(z.string(), z.string()).exactOptional(),
                              important: z.boolean().exactOptional(),
                              locale: z
                                .object({
                                  cookie: z.string().exactOptional(),
                                  redirect: z
                                    .record(z.string(), z.string())
                                    .meta({
                                      description:
                                        'Construct a type with a set of properties K of type T',
                                    })
                                    .exactOptional(),
                                })
                                .exactOptional(),
                              methods: z.array(z.string()).exactOptional(),
                              middleware: z
                                .number()
                                .meta({
                                  description:
                                    'A middleware index in the `middleware` key under the build result',
                                })
                                .exactOptional(),
                              middlewarePath: z
                                .string()
                                .meta({
                                  description:
                                    'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                })
                                .exactOptional(),
                              middlewareRawSrc: z
                                .array(z.string())
                                .meta({ description: 'The original middleware matchers.' })
                                .exactOptional(),
                              missing: z
                                .array(
                                  z.xor([
                                    z.object({ type: z.literal('host'), value: z.string() }),
                                    z.object({
                                      key: z.string(),
                                      type: z.enum(['header', 'cookie', 'query']),
                                      value: z.string().exactOptional(),
                                    }),
                                  ]),
                                )
                                .exactOptional(),
                              override: z.boolean().exactOptional(),
                              src: z.string(),
                              status: z.number().exactOptional(),
                            })
                            .meta({
                              description:
                                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                            }),
                          z
                            .object({
                              dest: z.string().exactOptional(),
                              handle: z.enum([
                                'filesystem',
                                'hit',
                                'miss',
                                'rewrite',
                                'error',
                                'resource',
                              ]),
                              src: z.string().exactOptional(),
                              status: z.number().exactOptional(),
                            })
                            .meta({
                              description:
                                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                            }),
                          z
                            .object({
                              continue: z.boolean(),
                              middleware: z.literal(0),
                              src: z.string(),
                            })
                            .meta({
                              description:
                                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                            }),
                        ]),
                      )
                      .nullable()
                      .meta({
                        description:
                          'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                        examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                      }),
                    source: z
                      .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
                      .meta({
                        description: 'Where was the deployment created from',
                        examples: ['cli'],
                      })
                      .exactOptional(),
                    target: z
                      .enum(['production', 'staging'])
                      .nullable()
                      .meta({
                        description:
                          'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                        examples: [null],
                      })
                      .exactOptional(),
                    team: z
                      .object({
                        id: z
                          .string()
                          .meta({
                            description: 'The ID of the team owner',
                            examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                          }),
                        name: z
                          .string()
                          .meta({
                            description: 'The name of the team owner',
                            examples: ['FSociety'],
                          }),
                        slug: z
                          .string()
                          .meta({
                            description: 'The slug of the team owner',
                            examples: ['fsociety'],
                          }),
                      })
                      .meta({ description: 'The team that owns the deployment if any' })
                      .exactOptional(),
                    type: z.literal('LAMBDAS'),
                    url: z
                      .string()
                      .meta({
                        description: 'A string with the unique URL of the deployment',
                        examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                      }),
                    userAliases: z
                      .array(z.string())
                      .meta({
                        description:
                          'An array of domains that were provided by the user when creating the Deployment.',
                        examples: [['sub1.example.com', 'sub2.example.com']],
                      })
                      .exactOptional(),
                    version: z
                      .literal(2)
                      .meta({
                        description: 'The platform version that was used to create the deployment.',
                        examples: [2],
                      }),
                  })
                  .meta({ description: 'The successfully created deployment' }),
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
      z.object({
        forceNew: z
          .enum(['0', '1'])
          .meta({
            description: 'Forces a new deployment even if there is a previous similar deployment',
          })
          .exactOptional(),
        skipAutoDetectionConfirmation: z
          .enum(['0', '1'])
          .meta({
            description:
              'Allows to skip framework detection so the API would not fail to ask for confirmation',
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        $schema: z
          .string()
          .meta({
            description:
              'Ignored. Can be set to get completions, validations and documentation in some editors.',
            examples: [['https://openapi.vercel.sh/vercel.json']],
          })
          .exactOptional(),
        alias: z
          .array(z.string().max(253))
          .max(50)
          .meta({
            description:
              'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
            examples: [['example.vercel.app']],
          })
          .exactOptional(),
        build: z
          .strictObject({
            env: z
              .record(z.string(), z.string().max(65536))
              .meta({
                description:
                  "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
                examples: [{ A_SECRET: '@a-secret' }],
                deprecated: true,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object containing another object with information to be passed to the Build Process',
            deprecated: true,
          })
          .exactOptional(),
        buildCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        builds: z
          .array(
            z.strictObject({
              config: z
                .object({})
                .meta({
                  description:
                    'Optionally, an object including arbitrary metadata to be passed to the Builder',
                })
                .exactOptional(),
              src: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                })
                .exactOptional(),
              use: z
                .string()
                .max(256)
                .meta({
                  description:
                    'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                }),
            }),
          )
          .min(0)
          .max(128)
          .meta({
            description: 'A list of build descriptions whose src references valid source files.',
            deprecated: true,
          })
          .exactOptional(),
        cleanUrls: z
          .boolean()
          .meta({
            description:
              'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
          })
          .exactOptional(),
        crons: z
          .array(
            z.object({ path: z.string().regex(/^\/.*/).max(512), schedule: z.string().max(256) }),
          )
          .max(20)
          .meta({
            description: 'An array of cron jobs that should be created for production Deployments.',
          })
          .exactOptional(),
        deploymentId: z
          .string()
          .meta({ description: 'An deployment id for an existing deployment to redeploy' })
          .exactOptional(),
        devCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The dev command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        env: z
          .record(z.string(), z.string().max(65536))
          .meta({
            description:
              "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
            examples: [{ A_SECRET: '@a-secret' }],
            deprecated: true,
          })
          .exactOptional(),
        files: z
          .array(
            z.xor([
              z
                .strictObject({
                  data: z
                    .string()
                    .meta({
                      description:
                        'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                    }),
                  encoding: z
                    .enum(['base64', 'utf-8'])
                    .meta({
                      description:
                        'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                    })
                    .exactOptional(),
                  file: z
                    .string()
                    .meta({
                      description: 'The file name including the whole path',
                      examples: ['folder/file.js'],
                    }),
                })
                .meta({
                  description: 'Used in the case you want to inline a file inside the request',
                }),
              z
                .strictObject({
                  file: z
                    .string()
                    .meta({
                      description: 'The file path relative to the project root',
                      examples: ['folder/file.js'],
                    }),
                  sha: z
                    .string()
                    .meta({
                      description:
                        'The file contents hashed with SHA1, used to check the integrity',
                    })
                    .exactOptional(),
                  size: z.int().meta({ description: 'The file size in bytes' }).exactOptional(),
                })
                .meta({
                  description:
                    'Used in the case you want to reference a file that was already uploaded',
                }),
            ]),
          )
          .meta({ description: 'A list of objects with the files to be deployed' })
          .exactOptional(),
        framework: z
          .enum([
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
          ])
          .nullable()
          .meta({
            description:
              'The framework that is being used for this project. When `null` is used no framework is selected',
          })
          .exactOptional(),
        functions: z
          .record(
            z.string(),
            z.strictObject({
              excludeFiles: z
                .string()
                .max(256)
                .meta({
                  description:
                    'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                })
                .exactOptional(),
              includeFiles: z
                .string()
                .max(256)
                .meta({
                  description:
                    'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                })
                .exactOptional(),
              maxDuration: z
                .number()
                .min(1)
                .max(900)
                .meta({
                  description:
                    'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
                })
                .exactOptional(),
              memory: z
                .number()
                .min(128)
                .max(3008)
                .meta({
                  description:
                    'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
                })
                .exactOptional(),
              runtime: z
                .string()
                .max(256)
                .meta({ description: 'The npm package name of a Runtime, including its version' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
            examples: [{ 'src/pages/**': { maxDuration: 6, memory: 1024 } }],
          })
          .exactOptional(),
        git: z
          .object({
            deploymentEnabled: z
              .xor([z.boolean(), z.record(z.string(), z.boolean())])
              .meta({
                description:
                  'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
                examples: [{ main: false }],
              })
              .exactOptional(),
          })
          .exactOptional(),
        gitMetadata: z
          .strictObject({
            commitAuthorName: z
              .string()
              .meta({ description: 'The name of the author of the commit', examples: ['kyliau'] })
              .exactOptional(),
            commitMessage: z
              .string()
              .meta({
                description: 'The commit message',
                examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
              })
              .exactOptional(),
            commitRef: z
              .string()
              .meta({ description: 'The branch on which the commit was made', examples: ['main'] })
              .exactOptional(),
            commitSha: z
              .string()
              .meta({
                description: 'The hash of the commit',
                examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'],
              })
              .exactOptional(),
            dirty: z
              .boolean()
              .meta({
                description:
                  'Whether or not there have been modifications to the working tree since the latest commit',
                examples: [true],
              })
              .exactOptional(),
            remoteUrl: z
              .string()
              .meta({
                description: "The git repository's remote origin url",
                examples: ['https://github.com/vercel/next.js'],
              }),
          })
          .meta({ description: 'Populates initial git metadata for different git providers.' })
          .exactOptional(),
        gitSource: z
          .union([
            z.object({
              ref: z.string(),
              repoId: z.xor([z.number(), z.string()]),
              sha: z.string().exactOptional(),
              type: z.literal('github'),
            }),
            z.object({
              org: z.string(),
              ref: z.string(),
              repo: z.string(),
              sha: z.string().exactOptional(),
              type: z.literal('github'),
            }),
            z.object({
              projectId: z.xor([z.number(), z.string()]),
              ref: z.string(),
              sha: z.string().exactOptional(),
              type: z.literal('gitlab'),
            }),
            z.object({
              ref: z.string(),
              repoUuid: z.string(),
              sha: z.string().exactOptional(),
              type: z.literal('bitbucket'),
              workspaceUuid: z.string().exactOptional(),
            }),
            z.object({
              owner: z.string(),
              ref: z.string(),
              sha: z.string().exactOptional(),
              slug: z.string(),
              type: z.literal('bitbucket'),
            }),
          ])
          .meta({
            description:
              'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
          })
          .exactOptional(),
        headers: z
          .array(
            z.strictObject({
              has: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              headers: z
                .array(z.strictObject({ key: z.string().max(4096), value: z.string().max(4096) }))
                .max(1024)
                .meta({
                  description: 'An array of key/value pairs representing each response header.',
                }),
              missing: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              source: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A pattern that matches each incoming pathname (excluding querystring)',
                }),
            }),
          )
          .max(1024)
          .meta({ description: 'A list of header definitions.' })
          .exactOptional(),
        ignoreCommand: z.string().max(256).nullable().exactOptional(),
        installCommand: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        meta: z
          .record(z.string(), z.string().max(65536))
          .meta({
            description:
              "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
            examples: [{ foo: 'bar' }],
          })
          .exactOptional(),
        monorepoManager: z
          .string()
          .nullable()
          .meta({
            description:
              'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A string with the project name used in the deployment URL',
            examples: ['my-instant-deployment'],
          }),
        outputDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        project: z
          .string()
          .meta({
            description:
              'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
            examples: ['my-deployment-project'],
          })
          .exactOptional(),
        projectSettings: z
          .strictObject({
            buildCommand: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The build command for this project. When `null` is used this value will be automatically detected',
              })
              .exactOptional(),
            commandForIgnoringBuildStep: z.string().max(256).nullable().exactOptional(),
            devCommand: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The dev command for this project. When `null` is used this value will be automatically detected',
              })
              .exactOptional(),
            framework: z
              .enum([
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
              ])
              .nullable()
              .meta({
                description:
                  'The framework that is being used for this project. When `null` is used no framework is selected',
              })
              .exactOptional(),
            installCommand: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The install command for this project. When `null` is used this value will be automatically detected',
              })
              .exactOptional(),
            outputDirectory: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The output directory of the project. When `null` is used this value will be automatically detected',
              })
              .exactOptional(),
            rootDirectory: z
              .string()
              .max(256)
              .nullable()
              .meta({
                description:
                  'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
              })
              .exactOptional(),
            serverlessFunctionRegion: z
              .string()
              .max(4)
              .nullable()
              .meta({ description: 'The region to deploy Serverless Functions in this project' })
              .exactOptional(),
            skipGitConnectDuringLink: z
              .boolean()
              .meta({
                description:
                  'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                deprecated: true,
              })
              .exactOptional(),
            sourceFilesOutsideRootDirectory: z
              .boolean()
              .meta({
                description:
                  'Indicates if there are source files outside of the root directory, typically used for monorepos',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
          })
          .exactOptional(),
        public: z
          .boolean()
          .meta({ description: "Whether a deployment's source and logs are available publicly" })
          .exactOptional(),
        redirects: z
          .array(
            z.strictObject({
              destination: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A location destination defined as an absolute pathname or external URL.',
                }),
              has: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              missing: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              permanent: z
                .boolean()
                .meta({
                  description:
                    'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
                })
                .exactOptional(),
              source: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A pattern that matches each incoming pathname (excluding querystring).',
                }),
            }),
          )
          .max(1024)
          .meta({ description: 'A list of redirect definitions.' })
          .exactOptional(),
        regions: z
          .array(z.string().max(256))
          .min(1)
          .max(1000)
          .meta({
            description:
              "An array of the regions the deployment's Serverless Functions should be deployed to",
            examples: [['sfo', 'bru']],
          })
          .exactOptional(),
        rewrites: z
          .array(
            z.strictObject({
              destination: z
                .string()
                .max(4096)
                .meta({
                  description: 'An absolute pathname to an existing resource or an external URL.',
                }),
              has: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              missing: z
                .array(
                  z.union([
                    z.strictObject({
                      type: z
                        .literal('host')
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                    }),
                    z.strictObject({
                      key: z
                        .string()
                        .max(4096)
                        .meta({
                          description: 'The name of the element contained in the particular type',
                        }),
                      type: z
                        .enum(['header', 'cookie', 'query'])
                        .meta({ description: 'The type of request element to check' }),
                      value: z
                        .string()
                        .max(4096)
                        .meta({
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        })
                        .exactOptional(),
                    }),
                  ]),
                )
                .max(16)
                .meta({ description: 'An array of requirements that are needed to match' })
                .exactOptional(),
              source: z
                .string()
                .max(4096)
                .meta({
                  description:
                    'A pattern that matches each incoming pathname (excluding querystring).',
                }),
            }),
          )
          .max(1024)
          .meta({ description: 'A list of rewrite definitions.' })
          .exactOptional(),
        routes: z
          .array(
            z.union([
              z.strictObject({
                caseSensitive: z.boolean().exactOptional(),
                check: z.boolean().exactOptional(),
                continue: z.boolean().exactOptional(),
                dest: z.string().max(4096).exactOptional(),
                has: z
                  .array(
                    z.union([
                      z.strictObject({
                        type: z
                          .literal('host')
                          .meta({ description: 'The type of request element to check' }),
                        value: z
                          .string()
                          .max(4096)
                          .meta({
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          }),
                      }),
                      z.strictObject({
                        key: z
                          .string()
                          .max(4096)
                          .meta({
                            description: 'The name of the element contained in the particular type',
                          }),
                        type: z
                          .enum(['header', 'cookie', 'query'])
                          .meta({ description: 'The type of request element to check' }),
                        value: z
                          .string()
                          .max(4096)
                          .meta({
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          })
                          .exactOptional(),
                      }),
                    ]),
                  )
                  .max(16)
                  .meta({ description: 'An array of requirements that are needed to match' })
                  .exactOptional(),
                headers: z.record(z.string(), z.string().max(4096)).exactOptional(),
                important: z.boolean().exactOptional(),
                locale: z
                  .strictObject({
                    cookie: z.string().max(4096).exactOptional(),
                    default: z.string().max(4096).exactOptional(),
                    path: z.string().max(4096).exactOptional(),
                    redirect: z.record(z.string(), z.string().max(4096)).exactOptional(),
                    value: z.string().max(4096).exactOptional(),
                  })
                  .refine((val) => Object.keys(val).length >= 1)
                  .exactOptional(),
                methods: z.array(z.string().max(32)).max(10).exactOptional(),
                middleware: z.number().exactOptional(),
                middlewarePath: z.string().exactOptional(),
                middlewareRawSrc: z.array(z.string()).exactOptional(),
                missing: z
                  .array(
                    z.union([
                      z.strictObject({
                        type: z
                          .literal('host')
                          .meta({ description: 'The type of request element to check' }),
                        value: z
                          .string()
                          .max(4096)
                          .meta({
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          }),
                      }),
                      z.strictObject({
                        key: z
                          .string()
                          .max(4096)
                          .meta({
                            description: 'The name of the element contained in the particular type',
                          }),
                        type: z
                          .enum(['header', 'cookie', 'query'])
                          .meta({ description: 'The type of request element to check' }),
                        value: z
                          .string()
                          .max(4096)
                          .meta({
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          })
                          .exactOptional(),
                      }),
                    ]),
                  )
                  .max(16)
                  .meta({ description: 'An array of requirements that are needed to match' })
                  .exactOptional(),
                override: z.boolean().exactOptional(),
                src: z.string().max(4096),
                status: z.int().min(100).max(999).exactOptional(),
                user: z.boolean().exactOptional(),
              }),
              z.strictObject({
                handle: z.enum(['error', 'filesystem', 'hit', 'miss', 'resource', 'rewrite']),
              }),
            ]),
          )
          .max(1024)
          .meta({
            description:
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
            deprecated: true,
          })
          .exactOptional(),
        target: z
          .enum(['staging', 'production'])
          .meta({
            description:
              'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
          })
          .exactOptional(),
        trailingSlash: z
          .boolean()
          .meta({
            description:
              'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
          })
          .exactOptional(),
        withLatestCommit: z
          .boolean()
          .meta({
            description:
              "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
          })
          .exactOptional(),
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
                z.xor([
                  z
                    .object({
                      alias: z
                        .array(z.string())
                        .meta({
                          description:
                            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                          examples: [[]],
                        }),
                      aliasAssigned: z
                        .boolean()
                        .meta({
                          description:
                            'A boolean that will be true when the aliases from the alias property were assigned successfully',
                          examples: [true],
                        }),
                      aliasAssignedAt: z.xor([z.number(), z.boolean()]).nullable().exactOptional(),
                      aliasError: z
                        .object({ code: z.string(), message: z.string() })
                        .nullable()
                        .meta({
                          description:
                            'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                          examples: [null],
                        })
                        .exactOptional(),
                      aliasFinal: z.string().nullable().exactOptional(),
                      aliasWarning: z
                        .object({
                          action: z.string().exactOptional(),
                          code: z.string(),
                          link: z.string().exactOptional(),
                          message: z.string(),
                        })
                        .nullable()
                        .exactOptional(),
                      automaticAliases: z.array(z.string()).exactOptional(),
                      bootedAt: z.number(),
                      build: z.object({
                        env: z
                          .array(z.string())
                          .meta({
                            description:
                              'The keys of the environment variables that were assigned during the build phase.',
                            examples: [['MY_ENV_VAR']],
                          }),
                      }),
                      buildErrorAt: z.number().exactOptional(),
                      buildingAt: z.number(),
                      builds: z.array(z.object({})).exactOptional(),
                      canceledAt: z.number().exactOptional(),
                      checksConclusion: z
                        .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                        .exactOptional(),
                      checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
                      createdAt: z
                        .number()
                        .meta({
                          description:
                            'A number containing the date when the deployment was created in milliseconds',
                          examples: [1540257589405],
                        }),
                      createdIn: z
                        .string()
                        .meta({
                          description: 'The region where the deployment was first created',
                          examples: ['sfo1'],
                        }),
                      creator: z
                        .object({
                          uid: z
                            .string()
                            .meta({
                              description: 'The ID of the user that created the deployment',
                              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                            }),
                          username: z
                            .string()
                            .meta({
                              description: 'The username of the user that created the deployment',
                              examples: ['john-doe'],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Information about the deployment creator' }),
                      env: z
                        .array(z.string())
                        .meta({
                          description:
                            'The keys of the environment variables that were assigned during runtime',
                          examples: [['MY_SECRET']],
                        }),
                      errorCode: z.string().exactOptional(),
                      errorLink: z.string().exactOptional(),
                      errorMessage: z.string().nullable().exactOptional(),
                      errorStep: z.string().exactOptional(),
                      functions: z
                        .record(
                          z.string(),
                          z
                            .object({
                              excludeFiles: z.string().exactOptional(),
                              includeFiles: z.string().exactOptional(),
                              maxDuration: z.number().exactOptional(),
                              memory: z.number().exactOptional(),
                              runtime: z.string().exactOptional(),
                            })
                            .meta({
                              description: 'An object used to configure your Serverless Functions',
                              examples: [{ 'api/test.js': { memory: 3008 } }],
                            }),
                        )
                        .nullable()
                        .meta({
                          description: 'An object used to configure your Serverless Functions',
                          examples: [{ 'api/test.js': { memory: 3008 } }],
                        })
                        .exactOptional(),
                      gitRepo: z
                        .xor([
                          z.object({
                            defaultBranch: z.string(),
                            name: z.string(),
                            namespace: z.string(),
                            ownerType: z.enum(['team', 'user']),
                            path: z.string(),
                            private: z.boolean(),
                            projectId: z.number(),
                            type: z.literal('gitlab'),
                            url: z.string(),
                          }),
                          z.object({
                            defaultBranch: z.string(),
                            name: z.string(),
                            org: z.string(),
                            ownerType: z.enum(['team', 'user']),
                            path: z.string(),
                            private: z.boolean(),
                            repo: z.string(),
                            repoId: z.number(),
                            repoOwnerId: z.string(),
                            type: z.literal('github'),
                          }),
                          z.object({
                            defaultBranch: z.string(),
                            name: z.string(),
                            owner: z.string(),
                            ownerType: z.enum(['team', 'user']),
                            path: z.string(),
                            private: z.boolean(),
                            repoUuid: z.string(),
                            slug: z.string(),
                            type: z.literal('bitbucket'),
                            workspaceUuid: z.string(),
                          }),
                        ])
                        .nullable()
                        .exactOptional(),
                      gitSource: z
                        .xor([
                          z.object({
                            prId: z.number().nullable().exactOptional(),
                            ref: z.string().nullable().exactOptional(),
                            repoId: z.xor([z.string(), z.number()]),
                            sha: z.string().exactOptional(),
                            type: z.literal('github'),
                          }),
                          z.object({
                            org: z.string(),
                            prId: z.number().nullable().exactOptional(),
                            ref: z.string().nullable().exactOptional(),
                            repo: z.string(),
                            sha: z.string().exactOptional(),
                            type: z.literal('github'),
                          }),
                          z.object({
                            prId: z.number().nullable().exactOptional(),
                            projectId: z.xor([z.string(), z.number()]),
                            ref: z.string().nullable().exactOptional(),
                            sha: z.string().exactOptional(),
                            type: z.literal('gitlab'),
                          }),
                          z.object({
                            prId: z.number().nullable().exactOptional(),
                            ref: z.string().nullable().exactOptional(),
                            repoUuid: z.string(),
                            sha: z.string().exactOptional(),
                            type: z.literal('bitbucket'),
                            workspaceUuid: z.string().exactOptional(),
                          }),
                          z.object({
                            owner: z.string(),
                            prId: z.number().nullable().exactOptional(),
                            ref: z.string().nullable().exactOptional(),
                            sha: z.string().exactOptional(),
                            slug: z.string(),
                            type: z.literal('bitbucket'),
                          }),
                          z.object({
                            gitUrl: z.string(),
                            ref: z.string(),
                            sha: z.string(),
                            type: z.literal('custom'),
                          }),
                          z.object({
                            org: z.string().exactOptional(),
                            ref: z.string(),
                            repo: z.string().exactOptional(),
                            repoId: z.number(),
                            sha: z.string(),
                            type: z.literal('github'),
                          }),
                          z.object({
                            projectId: z.number(),
                            ref: z.string(),
                            sha: z.string(),
                            type: z.literal('gitlab'),
                          }),
                          z.object({
                            owner: z.string().exactOptional(),
                            ref: z.string(),
                            repoUuid: z.string(),
                            sha: z.string(),
                            slug: z.string().exactOptional(),
                            type: z.literal('bitbucket'),
                            workspaceUuid: z.string(),
                          }),
                        ])
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'A string holding the unique ID of the deployment',
                          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                        }),
                      inspectorUrl: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Vercel URL to inspect the deployment.',
                          examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
                        }),
                      isInConcurrentBuildsQueue: z
                        .boolean()
                        .meta({
                          description:
                            'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
                          examples: [false],
                        }),
                      lambdas: z
                        .array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            entrypoint: z.string().nullable().exactOptional(),
                            id: z.string(),
                            output: z.array(
                              z.object({ functionName: z.string(), path: z.string() }),
                            ),
                            readyState: z
                              .enum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])
                              .exactOptional(),
                            readyStateAt: z.number().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      meta: z
                        .record(
                          z.string(),
                          z
                            .string()
                            .meta({
                              description: "An object containing the deployment's metadata",
                              examples: [{ foo: 'bar' }],
                            }),
                        )
                        .meta({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                      monorepoManager: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'An monorepo manager that was used for the deployment',
                          examples: ['turbo'],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({
                          description:
                            'The name of the project associated with the deployment at the time that the deployment was created',
                          examples: ['my-project'],
                        }),
                      ownerId: z
                        .string()
                        .meta({
                          description:
                            'The unique ID of the user or team the deployment belongs to',
                          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
                        }),
                      plan: z
                        .enum(['hobby', 'enterprise', 'pro', 'oss'])
                        .meta({
                          description: 'The pricing plan the deployment was made under',
                          examples: ['pro'],
                        }),
                      previewCommentsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not preview comments are enabled for the deployment',
                          examples: [false],
                        })
                        .exactOptional(),
                      projectId: z
                        .string()
                        .meta({
                          description: 'The ID of the project the deployment is associated with',
                          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                        }),
                      public: z
                        .boolean()
                        .meta({
                          description:
                            'A boolean representing if the deployment is public or not. By default this is `false`',
                          examples: [false],
                        }),
                      readyState: z
                        .enum(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'])
                        .meta({
                          description:
                            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                          examples: ['READY'],
                        }),
                      regions: z
                        .array(z.string())
                        .meta({
                          description: 'The regions the deployment exists in',
                          examples: [['sfo1']],
                        }),
                      routes: z
                        .array(
                          z.xor([
                            z
                              .object({
                                caseSensitive: z.boolean().exactOptional(),
                                check: z.boolean().exactOptional(),
                                continue: z.boolean().exactOptional(),
                                dest: z.string().exactOptional(),
                                has: z
                                  .array(
                                    z.xor([
                                      z.object({ type: z.literal('host'), value: z.string() }),
                                      z.object({
                                        key: z.string(),
                                        type: z.enum(['header', 'cookie', 'query']),
                                        value: z.string().exactOptional(),
                                      }),
                                    ]),
                                  )
                                  .exactOptional(),
                                headers: z.record(z.string(), z.string()).exactOptional(),
                                important: z.boolean().exactOptional(),
                                locale: z
                                  .object({
                                    cookie: z.string().exactOptional(),
                                    redirect: z
                                      .record(z.string(), z.string())
                                      .meta({
                                        description:
                                          'Construct a type with a set of properties K of type T',
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                methods: z.array(z.string()).exactOptional(),
                                middleware: z
                                  .number()
                                  .meta({
                                    description:
                                      'A middleware index in the `middleware` key under the build result',
                                  })
                                  .exactOptional(),
                                middlewarePath: z
                                  .string()
                                  .meta({
                                    description:
                                      'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                  })
                                  .exactOptional(),
                                middlewareRawSrc: z
                                  .array(z.string())
                                  .meta({ description: 'The original middleware matchers.' })
                                  .exactOptional(),
                                missing: z
                                  .array(
                                    z.xor([
                                      z.object({ type: z.literal('host'), value: z.string() }),
                                      z.object({
                                        key: z.string(),
                                        type: z.enum(['header', 'cookie', 'query']),
                                        value: z.string().exactOptional(),
                                      }),
                                    ]),
                                  )
                                  .exactOptional(),
                                override: z.boolean().exactOptional(),
                                src: z.string(),
                                status: z.number().exactOptional(),
                              })
                              .meta({
                                description:
                                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                              }),
                            z
                              .object({
                                dest: z.string().exactOptional(),
                                handle: z.enum([
                                  'filesystem',
                                  'hit',
                                  'miss',
                                  'rewrite',
                                  'error',
                                  'resource',
                                ]),
                                src: z.string().exactOptional(),
                                status: z.number().exactOptional(),
                              })
                              .meta({
                                description:
                                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                              }),
                            z
                              .object({
                                continue: z.boolean(),
                                middleware: z.literal(0),
                                src: z.string(),
                              })
                              .meta({
                                description:
                                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                              }),
                          ]),
                        )
                        .nullable()
                        .meta({
                          description:
                            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                          examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                        }),
                      source: z
                        .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
                        .meta({
                          description: 'Where was the deployment created from',
                          examples: ['cli'],
                        })
                        .exactOptional(),
                      target: z
                        .enum(['production', 'staging'])
                        .nullable()
                        .meta({
                          description:
                            'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                          examples: [null],
                        })
                        .exactOptional(),
                      team: z
                        .object({
                          id: z
                            .string()
                            .meta({
                              description: 'The ID of the team owner',
                              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'The name of the team owner',
                              examples: ['FSociety'],
                            }),
                          slug: z
                            .string()
                            .meta({
                              description: 'The slug of the team owner',
                              examples: ['fsociety'],
                            }),
                        })
                        .meta({ description: 'The team that owns the deployment if any' })
                        .exactOptional(),
                      type: z.literal('LAMBDAS'),
                      url: z
                        .string()
                        .meta({
                          description: 'A string with the unique URL of the deployment',
                          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                        }),
                      userAliases: z
                        .array(z.string())
                        .meta({
                          description:
                            'An array of domains that were provided by the user when creating the Deployment.',
                          examples: [['sub1.example.com', 'sub2.example.com']],
                        })
                        .exactOptional(),
                      version: z
                        .literal(2)
                        .meta({
                          description:
                            'The platform version that was used to create the deployment.',
                          examples: [2],
                        }),
                    })
                    .meta({
                      description: 'The deployment including both public and private information',
                    }),
                  z
                    .object({
                      alias: z
                        .array(z.string())
                        .meta({
                          description:
                            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                          examples: [[]],
                        }),
                      aliasAssigned: z
                        .boolean()
                        .meta({
                          description:
                            'A boolean that will be true when the aliases from the alias property were assigned successfully',
                          examples: [true],
                        }),
                      aliasError: z
                        .object({ code: z.string(), message: z.string() })
                        .nullable()
                        .meta({
                          description:
                            'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                          examples: [null],
                        })
                        .exactOptional(),
                      aliasFinal: z.string().nullable().exactOptional(),
                      aliasWarning: z
                        .object({
                          action: z.string().exactOptional(),
                          code: z.string(),
                          link: z.string().exactOptional(),
                          message: z.string(),
                        })
                        .nullable()
                        .exactOptional(),
                      automaticAliases: z.array(z.string()).exactOptional(),
                      bootedAt: z.number(),
                      buildErrorAt: z.number().exactOptional(),
                      buildingAt: z.number(),
                      canceledAt: z.number().exactOptional(),
                      checksConclusion: z
                        .enum(['succeeded', 'failed', 'skipped', 'canceled'])
                        .exactOptional(),
                      checksState: z.enum(['registered', 'running', 'completed']).exactOptional(),
                      createdAt: z
                        .number()
                        .meta({
                          description:
                            'A number containing the date when the deployment was created in milliseconds',
                          examples: [1540257589405],
                        }),
                      creator: z
                        .object({
                          uid: z
                            .string()
                            .meta({
                              description: 'The ID of the user that created the deployment',
                              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
                            }),
                          username: z
                            .string()
                            .meta({
                              description: 'The username of the user that created the deployment',
                              examples: ['john-doe'],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Information about the deployment creator' }),
                      errorCode: z.string().exactOptional(),
                      errorLink: z.string().exactOptional(),
                      errorMessage: z.string().nullable().exactOptional(),
                      errorStep: z.string().exactOptional(),
                      gitSource: z
                        .xor([
                          z.object({
                            prId: z.number().nullable().exactOptional(),
                            ref: z.string().nullable().exactOptional(),
                            repoId: z.xor([z.string(), z.number()]),
                            sha: z.string().exactOptional(),
                            type: z.literal('github'),
                          }),
                          z.object({
                            org: z.string(),
                            prId: z.number().nullable().exactOptional(),
                            ref: z.string().nullable().exactOptional(),
                            repo: z.string(),
                            sha: z.string().exactOptional(),
                            type: z.literal('github'),
                          }),
                          z.object({
                            prId: z.number().nullable().exactOptional(),
                            projectId: z.xor([z.string(), z.number()]),
                            ref: z.string().nullable().exactOptional(),
                            sha: z.string().exactOptional(),
                            type: z.literal('gitlab'),
                          }),
                          z.object({
                            prId: z.number().nullable().exactOptional(),
                            ref: z.string().nullable().exactOptional(),
                            repoUuid: z.string(),
                            sha: z.string().exactOptional(),
                            type: z.literal('bitbucket'),
                            workspaceUuid: z.string().exactOptional(),
                          }),
                          z.object({
                            owner: z.string(),
                            prId: z.number().nullable().exactOptional(),
                            ref: z.string().nullable().exactOptional(),
                            sha: z.string().exactOptional(),
                            slug: z.string(),
                            type: z.literal('bitbucket'),
                          }),
                          z.object({
                            gitUrl: z.string(),
                            ref: z.string(),
                            sha: z.string(),
                            type: z.literal('custom'),
                          }),
                          z.object({
                            org: z.string().exactOptional(),
                            ref: z.string(),
                            repo: z.string().exactOptional(),
                            repoId: z.number(),
                            sha: z.string(),
                            type: z.literal('github'),
                          }),
                          z.object({
                            projectId: z.number(),
                            ref: z.string(),
                            sha: z.string(),
                            type: z.literal('gitlab'),
                          }),
                          z.object({
                            owner: z.string().exactOptional(),
                            ref: z.string(),
                            repoUuid: z.string(),
                            sha: z.string(),
                            slug: z.string().exactOptional(),
                            type: z.literal('bitbucket'),
                            workspaceUuid: z.string(),
                          }),
                        ])
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'A string holding the unique ID of the deployment',
                          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
                        }),
                      lambdas: z
                        .array(
                          z.object({
                            createdAt: z.number().exactOptional(),
                            entrypoint: z.string().nullable().exactOptional(),
                            id: z.string(),
                            output: z.array(
                              z.object({ functionName: z.string(), path: z.string() }),
                            ),
                            readyState: z
                              .enum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])
                              .exactOptional(),
                            readyStateAt: z.number().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      meta: z
                        .record(
                          z.string(),
                          z
                            .string()
                            .meta({
                              description: "An object containing the deployment's metadata",
                              examples: [{ foo: 'bar' }],
                            }),
                        )
                        .meta({
                          description: "An object containing the deployment's metadata",
                          examples: [{ foo: 'bar' }],
                        }),
                      name: z
                        .string()
                        .meta({
                          description:
                            'The name of the project associated with the deployment at the time that the deployment was created',
                          examples: ['my-project'],
                        }),
                      previewCommentsEnabled: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not preview comments are enabled for the deployment',
                          examples: [false],
                        })
                        .exactOptional(),
                      public: z
                        .boolean()
                        .meta({
                          description:
                            'A boolean representing if the deployment is public or not. By default this is `false`',
                          examples: [false],
                        }),
                      readyState: z
                        .enum(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'])
                        .meta({
                          description:
                            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                          examples: ['READY'],
                        }),
                      regions: z
                        .array(z.string())
                        .meta({
                          description: 'The regions the deployment exists in',
                          examples: [['sfo1']],
                        }),
                      source: z
                        .enum(['cli', 'git', 'import', 'import/repo', 'clone/repo'])
                        .meta({
                          description: 'Where was the deployment created from',
                          examples: ['cli'],
                        })
                        .exactOptional(),
                      target: z
                        .enum(['production', 'staging'])
                        .nullable()
                        .meta({
                          description:
                            'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                          examples: [null],
                        })
                        .exactOptional(),
                      team: z
                        .object({
                          id: z
                            .string()
                            .meta({
                              description: 'The ID of the team owner',
                              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'The name of the team owner',
                              examples: ['FSociety'],
                            }),
                          slug: z
                            .string()
                            .meta({
                              description: 'The slug of the team owner',
                              examples: ['fsociety'],
                            }),
                        })
                        .meta({ description: 'The team that owns the deployment if any' })
                        .exactOptional(),
                      type: z.literal('LAMBDAS'),
                      url: z
                        .string()
                        .meta({
                          description: 'A string with the unique URL of the deployment',
                          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
                        }),
                      userAliases: z
                        .array(z.string())
                        .meta({
                          description:
                            'An array of domains that were provided by the user when creating the Deployment.',
                          examples: [['sub1.example.com', 'sub2.example.com']],
                        })
                        .exactOptional(),
                      version: z
                        .literal(2)
                        .meta({
                          description:
                            'The platform version that was used to create the deployment.',
                          examples: [2],
                        }),
                    })
                    .meta({ description: 'The deployment including only public information' }),
                ]),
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
      z.object({
        idOrUrl: z
          .string()
          .meta({
            description: 'The unique identifier or hostname of the deployment.',
            examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        withGitRepoInfo: z
          .string()
          .meta({ description: 'Whether to add in gitRepo information.', examples: ['true'] })
          .exactOptional(),
        teamId: z.string().exactOptional(),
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
                z.object({
                  state: z
                    .literal('DELETED')
                    .meta({ description: 'A constant with the final state of the deployment.' }),
                  uid: z
                    .string()
                    .meta({
                      description: 'The removed deployment ID.',
                      examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
                    }),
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
      z.object({
        id: z
          .string()
          .meta({
            description: 'The ID of the deployment to be deleted',
            examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        url: z
          .string()
          .meta({
            description: 'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
            examples: ['https://files-orcin-xi.vercel.app/'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
