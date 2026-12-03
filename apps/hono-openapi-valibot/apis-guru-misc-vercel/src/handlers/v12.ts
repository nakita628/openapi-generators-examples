import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                alias: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
                  ),
                  v.metadata({ examples: [[]] }),
                ),
                aliasAssigned: v.pipe(
                  v.boolean(),
                  v.description(
                    'A boolean that will be true when the aliases from the alias property were assigned successfully',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                aliasAssignedAt: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
                aliasError: v.optional(
                  v.pipe(
                    v.nullable(v.object({ code: v.string(), message: v.string() })),
                    v.description(
                      'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                aliasFinal: v.optional(v.nullable(v.string())),
                aliasWarning: v.optional(
                  v.nullable(
                    v.object({
                      action: v.optional(v.string()),
                      code: v.string(),
                      link: v.optional(v.string()),
                      message: v.string(),
                    }),
                  ),
                ),
                automaticAliases: v.optional(v.array(v.string())),
                bootedAt: v.number(),
                build: v.object({
                  env: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The keys of the environment variables that were assigned during the build phase.',
                    ),
                    v.metadata({ examples: [['MY_ENV_VAR']] }),
                  ),
                }),
                buildErrorAt: v.optional(v.number()),
                buildingAt: v.number(),
                builds: v.optional(
                  v.array(
                    v.object({
                      config: v.optional(
                        v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(
                              v.string(),
                              v.description("An object containing the deployment's metadata"),
                              v.metadata({ examples: [{ foo: 'bar' }] }),
                            ),
                          ),
                          v.description("An object containing the deployment's metadata"),
                          v.metadata({ examples: [{ foo: 'bar' }] }),
                        ),
                      ),
                      src: v.optional(v.string()),
                      use: v.string(),
                    }),
                  ),
                ),
                canceledAt: v.optional(v.number()),
                checksConclusion: v.optional(
                  v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
                ),
                checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
                createdAt: v.pipe(
                  v.number(),
                  v.description(
                    'A number containing the date when the deployment was created in milliseconds',
                  ),
                  v.metadata({ examples: [1540257589405] }),
                ),
                createdIn: v.pipe(
                  v.string(),
                  v.description('The region where the deployment was first created'),
                  v.metadata({ examples: ['sfo1'] }),
                ),
                creator: v.pipe(
                  v.object({
                    uid: v.pipe(
                      v.string(),
                      v.description('The ID of the user that created the deployment'),
                      v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
                    ),
                    username: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The username of the user that created the deployment'),
                        v.metadata({ examples: ['john-doe'] }),
                      ),
                    ),
                  }),
                  v.description('Information about the deployment creator'),
                ),
                env: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'The keys of the environment variables that were assigned during runtime',
                  ),
                  v.metadata({ examples: [['MY_SECRET']] }),
                ),
                errorCode: v.optional(v.string()),
                errorLink: v.optional(v.string()),
                errorMessage: v.optional(v.nullable(v.string())),
                errorStep: v.optional(v.string()),
                functions: v.optional(
                  v.pipe(
                    v.nullable(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.partial(
                            v.object({
                              excludeFiles: v.string(),
                              includeFiles: v.string(),
                              maxDuration: v.number(),
                              memory: v.number(),
                              runtime: v.string(),
                            }),
                          ),
                          v.description('An object used to configure your Serverless Functions'),
                          v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
                        ),
                      ),
                    ),
                    v.description('An object used to configure your Serverless Functions'),
                    v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
                  ),
                ),
                gitRepo: v.optional(
                  v.nullable(
                    v.union([
                      v.object({
                        defaultBranch: v.string(),
                        name: v.string(),
                        namespace: v.string(),
                        ownerType: v.picklist(['user', 'team']),
                        path: v.string(),
                        private: v.boolean(),
                        projectId: v.number(),
                        type: v.literal('gitlab'),
                        url: v.string(),
                      }),
                      v.object({
                        defaultBranch: v.string(),
                        name: v.string(),
                        org: v.string(),
                        ownerType: v.picklist(['user', 'team']),
                        path: v.string(),
                        private: v.boolean(),
                        repo: v.string(),
                        repoId: v.number(),
                        repoOwnerId: v.string(),
                        type: v.literal('github'),
                      }),
                      v.object({
                        defaultBranch: v.string(),
                        name: v.string(),
                        owner: v.string(),
                        ownerType: v.picklist(['user', 'team']),
                        path: v.string(),
                        private: v.boolean(),
                        repoUuid: v.string(),
                        slug: v.string(),
                        type: v.literal('bitbucket'),
                        workspaceUuid: v.string(),
                      }),
                    ]),
                  ),
                ),
                gitSource: v.optional(
                  v.union([
                    v.object({
                      prId: v.optional(v.nullable(v.number())),
                      ref: v.optional(v.nullable(v.string())),
                      repoId: v.union([v.string(), v.number()]),
                      sha: v.optional(v.string()),
                      type: v.literal('github'),
                    }),
                    v.object({
                      org: v.string(),
                      prId: v.optional(v.nullable(v.number())),
                      ref: v.optional(v.nullable(v.string())),
                      repo: v.string(),
                      sha: v.optional(v.string()),
                      type: v.literal('github'),
                    }),
                    v.object({
                      prId: v.optional(v.nullable(v.number())),
                      projectId: v.union([v.string(), v.number()]),
                      ref: v.optional(v.nullable(v.string())),
                      sha: v.optional(v.string()),
                      type: v.literal('gitlab'),
                    }),
                    v.object({
                      prId: v.optional(v.nullable(v.number())),
                      ref: v.optional(v.nullable(v.string())),
                      repoUuid: v.string(),
                      sha: v.optional(v.string()),
                      type: v.literal('bitbucket'),
                      workspaceUuid: v.optional(v.string()),
                    }),
                    v.object({
                      owner: v.string(),
                      prId: v.optional(v.nullable(v.number())),
                      ref: v.optional(v.nullable(v.string())),
                      sha: v.optional(v.string()),
                      slug: v.string(),
                      type: v.literal('bitbucket'),
                    }),
                    v.object({
                      gitUrl: v.string(),
                      ref: v.string(),
                      sha: v.string(),
                      type: v.literal('custom'),
                    }),
                    v.object({
                      org: v.optional(v.string()),
                      ref: v.string(),
                      repo: v.optional(v.string()),
                      repoId: v.number(),
                      sha: v.string(),
                      type: v.literal('github'),
                    }),
                    v.object({
                      projectId: v.number(),
                      ref: v.string(),
                      sha: v.string(),
                      type: v.literal('gitlab'),
                    }),
                    v.object({
                      owner: v.optional(v.string()),
                      ref: v.string(),
                      repoUuid: v.string(),
                      sha: v.string(),
                      slug: v.optional(v.string()),
                      type: v.literal('bitbucket'),
                      workspaceUuid: v.string(),
                    }),
                  ]),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('A string holding the unique ID of the deployment'),
                  v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
                ),
                inspectorUrl: v.pipe(
                  v.nullable(v.string()),
                  v.description('Vercel URL to inspect the deployment.'),
                  v.metadata({
                    examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
                  }),
                ),
                isInConcurrentBuildsQueue: v.pipe(
                  v.boolean(),
                  v.description(
                    'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                lambdas: v.optional(
                  v.array(
                    v.object({
                      createdAt: v.optional(v.number()),
                      entrypoint: v.optional(v.nullable(v.string())),
                      id: v.string(),
                      output: v.array(v.object({ functionName: v.string(), path: v.string() })),
                      readyState: v.optional(
                        v.picklist(['INITIALIZING', 'BUILDING', 'READY', 'ERROR']),
                      ),
                      readyStateAt: v.optional(v.number()),
                    }),
                  ),
                ),
                meta: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description("An object containing the deployment's metadata"),
                      v.metadata({ examples: [{ foo: 'bar' }] }),
                    ),
                  ),
                  v.description("An object containing the deployment's metadata"),
                  v.metadata({ examples: [{ foo: 'bar' }] }),
                ),
                monorepoManager: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('An monorepo manager that was used for the deployment'),
                    v.metadata({ examples: ['turbo'] }),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    'The name of the project associated with the deployment at the time that the deployment was created',
                  ),
                  v.metadata({ examples: ['my-project'] }),
                ),
                ownerId: v.pipe(
                  v.string(),
                  v.description('The unique ID of the user or team the deployment belongs to'),
                  v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
                ),
                plan: v.pipe(
                  v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
                  v.description('The pricing plan the deployment was made under'),
                  v.metadata({ examples: ['pro'] }),
                ),
                previewCommentsEnabled: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description('Whether or not preview comments are enabled for the deployment'),
                    v.metadata({ examples: [false] }),
                  ),
                ),
                projectId: v.pipe(
                  v.string(),
                  v.description('The ID of the project the deployment is associated with'),
                  v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
                ),
                public: v.pipe(
                  v.boolean(),
                  v.description(
                    'A boolean representing if the deployment is public or not. By default this is `false`',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                readyState: v.pipe(
                  v.picklist(['INITIALIZING', 'BUILDING', 'READY', 'ERROR', 'QUEUED', 'CANCELED']),
                  v.description(
                    'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
                  ),
                  v.metadata({ examples: ['READY'] }),
                ),
                regions: v.pipe(
                  v.array(v.string()),
                  v.description('The regions the deployment exists in'),
                  v.metadata({ examples: [['sfo1']] }),
                ),
                routes: v.pipe(
                  v.nullable(
                    v.array(
                      v.union([
                        v.pipe(
                          v.object({
                            caseSensitive: v.optional(v.boolean()),
                            check: v.optional(v.boolean()),
                            continue: v.optional(v.boolean()),
                            dest: v.optional(v.string()),
                            has: v.optional(
                              v.array(
                                v.union([
                                  v.object({ type: v.literal('host'), value: v.string() }),
                                  v.object({
                                    key: v.string(),
                                    type: v.picklist(['header', 'cookie', 'query']),
                                    value: v.optional(v.string()),
                                  }),
                                ]),
                              ),
                            ),
                            headers: v.optional(v.record(v.string(), v.string())),
                            important: v.optional(v.boolean()),
                            locale: v.optional(
                              v.partial(
                                v.object({
                                  cookie: v.string(),
                                  redirect: v.pipe(
                                    v.record(v.string(), v.string()),
                                    v.description(
                                      'Construct a type with a set of properties K of type T',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            methods: v.optional(v.array(v.string())),
                            middleware: v.optional(
                              v.pipe(
                                v.number(),
                                v.description(
                                  'A middleware index in the `middleware` key under the build result',
                                ),
                              ),
                            ),
                            middlewarePath: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                                ),
                              ),
                            ),
                            middlewareRawSrc: v.optional(
                              v.pipe(
                                v.array(v.string()),
                                v.description('The original middleware matchers.'),
                              ),
                            ),
                            missing: v.optional(
                              v.array(
                                v.union([
                                  v.object({ type: v.literal('host'), value: v.string() }),
                                  v.object({
                                    key: v.string(),
                                    type: v.picklist(['header', 'cookie', 'query']),
                                    value: v.optional(v.string()),
                                  }),
                                ]),
                              ),
                            ),
                            override: v.optional(v.boolean()),
                            src: v.string(),
                            status: v.optional(v.number()),
                          }),
                          v.description(
                            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                          ),
                          v.metadata({
                            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                          }),
                        ),
                        v.pipe(
                          v.object({
                            dest: v.optional(v.string()),
                            handle: v.picklist([
                              'filesystem',
                              'hit',
                              'miss',
                              'rewrite',
                              'error',
                              'resource',
                            ]),
                            src: v.optional(v.string()),
                            status: v.optional(v.number()),
                          }),
                          v.description(
                            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                          ),
                          v.metadata({
                            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                          }),
                        ),
                        v.pipe(
                          v.object({
                            continue: v.boolean(),
                            middleware: v.literal(0),
                            src: v.string(),
                          }),
                          v.description(
                            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                          ),
                          v.metadata({
                            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                          }),
                        ),
                      ]),
                    ),
                  ),
                  v.description(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                  v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
                ),
                source: v.optional(
                  v.pipe(
                    v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
                    v.description('Where was the deployment created from'),
                    v.metadata({ examples: ['cli'] }),
                  ),
                ),
                target: v.optional(
                  v.pipe(
                    v.nullable(v.picklist(['staging', 'production'])),
                    v.description(
                      'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                ),
                team: v.optional(
                  v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('The ID of the team owner'),
                        v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The name of the team owner'),
                        v.metadata({ examples: ['FSociety'] }),
                      ),
                      slug: v.pipe(
                        v.string(),
                        v.description('The slug of the team owner'),
                        v.metadata({ examples: ['fsociety'] }),
                      ),
                    }),
                    v.description('The team that owns the deployment if any'),
                  ),
                ),
                type: v.literal('LAMBDAS'),
                url: v.pipe(
                  v.string(),
                  v.description('A string with the unique URL of the deployment'),
                  v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
                ),
                userAliases: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'An array of domains that were provided by the user when creating the Deployment.',
                    ),
                    v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
                  ),
                ),
                version: v.pipe(
                  v.literal(2),
                  v.description('The platform version that was used to create the deployment.'),
                  v.metadata({ examples: [2] }),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the deployment.'),
        v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
      ),
    }),
  ),
  validator('query', v.partial(v.object({ teamId: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
