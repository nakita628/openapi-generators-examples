import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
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
                builds: z
                  .array(
                    z.object({
                      config: z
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
                        })
                        .exactOptional(),
                      src: z.string().exactOptional(),
                      use: z.string(),
                    }),
                  )
                  .exactOptional(),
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
                      ownerType: z.enum(['user', 'team']),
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
                      ownerType: z.enum(['user', 'team']),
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
                      ownerType: z.enum(['user', 'team']),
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
                        .enum(['INITIALIZING', 'BUILDING', 'READY', 'ERROR'])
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
                    description: 'Whether or not preview comments are enabled for the deployment',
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
                  .enum(['INITIALIZING', 'BUILDING', 'READY', 'ERROR', 'QUEUED', 'CANCELED'])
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
                  .meta({ description: 'Where was the deployment created from', examples: ['cli'] })
                  .exactOptional(),
                target: z
                  .enum(['staging', 'production'])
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
                      .meta({ description: 'The name of the team owner', examples: ['FSociety'] }),
                    slug: z
                      .string()
                      .meta({ description: 'The slug of the team owner', examples: ['fsociety'] }),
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
    z.object({
      id: z
        .string()
        .meta({
          description: 'The unique identifier of the deployment.',
          examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
        }),
    }),
  ),
  validator('query', z.object({ teamId: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
