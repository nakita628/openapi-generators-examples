import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const sitesHandler = new Hono()
  .get(
    '/sites',
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.String()),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    tbValidator(
      'json',
      Type.Object({
        siteId: Type.String({
          description:
            "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        }),
        name: Type.String({ description: 'Site name. Max length: 128 chars.' }),
        framework: Type.Union(
          [
            Type.Literal('analog'),
            Type.Literal('angular'),
            Type.Literal('nextjs'),
            Type.Literal('react'),
            Type.Literal('nuxt'),
            Type.Literal('vue'),
            Type.Literal('sveltekit'),
            Type.Literal('astro'),
            Type.Literal('remix'),
            Type.Literal('lynx'),
            Type.Literal('flutter'),
            Type.Literal('react-native'),
            Type.Literal('vite'),
            Type.Literal('other'),
          ],
          { description: 'Sites framework.' },
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
          }),
        ),
        logging: Type.Optional(
          Type.Boolean({
            description:
              'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
          }),
        ),
        timeout: Type.Optional(Type.Integer({ description: 'Maximum request time in seconds.' })),
        installCommand: Type.Optional(Type.String({ description: 'Install Command.' })),
        buildCommand: Type.Optional(Type.String({ description: 'Build Command.' })),
        outputDirectory: Type.Optional(Type.String({ description: 'Output Directory for site.' })),
        buildRuntime: Type.Union(
          [
            Type.Literal('node-14.5'),
            Type.Literal('node-16.0'),
            Type.Literal('node-18.0'),
            Type.Literal('node-19.0'),
            Type.Literal('node-20.0'),
            Type.Literal('node-21.0'),
            Type.Literal('node-22'),
            Type.Literal('php-8.0'),
            Type.Literal('php-8.1'),
            Type.Literal('php-8.2'),
            Type.Literal('php-8.3'),
            Type.Literal('ruby-3.0'),
            Type.Literal('ruby-3.1'),
            Type.Literal('ruby-3.2'),
            Type.Literal('ruby-3.3'),
            Type.Literal('python-3.8'),
            Type.Literal('python-3.9'),
            Type.Literal('python-3.10'),
            Type.Literal('python-3.11'),
            Type.Literal('python-3.12'),
            Type.Literal('python-ml-3.11'),
            Type.Literal('python-ml-3.12'),
            Type.Literal('deno-1.21'),
            Type.Literal('deno-1.24'),
            Type.Literal('deno-1.35'),
            Type.Literal('deno-1.40'),
            Type.Literal('deno-1.46'),
            Type.Literal('deno-2.0'),
            Type.Literal('dart-2.15'),
            Type.Literal('dart-2.16'),
            Type.Literal('dart-2.17'),
            Type.Literal('dart-2.18'),
            Type.Literal('dart-2.19'),
            Type.Literal('dart-3.0'),
            Type.Literal('dart-3.1'),
            Type.Literal('dart-3.3'),
            Type.Literal('dart-3.5'),
            Type.Literal('dart-3.8'),
            Type.Literal('dotnet-6.0'),
            Type.Literal('dotnet-7.0'),
            Type.Literal('dotnet-8.0'),
            Type.Literal('java-8.0'),
            Type.Literal('java-11.0'),
            Type.Literal('java-17.0'),
            Type.Literal('java-18.0'),
            Type.Literal('java-21.0'),
            Type.Literal('java-22'),
            Type.Literal('swift-5.5'),
            Type.Literal('swift-5.8'),
            Type.Literal('swift-5.9'),
            Type.Literal('swift-5.10'),
            Type.Literal('kotlin-1.6'),
            Type.Literal('kotlin-1.8'),
            Type.Literal('kotlin-1.9'),
            Type.Literal('kotlin-2.0'),
            Type.Literal('cpp-17'),
            Type.Literal('cpp-20'),
            Type.Literal('bun-1.0'),
            Type.Literal('bun-1.1'),
            Type.Literal('go-1.23'),
            Type.Literal('static-1'),
            Type.Literal('flutter-3.24'),
            Type.Literal('flutter-3.27'),
            Type.Literal('flutter-3.29'),
            Type.Literal('flutter-3.32'),
          ],
          { description: 'Runtime to use during build step.' },
        ),
        adapter: Type.Optional(
          Type.Union([Type.Literal('static'), Type.Literal('ssr')], {
            description:
              'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
          }),
        ),
        installationId: Type.Optional(
          Type.String({
            description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
          }),
        ),
        fallbackFile: Type.Optional(
          Type.String({ description: 'Fallback file for single page application sites.' }),
        ),
        providerRepositoryId: Type.Optional(
          Type.String({ description: 'Repository ID of the repo linked to the site.' }),
        ),
        providerBranch: Type.Optional(
          Type.String({ description: 'Production branch for the repo linked to the site.' }),
        ),
        providerSilentMode: Type.Optional(
          Type.Boolean({
            description:
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
          }),
        ),
        providerRootDirectory: Type.Optional(
          Type.String({ description: 'Path to site code in the linked repo.' }),
        ),
        specification: Type.Optional(
          Type.String({ description: 'Framework specification for the site and builds.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sites/frameworks', (c) => { throw new Error('Not implemented') })
  .get('/sites/specifications', (c) => { throw new Error('Not implemented') })
  .get('/sites/:siteId', tbValidator('param', Type.Object({ siteId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sites/:siteId',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'Site name. Max length: 128 chars.' }),
        framework: Type.Union(
          [
            Type.Literal('analog'),
            Type.Literal('angular'),
            Type.Literal('nextjs'),
            Type.Literal('react'),
            Type.Literal('nuxt'),
            Type.Literal('vue'),
            Type.Literal('sveltekit'),
            Type.Literal('astro'),
            Type.Literal('remix'),
            Type.Literal('lynx'),
            Type.Literal('flutter'),
            Type.Literal('react-native'),
            Type.Literal('vite'),
            Type.Literal('other'),
          ],
          { description: 'Sites framework.' },
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
          }),
        ),
        logging: Type.Optional(
          Type.Boolean({
            description:
              'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
          }),
        ),
        timeout: Type.Optional(Type.Integer({ description: 'Maximum request time in seconds.' })),
        installCommand: Type.Optional(Type.String({ description: 'Install Command.' })),
        buildCommand: Type.Optional(Type.String({ description: 'Build Command.' })),
        outputDirectory: Type.Optional(Type.String({ description: 'Output Directory for site.' })),
        buildRuntime: Type.Optional(
          Type.Union(
            [
              Type.Literal('node-14.5'),
              Type.Literal('node-16.0'),
              Type.Literal('node-18.0'),
              Type.Literal('node-19.0'),
              Type.Literal('node-20.0'),
              Type.Literal('node-21.0'),
              Type.Literal('node-22'),
              Type.Literal('php-8.0'),
              Type.Literal('php-8.1'),
              Type.Literal('php-8.2'),
              Type.Literal('php-8.3'),
              Type.Literal('ruby-3.0'),
              Type.Literal('ruby-3.1'),
              Type.Literal('ruby-3.2'),
              Type.Literal('ruby-3.3'),
              Type.Literal('python-3.8'),
              Type.Literal('python-3.9'),
              Type.Literal('python-3.10'),
              Type.Literal('python-3.11'),
              Type.Literal('python-3.12'),
              Type.Literal('python-ml-3.11'),
              Type.Literal('python-ml-3.12'),
              Type.Literal('deno-1.21'),
              Type.Literal('deno-1.24'),
              Type.Literal('deno-1.35'),
              Type.Literal('deno-1.40'),
              Type.Literal('deno-1.46'),
              Type.Literal('deno-2.0'),
              Type.Literal('dart-2.15'),
              Type.Literal('dart-2.16'),
              Type.Literal('dart-2.17'),
              Type.Literal('dart-2.18'),
              Type.Literal('dart-2.19'),
              Type.Literal('dart-3.0'),
              Type.Literal('dart-3.1'),
              Type.Literal('dart-3.3'),
              Type.Literal('dart-3.5'),
              Type.Literal('dart-3.8'),
              Type.Literal('dotnet-6.0'),
              Type.Literal('dotnet-7.0'),
              Type.Literal('dotnet-8.0'),
              Type.Literal('java-8.0'),
              Type.Literal('java-11.0'),
              Type.Literal('java-17.0'),
              Type.Literal('java-18.0'),
              Type.Literal('java-21.0'),
              Type.Literal('java-22'),
              Type.Literal('swift-5.5'),
              Type.Literal('swift-5.8'),
              Type.Literal('swift-5.9'),
              Type.Literal('swift-5.10'),
              Type.Literal('kotlin-1.6'),
              Type.Literal('kotlin-1.8'),
              Type.Literal('kotlin-1.9'),
              Type.Literal('kotlin-2.0'),
              Type.Literal('cpp-17'),
              Type.Literal('cpp-20'),
              Type.Literal('bun-1.0'),
              Type.Literal('bun-1.1'),
              Type.Literal('go-1.23'),
              Type.Literal('static-1'),
              Type.Literal('flutter-3.24'),
              Type.Literal('flutter-3.27'),
              Type.Literal('flutter-3.29'),
              Type.Literal('flutter-3.32'),
            ],
            { description: 'Runtime to use during build step.' },
          ),
        ),
        adapter: Type.Optional(
          Type.Union([Type.Literal('static'), Type.Literal('ssr')], {
            description:
              'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
          }),
        ),
        fallbackFile: Type.Optional(
          Type.String({ description: 'Fallback file for single page application sites.' }),
        ),
        installationId: Type.Optional(
          Type.String({
            description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
          }),
        ),
        providerRepositoryId: Type.Optional(
          Type.String({ description: 'Repository ID of the repo linked to the site.' }),
        ),
        providerBranch: Type.Optional(
          Type.String({ description: 'Production branch for the repo linked to the site.' }),
        ),
        providerSilentMode: Type.Optional(
          Type.Boolean({
            description:
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
          }),
        ),
        providerRootDirectory: Type.Optional(
          Type.String({ description: 'Path to site code in the linked repo.' }),
        ),
        specification: Type.Optional(
          Type.String({ description: 'Framework specification for the site and builds.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sites/:siteId', tbValidator('param', Type.Object({ siteId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sites/:siteId/deployment',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ deploymentId: Type.String({ description: 'Deployment ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
        search: Type.Optional(Type.String({ default: '' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        installCommand: Type.Optional(Type.String({ description: 'Install Commands.' })),
        buildCommand: Type.Optional(Type.String({ description: 'Build Commands.' })),
        outputDirectory: Type.Optional(Type.String({ description: 'Output Directory.' })),
        code: Type.String({
          description:
            'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
        }),
        activate: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/duplicate',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ deploymentId: Type.String({ description: 'Deployment ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/template',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        repository: Type.String({ description: 'Repository name of the template.' }),
        owner: Type.String({ description: 'The name of the owner of the template.' }),
        rootDirectory: Type.String({ description: 'Path to site code in the template repo.' }),
        version: Type.String({
          description: 'Version (tag) for the repo linked to the site template.',
        }),
        activate: Type.Optional(
          Type.Boolean({
            description: 'Automatically activate the deployment when it is finished building.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/vcs',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        type: Type.Union([Type.Literal('branch'), Type.Literal('commit'), Type.Literal('tag')], {
          description: 'Type of reference passed. Allowed values are: branch, commit',
        }),
        reference: Type.String({
          description:
            'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
        }),
        activate: Type.Optional(
          Type.Boolean({
            description: 'Automatically activate the deployment when it is finished building.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId',
    tbValidator('param', Type.Object({ siteId: Type.String(), deploymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/deployments/:deploymentId',
    tbValidator('param', Type.Object({ siteId: Type.String(), deploymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId/download',
    tbValidator('param', Type.Object({ siteId: Type.String(), deploymentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('source'), Type.Literal('output')], { default: 'source' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:siteId/deployments/:deploymentId/status',
    tbValidator('param', Type.Object({ siteId: Type.String(), deploymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/logs',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator('query', Type.Object({ queries: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/logs/:logId',
    tbValidator('param', Type.Object({ siteId: Type.String(), logId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/logs/:logId',
    tbValidator('param', Type.Object({ siteId: Type.String(), logId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/variables',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/variables',
    tbValidator('param', Type.Object({ siteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Variable key. Max length: 255 chars.' }),
        value: Type.String({ description: 'Variable value. Max length: 8192 chars.' }),
        secret: Type.Optional(
          Type.Boolean({
            description:
              'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/variables/:variableId',
    tbValidator('param', Type.Object({ siteId: Type.String(), variableId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:siteId/variables/:variableId',
    tbValidator('param', Type.Object({ siteId: Type.String(), variableId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ description: 'Variable key. Max length: 255 chars.' }),
        value: Type.Optional(
          Type.String({ description: 'Variable value. Max length: 8192 chars.' }),
        ),
        secret: Type.Optional(
          Type.Boolean({
            description:
              'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/variables/:variableId',
    tbValidator('param', Type.Object({ siteId: Type.String(), variableId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
