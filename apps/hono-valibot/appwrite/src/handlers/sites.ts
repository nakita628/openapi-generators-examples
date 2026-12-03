import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    sValidator(
      'query',
      v.object({ queries: v.optional(v.string()), search: v.optional(v.string(), '') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    sValidator(
      'json',
      v.object({
        siteId: v.pipe(
          v.string(),
          v.description(
            "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Site name. Max length: 128 chars.')),
        framework: v.pipe(
          v.picklist([
            'analog',
            'angular',
            'nextjs',
            'react',
            'nuxt',
            'vue',
            'sveltekit',
            'astro',
            'remix',
            'lynx',
            'flutter',
            'react-native',
            'vite',
            'other',
          ]),
          v.description('Sites framework.'),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum request time in seconds.'),
          ),
        ),
        installCommand: v.optional(v.pipe(v.string(), v.description('Install Command.'))),
        buildCommand: v.optional(v.pipe(v.string(), v.description('Build Command.'))),
        outputDirectory: v.optional(
          v.pipe(v.string(), v.description('Output Directory for site.')),
        ),
        buildRuntime: v.pipe(
          v.picklist([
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
          ]),
          v.description('Runtime to use during build step.'),
        ),
        adapter: v.optional(
          v.pipe(
            v.picklist(['static', 'ssr']),
            v.description(
              'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
            ),
          ),
        ),
        installationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
          ),
        ),
        fallbackFile: v.optional(
          v.pipe(v.string(), v.description('Fallback file for single page application sites.')),
        ),
        providerRepositoryId: v.optional(
          v.pipe(v.string(), v.description('Repository ID of the repo linked to the site.')),
        ),
        providerBranch: v.optional(
          v.pipe(v.string(), v.description('Production branch for the repo linked to the site.')),
        ),
        providerSilentMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
            ),
          ),
        ),
        providerRootDirectory: v.optional(
          v.pipe(v.string(), v.description('Path to site code in the linked repo.')),
        ),
        specification: v.optional(
          v.pipe(v.string(), v.description('Framework specification for the site and builds.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/frameworks', (c) => { throw new Error('Not implemented') })
  .get('/sites/specifications', (c) => { throw new Error('Not implemented') })
  .get('/sites/:siteId', sValidator('param', v.object({ siteId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:siteId',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Site name. Max length: 128 chars.')),
        framework: v.pipe(
          v.picklist([
            'analog',
            'angular',
            'nextjs',
            'react',
            'nuxt',
            'vue',
            'sveltekit',
            'astro',
            'remix',
            'lynx',
            'flutter',
            'react-native',
            'vite',
            'other',
          ]),
          v.description('Sites framework.'),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum request time in seconds.'),
          ),
        ),
        installCommand: v.optional(v.pipe(v.string(), v.description('Install Command.'))),
        buildCommand: v.optional(v.pipe(v.string(), v.description('Build Command.'))),
        outputDirectory: v.optional(
          v.pipe(v.string(), v.description('Output Directory for site.')),
        ),
        buildRuntime: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Runtime to use during build step.'),
          ),
        ),
        adapter: v.optional(
          v.pipe(
            v.picklist(['static', 'ssr']),
            v.description(
              'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
            ),
          ),
        ),
        fallbackFile: v.optional(
          v.pipe(v.string(), v.description('Fallback file for single page application sites.')),
        ),
        installationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
          ),
        ),
        providerRepositoryId: v.optional(
          v.pipe(v.string(), v.description('Repository ID of the repo linked to the site.')),
        ),
        providerBranch: v.optional(
          v.pipe(v.string(), v.description('Production branch for the repo linked to the site.')),
        ),
        providerSilentMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
            ),
          ),
        ),
        providerRootDirectory: v.optional(
          v.pipe(v.string(), v.description('Path to site code in the linked repo.')),
        ),
        specification: v.optional(
          v.pipe(v.string(), v.description('Framework specification for the site and builds.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sites/:siteId', sValidator('param', v.object({ siteId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:siteId/deployment',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'json',
      v.object({ deploymentId: v.pipe(v.string(), v.description('Deployment ID.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'form',
      v.object({
        installCommand: v.optional(v.pipe(v.string(), v.description('Install Commands.'))),
        buildCommand: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
        outputDirectory: v.optional(v.pipe(v.string(), v.description('Output Directory.'))),
        code: v.pipe(
          v.string(),
          v.description(
            'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
          ),
        ),
        activate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Automatically activate the deployment when it is finished building.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/duplicate',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'json',
      v.object({ deploymentId: v.pipe(v.string(), v.description('Deployment ID.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/template',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'json',
      v.object({
        repository: v.pipe(v.string(), v.description('Repository name of the template.')),
        owner: v.pipe(v.string(), v.description('The name of the owner of the template.')),
        rootDirectory: v.pipe(v.string(), v.description('Path to site code in the template repo.')),
        version: v.pipe(
          v.string(),
          v.description('Version (tag) for the repo linked to the site template.'),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically activate the deployment when it is finished building.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/vcs',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'json',
      v.object({
        type: v.pipe(
          v.picklist(['branch', 'commit', 'tag']),
          v.description('Type of reference passed. Allowed values are: branch, commit'),
        ),
        reference: v.pipe(
          v.string(),
          v.description(
            'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
          ),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically activate the deployment when it is finished building.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId',
    sValidator('param', v.object({ siteId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/deployments/:deploymentId',
    sValidator('param', v.object({ siteId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId/download',
    sValidator('param', v.object({ siteId: v.string(), deploymentId: v.string() })),
    sValidator('query', v.object({ type: v.optional(v.picklist(['source', 'output']), 'source') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:siteId/deployments/:deploymentId/status',
    sValidator('param', v.object({ siteId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/logs',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator('query', v.partial(v.object({ queries: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/logs/:logId',
    sValidator('param', v.object({ siteId: v.string(), logId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/logs/:logId',
    sValidator('param', v.object({ siteId: v.string(), logId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/:siteId/variables', sValidator('param', v.object({ siteId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sites/:siteId/variables',
    sValidator('param', v.object({ siteId: v.string() })),
    sValidator(
      'json',
      v.object({
        key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
        value: v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
        secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/variables/:variableId',
    sValidator('param', v.object({ siteId: v.string(), variableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:siteId/variables/:variableId',
    sValidator('param', v.object({ siteId: v.string(), variableId: v.string() })),
    sValidator(
      'json',
      v.object({
        key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
        value: v.optional(
          v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
        ),
        secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/variables/:variableId',
    sValidator('param', v.object({ siteId: v.string(), variableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
