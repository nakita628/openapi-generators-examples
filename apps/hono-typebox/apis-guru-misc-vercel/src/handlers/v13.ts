import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v13Handler = new Hono()
  .post(
    '/v13/deployments',
    tbValidator(
      'query',
      Type.Object({
        forceNew: Type.Optional(
          Type.Union([Type.Literal('0'), Type.Literal('1')], {
            description: 'Forces a new deployment even if there is a previous similar deployment',
          }),
        ),
        skipAutoDetectionConfirmation: Type.Optional(
          Type.Union([Type.Literal('0'), Type.Literal('1')], {
            description:
              'Allows to skip framework detection so the API would not fail to ask for confirmation',
          }),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          $schema: Type.Optional(
            Type.String({
              description:
                'Ignored. Can be set to get completions, validations and documentation in some editors.',
              examples: [['https://openapi.vercel.sh/vercel.json']],
            }),
          ),
          alias: Type.Optional(
            Type.Array(Type.String({ maxLength: 253 }), {
              maxItems: 50,
              description:
                'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
              examples: [['example.vercel.app']],
            }),
          ),
          build: Type.Optional(
            Type.Object(
              {
                env: Type.Optional(
                  Type.Record(Type.String(), Type.String({ maxLength: 65536 }), {
                    minProperties: 0,
                    maxProperties: 100,
                    description:
                      "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
                    examples: [{ A_SECRET: '@a-secret' }],
                    deprecated: true,
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'An object containing another object with information to be passed to the Build Process',
                deprecated: true,
              },
            ),
          ),
          buildCommand: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 256,
                description:
                  'The build command for this project. When `null` is used this value will be automatically detected',
              }),
              Type.Null(),
            ]),
          ),
          builds: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  config: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Optionally, an object including arbitrary metadata to be passed to the Builder',
                      },
                    ),
                  ),
                  src: Type.Optional(
                    Type.String({
                      maxLength: 4096,
                      description:
                        'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                    }),
                  ),
                  use: Type.String({
                    maxLength: 256,
                    description:
                      'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                  }),
                },
                { additionalProperties: false },
              ),
              {
                minItems: 0,
                maxItems: 128,
                description:
                  'A list of build descriptions whose src references valid source files.',
                deprecated: true,
              },
            ),
          ),
          cleanUrls: Type.Optional(
            Type.Boolean({
              description:
                'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
            }),
          ),
          crons: Type.Optional(
            Type.Array(
              Type.Object({
                path: Type.String({ pattern: '^/.*', maxLength: 512 }),
                schedule: Type.String({ maxLength: 256 }),
              }),
              {
                maxItems: 20,
                description:
                  'An array of cron jobs that should be created for production Deployments.',
              },
            ),
          ),
          deploymentId: Type.Optional(
            Type.String({ description: 'An deployment id for an existing deployment to redeploy' }),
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
          env: Type.Optional(
            Type.Record(Type.String(), Type.String({ maxLength: 65536 }), {
              minProperties: 0,
              maxProperties: 100,
              description:
                "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
              examples: [{ A_SECRET: '@a-secret' }],
              deprecated: true,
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
              { description: 'A list of objects with the files to be deployed' },
            ),
          ),
          framework: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('blitzjs'),
                  Type.Literal('nextjs'),
                  Type.Literal('gatsby'),
                  Type.Literal('remix'),
                  Type.Literal('astro'),
                  Type.Literal('hexo'),
                  Type.Literal('eleventy'),
                  Type.Literal('docusaurus-2'),
                  Type.Literal('docusaurus'),
                  Type.Literal('preact'),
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
                  Type.Literal('vitepress'),
                  Type.Literal('vuepress'),
                  Type.Literal('parcel'),
                  Type.Literal('sanity'),
                ],
                {
                  description:
                    'The framework that is being used for this project. When `null` is used no framework is selected',
                },
              ),
              Type.Null(),
            ]),
          ),
          functions: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object(
                {
                  excludeFiles: Type.Optional(
                    Type.String({
                      maxLength: 256,
                      description:
                        'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                    }),
                  ),
                  includeFiles: Type.Optional(
                    Type.String({
                      maxLength: 256,
                      description:
                        'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                    }),
                  ),
                  maxDuration: Type.Optional(
                    Type.Number({
                      minimum: 1,
                      maximum: 900,
                      description:
                        'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
                    }),
                  ),
                  memory: Type.Optional(
                    Type.Number({
                      minimum: 128,
                      maximum: 3008,
                      description:
                        'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
                    }),
                  ),
                  runtime: Type.Optional(
                    Type.String({
                      maxLength: 256,
                      description: 'The npm package name of a Runtime, including its version',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                minProperties: 1,
                maxProperties: 50,
                description:
                  'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
                examples: [{ 'src/pages/**': { maxDuration: 6, memory: 1024 } }],
              },
            ),
          ),
          git: Type.Optional(
            Type.Object({
              deploymentEnabled: Type.Optional(
                Type.Union([Type.Boolean(), Type.Record(Type.String(), Type.Boolean())], {
                  description:
                    'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
                  examples: [{ main: false }],
                }),
              ),
            }),
          ),
          gitMetadata: Type.Optional(
            Type.Object(
              {
                commitAuthorName: Type.Optional(
                  Type.String({
                    description: 'The name of the author of the commit',
                    examples: ['kyliau'],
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
                remoteUrl: Type.String({
                  description: "The git repository's remote origin url",
                  examples: ['https://github.com/vercel/next.js'],
                }),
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
                  ref: Type.String(),
                  repoId: Type.Union([Type.Number(), Type.String()]),
                  sha: Type.Optional(Type.String()),
                  type: Type.Literal('github'),
                }),
                Type.Object({
                  org: Type.String(),
                  ref: Type.String(),
                  repo: Type.String(),
                  sha: Type.Optional(Type.String()),
                  type: Type.Literal('github'),
                }),
                Type.Object({
                  projectId: Type.Union([Type.Number(), Type.String()]),
                  ref: Type.String(),
                  sha: Type.Optional(Type.String()),
                  type: Type.Literal('gitlab'),
                }),
                Type.Object({
                  ref: Type.String(),
                  repoUuid: Type.String(),
                  sha: Type.Optional(Type.String()),
                  type: Type.Literal('bitbucket'),
                  workspaceUuid: Type.Optional(Type.String()),
                }),
                Type.Object({
                  owner: Type.String(),
                  ref: Type.String(),
                  sha: Type.Optional(Type.String()),
                  slug: Type.String(),
                  type: Type.Literal('bitbucket'),
                }),
              ],
              {
                description:
                  'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
              },
            ),
          ),
          headers: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  has: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            type: Type.Literal('host', {
                              description: 'The type of request element to check',
                            }),
                            value: Type.String({
                              maxLength: 4096,
                              description:
                                'A regular expression used to match the value. Named groups can be used in the destination',
                            }),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            key: Type.String({
                              maxLength: 4096,
                              description:
                                'The name of the element contained in the particular type',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('header'),
                                Type.Literal('cookie'),
                                Type.Literal('query'),
                              ],
                              { description: 'The type of request element to check' },
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      {
                        maxItems: 16,
                        description: 'An array of requirements that are needed to match',
                      },
                    ),
                  ),
                  headers: Type.Array(
                    Type.Object(
                      {
                        key: Type.String({ maxLength: 4096 }),
                        value: Type.String({ maxLength: 4096 }),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      maxItems: 1024,
                      description: 'An array of key/value pairs representing each response header.',
                    },
                  ),
                  missing: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            type: Type.Literal('host', {
                              description: 'The type of request element to check',
                            }),
                            value: Type.String({
                              maxLength: 4096,
                              description:
                                'A regular expression used to match the value. Named groups can be used in the destination',
                            }),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            key: Type.String({
                              maxLength: 4096,
                              description:
                                'The name of the element contained in the particular type',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('header'),
                                Type.Literal('cookie'),
                                Type.Literal('query'),
                              ],
                              { description: 'The type of request element to check' },
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      {
                        maxItems: 16,
                        description: 'An array of requirements that are needed to match',
                      },
                    ),
                  ),
                  source: Type.String({
                    maxLength: 4096,
                    description:
                      'A pattern that matches each incoming pathname (excluding querystring)',
                  }),
                },
                { additionalProperties: false },
              ),
              { maxItems: 1024, description: 'A list of header definitions.' },
            ),
          ),
          ignoreCommand: Type.Optional(Type.Union([Type.String({ maxLength: 256 }), Type.Null()])),
          installCommand: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 256,
                description:
                  'The install command for this project. When `null` is used this value will be automatically detected',
              }),
              Type.Null(),
            ]),
          ),
          meta: Type.Optional(
            Type.Record(Type.String(), Type.String({ maxLength: 65536 }), {
              maxProperties: 100,
              description:
                "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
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
                        Type.Literal('blitzjs'),
                        Type.Literal('nextjs'),
                        Type.Literal('gatsby'),
                        Type.Literal('remix'),
                        Type.Literal('astro'),
                        Type.Literal('hexo'),
                        Type.Literal('eleventy'),
                        Type.Literal('docusaurus-2'),
                        Type.Literal('docusaurus'),
                        Type.Literal('preact'),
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
                        Type.Literal('vitepress'),
                        Type.Literal('vuepress'),
                        Type.Literal('parcel'),
                        Type.Literal('sanity'),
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
                    }),
                    Type.Null(),
                  ]),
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
          public: Type.Optional(
            Type.Boolean({
              description: "Whether a deployment's source and logs are available publicly",
            }),
          ),
          redirects: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  destination: Type.String({
                    maxLength: 4096,
                    description:
                      'A location destination defined as an absolute pathname or external URL.',
                  }),
                  has: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            type: Type.Literal('host', {
                              description: 'The type of request element to check',
                            }),
                            value: Type.String({
                              maxLength: 4096,
                              description:
                                'A regular expression used to match the value. Named groups can be used in the destination',
                            }),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            key: Type.String({
                              maxLength: 4096,
                              description:
                                'The name of the element contained in the particular type',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('header'),
                                Type.Literal('cookie'),
                                Type.Literal('query'),
                              ],
                              { description: 'The type of request element to check' },
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      {
                        maxItems: 16,
                        description: 'An array of requirements that are needed to match',
                      },
                    ),
                  ),
                  missing: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            type: Type.Literal('host', {
                              description: 'The type of request element to check',
                            }),
                            value: Type.String({
                              maxLength: 4096,
                              description:
                                'A regular expression used to match the value. Named groups can be used in the destination',
                            }),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            key: Type.String({
                              maxLength: 4096,
                              description:
                                'The name of the element contained in the particular type',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('header'),
                                Type.Literal('cookie'),
                                Type.Literal('query'),
                              ],
                              { description: 'The type of request element to check' },
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      {
                        maxItems: 16,
                        description: 'An array of requirements that are needed to match',
                      },
                    ),
                  ),
                  permanent: Type.Optional(
                    Type.Boolean({
                      description:
                        'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
                    }),
                  ),
                  source: Type.String({
                    maxLength: 4096,
                    description:
                      'A pattern that matches each incoming pathname (excluding querystring).',
                  }),
                },
                { additionalProperties: false },
              ),
              { maxItems: 1024, description: 'A list of redirect definitions.' },
            ),
          ),
          regions: Type.Optional(
            Type.Array(Type.String({ maxLength: 256 }), {
              minItems: 1,
              maxItems: 1000,
              description:
                "An array of the regions the deployment's Serverless Functions should be deployed to",
              examples: [['sfo', 'bru']],
            }),
          ),
          rewrites: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  destination: Type.String({
                    maxLength: 4096,
                    description: 'An absolute pathname to an existing resource or an external URL.',
                  }),
                  has: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            type: Type.Literal('host', {
                              description: 'The type of request element to check',
                            }),
                            value: Type.String({
                              maxLength: 4096,
                              description:
                                'A regular expression used to match the value. Named groups can be used in the destination',
                            }),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            key: Type.String({
                              maxLength: 4096,
                              description:
                                'The name of the element contained in the particular type',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('header'),
                                Type.Literal('cookie'),
                                Type.Literal('query'),
                              ],
                              { description: 'The type of request element to check' },
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      {
                        maxItems: 16,
                        description: 'An array of requirements that are needed to match',
                      },
                    ),
                  ),
                  missing: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object(
                          {
                            type: Type.Literal('host', {
                              description: 'The type of request element to check',
                            }),
                            value: Type.String({
                              maxLength: 4096,
                              description:
                                'A regular expression used to match the value. Named groups can be used in the destination',
                            }),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Object(
                          {
                            key: Type.String({
                              maxLength: 4096,
                              description:
                                'The name of the element contained in the particular type',
                            }),
                            type: Type.Union(
                              [
                                Type.Literal('header'),
                                Type.Literal('cookie'),
                                Type.Literal('query'),
                              ],
                              { description: 'The type of request element to check' },
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ]),
                      {
                        maxItems: 16,
                        description: 'An array of requirements that are needed to match',
                      },
                    ),
                  ),
                  source: Type.String({
                    maxLength: 4096,
                    description:
                      'A pattern that matches each incoming pathname (excluding querystring).',
                  }),
                },
                { additionalProperties: false },
              ),
              { maxItems: 1024, description: 'A list of rewrite definitions.' },
            ),
          ),
          routes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object(
                  {
                    caseSensitive: Type.Optional(Type.Boolean()),
                    check: Type.Optional(Type.Boolean()),
                    continue: Type.Optional(Type.Boolean()),
                    dest: Type.Optional(Type.String({ maxLength: 4096 })),
                    has: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              type: Type.Literal('host', {
                                description: 'The type of request element to check',
                              }),
                              value: Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              key: Type.String({
                                maxLength: 4096,
                                description:
                                  'The name of the element contained in the particular type',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('header'),
                                  Type.Literal('cookie'),
                                  Type.Literal('query'),
                                ],
                                { description: 'The type of request element to check' },
                              ),
                              value: Type.Optional(
                                Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        {
                          maxItems: 16,
                          description: 'An array of requirements that are needed to match',
                        },
                      ),
                    ),
                    headers: Type.Optional(
                      Type.Record(Type.String(), Type.String({ maxLength: 4096 }), {
                        minProperties: 1,
                        maxProperties: 100,
                      }),
                    ),
                    important: Type.Optional(Type.Boolean()),
                    locale: Type.Optional(
                      Type.Object(
                        {
                          cookie: Type.Optional(Type.String({ maxLength: 4096 })),
                          default: Type.Optional(Type.String({ maxLength: 4096 })),
                          path: Type.Optional(Type.String({ maxLength: 4096 })),
                          redirect: Type.Optional(
                            Type.Record(Type.String(), Type.String({ maxLength: 4096 }), {
                              minProperties: 1,
                              maxProperties: 100,
                            }),
                          ),
                          value: Type.Optional(Type.String({ maxLength: 4096 })),
                        },
                        { additionalProperties: false, minProperties: 1 },
                      ),
                    ),
                    methods: Type.Optional(
                      Type.Array(Type.String({ maxLength: 32 }), { maxItems: 10 }),
                    ),
                    middleware: Type.Optional(Type.Number()),
                    middlewarePath: Type.Optional(Type.String()),
                    middlewareRawSrc: Type.Optional(Type.Array(Type.String())),
                    missing: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              type: Type.Literal('host', {
                                description: 'The type of request element to check',
                              }),
                              value: Type.String({
                                maxLength: 4096,
                                description:
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              key: Type.String({
                                maxLength: 4096,
                                description:
                                  'The name of the element contained in the particular type',
                              }),
                              type: Type.Union(
                                [
                                  Type.Literal('header'),
                                  Type.Literal('cookie'),
                                  Type.Literal('query'),
                                ],
                                { description: 'The type of request element to check' },
                              ),
                              value: Type.Optional(
                                Type.String({
                                  maxLength: 4096,
                                  description:
                                    'A regular expression used to match the value. Named groups can be used in the destination',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                        {
                          maxItems: 16,
                          description: 'An array of requirements that are needed to match',
                        },
                      ),
                    ),
                    override: Type.Optional(Type.Boolean()),
                    src: Type.String({ maxLength: 4096 }),
                    status: Type.Optional(Type.Integer({ minimum: 100, maximum: 999 })),
                    user: Type.Optional(Type.Boolean()),
                  },
                  { additionalProperties: false },
                ),
                Type.Object(
                  {
                    handle: Type.Union([
                      Type.Literal('error'),
                      Type.Literal('filesystem'),
                      Type.Literal('hit'),
                      Type.Literal('miss'),
                      Type.Literal('resource'),
                      Type.Literal('rewrite'),
                    ]),
                  },
                  { additionalProperties: false },
                ),
              ]),
              {
                maxItems: 1024,
                description:
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                deprecated: true,
              },
            ),
          ),
          target: Type.Optional(
            Type.Union([Type.Literal('staging'), Type.Literal('production')], {
              description:
                'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
            }),
          ),
          trailingSlash: Type.Optional(
            Type.Boolean({
              description:
                'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v13/deployments/:idOrUrl',
    tbValidator(
      'param',
      Type.Object({
        idOrUrl: Type.String({
          description: 'The unique identifier or hostname of the deployment.',
          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        withGitRepoInfo: Type.Optional(
          Type.String({
            description: 'Whether to add in gitRepo information.',
            examples: ['true'],
          }),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v13/deployments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          description: 'The ID of the deployment to be deleted',
          examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        url: Type.Optional(
          Type.String({
            description: 'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
            examples: ['https://files-orcin-xi.vercel.app/'],
          }),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
