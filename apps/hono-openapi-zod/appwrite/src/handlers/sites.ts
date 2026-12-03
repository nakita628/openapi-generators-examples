import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(SiteListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      z.object({
        queries: z.string().exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(SiteSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      z.object({
        siteId: z
          .string()
          .meta({
            description:
              "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Site name. Max length: 128 chars.' }),
        framework: z
          .enum([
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
          ])
          .meta({ description: 'Sites framework.' }),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
          })
          .exactOptional(),
        logging: z
          .boolean()
          .meta({
            description:
              'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
          })
          .exactOptional(),
        timeout: z.int().meta({ description: 'Maximum request time in seconds.' }).exactOptional(),
        installCommand: z.string().meta({ description: 'Install Command.' }).exactOptional(),
        buildCommand: z.string().meta({ description: 'Build Command.' }).exactOptional(),
        outputDirectory: z
          .string()
          .meta({ description: 'Output Directory for site.' })
          .exactOptional(),
        buildRuntime: z
          .enum([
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
          ])
          .meta({ description: 'Runtime to use during build step.' }),
        adapter: z
          .enum(['static', 'ssr'])
          .meta({
            description:
              'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
          })
          .exactOptional(),
        installationId: z
          .string()
          .meta({
            description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
          })
          .exactOptional(),
        fallbackFile: z
          .string()
          .meta({ description: 'Fallback file for single page application sites.' })
          .exactOptional(),
        providerRepositoryId: z
          .string()
          .meta({ description: 'Repository ID of the repo linked to the site.' })
          .exactOptional(),
        providerBranch: z
          .string()
          .meta({ description: 'Production branch for the repo linked to the site.' })
          .exactOptional(),
        providerSilentMode: z
          .boolean()
          .meta({
            description:
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
          })
          .exactOptional(),
        providerRootDirectory: z
          .string()
          .meta({ description: 'Path to site code in the linked repo.' })
          .exactOptional(),
        specification: z
          .string()
          .meta({ description: 'Framework specification for the site and builds.' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FrameworkListSchema) } },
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
          content: { 'application/json': { schema: resolver(SpecificationListSchema) } },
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
          content: { 'application/json': { schema: resolver(SiteSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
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
          content: { 'application/json': { schema: resolver(SiteSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'Site name. Max length: 128 chars.' }),
        framework: z
          .enum([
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
          ])
          .meta({ description: 'Sites framework.' }),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
          })
          .exactOptional(),
        logging: z
          .boolean()
          .meta({
            description:
              'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
          })
          .exactOptional(),
        timeout: z.int().meta({ description: 'Maximum request time in seconds.' }).exactOptional(),
        installCommand: z.string().meta({ description: 'Install Command.' }).exactOptional(),
        buildCommand: z.string().meta({ description: 'Build Command.' }).exactOptional(),
        outputDirectory: z
          .string()
          .meta({ description: 'Output Directory for site.' })
          .exactOptional(),
        buildRuntime: z
          .enum([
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
          ])
          .meta({ description: 'Runtime to use during build step.' })
          .exactOptional(),
        adapter: z
          .enum(['static', 'ssr'])
          .meta({
            description:
              'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
          })
          .exactOptional(),
        fallbackFile: z
          .string()
          .meta({ description: 'Fallback file for single page application sites.' })
          .exactOptional(),
        installationId: z
          .string()
          .meta({
            description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
          })
          .exactOptional(),
        providerRepositoryId: z
          .string()
          .meta({ description: 'Repository ID of the repo linked to the site.' })
          .exactOptional(),
        providerBranch: z
          .string()
          .meta({ description: 'Production branch for the repo linked to the site.' })
          .exactOptional(),
        providerSilentMode: z
          .boolean()
          .meta({
            description:
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
          })
          .exactOptional(),
        providerRootDirectory: z
          .string()
          .meta({ description: 'Path to site code in the linked repo.' })
          .exactOptional(),
        specification: z
          .string()
          .meta({ description: 'Framework specification for the site and builds.' })
          .exactOptional(),
      }),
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
    validator('param', z.object({ siteId: z.string() })),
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
          content: { 'application/json': { schema: resolver(SiteSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator(
      'json',
      z.object({ deploymentId: z.string().meta({ description: 'Deployment ID.' }) }),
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
          content: { 'application/json': { schema: resolver(DeploymentListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator(
      'query',
      z.object({
        queries: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator(
      'form',
      z.object({
        installCommand: z.string().meta({ description: 'Install Commands.' }).exactOptional(),
        buildCommand: z.string().meta({ description: 'Build Commands.' }).exactOptional(),
        outputDirectory: z.string().meta({ description: 'Output Directory.' }).exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
          }),
        activate: z
          .stringbool()
          .meta({
            description: 'Automatically activate the deployment when it is finished building.',
          }),
      }),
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
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator(
      'json',
      z.object({ deploymentId: z.string().meta({ description: 'Deployment ID.' }) }),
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
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator(
      'json',
      z.object({
        repository: z.string().meta({ description: 'Repository name of the template.' }),
        owner: z.string().meta({ description: 'The name of the owner of the template.' }),
        rootDirectory: z.string().meta({ description: 'Path to site code in the template repo.' }),
        version: z
          .string()
          .meta({ description: 'Version (tag) for the repo linked to the site template.' }),
        activate: z
          .boolean()
          .meta({
            description: 'Automatically activate the deployment when it is finished building.',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator(
      'json',
      z.object({
        type: z
          .enum(['branch', 'commit', 'tag'])
          .meta({ description: 'Type of reference passed. Allowed values are: branch, commit' }),
        reference: z
          .string()
          .meta({
            description:
              'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
          }),
        activate: z
          .boolean()
          .meta({
            description: 'Automatically activate the deployment when it is finished building.',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string(), deploymentId: z.string() })),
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
    validator('param', z.object({ siteId: z.string(), deploymentId: z.string() })),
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
    validator('param', z.object({ siteId: z.string(), deploymentId: z.string() })),
    validator(
      'query',
      z.object({ type: z.enum(['source', 'output']).default('source').exactOptional() }),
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
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string(), deploymentId: z.string() })),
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
          content: { 'application/json': { schema: resolver(ExecutionListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator('query', z.object({ queries: z.string().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ExecutionSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string(), logId: z.string() })),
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
    validator('param', z.object({ siteId: z.string(), logId: z.string() })),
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
          content: { 'application/json': { schema: resolver(VariableListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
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
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string() })),
    validator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Variable key. Max length: 255 chars.' }),
        value: z.string().meta({ description: 'Variable value. Max length: 8192 chars.' }),
        secret: z
          .boolean()
          .meta({
            description:
              'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string(), variableId: z.string() })),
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
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', z.object({ siteId: z.string(), variableId: z.string() })),
    validator(
      'json',
      z.object({
        key: z.string().meta({ description: 'Variable key. Max length: 255 chars.' }),
        value: z
          .string()
          .meta({ description: 'Variable value. Max length: 8192 chars.' })
          .exactOptional(),
        secret: z
          .boolean()
          .meta({
            description:
              'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ siteId: z.string(), variableId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
