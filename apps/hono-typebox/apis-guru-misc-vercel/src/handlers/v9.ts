import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v9Handler = new Hono()
  .get(
    '/v9/projects',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({ description: 'Query only projects updated after the given timestamp' }),
        ),
        gitForkProtection: Type.Optional(
          Type.Union([Type.Literal('1'), Type.Literal('0')], {
            description:
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            examples: ['1'],
          }),
        ),
        limit: Type.Optional(Type.String({ description: 'Limit the number of projects returned' })),
        search: Type.Optional(Type.String({ description: 'Search projects by the name field' })),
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
          Type.String({ description: 'Filter results by connected Edge Config ID' }),
        ),
        edgeConfigTokenId: Type.Optional(
          Type.String({ description: 'Filter results by connected Edge Config Token ID' }),
        ),
        connectConfigurationId: Type.Optional(
          Type.String({ description: 'Filter results by linked Connect configuration ID' }),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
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
          environmentVariables: Type.Optional(
            Type.Array(
              Type.Object({
                gitBranch: Type.Optional(
                  Type.String({
                    maxLength: 250,
                    description: 'The git branch of the environment variable',
                    examples: ['feature-1'],
                  }),
                ),
                key: Type.String({ description: 'Name of the ENV variable' }),
                target: Type.Union(
                  [
                    Type.Union([
                      Type.Literal(
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                      ),
                      Type.Literal(
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                      ),
                      Type.Literal(
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                      ),
                    ]),
                    Type.Array(
                      Type.Union([
                        Type.Literal(
                          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                        ),
                        Type.Literal(
                          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                        ),
                        Type.Literal(
                          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                        ),
                      ]),
                    ),
                  ],
                  {
                    description:
                      'Deployment Target or Targets in which the ENV variable will be used',
                  },
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('system'),
                      Type.Literal('secret'),
                      Type.Literal('encrypted'),
                      Type.Literal('plain'),
                    ],
                    { description: 'Type of the ENV variable' },
                  ),
                ),
                value: Type.String({ description: 'Value for the ENV variable' }),
              }),
              { description: 'Collection of ENV Variables the Project will use' },
            ),
          ),
          framework: Type.Optional(
            Type.Union(
              [
                Type.Null(),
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
          ),
          gitRepository: Type.Optional(
            Type.Object(
              {
                repo: Type.String({
                  description: 'The name of the git repository. For example: \\"vercel/next.js\\"',
                }),
                type: Type.Union(
                  [Type.Literal('github'), Type.Literal('gitlab'), Type.Literal('bitbucket')],
                  { description: 'The Git Provider of the repository' },
                ),
              },
              {
                description:
                  'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
              },
            ),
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
          name: Type.String({
            pattern: '^[a-z0-9]([a-z0-9]|-[a-z0-9])*$',
            maxLength: 100,
            description: 'The desired name for the project',
            examples: ['a-project-name'],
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
          publicSource: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Specifies whether the source code and logs of the deployments for this project should be public or not',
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
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.Union(
          [
            Type.String(),
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ],
          { description: 'The unique project identifier or the project name' },
        ),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          autoExposeSystemEnvs: Type.Optional(Type.Boolean()),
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
          directoryListing: Type.Optional(Type.Boolean()),
          enablePreviewFeedback: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Opt-in to Preview comments on the project level' }),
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
          gitForkProtection: Type.Optional(
            Type.Boolean({
              description:
                "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            }),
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
          name: Type.Optional(
            Type.String({
              pattern: '^[a-z0-9]([a-z0-9]|-[a-z0-9])*$',
              maxLength: 100,
              description: 'The desired name for the project',
              examples: ['a-project-name'],
            }),
          ),
          nodeVersion: Type.Optional(
            Type.Union([
              Type.Literal('18.x'),
              Type.Literal('16.x'),
              Type.Literal('14.x'),
              Type.Literal('12.x'),
              Type.Literal('10.x'),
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
          passwordProtection: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  deploymentType: Type.Union([Type.Literal('all'), Type.Literal('preview')], {
                    description:
                      'Specify if the password will apply to every Deployment Target or just Preview',
                  }),
                  password: Type.Optional(
                    Type.Union([
                      Type.String({
                        maxLength: 72,
                        description:
                          'The password that will be used to protect Project Deployments',
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Allows to protect project deployments with a password',
                },
              ),
              Type.Null(),
            ]),
          ),
          publicSource: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Specifies whether the source code and logs of the deployments for this project should be public or not',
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
              description: 'Indicates if there are source files outside of the root directory',
            }),
          ),
          ssoProtection: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  deploymentType: Type.Optional(
                    Type.Union([Type.Literal('all'), Type.Literal('preview')], {
                      description:
                        'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                      default: 'preview',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
                },
              ),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.Union(
          [
            Type.String(),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ],
          { description: 'The unique project identifier or the project name' },
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        production: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], {
            description: 'Filters only production domains when set to `true`.',
            default: 'false',
          }),
        ),
        gitBranch: Type.Optional(
          Type.String({ description: 'Filters domains based on specific branch.' }),
        ),
        redirects: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], {
            description:
              'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
            default: 'true',
          }),
        ),
        redirect: Type.Optional(
          Type.String({
            description: 'Filters domains based on their redirect target.',
            examples: ['example.com'],
          }),
        ),
        verified: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], {
            description: 'Filters domains based on their verification status.',
          }),
        ),
        limit: Type.Optional(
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
        order: Type.Optional(
          Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
            description: 'Domains sort order by createdAt',
            default: 'DESC',
          }),
        ),
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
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
        name: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        domain: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        domain: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/domains/:domain',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({ description: 'The unique project identifier or the project name' }),
        domain: Type.String({
          description: 'The project domain name',
          examples: ['www.example.com'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains/:domain/verify',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
        }),
        domain: Type.String({
          description: 'The domain name you want to verify',
          examples: ['example.com'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/env',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        gitBranch: Type.Optional(
          Type.String({
            maxLength: 250,
            description:
              'If defined, the git branch of the environment variable to filter the results',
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
        teamId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/env/:id',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        id: Type.String({
          description: 'The unique environment variable identifier',
          examples: ['XMbOEya1gUUO1ir4'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/env/:id',
    tbValidator(
      'param',
      Type.Object({
        idOrName: Type.String({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
        id: Type.String({
          description: 'The unique environment variable identifier',
          examples: ['XMbOEya1gUUO1ir4'],
        }),
      }),
    ),
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object(
        {
          gitBranch: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 250,
                description: 'The git branch of the environment variable',
                examples: ['feature-1'],
              }),
              Type.Null(),
            ]),
          ),
          key: Type.Optional(
            Type.String({
              description: 'The name of the environment variable',
              examples: ['GITHUB_APP_ID'],
            }),
          ),
          target: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                ),
                Type.Literal(
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                ),
              ]),
              {
                description: 'The target environment of the environment variable',
                examples: [['preview']],
              },
            ),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('system'),
                Type.Literal('secret'),
                Type.Literal('encrypted'),
                Type.Literal('plain'),
                Type.Literal('sensitive'),
              ],
              { description: 'The type of environment variable', examples: ['plain'] },
            ),
          ),
          value: Type.Optional(
            Type.String({
              description: 'The value of the environment variable',
              examples: ['bkWIjbnxcvo78'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
