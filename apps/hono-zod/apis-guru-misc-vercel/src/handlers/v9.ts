import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v9Handler = new Hono()
  .get(
    '/v9/projects',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .meta({ description: 'Query only projects updated after the given timestamp' })
          .exactOptional(),
        gitForkProtection: z
          .enum(['1', '0'])
          .meta({
            description:
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            examples: ['1'],
          })
          .exactOptional(),
        limit: z
          .string()
          .meta({ description: 'Limit the number of projects returned' })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'Search projects by the name field' })
          .exactOptional(),
        repo: z
          .string()
          .meta({ description: 'Filter results by repo. Also used for project count' })
          .exactOptional(),
        repoId: z
          .string()
          .meta({ description: 'Filter results by Repository ID.' })
          .exactOptional(),
        repoUrl: z
          .string()
          .meta({
            description: 'Filter results by Repository URL.',
            examples: ['https://github.com/vercel/next.js'],
          })
          .exactOptional(),
        excludeRepos: z
          .string()
          .meta({ description: 'Filter results by excluding those projects that belong to a repo' })
          .exactOptional(),
        edgeConfigId: z
          .string()
          .meta({ description: 'Filter results by connected Edge Config ID' })
          .exactOptional(),
        edgeConfigTokenId: z
          .string()
          .meta({ description: 'Filter results by connected Edge Config Token ID' })
          .exactOptional(),
        connectConfigurationId: z
          .string()
          .meta({ description: 'Filter results by linked Connect configuration ID' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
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
        environmentVariables: z
          .array(
            z.object({
              gitBranch: z
                .string()
                .max(250)
                .meta({
                  description: 'The git branch of the environment variable',
                  examples: ['feature-1'],
                })
                .exactOptional(),
              key: z.string().meta({ description: 'Name of the ENV variable' }),
              target: z
                .xor([
                  z.enum([
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ]),
                  z.array(
                    z.enum([
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                    ]),
                  ),
                ])
                .meta({
                  description:
                    'Deployment Target or Targets in which the ENV variable will be used',
                }),
              type: z
                .enum(['system', 'secret', 'encrypted', 'plain'])
                .meta({ description: 'Type of the ENV variable' })
                .exactOptional(),
              value: z.string().meta({ description: 'Value for the ENV variable' }),
            }),
          )
          .meta({ description: 'Collection of ENV Variables the Project will use' })
          .exactOptional(),
        framework: z
          .union([
            z.literal(null),
            z.literal('blitzjs'),
            z.literal('nextjs'),
            z.literal('gatsby'),
            z.literal('remix'),
            z.literal('astro'),
            z.literal('hexo'),
            z.literal('eleventy'),
            z.literal('docusaurus-2'),
            z.literal('docusaurus'),
            z.literal('preact'),
            z.literal('solidstart'),
            z.literal('dojo'),
            z.literal('ember'),
            z.literal('vue'),
            z.literal('scully'),
            z.literal('ionic-angular'),
            z.literal('angular'),
            z.literal('polymer'),
            z.literal('svelte'),
            z.literal('sveltekit'),
            z.literal('sveltekit-1'),
            z.literal('ionic-react'),
            z.literal('create-react-app'),
            z.literal('gridsome'),
            z.literal('umijs'),
            z.literal('sapper'),
            z.literal('saber'),
            z.literal('stencil'),
            z.literal('nuxtjs'),
            z.literal('redwoodjs'),
            z.literal('hugo'),
            z.literal('jekyll'),
            z.literal('brunch'),
            z.literal('middleman'),
            z.literal('zola'),
            z.literal('hydrogen'),
            z.literal('vite'),
            z.literal('vitepress'),
            z.literal('vuepress'),
            z.literal('parcel'),
            z.literal('sanity'),
          ])
          .meta({
            description:
              'The framework that is being used for this project. When `null` is used no framework is selected',
          })
          .exactOptional(),
        gitRepository: z
          .object({
            repo: z
              .string()
              .meta({
                description: 'The name of the git repository. For example: \\"vercel/next.js\\"',
              }),
            type: z
              .enum(['github', 'gitlab', 'bitbucket'])
              .meta({ description: 'The Git Provider of the repository' }),
          })
          .meta({
            description:
              'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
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
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .max(100)
          .meta({ description: 'The desired name for the project', examples: ['a-project-name'] }),
        outputDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        publicSource: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .union([z.string(), z.stringbool()])
          .meta({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        autoExposeSystemEnvs: z.boolean().exactOptional(),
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
        directoryListing: z.boolean().exactOptional(),
        enablePreviewFeedback: z
          .boolean()
          .nullable()
          .meta({ description: 'Opt-in to Preview comments on the project level' })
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
        gitForkProtection: z
          .boolean()
          .meta({
            description:
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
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
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .max(100)
          .meta({ description: 'The desired name for the project', examples: ['a-project-name'] })
          .exactOptional(),
        nodeVersion: z.enum(['18.x', '16.x', '14.x', '12.x', '10.x']).exactOptional(),
        outputDirectory: z
          .string()
          .max(256)
          .nullable()
          .meta({
            description:
              'The output directory of the project. When `null` is used this value will be automatically detected',
          })
          .exactOptional(),
        passwordProtection: z
          .strictObject({
            deploymentType: z
              .enum(['all', 'preview'])
              .meta({
                description:
                  'Specify if the password will apply to every Deployment Target or just Preview',
              }),
            password: z
              .string()
              .max(72)
              .nullable()
              .meta({
                description: 'The password that will be used to protect Project Deployments',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Allows to protect project deployments with a password' })
          .exactOptional(),
        publicSource: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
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
            description: 'Indicates if there are source files outside of the root directory',
          })
          .exactOptional(),
        ssoProtection: z
          .strictObject({
            deploymentType: z
              .enum(['all', 'preview'])
              .default('preview')
              .meta({
                description:
                  'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
              }),
          })
          .nullable()
          .meta({
            description:
              'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .union([
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ])
          .meta({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        production: z
          .enum(['true', 'false'])
          .default('false')
          .meta({ description: 'Filters only production domains when set to `true`.' })
          .exactOptional(),
        gitBranch: z
          .string()
          .meta({ description: 'Filters domains based on specific branch.' })
          .exactOptional(),
        redirects: z
          .enum(['true', 'false'])
          .default('true')
          .meta({
            description:
              'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
          })
          .exactOptional(),
        redirect: z
          .string()
          .meta({
            description: 'Filters domains based on their redirect target.',
            examples: ['example.com'],
          })
          .exactOptional(),
        verified: z
          .enum(['true', 'false'])
          .meta({ description: 'Filters domains based on their verification status.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Maximum number of domains to list from a request (max 100).',
            examples: [20],
          })
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created after this JavaScript timestamp.',
            examples: [1609499532000],
          })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Get domains created before this JavaScript timestamp.',
            examples: [1612264332000],
          })
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .default('DESC')
          .meta({ description: 'Domains sort order by createdAt' })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({ description: 'Git branch to link the project domain', examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
        redirect: z
          .string()
          .nullable()
          .meta({ description: 'Target destination domain for redirect', examples: ['foobar.com'] })
          .exactOptional(),
        redirectStatusCode: z
          .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
          .nullable()
          .meta({ description: 'Status code for domain redirect', examples: [307] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({ description: 'The unique project identifier or the project name' }),
        domain: z
          .string()
          .meta({ description: 'The project domain name', examples: ['www.example.com'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({ description: 'Git branch to link the project domain', examples: [null] })
          .exactOptional(),
        redirect: z
          .string()
          .nullable()
          .meta({ description: 'Target destination domain for redirect', examples: ['foobar.com'] })
          .exactOptional(),
        redirectStatusCode: z
          .union([z.literal(301), z.literal(302), z.literal(307), z.literal(308)])
          .nullable()
          .meta({ description: 'Status code for domain redirect', examples: [307] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains/:domain/verify',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
          }),
        domain: z
          .string()
          .meta({ description: 'The domain name you want to verify', examples: ['example.com'] }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/env',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        gitBranch: z
          .string()
          .max(250)
          .meta({
            description:
              'If defined, the git branch of the environment variable to filter the results',
            examples: ['feature-1'],
          })
          .exactOptional(),
        decrypt: z
          .enum(['true', 'false'])
          .meta({
            description: 'If true, the environment variable value will be decrypted',
            examples: ['true'],
            deprecated: true,
          })
          .exactOptional(),
        source: z
          .string()
          .meta({
            description: 'The source that is calling the endpoint.',
            examples: ['vercel-cli:pull'],
          })
          .exactOptional(),
        teamId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/env/:id',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique environment variable identifier',
            examples: ['XMbOEya1gUUO1ir4'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/env/:id',
    sValidator(
      'param',
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique environment variable identifier',
            examples: ['XMbOEya1gUUO1ir4'],
          }),
      }),
    ),
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    sValidator(
      'json',
      z.strictObject({
        gitBranch: z
          .string()
          .max(250)
          .nullable()
          .meta({
            description: 'The git branch of the environment variable',
            examples: ['feature-1'],
          })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description: 'The name of the environment variable',
            examples: ['GITHUB_APP_ID'],
          })
          .exactOptional(),
        target: z
          .array(
            z.enum([
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ]),
          )
          .meta({
            description: 'The target environment of the environment variable',
            examples: [['preview']],
          })
          .exactOptional(),
        type: z
          .enum(['system', 'secret', 'encrypted', 'plain', 'sensitive'])
          .meta({ description: 'The type of environment variable', examples: ['plain'] })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'The value of the environment variable',
            examples: ['bkWIjbnxcvo78'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
