import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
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
                    builds: v.optional(v.array(v.object({}))),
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
                              v.description(
                                'An object used to configure your Serverless Functions',
                              ),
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
                            ownerType: v.picklist(['team', 'user']),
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
                            ownerType: v.picklist(['team', 'user']),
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
                            ownerType: v.picklist(['team', 'user']),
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
                            v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY']),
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
                        v.description(
                          'Whether or not preview comments are enabled for the deployment',
                        ),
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
                      v.picklist([
                        'QUEUED',
                        'BUILDING',
                        'ERROR',
                        'INITIALIZING',
                        'READY',
                        'CANCELED',
                      ]),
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
                      v.metadata({
                        examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                      }),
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
                        v.nullable(v.picklist(['production', 'staging'])),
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
                  v.description('The successfully created deployment'),
                ),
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
      v.partial(
        v.object({
          forceNew: v.pipe(
            v.picklist(['0', '1']),
            v.description('Forces a new deployment even if there is a previous similar deployment'),
          ),
          skipAutoDetectionConfirmation: v.pipe(
            v.picklist(['0', '1']),
            v.description(
              'Allows to skip framework detection so the API would not fail to ask for confirmation',
            ),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.strictObject({
        $schema: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Ignored. Can be set to get completions, validations and documentation in some editors.',
            ),
            v.metadata({ examples: [['https://openapi.vercel.sh/vercel.json']] }),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(253))), v.maxLength(50)),
            v.description(
              'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
            ),
            v.metadata({ examples: [['example.vercel.app']] }),
          ),
        ),
        build: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                env: v.pipe(
                  v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
                  v.description(
                    "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
                  ),
                  v.metadata({ examples: [{ A_SECRET: '@a-secret' }], deprecated: true }),
                ),
              }),
            ),
            v.description(
              'An object containing another object with information to be passed to the Build Process',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        buildCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The build command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        builds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  config: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        'Optionally, an object including arbitrary metadata to be passed to the Builder',
                      ),
                    ),
                  ),
                  src: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(4096)),
                      v.description(
                        'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                      ),
                    ),
                  ),
                  use: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                    ),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(128),
            ),
            v.description('A list of build descriptions whose src references valid source files.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        cleanUrls: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
            ),
          ),
        ),
        crons: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  path: v.pipe(v.string(), v.regex(/^\/.*/), v.maxCodePoints(512)),
                  schedule: v.pipe(v.string(), v.maxCodePoints(256)),
                }),
              ),
              v.maxLength(20),
            ),
            v.description(
              'An array of cron jobs that should be created for production Deployments.',
            ),
          ),
        ),
        deploymentId: v.optional(
          v.pipe(
            v.string(),
            v.description('An deployment id for an existing deployment to redeploy'),
          ),
        ),
        devCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The dev command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        env: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
            v.description(
              "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
            ),
            v.metadata({ examples: [{ A_SECRET: '@a-secret' }], deprecated: true }),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.pipe(
                  v.strictObject({
                    data: v.pipe(
                      v.string(),
                      v.description(
                        'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                      ),
                    ),
                    encoding: v.optional(
                      v.pipe(
                        v.picklist(['base64', 'utf-8']),
                        v.description(
                          'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                        ),
                      ),
                    ),
                    file: v.pipe(
                      v.string(),
                      v.description('The file name including the whole path'),
                      v.metadata({ examples: ['folder/file.js'] }),
                    ),
                  }),
                  v.description('Used in the case you want to inline a file inside the request'),
                ),
                v.pipe(
                  v.strictObject({
                    file: v.pipe(
                      v.string(),
                      v.description('The file path relative to the project root'),
                      v.metadata({ examples: ['folder/file.js'] }),
                    ),
                    sha: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The file contents hashed with SHA1, used to check the integrity',
                        ),
                      ),
                    ),
                    size: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The file size in bytes'),
                      ),
                    ),
                  }),
                  v.description(
                    'Used in the case you want to reference a file that was already uploaded',
                  ),
                ),
              ]),
            ),
            v.description('A list of objects with the files to be deployed'),
          ),
        ),
        framework: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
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
              ]),
            ),
            v.description(
              'The framework that is being used for this project. When `null` is used no framework is selected',
            ),
          ),
        ),
        functions: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.partial(
                v.strictObject({
                  excludeFiles: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                    ),
                  ),
                  includeFiles: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                    ),
                  ),
                  maxDuration: v.pipe(
                    v.pipe(v.number(), v.minValue(1), v.maxValue(900)),
                    v.description(
                      'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
                    ),
                  ),
                  memory: v.pipe(
                    v.pipe(v.number(), v.minValue(128), v.maxValue(3008)),
                    v.description(
                      'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
                    ),
                  ),
                  runtime: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('The npm package name of a Runtime, including its version'),
                  ),
                }),
              ),
            ),
            v.description(
              'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
            ),
            v.metadata({ examples: [{ 'src/pages/**': { maxDuration: 6, memory: 1024 } }] }),
          ),
        ),
        git: v.optional(
          v.partial(
            v.object({
              deploymentEnabled: v.pipe(
                v.union([v.boolean(), v.record(v.string(), v.boolean())]),
                v.description(
                  'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
                ),
                v.metadata({ examples: [{ main: false }] }),
              ),
            }),
          ),
        ),
        gitMetadata: v.optional(
          v.pipe(
            v.strictObject({
              commitAuthorName: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The name of the author of the commit'),
                  v.metadata({ examples: ['kyliau'] }),
                ),
              ),
              commitMessage: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The commit message'),
                  v.metadata({
                    examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
                  }),
                ),
              ),
              commitRef: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The branch on which the commit was made'),
                  v.metadata({ examples: ['main'] }),
                ),
              ),
              commitSha: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The hash of the commit'),
                  v.metadata({ examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'] }),
                ),
              ),
              dirty: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not there have been modifications to the working tree since the latest commit',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              ),
              remoteUrl: v.pipe(
                v.string(),
                v.description("The git repository's remote origin url"),
                v.metadata({ examples: ['https://github.com/vercel/next.js'] }),
              ),
            }),
            v.description('Populates initial git metadata for different git providers.'),
          ),
        ),
        gitSource: v.optional(
          v.pipe(
            v.union([
              v.object({
                ref: v.string(),
                repoId: v.union([v.number(), v.string()]),
                sha: v.optional(v.string()),
                type: v.literal('github'),
              }),
              v.object({
                org: v.string(),
                ref: v.string(),
                repo: v.string(),
                sha: v.optional(v.string()),
                type: v.literal('github'),
              }),
              v.object({
                projectId: v.union([v.number(), v.string()]),
                ref: v.string(),
                sha: v.optional(v.string()),
                type: v.literal('gitlab'),
              }),
              v.object({
                ref: v.string(),
                repoUuid: v.string(),
                sha: v.optional(v.string()),
                type: v.literal('bitbucket'),
                workspaceUuid: v.optional(v.string()),
              }),
              v.object({
                owner: v.string(),
                ref: v.string(),
                sha: v.optional(v.string()),
                slug: v.string(),
                type: v.literal('bitbucket'),
              }),
            ]),
            v.description(
              'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  has: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  headers: v.pipe(
                    v.pipe(
                      v.array(
                        v.strictObject({
                          key: v.pipe(v.string(), v.maxCodePoints(4096)),
                          value: v.pipe(v.string(), v.maxCodePoints(4096)),
                        }),
                      ),
                      v.maxLength(1024),
                    ),
                    v.description('An array of key/value pairs representing each response header.'),
                  ),
                  missing: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  source: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'A pattern that matches each incoming pathname (excluding querystring)',
                    ),
                  ),
                }),
              ),
              v.maxLength(1024),
            ),
            v.description('A list of header definitions.'),
          ),
        ),
        ignoreCommand: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
        installCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
            v.description(
              "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
            ),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        monorepoManager: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('A string with the project name used in the deployment URL'),
          v.metadata({ examples: ['my-instant-deployment'] }),
        ),
        outputDirectory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The output directory of the project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
            ),
            v.metadata({ examples: ['my-deployment-project'] }),
          ),
        ),
        projectSettings: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                buildCommand: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The build command for this project. When `null` is used this value will be automatically detected',
                  ),
                ),
                commandForIgnoringBuildStep: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                devCommand: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The dev command for this project. When `null` is used this value will be automatically detected',
                  ),
                ),
                framework: v.pipe(
                  v.nullable(
                    v.picklist([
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
                    ]),
                  ),
                  v.description(
                    'The framework that is being used for this project. When `null` is used no framework is selected',
                  ),
                ),
                installCommand: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The install command for this project. When `null` is used this value will be automatically detected',
                  ),
                ),
                outputDirectory: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The output directory of the project. When `null` is used this value will be automatically detected',
                  ),
                ),
                rootDirectory: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
                  v.description(
                    'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
                  ),
                ),
                serverlessFunctionRegion: v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
                  v.description('The region to deploy Serverless Functions in this project'),
                ),
                skipGitConnectDuringLink: v.pipe(
                  v.boolean(),
                  v.description(
                    'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
                  ),
                  v.metadata({ deprecated: true }),
                ),
                sourceFilesOutsideRootDirectory: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates if there are source files outside of the root directory, typically used for monorepos',
                  ),
                ),
              }),
            ),
            v.description(
              'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
            ),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether a deployment's source and logs are available publicly"),
          ),
        ),
        redirects: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  destination: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'A location destination defined as an absolute pathname or external URL.',
                    ),
                  ),
                  has: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  missing: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  permanent: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
                      ),
                    ),
                  ),
                  source: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'A pattern that matches each incoming pathname (excluding querystring).',
                    ),
                  ),
                }),
              ),
              v.maxLength(1024),
            ),
            v.description('A list of redirect definitions.'),
          ),
        ),
        regions: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.maxCodePoints(256))),
              v.minLength(1),
              v.maxLength(1000),
            ),
            v.description(
              "An array of the regions the deployment's Serverless Functions should be deployed to",
            ),
            v.metadata({ examples: [['sfo', 'bru']] }),
          ),
        ),
        rewrites: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  destination: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'An absolute pathname to an existing resource or an external URL.',
                    ),
                  ),
                  has: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  missing: v.optional(
                    v.pipe(
                      v.pipe(
                        v.array(
                          v.union([
                            v.strictObject({
                              type: v.pipe(
                                v.literal('host'),
                                v.description('The type of request element to check'),
                              ),
                              value: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            }),
                            v.strictObject({
                              key: v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'The name of the element contained in the particular type',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist(['header', 'cookie', 'query']),
                                v.description('The type of request element to check'),
                              ),
                              value: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              ),
                            }),
                          ]),
                        ),
                        v.maxLength(16),
                      ),
                      v.description('An array of requirements that are needed to match'),
                    ),
                  ),
                  source: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'A pattern that matches each incoming pathname (excluding querystring).',
                    ),
                  ),
                }),
              ),
              v.maxLength(1024),
            ),
            v.description('A list of rewrite definitions.'),
          ),
        ),
        routes: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.union([
                  v.strictObject({
                    caseSensitive: v.optional(v.boolean()),
                    check: v.optional(v.boolean()),
                    continue: v.optional(v.boolean()),
                    dest: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
                    has: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.union([
                              v.strictObject({
                                type: v.pipe(
                                  v.literal('host'),
                                  v.description('The type of request element to check'),
                                ),
                                value: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              }),
                              v.strictObject({
                                key: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'The name of the element contained in the particular type',
                                  ),
                                ),
                                type: v.pipe(
                                  v.picklist(['header', 'cookie', 'query']),
                                  v.description('The type of request element to check'),
                                ),
                                value: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(4096)),
                                    v.description(
                                      'A regular expression used to match the value. Named groups can be used in the destination',
                                    ),
                                  ),
                                ),
                              }),
                            ]),
                          ),
                          v.maxLength(16),
                        ),
                        v.description('An array of requirements that are needed to match'),
                      ),
                    ),
                    headers: v.optional(
                      v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(4096))),
                    ),
                    important: v.optional(v.boolean()),
                    locale: v.optional(
                      v.pipe(
                        v.partial(
                          v.strictObject({
                            cookie: v.pipe(v.string(), v.maxCodePoints(4096)),
                            default: v.pipe(v.string(), v.maxCodePoints(4096)),
                            path: v.pipe(v.string(), v.maxCodePoints(4096)),
                            redirect: v.record(
                              v.string(),
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                            ),
                            value: v.pipe(v.string(), v.maxCodePoints(4096)),
                          }),
                        ),
                        v.check((input) => Object.keys(input).length >= 1),
                      ),
                    ),
                    methods: v.optional(
                      v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(32))), v.maxLength(10)),
                    ),
                    middleware: v.optional(v.number()),
                    middlewarePath: v.optional(v.string()),
                    middlewareRawSrc: v.optional(v.array(v.string())),
                    missing: v.optional(
                      v.pipe(
                        v.pipe(
                          v.array(
                            v.union([
                              v.strictObject({
                                type: v.pipe(
                                  v.literal('host'),
                                  v.description('The type of request element to check'),
                                ),
                                value: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                  ),
                                ),
                              }),
                              v.strictObject({
                                key: v.pipe(
                                  v.pipe(v.string(), v.maxCodePoints(4096)),
                                  v.description(
                                    'The name of the element contained in the particular type',
                                  ),
                                ),
                                type: v.pipe(
                                  v.picklist(['header', 'cookie', 'query']),
                                  v.description('The type of request element to check'),
                                ),
                                value: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.maxCodePoints(4096)),
                                    v.description(
                                      'A regular expression used to match the value. Named groups can be used in the destination',
                                    ),
                                  ),
                                ),
                              }),
                            ]),
                          ),
                          v.maxLength(16),
                        ),
                        v.description('An array of requirements that are needed to match'),
                      ),
                    ),
                    override: v.optional(v.boolean()),
                    src: v.pipe(v.string(), v.maxCodePoints(4096)),
                    status: v.optional(
                      v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999)),
                    ),
                    user: v.optional(v.boolean()),
                  }),
                  v.strictObject({
                    handle: v.picklist([
                      'error',
                      'filesystem',
                      'hit',
                      'miss',
                      'resource',
                      'rewrite',
                    ]),
                  }),
                ]),
              ),
              v.maxLength(1024),
            ),
            v.description(
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            ),
            v.metadata({
              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
              deprecated: true,
            }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.picklist(['staging', 'production']),
            v.description(
              'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
            ),
          ),
        ),
        trailingSlash: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
            ),
          ),
        ),
        withLatestCommit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
            ),
          ),
        ),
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
                v.union([
                  v.pipe(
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
                      builds: v.optional(v.array(v.object({}))),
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
                                v.description(
                                  'An object used to configure your Serverless Functions',
                                ),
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
                              ownerType: v.picklist(['team', 'user']),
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
                              ownerType: v.picklist(['team', 'user']),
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
                              ownerType: v.picklist(['team', 'user']),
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
                            output: v.array(
                              v.object({ functionName: v.string(), path: v.string() }),
                            ),
                            readyState: v.optional(
                              v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY']),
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
                        v.description(
                          'The unique ID of the user or team the deployment belongs to',
                        ),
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
                          v.description(
                            'Whether or not preview comments are enabled for the deployment',
                          ),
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
                        v.picklist([
                          'QUEUED',
                          'BUILDING',
                          'ERROR',
                          'INITIALIZING',
                          'READY',
                          'CANCELED',
                        ]),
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
                        v.metadata({
                          examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                        }),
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
                          v.nullable(v.picklist(['production', 'staging'])),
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
                        v.description(
                          'The platform version that was used to create the deployment.',
                        ),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                    v.description('The deployment including both public and private information'),
                  ),
                  v.pipe(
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
                      buildErrorAt: v.optional(v.number()),
                      buildingAt: v.number(),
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
                      errorCode: v.optional(v.string()),
                      errorLink: v.optional(v.string()),
                      errorMessage: v.optional(v.nullable(v.string())),
                      errorStep: v.optional(v.string()),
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
                      lambdas: v.optional(
                        v.array(
                          v.object({
                            createdAt: v.optional(v.number()),
                            entrypoint: v.optional(v.nullable(v.string())),
                            id: v.string(),
                            output: v.array(
                              v.object({ functionName: v.string(), path: v.string() }),
                            ),
                            readyState: v.optional(
                              v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY']),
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
                      name: v.pipe(
                        v.string(),
                        v.description(
                          'The name of the project associated with the deployment at the time that the deployment was created',
                        ),
                        v.metadata({ examples: ['my-project'] }),
                      ),
                      previewCommentsEnabled: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether or not preview comments are enabled for the deployment',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                      public: v.pipe(
                        v.boolean(),
                        v.description(
                          'A boolean representing if the deployment is public or not. By default this is `false`',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                      readyState: v.pipe(
                        v.picklist([
                          'QUEUED',
                          'BUILDING',
                          'ERROR',
                          'INITIALIZING',
                          'READY',
                          'CANCELED',
                        ]),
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
                      source: v.optional(
                        v.pipe(
                          v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
                          v.description('Where was the deployment created from'),
                          v.metadata({ examples: ['cli'] }),
                        ),
                      ),
                      target: v.optional(
                        v.pipe(
                          v.nullable(v.picklist(['production', 'staging'])),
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
                        v.description(
                          'The platform version that was used to create the deployment.',
                        ),
                        v.metadata({ examples: [2] }),
                      ),
                    }),
                    v.description('The deployment including only public information'),
                  ),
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
      v.object({
        idOrUrl: v.pipe(
          v.string(),
          v.description('The unique identifier or hostname of the deployment.'),
          v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          withGitRepoInfo: v.pipe(
            v.string(),
            v.description('Whether to add in gitRepo information.'),
            v.metadata({ examples: ['true'] }),
          ),
          teamId: v.string(),
        }),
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
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  state: v.pipe(
                    v.literal('DELETED'),
                    v.description('A constant with the final state of the deployment.'),
                  ),
                  uid: v.pipe(
                    v.string(),
                    v.description('The removed deployment ID.'),
                    v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
                  ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the deployment to be deleted'),
          v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          url: v.pipe(
            v.string(),
            v.description(
              'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
            ),
            v.metadata({ examples: ['https://files-orcin-xi.vercel.app/'] }),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
