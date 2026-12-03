import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v9Handler = new Hono()
  .get(
    '/v9/projects',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.description('Query only projects updated after the given timestamp'),
          ),
          gitForkProtection: v.pipe(
            v.picklist(['1', '0']),
            v.description(
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            ),
            v.metadata({ examples: ['1'] }),
          ),
          limit: v.pipe(v.string(), v.description('Limit the number of projects returned')),
          search: v.pipe(v.string(), v.description('Search projects by the name field')),
          repo: v.pipe(
            v.string(),
            v.description('Filter results by repo. Also used for project count'),
          ),
          repoId: v.pipe(v.string(), v.description('Filter results by Repository ID.')),
          repoUrl: v.pipe(
            v.string(),
            v.description('Filter results by Repository URL.'),
            v.metadata({ examples: ['https://github.com/vercel/next.js'] }),
          ),
          excludeRepos: v.pipe(
            v.string(),
            v.description('Filter results by excluding those projects that belong to a repo'),
          ),
          edgeConfigId: v.pipe(
            v.string(),
            v.description('Filter results by connected Edge Config ID'),
          ),
          edgeConfigTokenId: v.pipe(
            v.string(),
            v.description('Filter results by connected Edge Config Token ID'),
          ),
          connectConfigurationId: v.pipe(
            v.string(),
            v.description('Filter results by linked Connect configuration ID'),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.strictObject({
        buildCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The build command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        commandForIgnoringBuildStep: v.optional(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        ),
        devCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The dev command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        environmentVariables: v.optional(
          v.pipe(
            v.array(
              v.object({
                gitBranch: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(250)),
                    v.description('The git branch of the environment variable'),
                    v.metadata({ examples: ['feature-1'] }),
                  ),
                ),
                key: v.pipe(v.string(), v.description('Name of the ENV variable')),
                target: v.pipe(
                  v.union([
                    v.picklist([
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                      'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                    ]),
                    v.array(
                      v.picklist([
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                        'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                      ]),
                    ),
                  ]),
                  v.description(
                    'Deployment Target or Targets in which the ENV variable will be used',
                  ),
                ),
                type: v.optional(
                  v.pipe(
                    v.picklist(['system', 'secret', 'encrypted', 'plain']),
                    v.description('Type of the ENV variable'),
                  ),
                ),
                value: v.pipe(v.string(), v.description('Value for the ENV variable')),
              }),
            ),
            v.description('Collection of ENV Variables the Project will use'),
          ),
        ),
        framework: v.optional(
          v.pipe(
            v.union([
              v.null(),
              v.literal('blitzjs'),
              v.literal('nextjs'),
              v.literal('gatsby'),
              v.literal('remix'),
              v.literal('astro'),
              v.literal('hexo'),
              v.literal('eleventy'),
              v.literal('docusaurus-2'),
              v.literal('docusaurus'),
              v.literal('preact'),
              v.literal('solidstart'),
              v.literal('dojo'),
              v.literal('ember'),
              v.literal('vue'),
              v.literal('scully'),
              v.literal('ionic-angular'),
              v.literal('angular'),
              v.literal('polymer'),
              v.literal('svelte'),
              v.literal('sveltekit'),
              v.literal('sveltekit-1'),
              v.literal('ionic-react'),
              v.literal('create-react-app'),
              v.literal('gridsome'),
              v.literal('umijs'),
              v.literal('sapper'),
              v.literal('saber'),
              v.literal('stencil'),
              v.literal('nuxtjs'),
              v.literal('redwoodjs'),
              v.literal('hugo'),
              v.literal('jekyll'),
              v.literal('brunch'),
              v.literal('middleman'),
              v.literal('zola'),
              v.literal('hydrogen'),
              v.literal('vite'),
              v.literal('vitepress'),
              v.literal('vuepress'),
              v.literal('parcel'),
              v.literal('sanity'),
            ]),
            v.description(
              'The framework that is being used for this project. When `null` is used no framework is selected',
            ),
          ),
        ),
        gitRepository: v.optional(
          v.pipe(
            v.object({
              repo: v.pipe(
                v.string(),
                v.description('The name of the git repository. For example: \\"vercel/next.js\\"'),
              ),
              type: v.pipe(
                v.picklist(['github', 'gitlab', 'bitbucket']),
                v.description('The Git Provider of the repository'),
              ),
            }),
            v.description(
              'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
            ),
          ),
        ),
        installCommand: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/), v.maxCodePoints(100)),
          v.description('The desired name for the project'),
          v.metadata({ examples: ['a-project-name'] }),
        ),
        outputDirectory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The output directory of the project. When `null` is used this value will be automatically detected',
            ),
          ),
        ),
        publicSource: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
            ),
          ),
        ),
        rootDirectory: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
            ),
          ),
        ),
        serverlessFunctionRegion: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
            v.description('The region to deploy Serverless Functions in this project'),
          ),
        ),
        skipGitConnectDuringLink: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ]),
          v.description('The unique project identifier or the project name'),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          autoExposeSystemEnvs: v.boolean(),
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
          directoryListing: v.boolean(),
          enablePreviewFeedback: v.pipe(
            v.nullable(v.boolean()),
            v.description('Opt-in to Preview comments on the project level'),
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
          gitForkProtection: v.pipe(
            v.boolean(),
            v.description(
              "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
            ),
          ),
          installCommand: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The install command for this project. When `null` is used this value will be automatically detected',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/), v.maxCodePoints(100)),
            v.description('The desired name for the project'),
            v.metadata({ examples: ['a-project-name'] }),
          ),
          nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
          outputDirectory: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description(
              'The output directory of the project. When `null` is used this value will be automatically detected',
            ),
          ),
          passwordProtection: v.pipe(
            v.nullable(
              v.strictObject({
                deploymentType: v.pipe(
                  v.picklist(['all', 'preview']),
                  v.description(
                    'Specify if the password will apply to every Deployment Target or just Preview',
                  ),
                ),
                password: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.maxCodePoints(72))),
                    v.description('The password that will be used to protect Project Deployments'),
                  ),
                ),
              }),
            ),
            v.description('Allows to protect project deployments with a password'),
          ),
          publicSource: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Specifies whether the source code and logs of the deployments for this project should be public or not',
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
            v.description('Indicates if there are source files outside of the root directory'),
          ),
          ssoProtection: v.pipe(
            v.nullable(
              v.strictObject({
                deploymentType: v.pipe(
                  v.optional(v.picklist(['all', 'preview']), 'preview'),
                  v.description(
                    'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
                  ),
                ),
              }),
            ),
            v.description(
              'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.union([
            v.string(),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ]),
          v.description('The unique project identifier or the project name'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        production: v.pipe(
          v.optional(v.picklist(['true', 'false']), 'false'),
          v.description('Filters only production domains when set to `true`.'),
        ),
        gitBranch: v.optional(
          v.pipe(v.string(), v.description('Filters domains based on specific branch.')),
        ),
        redirects: v.pipe(
          v.optional(v.picklist(['true', 'false']), 'true'),
          v.description(
            'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
          ),
        ),
        redirect: v.optional(
          v.pipe(
            v.string(),
            v.description('Filters domains based on their redirect target.'),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.picklist(['true', 'false']),
            v.description('Filters domains based on their verification status.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Maximum number of domains to list from a request (max 100).'),
            v.metadata({ examples: [20] }),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get domains created after this JavaScript timestamp.'),
            v.metadata({ examples: [1609499532000] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Get domains created before this JavaScript timestamp.'),
            v.metadata({ examples: [1612264332000] }),
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
          v.description('Domains sort order by createdAt'),
        ),
        teamId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.object({
        gitBranch: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('Git branch to link the project domain'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The project domain name'),
          v.metadata({ examples: ['www.example.com'] }),
        ),
        redirect: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Target destination domain for redirect'),
            v.metadata({ examples: ['foobar.com'] }),
          ),
        ),
        redirectStatusCode: v.optional(
          v.pipe(
            v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
            v.description('Status code for domain redirect'),
            v.metadata({ examples: [307] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The project domain name'),
          v.metadata({ examples: ['www.example.com'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The project domain name'),
          v.metadata({ examples: ['www.example.com'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The project domain name'),
          v.metadata({ examples: ['www.example.com'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          gitBranch: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('Git branch to link the project domain'),
            v.metadata({ examples: [null] }),
          ),
          redirect: v.pipe(
            v.nullable(v.string()),
            v.description('Target destination domain for redirect'),
            v.metadata({ examples: ['foobar.com'] }),
          ),
          redirectStatusCode: v.pipe(
            v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
            v.description('Status code for domain redirect'),
            v.metadata({ examples: [307] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains/:domain/verify',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('The domain name you want to verify'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/env',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          gitBranch: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description(
              'If defined, the git branch of the environment variable to filter the results',
            ),
            v.metadata({ examples: ['feature-1'] }),
          ),
          decrypt: v.pipe(
            v.picklist(['true', 'false']),
            v.description('If true, the environment variable value will be decrypted'),
            v.metadata({ examples: ['true'], deprecated: true }),
          ),
          source: v.pipe(
            v.string(),
            v.description('The source that is calling the endpoint.'),
            v.metadata({ examples: ['vercel-cli:pull'] }),
          ),
          teamId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/env/:id',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique environment variable identifier'),
          v.metadata({ examples: ['XMbOEya1gUUO1ir4'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/env/:id',
    sValidator(
      'param',
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique environment variable identifier'),
          v.metadata({ examples: ['XMbOEya1gUUO1ir4'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          gitBranch: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('The git branch of the environment variable'),
            v.metadata({ examples: ['feature-1'] }),
          ),
          key: v.pipe(
            v.string(),
            v.description('The name of the environment variable'),
            v.metadata({ examples: ['GITHUB_APP_ID'] }),
          ),
          target: v.pipe(
            v.array(
              v.picklist([
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
              ]),
            ),
            v.description('The target environment of the environment variable'),
            v.metadata({ examples: [['preview']] }),
          ),
          type: v.pipe(
            v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
            v.description('The type of environment variable'),
            v.metadata({ examples: ['plain'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the environment variable'),
            v.metadata({ examples: ['bkWIjbnxcvo78'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
