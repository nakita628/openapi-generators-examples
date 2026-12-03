import { t, type UnwrapSchema } from 'elysia'

export const V13Model = {
  createDeploymentQuery: t.Object({
    forceNew: t.Optional(
      t.UnionEnum(['0', '1'], {
        description: 'Forces a new deployment even if there is a previous similar deployment',
        default: undefined,
      }),
    ),
    skipAutoDetectionConfirmation: t.Optional(
      t.UnionEnum(['0', '1'], {
        description:
          'Allows to skip framework detection so the API would not fail to ask for confirmation',
        default: undefined,
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  createDeploymentBody: t.Object(
    {
      $schema: t.Optional(
        t.String({
          examples: [['https://openapi.vercel.sh/vercel.json']],
          description:
            'Ignored. Can be set to get completions, validations and documentation in some editors.',
        }),
      ),
      alias: t.Optional(
        t.Array(t.String({ maxLength: 253 }), {
          maxItems: 50,
          examples: [['example.vercel.app']],
          description:
            'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
        }),
      ),
      build: t.Optional(
        t.Object(
          {
            env: t.Optional(
              t.Record(t.String(), t.String({ maxLength: 65536 }), {
                minProperties: 0,
                maxProperties: 100,
                examples: [{ A_SECRET: '@a-secret' }],
                description:
                  "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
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
      buildCommand: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The build command for this project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      builds: t.Optional(
        t.Array(
          t.Object(
            {
              config: t.Optional(
                t.Object(
                  {},
                  {
                    description:
                      'Optionally, an object including arbitrary metadata to be passed to the Builder',
                  },
                ),
              ),
              src: t.Optional(
                t.String({
                  maxLength: 4096,
                  description:
                    'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                }),
              ),
              use: t.String({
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
            description: 'A list of build descriptions whose src references valid source files.',
            deprecated: true,
          },
        ),
      ),
      cleanUrls: t.Optional(
        t.Boolean({
          description:
            'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
        }),
      ),
      crons: t.Optional(
        t.Array(
          t.Object({
            path: t.String({ pattern: '^/.*', maxLength: 512 }),
            schedule: t.String({ maxLength: 256 }),
          }),
          {
            maxItems: 20,
            description: 'An array of cron jobs that should be created for production Deployments.',
          },
        ),
      ),
      deploymentId: t.Optional(
        t.String({ description: 'An deployment id for an existing deployment to redeploy' }),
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
      env: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 65536 }), {
          minProperties: 0,
          maxProperties: 100,
          examples: [{ A_SECRET: '@a-secret' }],
          description:
            "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
          deprecated: true,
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
                  examples: ['folder/file.js'],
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
                  examples: ['folder/file.js'],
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
          { description: 'A list of objects with the files to be deployed' },
        ),
      ),
      framework: t.Optional(
        t.Union([
          t.Union(
            [
              t.Null(),
              t.Literal('blitzjs'),
              t.Literal('nextjs'),
              t.Literal('gatsby'),
              t.Literal('remix'),
              t.Literal('astro'),
              t.Literal('hexo'),
              t.Literal('eleventy'),
              t.Literal('docusaurus-2'),
              t.Literal('docusaurus'),
              t.Literal('preact'),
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
              t.Literal('vitepress'),
              t.Literal('vuepress'),
              t.Literal('parcel'),
              t.Literal('sanity'),
            ],
            {
              description:
                'The framework that is being used for this project. When `null` is used no framework is selected',
            },
          ),
          t.Null(),
        ]),
      ),
      functions: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              excludeFiles: t.Optional(
                t.String({
                  maxLength: 256,
                  description:
                    'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                }),
              ),
              includeFiles: t.Optional(
                t.String({
                  maxLength: 256,
                  description:
                    'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                }),
              ),
              maxDuration: t.Optional(
                t.Number({
                  minimum: 1,
                  maximum: 900,
                  description:
                    'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
                }),
              ),
              memory: t.Optional(
                t.Number({
                  minimum: 128,
                  maximum: 3008,
                  description:
                    'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
                }),
              ),
              runtime: t.Optional(
                t.String({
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
            examples: [{ 'src/pages/**': { maxDuration: 6, memory: 1024 } }],
            description:
              'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
          },
        ),
      ),
      git: t.Optional(
        t.Object({
          deploymentEnabled: t.Optional(
            t.Union([t.Boolean(), t.Record(t.String(), t.Boolean())], {
              examples: [{ main: false }],
              description:
                'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
            }),
          ),
        }),
      ),
      gitMetadata: t.Optional(
        t.Object(
          {
            commitAuthorName: t.Optional(
              t.String({
                examples: ['kyliau'],
                description: 'The name of the author of the commit',
              }),
            ),
            commitMessage: t.Optional(
              t.String({
                examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
                description: 'The commit message',
              }),
            ),
            commitRef: t.Optional(
              t.String({
                examples: ['main'],
                description: 'The branch on which the commit was made',
              }),
            ),
            commitSha: t.Optional(
              t.String({
                examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'],
                description: 'The hash of the commit',
              }),
            ),
            dirty: t.Optional(
              t.Boolean({
                examples: [true],
                description:
                  'Whether or not there have been modifications to the working tree since the latest commit',
              }),
            ),
            remoteUrl: t.String({
              examples: ['https://github.com/vercel/next.js'],
              description: "The git repository's remote origin url",
            }),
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
              ref: t.String(),
              repoId: t.Union([t.Number(), t.String()]),
              sha: t.Optional(t.String()),
              type: t.Literal('github'),
            }),
            t.Object({
              org: t.String(),
              ref: t.String(),
              repo: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('github'),
            }),
            t.Object({
              projectId: t.Union([t.Number(), t.String()]),
              ref: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('gitlab'),
            }),
            t.Object({
              ref: t.String(),
              repoUuid: t.String(),
              sha: t.Optional(t.String()),
              type: t.Literal('bitbucket'),
              workspaceUuid: t.Optional(t.String()),
            }),
            t.Object({
              owner: t.String(),
              ref: t.String(),
              sha: t.Optional(t.String()),
              slug: t.String(),
              type: t.Literal('bitbucket'),
            }),
          ],
          {
            description:
              'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
          },
        ),
      ),
      headers: t.Optional(
        t.Array(
          t.Object(
            {
              has: t.Optional(
                t.Array(
                  t.Union([
                    t.Object(
                      {
                        type: t.Literal('host', {
                          description: 'The type of request element to check',
                        }),
                        value: t.String({
                          maxLength: 4096,
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        key: t.String({
                          maxLength: 4096,
                          description: 'The name of the element contained in the particular type',
                        }),
                        type: t.UnionEnum(['header', 'cookie', 'query'], {
                          description: 'The type of request element to check',
                          default: undefined,
                        }),
                        value: t.Optional(
                          t.String({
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
              headers: t.Array(
                t.Object(
                  { key: t.String({ maxLength: 4096 }), value: t.String({ maxLength: 4096 }) },
                  { additionalProperties: false },
                ),
                {
                  maxItems: 1024,
                  description: 'An array of key/value pairs representing each response header.',
                },
              ),
              missing: t.Optional(
                t.Array(
                  t.Union([
                    t.Object(
                      {
                        type: t.Literal('host', {
                          description: 'The type of request element to check',
                        }),
                        value: t.String({
                          maxLength: 4096,
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        key: t.String({
                          maxLength: 4096,
                          description: 'The name of the element contained in the particular type',
                        }),
                        type: t.UnionEnum(['header', 'cookie', 'query'], {
                          description: 'The type of request element to check',
                          default: undefined,
                        }),
                        value: t.Optional(
                          t.String({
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
              source: t.String({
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
      ignoreCommand: t.Optional(t.Union([t.String({ maxLength: 256 }), t.Null()])),
      installCommand: t.Optional(
        t.Union([
          t.String({
            maxLength: 256,
            description:
              'The install command for this project. When `null` is used this value will be automatically detected',
          }),
          t.Null(),
        ]),
      ),
      meta: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 65536 }), {
          maxProperties: 100,
          examples: [{ foo: 'bar' }],
          description:
            "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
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
        examples: ['my-instant-deployment'],
        description: 'A string with the project name used in the deployment URL',
      }),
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
      project: t.Optional(
        t.String({
          examples: ['my-deployment-project'],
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
                    t.Literal('blitzjs'),
                    t.Literal('nextjs'),
                    t.Literal('gatsby'),
                    t.Literal('remix'),
                    t.Literal('astro'),
                    t.Literal('hexo'),
                    t.Literal('eleventy'),
                    t.Literal('docusaurus-2'),
                    t.Literal('docusaurus'),
                    t.Literal('preact'),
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
                    t.Literal('vitepress'),
                    t.Literal('vuepress'),
                    t.Literal('parcel'),
                    t.Literal('sanity'),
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
                  description:
                    'The install command for this project. When `null` is used this value will be automatically detected',
                }),
                t.Null(),
              ]),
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
      public: t.Optional(
        t.Boolean({ description: "Whether a deployment's source and logs are available publicly" }),
      ),
      redirects: t.Optional(
        t.Array(
          t.Object(
            {
              destination: t.String({
                maxLength: 4096,
                description:
                  'A location destination defined as an absolute pathname or external URL.',
              }),
              has: t.Optional(
                t.Array(
                  t.Union([
                    t.Object(
                      {
                        type: t.Literal('host', {
                          description: 'The type of request element to check',
                        }),
                        value: t.String({
                          maxLength: 4096,
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        key: t.String({
                          maxLength: 4096,
                          description: 'The name of the element contained in the particular type',
                        }),
                        type: t.UnionEnum(['header', 'cookie', 'query'], {
                          description: 'The type of request element to check',
                          default: undefined,
                        }),
                        value: t.Optional(
                          t.String({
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
              missing: t.Optional(
                t.Array(
                  t.Union([
                    t.Object(
                      {
                        type: t.Literal('host', {
                          description: 'The type of request element to check',
                        }),
                        value: t.String({
                          maxLength: 4096,
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        key: t.String({
                          maxLength: 4096,
                          description: 'The name of the element contained in the particular type',
                        }),
                        type: t.UnionEnum(['header', 'cookie', 'query'], {
                          description: 'The type of request element to check',
                          default: undefined,
                        }),
                        value: t.Optional(
                          t.String({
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
              permanent: t.Optional(
                t.Boolean({
                  description:
                    'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
                }),
              ),
              source: t.String({
                maxLength: 4096,
                description:
                  'A pattern that matches each incoming pathname (excluding querystring).',
              }),
            },
            { additionalProperties: false },
          ),
          { maxItems: 1024, title: 'Redirects', description: 'A list of redirect definitions.' },
        ),
      ),
      regions: t.Optional(
        t.Array(t.String({ maxLength: 256 }), {
          minItems: 1,
          maxItems: 1000,
          examples: [['sfo', 'bru']],
          description:
            "An array of the regions the deployment's Serverless Functions should be deployed to",
        }),
      ),
      rewrites: t.Optional(
        t.Array(
          t.Object(
            {
              destination: t.String({
                maxLength: 4096,
                description: 'An absolute pathname to an existing resource or an external URL.',
              }),
              has: t.Optional(
                t.Array(
                  t.Union([
                    t.Object(
                      {
                        type: t.Literal('host', {
                          description: 'The type of request element to check',
                        }),
                        value: t.String({
                          maxLength: 4096,
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        key: t.String({
                          maxLength: 4096,
                          description: 'The name of the element contained in the particular type',
                        }),
                        type: t.UnionEnum(['header', 'cookie', 'query'], {
                          description: 'The type of request element to check',
                          default: undefined,
                        }),
                        value: t.Optional(
                          t.String({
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
              missing: t.Optional(
                t.Array(
                  t.Union([
                    t.Object(
                      {
                        type: t.Literal('host', {
                          description: 'The type of request element to check',
                        }),
                        value: t.String({
                          maxLength: 4096,
                          description:
                            'A regular expression used to match the value. Named groups can be used in the destination',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        key: t.String({
                          maxLength: 4096,
                          description: 'The name of the element contained in the particular type',
                        }),
                        type: t.UnionEnum(['header', 'cookie', 'query'], {
                          description: 'The type of request element to check',
                          default: undefined,
                        }),
                        value: t.Optional(
                          t.String({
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
              source: t.String({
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
      routes: t.Optional(
        t.Array(
          t.Union([
            t.Object(
              {
                caseSensitive: t.Optional(t.Boolean()),
                check: t.Optional(t.Boolean()),
                continue: t.Optional(t.Boolean()),
                dest: t.Optional(t.String({ maxLength: 4096 })),
                has: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object(
                        {
                          type: t.Literal('host', {
                            description: 'The type of request element to check',
                          }),
                          value: t.String({
                            maxLength: 4096,
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          }),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          key: t.String({
                            maxLength: 4096,
                            description: 'The name of the element contained in the particular type',
                          }),
                          type: t.UnionEnum(['header', 'cookie', 'query'], {
                            description: 'The type of request element to check',
                            default: undefined,
                          }),
                          value: t.Optional(
                            t.String({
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
                headers: t.Optional(
                  t.Record(t.String(), t.String({ maxLength: 4096 }), {
                    minProperties: 1,
                    maxProperties: 100,
                  }),
                ),
                important: t.Optional(t.Boolean()),
                locale: t.Optional(
                  t.Object(
                    {
                      cookie: t.Optional(t.String({ maxLength: 4096 })),
                      default: t.Optional(t.String({ maxLength: 4096 })),
                      path: t.Optional(t.String({ maxLength: 4096 })),
                      redirect: t.Optional(
                        t.Record(t.String(), t.String({ maxLength: 4096 }), {
                          minProperties: 1,
                          maxProperties: 100,
                        }),
                      ),
                      value: t.Optional(t.String({ maxLength: 4096 })),
                    },
                    { minProperties: 1, additionalProperties: false },
                  ),
                ),
                methods: t.Optional(t.Array(t.String({ maxLength: 32 }), { maxItems: 10 })),
                middleware: t.Optional(t.Number()),
                middlewarePath: t.Optional(t.String()),
                middlewareRawSrc: t.Optional(t.Array(t.String())),
                missing: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object(
                        {
                          type: t.Literal('host', {
                            description: 'The type of request element to check',
                          }),
                          value: t.String({
                            maxLength: 4096,
                            description:
                              'A regular expression used to match the value. Named groups can be used in the destination',
                          }),
                        },
                        { additionalProperties: false },
                      ),
                      t.Object(
                        {
                          key: t.String({
                            maxLength: 4096,
                            description: 'The name of the element contained in the particular type',
                          }),
                          type: t.UnionEnum(['header', 'cookie', 'query'], {
                            description: 'The type of request element to check',
                            default: undefined,
                          }),
                          value: t.Optional(
                            t.String({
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
                override: t.Optional(t.Boolean()),
                src: t.String({ maxLength: 4096 }),
                status: t.Optional(t.Integer({ minimum: 100, maximum: 999 })),
                user: t.Optional(t.Boolean()),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                handle: t.UnionEnum(['error', 'filesystem', 'hit', 'miss', 'resource', 'rewrite'], {
                  default: undefined,
                }),
              },
              { additionalProperties: false },
            ),
          ]),
          {
            maxItems: 1024,
            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
            description:
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            deprecated: true,
          },
        ),
      ),
      target: t.Optional(
        t.UnionEnum(['staging', 'production'], {
          description:
            'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
          default: undefined,
        }),
      ),
      trailingSlash: t.Optional(
        t.Boolean({
          description:
            'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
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
  createDeploymentResponse200: t.Object(
    {
      alias: t.Array(t.String(), {
        examples: [[]],
        description:
          'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
      }),
      aliasAssigned: t.Boolean({
        examples: [true],
        description:
          'A boolean that will be true when the aliases from the alias property were assigned successfully',
      }),
      aliasAssignedAt: t.Optional(t.Union([t.Number(), t.Boolean()])),
      aliasError: t.Optional(
        t.Union([
          t.Object(
            { code: t.String(), message: t.String() },
            {
              examples: [null],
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
      automaticAliases: t.Optional(t.Array(t.String())),
      bootedAt: t.Number(),
      build: t.Object({
        env: t.Array(t.String(), {
          examples: [['MY_ENV_VAR']],
          description:
            'The keys of the environment variables that were assigned during the build phase.',
        }),
      }),
      buildErrorAt: t.Optional(t.Number()),
      buildingAt: t.Number(),
      builds: t.Optional(t.Array(t.Object({}))),
      canceledAt: t.Optional(t.Number()),
      checksConclusion: t.Optional(
        t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], { default: undefined }),
      ),
      checksState: t.Optional(
        t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
      ),
      createdAt: t.Number({
        examples: [1540257589405],
        description: 'A number containing the date when the deployment was created in milliseconds',
      }),
      createdIn: t.String({
        examples: ['sfo1'],
        description: 'The region where the deployment was first created',
      }),
      creator: t.Object(
        {
          uid: t.String({
            examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
            description: 'The ID of the user that created the deployment',
          }),
          username: t.Optional(
            t.String({
              examples: ['john-doe'],
              description: 'The username of the user that created the deployment',
            }),
          ),
        },
        { description: 'Information about the deployment creator' },
      ),
      env: t.Array(t.String(), {
        examples: [['MY_SECRET']],
        description: 'The keys of the environment variables that were assigned during runtime',
      }),
      errorCode: t.Optional(t.String()),
      errorLink: t.Optional(t.String()),
      errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
      errorStep: t.Optional(t.String()),
      functions: t.Optional(
        t.Union([
          t.Record(
            t.String(),
            t.Object(
              {
                excludeFiles: t.Optional(t.String()),
                includeFiles: t.Optional(t.String()),
                maxDuration: t.Optional(t.Number()),
                memory: t.Optional(t.Number()),
                runtime: t.Optional(t.String()),
              },
              {
                examples: [{ 'api/test.js': { memory: 3008 } }],
                description: 'An object used to configure your Serverless Functions',
              },
            ),
            {
              examples: [{ 'api/test.js': { memory: 3008 } }],
              description: 'An object used to configure your Serverless Functions',
            },
          ),
          t.Null(),
        ]),
      ),
      gitRepo: t.Optional(
        t.Union([
          t.Object({
            defaultBranch: t.String(),
            name: t.String(),
            namespace: t.String(),
            ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
            path: t.String(),
            private: t.Boolean(),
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
            private: t.Boolean(),
            repo: t.String(),
            repoId: t.Number(),
            repoOwnerId: t.String(),
            type: t.Literal('github'),
          }),
          t.Object({
            defaultBranch: t.String(),
            name: t.String(),
            owner: t.String(),
            ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
            path: t.String(),
            private: t.Boolean(),
            repoUuid: t.String(),
            slug: t.String(),
            type: t.Literal('bitbucket'),
            workspaceUuid: t.String(),
          }),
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
            gitUrl: t.String(),
            ref: t.String(),
            sha: t.String(),
            type: t.Literal('custom'),
          }),
          t.Object({
            org: t.Optional(t.String()),
            ref: t.String(),
            repo: t.Optional(t.String()),
            repoId: t.Number(),
            sha: t.String(),
            type: t.Literal('github'),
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
        ]),
      ),
      id: t.String({
        examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
        description: 'A string holding the unique ID of the deployment',
      }),
      inspectorUrl: t.Union([
        t.String({
          examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
          description: 'Vercel URL to inspect the deployment.',
        }),
        t.Null(),
      ]),
      isInConcurrentBuildsQueue: t.Boolean({
        examples: [false],
        description:
          'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
      }),
      lambdas: t.Optional(
        t.Array(
          t.Object({
            createdAt: t.Optional(t.Number()),
            entrypoint: t.Optional(t.Union([t.String(), t.Null()])),
            id: t.String(),
            output: t.Array(t.Object({ functionName: t.String(), path: t.String() })),
            readyState: t.Optional(
              t.UnionEnum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'], { default: undefined }),
            ),
            readyStateAt: t.Optional(t.Number()),
          }),
        ),
      ),
      meta: t.Record(
        t.String(),
        t.String({
          examples: [{ foo: 'bar' }],
          description: "An object containing the deployment's metadata",
        }),
        {
          examples: [{ foo: 'bar' }],
          description: "An object containing the deployment's metadata",
        },
      ),
      monorepoManager: t.Optional(
        t.Union([
          t.String({
            examples: ['turbo'],
            description: 'An monorepo manager that was used for the deployment',
          }),
          t.Null(),
        ]),
      ),
      name: t.String({
        examples: ['my-project'],
        description:
          'The name of the project associated with the deployment at the time that the deployment was created',
      }),
      ownerId: t.String({
        examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
        description: 'The unique ID of the user or team the deployment belongs to',
      }),
      plan: t.UnionEnum(['hobby', 'enterprise', 'pro', 'oss'], {
        examples: ['pro'],
        description: 'The pricing plan the deployment was made under',
        default: undefined,
      }),
      previewCommentsEnabled: t.Optional(
        t.Boolean({
          examples: [false],
          description: 'Whether or not preview comments are enabled for the deployment',
        }),
      ),
      projectId: t.String({
        examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        description: 'The ID of the project the deployment is associated with',
      }),
      public: t.Boolean({
        examples: [false],
        description:
          'A boolean representing if the deployment is public or not. By default this is `false`',
      }),
      readyState: t.UnionEnum(
        ['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'],
        {
          examples: ['READY'],
          description:
            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
          default: undefined,
        },
      ),
      regions: t.Array(t.String(), {
        examples: [['sfo1']],
        description: 'The regions the deployment exists in',
      }),
      routes: t.Union([
        t.Array(
          t.Union([
            t.Object(
              {
                caseSensitive: t.Optional(t.Boolean()),
                check: t.Optional(t.Boolean()),
                continue: t.Optional(t.Boolean()),
                dest: t.Optional(t.String()),
                has: t.Optional(
                  t.Array(
                    t.Union([
                      t.Object({ type: t.Literal('host'), value: t.String() }),
                      t.Object({
                        key: t.String(),
                        type: t.UnionEnum(['header', 'cookie', 'query'], { default: undefined }),
                        value: t.Optional(t.String()),
                      }),
                    ]),
                  ),
                ),
                headers: t.Optional(t.Record(t.String(), t.String())),
                important: t.Optional(t.Boolean()),
                locale: t.Optional(
                  t.Object({
                    cookie: t.Optional(t.String()),
                    redirect: t.Optional(
                      t.Record(t.String(), t.String(), {
                        description: 'Construct a type with a set of properties K of type T',
                      }),
                    ),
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
                      t.Object({ type: t.Literal('host'), value: t.String() }),
                      t.Object({
                        key: t.String(),
                        type: t.UnionEnum(['header', 'cookie', 'query'], { default: undefined }),
                        value: t.Optional(t.String()),
                      }),
                    ]),
                  ),
                ),
                override: t.Optional(t.Boolean()),
                src: t.String(),
                status: t.Optional(t.Number()),
              },
              {
                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                description:
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              },
            ),
            t.Object(
              {
                dest: t.Optional(t.String()),
                handle: t.UnionEnum(['filesystem', 'hit', 'miss', 'rewrite', 'error', 'resource'], {
                  default: undefined,
                }),
                src: t.Optional(t.String()),
                status: t.Optional(t.Number()),
              },
              {
                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                description:
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              },
            ),
            t.Object(
              { continue: t.Boolean(), middleware: t.Literal(0), src: t.String() },
              {
                examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                description:
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              },
            ),
          ]),
          {
            examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
            description:
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          },
        ),
        t.Null(),
      ]),
      source: t.Optional(
        t.UnionEnum(['cli', 'git', 'import', 'import/repo', 'clone/repo'], {
          examples: ['cli'],
          description: 'Where was the deployment created from',
          default: undefined,
        }),
      ),
      target: t.Optional(
        t.Union([
          t.UnionEnum(['production', 'staging'], {
            examples: [null],
            description:
              'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      team: t.Optional(
        t.Object(
          {
            id: t.String({
              examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
              description: 'The ID of the team owner',
            }),
            name: t.String({ examples: ['FSociety'], description: 'The name of the team owner' }),
            slug: t.String({ examples: ['fsociety'], description: 'The slug of the team owner' }),
          },
          { description: 'The team that owns the deployment if any' },
        ),
      ),
      type: t.Literal('LAMBDAS'),
      url: t.String({
        examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
        description: 'A string with the unique URL of the deployment',
      }),
      userAliases: t.Optional(
        t.Array(t.String(), {
          examples: [['sub1.example.com', 'sub2.example.com']],
          description:
            'An array of domains that were provided by the user when creating the Deployment.',
        }),
      ),
      version: t.Literal(2, {
        examples: [2],
        description: 'The platform version that was used to create the deployment.',
      }),
    },
    { description: 'The successfully created deployment' },
  ),
  getDeploymentParams: t.Object({
    idOrUrl: t.String({
      examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
      description: 'The unique identifier or hostname of the deployment.',
    }),
  }),
  getDeploymentQuery: t.Object({
    withGitRepoInfo: t.Optional(
      t.String({ examples: ['true'], description: 'Whether to add in gitRepo information.' }),
    ),
    teamId: t.Optional(t.String()),
  }),
  getDeploymentResponse200: t.Union([
    t.Object(
      {
        alias: t.Array(t.String(), {
          examples: [[]],
          description:
            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
        }),
        aliasAssigned: t.Boolean({
          examples: [true],
          description:
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
        }),
        aliasAssignedAt: t.Optional(t.Union([t.Number(), t.Boolean()])),
        aliasError: t.Optional(
          t.Union([
            t.Object(
              { code: t.String(), message: t.String() },
              {
                examples: [null],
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
        automaticAliases: t.Optional(t.Array(t.String())),
        bootedAt: t.Number(),
        build: t.Object({
          env: t.Array(t.String(), {
            examples: [['MY_ENV_VAR']],
            description:
              'The keys of the environment variables that were assigned during the build phase.',
          }),
        }),
        buildErrorAt: t.Optional(t.Number()),
        buildingAt: t.Number(),
        builds: t.Optional(t.Array(t.Object({}))),
        canceledAt: t.Optional(t.Number()),
        checksConclusion: t.Optional(
          t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], { default: undefined }),
        ),
        checksState: t.Optional(
          t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
        ),
        createdAt: t.Number({
          examples: [1540257589405],
          description:
            'A number containing the date when the deployment was created in milliseconds',
        }),
        createdIn: t.String({
          examples: ['sfo1'],
          description: 'The region where the deployment was first created',
        }),
        creator: t.Object(
          {
            uid: t.String({
              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
              description: 'The ID of the user that created the deployment',
            }),
            username: t.Optional(
              t.String({
                examples: ['john-doe'],
                description: 'The username of the user that created the deployment',
              }),
            ),
          },
          { description: 'Information about the deployment creator' },
        ),
        env: t.Array(t.String(), {
          examples: [['MY_SECRET']],
          description: 'The keys of the environment variables that were assigned during runtime',
        }),
        errorCode: t.Optional(t.String()),
        errorLink: t.Optional(t.String()),
        errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
        errorStep: t.Optional(t.String()),
        functions: t.Optional(
          t.Union([
            t.Record(
              t.String(),
              t.Object(
                {
                  excludeFiles: t.Optional(t.String()),
                  includeFiles: t.Optional(t.String()),
                  maxDuration: t.Optional(t.Number()),
                  memory: t.Optional(t.Number()),
                  runtime: t.Optional(t.String()),
                },
                {
                  examples: [{ 'api/test.js': { memory: 3008 } }],
                  description: 'An object used to configure your Serverless Functions',
                },
              ),
              {
                examples: [{ 'api/test.js': { memory: 3008 } }],
                description: 'An object used to configure your Serverless Functions',
              },
            ),
            t.Null(),
          ]),
        ),
        gitRepo: t.Optional(
          t.Union([
            t.Object({
              defaultBranch: t.String(),
              name: t.String(),
              namespace: t.String(),
              ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
              path: t.String(),
              private: t.Boolean(),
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
              private: t.Boolean(),
              repo: t.String(),
              repoId: t.Number(),
              repoOwnerId: t.String(),
              type: t.Literal('github'),
            }),
            t.Object({
              defaultBranch: t.String(),
              name: t.String(),
              owner: t.String(),
              ownerType: t.UnionEnum(['team', 'user'], { default: undefined }),
              path: t.String(),
              private: t.Boolean(),
              repoUuid: t.String(),
              slug: t.String(),
              type: t.Literal('bitbucket'),
              workspaceUuid: t.String(),
            }),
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
              gitUrl: t.String(),
              ref: t.String(),
              sha: t.String(),
              type: t.Literal('custom'),
            }),
            t.Object({
              org: t.Optional(t.String()),
              ref: t.String(),
              repo: t.Optional(t.String()),
              repoId: t.Number(),
              sha: t.String(),
              type: t.Literal('github'),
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
          ]),
        ),
        id: t.String({
          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
          description: 'A string holding the unique ID of the deployment',
        }),
        inspectorUrl: t.Union([
          t.String({
            examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'],
            description: 'Vercel URL to inspect the deployment.',
          }),
          t.Null(),
        ]),
        isInConcurrentBuildsQueue: t.Boolean({
          examples: [false],
          description:
            'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
        }),
        lambdas: t.Optional(
          t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              entrypoint: t.Optional(t.Union([t.String(), t.Null()])),
              id: t.String(),
              output: t.Array(t.Object({ functionName: t.String(), path: t.String() })),
              readyState: t.Optional(
                t.UnionEnum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'], { default: undefined }),
              ),
              readyStateAt: t.Optional(t.Number()),
            }),
          ),
        ),
        meta: t.Record(
          t.String(),
          t.String({
            examples: [{ foo: 'bar' }],
            description: "An object containing the deployment's metadata",
          }),
          {
            examples: [{ foo: 'bar' }],
            description: "An object containing the deployment's metadata",
          },
        ),
        monorepoManager: t.Optional(
          t.Union([
            t.String({
              examples: ['turbo'],
              description: 'An monorepo manager that was used for the deployment',
            }),
            t.Null(),
          ]),
        ),
        name: t.String({
          examples: ['my-project'],
          description:
            'The name of the project associated with the deployment at the time that the deployment was created',
        }),
        ownerId: t.String({
          examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
          description: 'The unique ID of the user or team the deployment belongs to',
        }),
        plan: t.UnionEnum(['hobby', 'enterprise', 'pro', 'oss'], {
          examples: ['pro'],
          description: 'The pricing plan the deployment was made under',
          default: undefined,
        }),
        previewCommentsEnabled: t.Optional(
          t.Boolean({
            examples: [false],
            description: 'Whether or not preview comments are enabled for the deployment',
          }),
        ),
        projectId: t.String({
          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          description: 'The ID of the project the deployment is associated with',
        }),
        public: t.Boolean({
          examples: [false],
          description:
            'A boolean representing if the deployment is public or not. By default this is `false`',
        }),
        readyState: t.UnionEnum(
          ['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'],
          {
            examples: ['READY'],
            description:
              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
            default: undefined,
          },
        ),
        regions: t.Array(t.String(), {
          examples: [['sfo1']],
          description: 'The regions the deployment exists in',
        }),
        routes: t.Union([
          t.Array(
            t.Union([
              t.Object(
                {
                  caseSensitive: t.Optional(t.Boolean()),
                  check: t.Optional(t.Boolean()),
                  continue: t.Optional(t.Boolean()),
                  dest: t.Optional(t.String()),
                  has: t.Optional(
                    t.Array(
                      t.Union([
                        t.Object({ type: t.Literal('host'), value: t.String() }),
                        t.Object({
                          key: t.String(),
                          type: t.UnionEnum(['header', 'cookie', 'query'], { default: undefined }),
                          value: t.Optional(t.String()),
                        }),
                      ]),
                    ),
                  ),
                  headers: t.Optional(t.Record(t.String(), t.String())),
                  important: t.Optional(t.Boolean()),
                  locale: t.Optional(
                    t.Object({
                      cookie: t.Optional(t.String()),
                      redirect: t.Optional(
                        t.Record(t.String(), t.String(), {
                          description: 'Construct a type with a set of properties K of type T',
                        }),
                      ),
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
                        t.Object({ type: t.Literal('host'), value: t.String() }),
                        t.Object({
                          key: t.String(),
                          type: t.UnionEnum(['header', 'cookie', 'query'], { default: undefined }),
                          value: t.Optional(t.String()),
                        }),
                      ]),
                    ),
                  ),
                  override: t.Optional(t.Boolean()),
                  src: t.String(),
                  status: t.Optional(t.Number()),
                },
                {
                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                  description:
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                },
              ),
              t.Object(
                {
                  dest: t.Optional(t.String()),
                  handle: t.UnionEnum(
                    ['filesystem', 'hit', 'miss', 'rewrite', 'error', 'resource'],
                    { default: undefined },
                  ),
                  src: t.Optional(t.String()),
                  status: t.Optional(t.Number()),
                },
                {
                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                  description:
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                },
              ),
              t.Object(
                { continue: t.Boolean(), middleware: t.Literal(0), src: t.String() },
                {
                  examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
                  description:
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                },
              ),
            ]),
            {
              examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
              description:
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            },
          ),
          t.Null(),
        ]),
        source: t.Optional(
          t.UnionEnum(['cli', 'git', 'import', 'import/repo', 'clone/repo'], {
            examples: ['cli'],
            description: 'Where was the deployment created from',
            default: undefined,
          }),
        ),
        target: t.Optional(
          t.Union([
            t.UnionEnum(['production', 'staging'], {
              examples: [null],
              description:
                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        team: t.Optional(
          t.Object(
            {
              id: t.String({
                examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                description: 'The ID of the team owner',
              }),
              name: t.String({ examples: ['FSociety'], description: 'The name of the team owner' }),
              slug: t.String({ examples: ['fsociety'], description: 'The slug of the team owner' }),
            },
            { description: 'The team that owns the deployment if any' },
          ),
        ),
        type: t.Literal('LAMBDAS'),
        url: t.String({
          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
          description: 'A string with the unique URL of the deployment',
        }),
        userAliases: t.Optional(
          t.Array(t.String(), {
            examples: [['sub1.example.com', 'sub2.example.com']],
            description:
              'An array of domains that were provided by the user when creating the Deployment.',
          }),
        ),
        version: t.Literal(2, {
          examples: [2],
          description: 'The platform version that was used to create the deployment.',
        }),
      },
      { description: 'The deployment including both public and private information' },
    ),
    t.Object(
      {
        alias: t.Array(t.String(), {
          examples: [[]],
          description:
            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
        }),
        aliasAssigned: t.Boolean({
          examples: [true],
          description:
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
        }),
        aliasError: t.Optional(
          t.Union([
            t.Object(
              { code: t.String(), message: t.String() },
              {
                examples: [null],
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
        automaticAliases: t.Optional(t.Array(t.String())),
        bootedAt: t.Number(),
        buildErrorAt: t.Optional(t.Number()),
        buildingAt: t.Number(),
        canceledAt: t.Optional(t.Number()),
        checksConclusion: t.Optional(
          t.UnionEnum(['succeeded', 'failed', 'skipped', 'canceled'], { default: undefined }),
        ),
        checksState: t.Optional(
          t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
        ),
        createdAt: t.Number({
          examples: [1540257589405],
          description:
            'A number containing the date when the deployment was created in milliseconds',
        }),
        creator: t.Object(
          {
            uid: t.String({
              examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'],
              description: 'The ID of the user that created the deployment',
            }),
            username: t.Optional(
              t.String({
                examples: ['john-doe'],
                description: 'The username of the user that created the deployment',
              }),
            ),
          },
          { description: 'Information about the deployment creator' },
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
              gitUrl: t.String(),
              ref: t.String(),
              sha: t.String(),
              type: t.Literal('custom'),
            }),
            t.Object({
              org: t.Optional(t.String()),
              ref: t.String(),
              repo: t.Optional(t.String()),
              repoId: t.Number(),
              sha: t.String(),
              type: t.Literal('github'),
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
          ]),
        ),
        id: t.String({
          examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'],
          description: 'A string holding the unique ID of the deployment',
        }),
        lambdas: t.Optional(
          t.Array(
            t.Object({
              createdAt: t.Optional(t.Number()),
              entrypoint: t.Optional(t.Union([t.String(), t.Null()])),
              id: t.String(),
              output: t.Array(t.Object({ functionName: t.String(), path: t.String() })),
              readyState: t.Optional(
                t.UnionEnum(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'], { default: undefined }),
              ),
              readyStateAt: t.Optional(t.Number()),
            }),
          ),
        ),
        meta: t.Record(
          t.String(),
          t.String({
            examples: [{ foo: 'bar' }],
            description: "An object containing the deployment's metadata",
          }),
          {
            examples: [{ foo: 'bar' }],
            description: "An object containing the deployment's metadata",
          },
        ),
        name: t.String({
          examples: ['my-project'],
          description:
            'The name of the project associated with the deployment at the time that the deployment was created',
        }),
        previewCommentsEnabled: t.Optional(
          t.Boolean({
            examples: [false],
            description: 'Whether or not preview comments are enabled for the deployment',
          }),
        ),
        public: t.Boolean({
          examples: [false],
          description:
            'A boolean representing if the deployment is public or not. By default this is `false`',
        }),
        readyState: t.UnionEnum(
          ['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED'],
          {
            examples: ['READY'],
            description:
              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
            default: undefined,
          },
        ),
        regions: t.Array(t.String(), {
          examples: [['sfo1']],
          description: 'The regions the deployment exists in',
        }),
        source: t.Optional(
          t.UnionEnum(['cli', 'git', 'import', 'import/repo', 'clone/repo'], {
            examples: ['cli'],
            description: 'Where was the deployment created from',
            default: undefined,
          }),
        ),
        target: t.Optional(
          t.Union([
            t.UnionEnum(['production', 'staging'], {
              examples: [null],
              description:
                'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
              default: undefined,
            }),
            t.Null(),
          ]),
        ),
        team: t.Optional(
          t.Object(
            {
              id: t.String({
                examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                description: 'The ID of the team owner',
              }),
              name: t.String({ examples: ['FSociety'], description: 'The name of the team owner' }),
              slug: t.String({ examples: ['fsociety'], description: 'The slug of the team owner' }),
            },
            { description: 'The team that owns the deployment if any' },
          ),
        ),
        type: t.Literal('LAMBDAS'),
        url: t.String({
          examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'],
          description: 'A string with the unique URL of the deployment',
        }),
        userAliases: t.Optional(
          t.Array(t.String(), {
            examples: [['sub1.example.com', 'sub2.example.com']],
            description:
              'An array of domains that were provided by the user when creating the Deployment.',
          }),
        ),
        version: t.Literal(2, {
          examples: [2],
          description: 'The platform version that was used to create the deployment.',
        }),
      },
      { description: 'The deployment including only public information' },
    ),
  ]),
  deleteDeploymentParams: t.Object({
    idOrUrl: t.String({
      examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
      description: 'The ID of the deployment to be deleted',
    }),
  }),
  deleteDeploymentQuery: t.Object({
    url: t.Optional(
      t.String({
        examples: ['https://files-orcin-xi.vercel.app/'],
        description: 'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
      }),
    ),
    teamId: t.Optional(t.String()),
  }),
  deleteDeploymentResponse200: t.Object({
    state: t.Literal('DELETED', {
      description: 'A constant with the final state of the deployment.',
    }),
    uid: t.String({
      examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'],
      description: 'The removed deployment ID.',
    }),
  }),
} as const

export type V13Model = { [k in keyof typeof V13Model]: UnwrapSchema<(typeof V13Model)[k]> }
