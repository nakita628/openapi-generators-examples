import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v9Handler = new Hono()
  .get(
    '/v9/projects',
    sValidator(
      'query',
      type({
        'from?': type('string').describe('Query only projects updated after the given timestamp'),
        'gitForkProtection?': type("'1' | '0'").describe(
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        ),
        'limit?': type('string').describe('Limit the number of projects returned'),
        'search?': type('string').describe('Search projects by the name field'),
        'repo?': type('string').describe('Filter results by repo. Also used for project count'),
        'repoId?': type('string').describe('Filter results by Repository ID.'),
        'repoUrl?': type('string').describe('Filter results by Repository URL.'),
        'excludeRepos?': type('string').describe(
          'Filter results by excluding those projects that belong to a repo',
        ),
        'edgeConfigId?': type('string').describe('Filter results by connected Edge Config ID'),
        'edgeConfigTokenId?': type('string').describe(
          'Filter results by connected Edge Config Token ID',
        ),
        'connectConfigurationId?': type('string').describe(
          'Filter results by linked Connect configuration ID',
        ),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects',
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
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
        'environmentVariables?': type(
          type({
            'gitBranch?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
              )
              .describe('The git branch of the environment variable'),
            key: type('string').describe('Name of the ENV variable'),
            target: type(
              type.enumerated(
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
              ),
            )
              .or(
                type(
                  type.enumerated(
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ),
                ).array(),
              )
              .describe('Deployment Target or Targets in which the ENV variable will be used'),
            'type?': type("'system' | 'secret' | 'encrypted' | 'plain'").describe(
              'Type of the ENV variable',
            ),
            value: type('string').describe('Value for the ENV variable'),
          }),
        )
          .array()
          .describe('Collection of ENV Variables the Project will use'),
        'framework?': type
          .enumerated(
            null,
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
          )
          .describe(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        'gitRepository?': type({
          repo: type('string').describe(
            'The name of the git repository. For example: \\"vercel/next.js\\"',
          ),
          type: type("'github' | 'gitlab' | 'bitbucket'").describe(
            'The Git Provider of the repository',
          ),
        }).describe(
          'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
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
        name: type('string')
          .and(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The desired name for the project'),
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'publicSource?': type('boolean | null').describe(
          'Specifies whether the source code and logs of the deployments for this project should be public or not',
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
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      type({
        idOrName: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The unique project identifier or the project name'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'autoExposeSystemEnvs?': 'boolean',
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
        'directoryListing?': 'boolean',
        'enablePreviewFeedback?': type('boolean | null').describe(
          'Opt-in to Preview comments on the project level',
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
        'gitForkProtection?': type('boolean').describe(
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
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
        'name?': type('string')
          .and(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The desired name for the project'),
        'nodeVersion?': "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'passwordProtection?': type(
          type({
            deploymentType: type("'all' | 'preview'").describe(
              'Specify if the password will apply to every Deployment Target or just Preview',
            ),
            'password?': type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'),
              ),
            )
              .or('null')
              .describe('The password that will be used to protect Project Deployments'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('Allows to protect project deployments with a password'),
        'publicSource?': type('boolean | null').describe(
          'Specifies whether the source code and logs of the deployments for this project should be public or not',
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
          'Indicates if there are source files outside of the root directory',
        ),
        'ssoProtection?': type(
          type({
            deploymentType: type("'all' | 'preview'").describe(
              'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
            ),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains',
    sValidator(
      'param',
      type({
        idOrName: type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The unique project identifier or the project name'),
      }),
    ),
    sValidator(
      'query',
      type({
        'production?': type("'true' | 'false'").describe(
          'Filters only production domains when set to `true`.',
        ),
        'gitBranch?': type('string').describe('Filters domains based on specific branch.'),
        'redirects?': type("'true' | 'false'").describe(
          'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
        ),
        'redirect?': type('string').describe('Filters domains based on their redirect target.'),
        'verified?': type("'true' | 'false'").describe(
          'Filters domains based on their verification status.',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Maximum number of domains to list from a request (max 100).'),
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created after this JavaScript timestamp.'),
        'until?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Get domains created before this JavaScript timestamp.'),
        'order?': type("'ASC' | 'DESC'").describe('Domains sort order by createdAt'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('Git branch to link the project domain'),
        name: type('string').describe('The project domain name'),
        'redirect?': type('string | null').describe('Target destination domain for redirect'),
        'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
          'Status code for domain redirect',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/domains/:domain',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The project domain name'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('Git branch to link the project domain'),
        'redirect?': type('string | null').describe('Target destination domain for redirect'),
        'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
          'Status code for domain redirect',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v9/projects/:idOrName/domains/:domain/verify',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        domain: type('string').describe('The domain name you want to verify'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v9/projects/:idOrName/env',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
      }),
    ),
    sValidator(
      'query',
      type({
        'gitBranch?': type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('If defined, the git branch of the environment variable to filter the results'),
        'decrypt?': type("'true' | 'false'").describe(
          'If true, the environment variable value will be decrypted',
        ),
        'source?': type('string').describe('The source that is calling the endpoint.'),
        'teamId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v9/projects/:idOrName/env/:id',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        id: type('string').describe('The unique environment variable identifier'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v9/projects/:idOrName/env/:id',
    sValidator(
      'param',
      type({
        idOrName: type('string').describe('The unique project identifier or the project name'),
        id: type('string').describe('The unique environment variable identifier'),
      }),
    ),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator(
      'json',
      type({
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('The git branch of the environment variable'),
        'key?': type('string').describe('The name of the environment variable'),
        'target?': type(
          type.enumerated(
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
          ),
        )
          .array()
          .describe('The target environment of the environment variable'),
        'type?': type("'system' | 'secret' | 'encrypted' | 'plain' | 'sensitive'").describe(
          'The type of environment variable',
        ),
        'value?': type('string').describe('The value of the environment variable'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
