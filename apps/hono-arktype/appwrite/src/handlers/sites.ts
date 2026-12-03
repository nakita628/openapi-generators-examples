import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    sValidator('query', type({ 'queries?': 'string', 'search?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    sValidator(
      'json',
      type({
        siteId: type('string').describe(
          "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Site name. Max length: 128 chars.'),
        framework: type(
          "'analog' | 'angular' | 'nextjs' | 'react' | 'nuxt' | 'vue' | 'sveltekit' | 'astro' | 'remix' | 'lynx' | 'flutter' | 'react-native' | 'vite' | 'other'",
        ).describe('Sites framework.'),
        'enabled?': type('boolean').describe(
          "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
        ),
        'logging?': type('boolean').describe(
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
        ),
        'timeout?': type('number.integer').describe('Maximum request time in seconds.'),
        'installCommand?': type('string').describe('Install Command.'),
        'buildCommand?': type('string').describe('Build Command.'),
        'outputDirectory?': type('string').describe('Output Directory for site.'),
        buildRuntime: type
          .enumerated(
            'node-14.5',
            'node-16.0',
            'node-18.0',
            'node-19.0',
            'node-20.0',
            'node-21.0',
            'node-22',
            'php-8.0',
            'php-8.1',
            'php-8.2',
            'php-8.3',
            'ruby-3.0',
            'ruby-3.1',
            'ruby-3.2',
            'ruby-3.3',
            'python-3.8',
            'python-3.9',
            'python-3.10',
            'python-3.11',
            'python-3.12',
            'python-ml-3.11',
            'python-ml-3.12',
            'deno-1.21',
            'deno-1.24',
            'deno-1.35',
            'deno-1.40',
            'deno-1.46',
            'deno-2.0',
            'dart-2.15',
            'dart-2.16',
            'dart-2.17',
            'dart-2.18',
            'dart-2.19',
            'dart-3.0',
            'dart-3.1',
            'dart-3.3',
            'dart-3.5',
            'dart-3.8',
            'dotnet-6.0',
            'dotnet-7.0',
            'dotnet-8.0',
            'java-8.0',
            'java-11.0',
            'java-17.0',
            'java-18.0',
            'java-21.0',
            'java-22',
            'swift-5.5',
            'swift-5.8',
            'swift-5.9',
            'swift-5.10',
            'kotlin-1.6',
            'kotlin-1.8',
            'kotlin-1.9',
            'kotlin-2.0',
            'cpp-17',
            'cpp-20',
            'bun-1.0',
            'bun-1.1',
            'go-1.23',
            'static-1',
            'flutter-3.24',
            'flutter-3.27',
            'flutter-3.29',
            'flutter-3.32',
          )
          .describe('Runtime to use during build step.'),
        'adapter?': type("'static' | 'ssr'").describe(
          'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
        ),
        'installationId?': type('string').describe(
          'Appwrite Installation ID for VCS (Version Control System) deployment.',
        ),
        'fallbackFile?': type('string').describe(
          'Fallback file for single page application sites.',
        ),
        'providerRepositoryId?': type('string').describe(
          'Repository ID of the repo linked to the site.',
        ),
        'providerBranch?': type('string').describe(
          'Production branch for the repo linked to the site.',
        ),
        'providerSilentMode?': type('boolean').describe(
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
        ),
        'providerRootDirectory?': type('string').describe('Path to site code in the linked repo.'),
        'specification?': type('string').describe(
          'Framework specification for the site and builds.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/frameworks', (c) => { throw new Error('Not implemented') })
  .get('/sites/specifications', (c) => { throw new Error('Not implemented') })
  .get('/sites/:siteId', sValidator('param', type({ siteId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:siteId',
    sValidator('param', type({ siteId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Site name. Max length: 128 chars.'),
        framework: type(
          "'analog' | 'angular' | 'nextjs' | 'react' | 'nuxt' | 'vue' | 'sveltekit' | 'astro' | 'remix' | 'lynx' | 'flutter' | 'react-native' | 'vite' | 'other'",
        ).describe('Sites framework.'),
        'enabled?': type('boolean').describe(
          "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
        ),
        'logging?': type('boolean').describe(
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
        ),
        'timeout?': type('number.integer').describe('Maximum request time in seconds.'),
        'installCommand?': type('string').describe('Install Command.'),
        'buildCommand?': type('string').describe('Build Command.'),
        'outputDirectory?': type('string').describe('Output Directory for site.'),
        'buildRuntime?': type
          .enumerated(
            'node-14.5',
            'node-16.0',
            'node-18.0',
            'node-19.0',
            'node-20.0',
            'node-21.0',
            'node-22',
            'php-8.0',
            'php-8.1',
            'php-8.2',
            'php-8.3',
            'ruby-3.0',
            'ruby-3.1',
            'ruby-3.2',
            'ruby-3.3',
            'python-3.8',
            'python-3.9',
            'python-3.10',
            'python-3.11',
            'python-3.12',
            'python-ml-3.11',
            'python-ml-3.12',
            'deno-1.21',
            'deno-1.24',
            'deno-1.35',
            'deno-1.40',
            'deno-1.46',
            'deno-2.0',
            'dart-2.15',
            'dart-2.16',
            'dart-2.17',
            'dart-2.18',
            'dart-2.19',
            'dart-3.0',
            'dart-3.1',
            'dart-3.3',
            'dart-3.5',
            'dart-3.8',
            'dotnet-6.0',
            'dotnet-7.0',
            'dotnet-8.0',
            'java-8.0',
            'java-11.0',
            'java-17.0',
            'java-18.0',
            'java-21.0',
            'java-22',
            'swift-5.5',
            'swift-5.8',
            'swift-5.9',
            'swift-5.10',
            'kotlin-1.6',
            'kotlin-1.8',
            'kotlin-1.9',
            'kotlin-2.0',
            'cpp-17',
            'cpp-20',
            'bun-1.0',
            'bun-1.1',
            'go-1.23',
            'static-1',
            'flutter-3.24',
            'flutter-3.27',
            'flutter-3.29',
            'flutter-3.32',
          )
          .describe('Runtime to use during build step.'),
        'adapter?': type("'static' | 'ssr'").describe(
          'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
        ),
        'fallbackFile?': type('string').describe(
          'Fallback file for single page application sites.',
        ),
        'installationId?': type('string').describe(
          'Appwrite Installation ID for VCS (Version Control System) deployment.',
        ),
        'providerRepositoryId?': type('string').describe(
          'Repository ID of the repo linked to the site.',
        ),
        'providerBranch?': type('string').describe(
          'Production branch for the repo linked to the site.',
        ),
        'providerSilentMode?': type('boolean').describe(
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
        ),
        'providerRootDirectory?': type('string').describe('Path to site code in the linked repo.'),
        'specification?': type('string').describe(
          'Framework specification for the site and builds.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sites/:siteId', sValidator('param', type({ siteId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:siteId/deployment',
    sValidator('param', type({ siteId: 'string' })),
    sValidator('json', type({ deploymentId: type('string').describe('Deployment ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments',
    sValidator('param', type({ siteId: 'string' })),
    sValidator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments',
    sValidator('param', type({ siteId: 'string' })),
    sValidator(
      'form',
      type({
        'installCommand?': type('string').describe('Install Commands.'),
        'buildCommand?': type('string').describe('Build Commands.'),
        'outputDirectory?': type('string').describe('Output Directory.'),
        code: type('string').describe(
          'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
        ),
        activate: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Automatically activate the deployment when it is finished building.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/duplicate',
    sValidator('param', type({ siteId: 'string' })),
    sValidator('json', type({ deploymentId: type('string').describe('Deployment ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/template',
    sValidator('param', type({ siteId: 'string' })),
    sValidator(
      'json',
      type({
        repository: type('string').describe('Repository name of the template.'),
        owner: type('string').describe('The name of the owner of the template.'),
        rootDirectory: type('string').describe('Path to site code in the template repo.'),
        version: type('string').describe('Version (tag) for the repo linked to the site template.'),
        'activate?': type('boolean').describe(
          'Automatically activate the deployment when it is finished building.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/vcs',
    sValidator('param', type({ siteId: 'string' })),
    sValidator(
      'json',
      type({
        type: type("'branch' | 'commit' | 'tag'").describe(
          'Type of reference passed. Allowed values are: branch, commit',
        ),
        reference: type('string').describe(
          'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
        ),
        'activate?': type('boolean').describe(
          'Automatically activate the deployment when it is finished building.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId',
    sValidator('param', type({ siteId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/deployments/:deploymentId',
    sValidator('param', type({ siteId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId/download',
    sValidator('param', type({ siteId: 'string', deploymentId: 'string' })),
    sValidator('query', type({ 'type?': "'source' | 'output'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:siteId/deployments/:deploymentId/status',
    sValidator('param', type({ siteId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/logs',
    sValidator('param', type({ siteId: 'string' })),
    sValidator('query', type({ 'queries?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/logs/:logId',
    sValidator('param', type({ siteId: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/logs/:logId',
    sValidator('param', type({ siteId: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:siteId/variables', sValidator('param', type({ siteId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:siteId/variables',
    sValidator('param', type({ siteId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Variable key. Max length: 255 chars.'),
        value: type('string').describe('Variable value. Max length: 8192 chars.'),
        'secret?': type('boolean').describe(
          'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/variables/:variableId',
    sValidator('param', type({ siteId: 'string', variableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:siteId/variables/:variableId',
    sValidator('param', type({ siteId: 'string', variableId: 'string' })),
    sValidator(
      'json',
      type({
        key: type('string').describe('Variable key. Max length: 255 chars.'),
        'value?': type('string').describe('Variable value. Max length: 8192 chars.'),
        'secret?': type('boolean').describe(
          'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/variables/:variableId',
    sValidator('param', type({ siteId: 'string', variableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
