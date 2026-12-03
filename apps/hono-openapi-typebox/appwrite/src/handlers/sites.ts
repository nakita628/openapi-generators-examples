import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SiteListSchema,
  FrameworkListSchema,
  DeploymentListSchema,
  ExecutionListSchema,
  VariableListSchema,
  SpecificationListSchema,
  SiteSchema,
  DeploymentSchema,
  ExecutionSchema,
  VariableSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const sitesHandler = new Hono()
  .get(
    '/sites',
    describeRoute({
      summary: 'List sites',
      operationId: 'sitesList',
      tags: ['sites'],
      description:
        "Get a list of all the project's sites. You can use the query params to filter your results.",
      responses: {
        '200': {
          description: 'Sites List',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteListSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          queries: Type.Optional(Type.String()),
          search: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites',
    describeRoute({
      summary: 'Create site',
      operationId: 'sitesCreate',
      tags: ['sites'],
      description: 'Create a new site.',
      responses: {
        '201': {
          description: 'Site',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
          outputDirectory: Type.Optional(
            Type.String({ description: 'Output Directory for site.' }),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/frameworks',
    describeRoute({
      summary: 'List frameworks',
      operationId: 'sitesListFrameworks',
      tags: ['sites'],
      description:
        'Get a list of all frameworks that are currently available on the server instance.',
      responses: {
        '200': {
          description: 'Frameworks List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FrameworkListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/specifications',
    describeRoute({
      summary: 'List specifications',
      operationId: 'sitesListSpecifications',
      tags: ['sites'],
      description: 'List allowed site specifications for this instance.',
      responses: {
        '200': {
          description: 'Specifications List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SpecificationListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId',
    describeRoute({
      summary: 'Get site',
      operationId: 'sitesGet',
      tags: ['sites'],
      description: 'Get a site by its unique ID.',
      responses: {
        '200': {
          description: 'Site',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:siteId',
    describeRoute({
      summary: 'Update site',
      operationId: 'sitesUpdate',
      tags: ['sites'],
      description: 'Update site by its unique ID.',
      responses: {
        '200': {
          description: 'Site',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
          outputDirectory: Type.Optional(
            Type.String({ description: 'Output Directory for site.' }),
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId',
    describeRoute({
      summary: 'Delete site',
      operationId: 'sitesDelete',
      tags: ['sites'],
      description: 'Delete a site by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:siteId/deployment',
    describeRoute({
      summary: "Update site's deployment",
      operationId: 'sitesUpdateSiteDeployment',
      tags: ['sites'],
      description:
        'Update the site active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your site.',
      responses: {
        '200': {
          description: 'Site',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ deploymentId: Type.String({ description: 'Deployment ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments',
    describeRoute({
      summary: 'List deployments',
      operationId: 'sitesListDeployments',
      tags: ['sites'],
      description:
        "Get a list of all the site's code deployments. You can use the query params to filter your results.",
      responses: {
        '200': {
          description: 'Deployments List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          queries: Type.Optional(Type.Array(Type.String(), { default: [] })),
          search: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments',
    describeRoute({
      summary: 'Create deployment',
      operationId: 'sitesCreateDeployment',
      tags: ['sites'],
      description:
        "Create a new site code deployment. Use this endpoint to upload a new version of your site code. To activate your newly uploaded code, you'll need to update the function's deployment to use your new deployment ID.",
      responses: {
        '202': {
          description: 'Deployment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/duplicate',
    describeRoute({
      summary: 'Create duplicate deployment',
      operationId: 'sitesCreateDuplicateDeployment',
      tags: ['sites'],
      description:
        "Create a new build for an existing site deployment. This endpoint allows you to rebuild a deployment with the updated site configuration, including its commands and output directory if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.",
      responses: {
        '202': {
          description: 'Deployment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ deploymentId: Type.String({ description: 'Deployment ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/template',
    describeRoute({
      summary: 'Create template deployment',
      operationId: 'sitesCreateTemplateDeployment',
      tags: ['sites'],
      description:
        'Create a deployment based on a template.\n\nUse this endpoint with combination of [listTemplates](https://appwrite.io/docs/server/sites#listTemplates) to find the template details.',
      responses: {
        '202': {
          description: 'Deployment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/deployments/vcs',
    describeRoute({
      summary: 'Create VCS deployment',
      operationId: 'sitesCreateVcsDeployment',
      tags: ['sites'],
      description:
        'Create a deployment when a site is connected to VCS.\n\nThis endpoint lets you create deployment from a branch, commit, or a tag.',
      responses: {
        '202': {
          description: 'Deployment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId',
    describeRoute({
      summary: 'Get deployment',
      operationId: 'sitesGetDeployment',
      tags: ['sites'],
      description: 'Get a site deployment by its unique ID.',
      responses: {
        '200': {
          description: 'Deployment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), deploymentId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/deployments/:deploymentId',
    describeRoute({
      summary: 'Delete deployment',
      operationId: 'sitesDeleteDeployment',
      tags: ['sites'],
      description: 'Delete a site deployment by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), deploymentId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/deployments/:deploymentId/download',
    describeRoute({
      summary: 'Get deployment download',
      operationId: 'sitesGetDeploymentDownload',
      tags: ['sites'],
      description:
        "Get a site deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      responses: { '200': { description: 'File' } },
      security: [{ Project: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), deploymentId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('source'), Type.Literal('output')], { default: 'source' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sites/:siteId/deployments/:deploymentId/status',
    describeRoute({
      summary: 'Update deployment status',
      operationId: 'sitesUpdateDeploymentStatus',
      tags: ['sites'],
      description:
        "Cancel an ongoing site deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.",
      responses: {
        '200': {
          description: 'Deployment',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), deploymentId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/logs',
    describeRoute({
      summary: 'List logs',
      operationId: 'sitesListLogs',
      tags: ['sites'],
      description:
        'Get a list of all site logs. You can use the query params to filter your results.',
      responses: {
        '200': {
          description: 'Executions List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExecutionListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ queries: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/logs/:logId',
    describeRoute({
      summary: 'Get log',
      operationId: 'sitesGetLog',
      tags: ['sites'],
      description: 'Get a site request log by its unique ID.',
      responses: {
        '200': {
          description: 'Execution',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExecutionSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), logId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/logs/:logId',
    describeRoute({
      summary: 'Delete log',
      operationId: 'sitesDeleteLog',
      tags: ['sites'],
      description: 'Delete a site log by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), logId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/variables',
    describeRoute({
      summary: 'List variables',
      operationId: 'sitesListVariables',
      tags: ['sites'],
      description: 'Get a list of all variables of a specific site.',
      responses: {
        '200': {
          description: 'Variables List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VariableListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sites/:siteId/variables',
    describeRoute({
      summary: 'Create variable',
      operationId: 'sitesCreateVariable',
      tags: ['sites'],
      description:
        'Create a new site variable. These variables can be accessed during build and runtime (server-side rendering) as environment variables.',
      responses: {
        '201': {
          description: 'Variable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ siteId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteId/variables/:variableId',
    describeRoute({
      summary: 'Get variable',
      operationId: 'sitesGetVariable',
      tags: ['sites'],
      description: 'Get a variable by its unique ID.',
      responses: {
        '200': {
          description: 'Variable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), variableId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sites/:siteId/variables/:variableId',
    describeRoute({
      summary: 'Update variable',
      operationId: 'sitesUpdateVariable',
      tags: ['sites'],
      description: 'Update variable by its unique ID.',
      responses: {
        '200': {
          description: 'Variable',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), variableId: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sites/:siteId/variables/:variableId',
    describeRoute({
      summary: 'Delete variable',
      operationId: 'sitesDeleteVariable',
      tags: ['sites'],
      description: 'Delete a variable by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ siteId: Type.String(), variableId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
