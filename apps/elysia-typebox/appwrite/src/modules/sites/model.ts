import { t, type UnwrapSchema } from 'elysia'

export const SitesModel = {
  sitesListQuery: t.Object({
    queries: t.Optional(t.String({ default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  sitesCreateBody: t.Object({
    siteId: t.String({
      description:
        "Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Site name. Max length: 128 chars.' }),
    framework: t.UnionEnum(
      [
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
      ],
      { description: 'Sites framework.', default: undefined },
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
      }),
    ),
    logging: t.Optional(
      t.Boolean({
        description:
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      }),
    ),
    timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum request time in seconds.' }),
    ),
    installCommand: t.Optional(t.String({ description: 'Install Command.' })),
    buildCommand: t.Optional(t.String({ description: 'Build Command.' })),
    outputDirectory: t.Optional(t.String({ description: 'Output Directory for site.' })),
    buildRuntime: t.UnionEnum(
      [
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
      ],
      { description: 'Runtime to use during build step.', default: undefined },
    ),
    adapter: t.Optional(
      t.UnionEnum(['static', 'ssr'], {
        description:
          'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
        default: undefined,
      }),
    ),
    installationId: t.Optional(
      t.String({
        description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
      }),
    ),
    fallbackFile: t.Optional(
      t.String({ description: 'Fallback file for single page application sites.' }),
    ),
    providerRepositoryId: t.Optional(
      t.String({ description: 'Repository ID of the repo linked to the site.' }),
    ),
    providerBranch: t.Optional(
      t.String({ description: 'Production branch for the repo linked to the site.' }),
    ),
    providerSilentMode: t.Optional(
      t.Boolean({
        description:
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
      }),
    ),
    providerRootDirectory: t.Optional(
      t.String({ description: 'Path to site code in the linked repo.' }),
    ),
    specification: t.Optional(
      t.String({ description: 'Framework specification for the site and builds.' }),
    ),
  }),
  sitesGetParams: t.Object({ siteId: t.String() }),
  sitesUpdateParams: t.Object({ siteId: t.String() }),
  sitesUpdateBody: t.Object({
    name: t.String({ description: 'Site name. Max length: 128 chars.' }),
    framework: t.UnionEnum(
      [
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
      ],
      { description: 'Sites framework.', default: undefined },
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.",
      }),
    ),
    logging: t.Optional(
      t.Boolean({
        description:
          'When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.',
      }),
    ),
    timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum request time in seconds.' }),
    ),
    installCommand: t.Optional(t.String({ description: 'Install Command.' })),
    buildCommand: t.Optional(t.String({ description: 'Build Command.' })),
    outputDirectory: t.Optional(t.String({ description: 'Output Directory for site.' })),
    buildRuntime: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Runtime to use during build step.', default: undefined },
      ),
    ),
    adapter: t.Optional(
      t.UnionEnum(['static', 'ssr'], {
        description:
          'Framework adapter defining rendering strategy. Allowed values are: static, ssr',
        default: undefined,
      }),
    ),
    fallbackFile: t.Optional(
      t.String({ description: 'Fallback file for single page application sites.' }),
    ),
    installationId: t.Optional(
      t.String({
        description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
      }),
    ),
    providerRepositoryId: t.Optional(
      t.String({ description: 'Repository ID of the repo linked to the site.' }),
    ),
    providerBranch: t.Optional(
      t.String({ description: 'Production branch for the repo linked to the site.' }),
    ),
    providerSilentMode: t.Optional(
      t.Boolean({
        description:
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.',
      }),
    ),
    providerRootDirectory: t.Optional(
      t.String({ description: 'Path to site code in the linked repo.' }),
    ),
    specification: t.Optional(
      t.String({ description: 'Framework specification for the site and builds.' }),
    ),
  }),
  sitesDeleteParams: t.Object({ siteId: t.String() }),
  sitesUpdateSiteDeploymentParams: t.Object({ siteId: t.String() }),
  sitesUpdateSiteDeploymentBody: t.Object({
    deploymentId: t.String({ description: 'Deployment ID.' }),
  }),
  sitesListDeploymentsParams: t.Object({ siteId: t.String() }),
  sitesListDeploymentsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  sitesCreateDeploymentParams: t.Object({ siteId: t.String() }),
  sitesCreateDeploymentBody: t.Form({
    installCommand: t.Optional(t.String({ description: 'Install Commands.' })),
    buildCommand: t.Optional(t.String({ description: 'Build Commands.' })),
    outputDirectory: t.Optional(t.String({ description: 'Output Directory.' })),
    code: t.String({
      description:
        'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
    }),
    activate: t.BooleanString({
      description: 'Automatically activate the deployment when it is finished building.',
    }),
  }),
  sitesCreateDuplicateDeploymentParams: t.Object({ siteId: t.String() }),
  sitesCreateDuplicateDeploymentBody: t.Object({
    deploymentId: t.String({ description: 'Deployment ID.' }),
  }),
  sitesCreateTemplateDeploymentParams: t.Object({ siteId: t.String() }),
  sitesCreateTemplateDeploymentBody: t.Object({
    repository: t.String({ description: 'Repository name of the template.' }),
    owner: t.String({ description: 'The name of the owner of the template.' }),
    rootDirectory: t.String({ description: 'Path to site code in the template repo.' }),
    version: t.String({ description: 'Version (tag) for the repo linked to the site template.' }),
    activate: t.Optional(
      t.Boolean({
        description: 'Automatically activate the deployment when it is finished building.',
      }),
    ),
  }),
  sitesCreateVcsDeploymentParams: t.Object({ siteId: t.String() }),
  sitesCreateVcsDeploymentBody: t.Object({
    type: t.UnionEnum(['branch', 'commit', 'tag'], {
      description: 'Type of reference passed. Allowed values are: branch, commit',
      default: undefined,
    }),
    reference: t.String({
      description:
        'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
    }),
    activate: t.Optional(
      t.Boolean({
        description: 'Automatically activate the deployment when it is finished building.',
      }),
    ),
  }),
  sitesGetDeploymentParams: t.Object({ siteId: t.String(), deploymentId: t.String() }),
  sitesDeleteDeploymentParams: t.Object({ siteId: t.String(), deploymentId: t.String() }),
  sitesGetDeploymentDownloadParams: t.Object({ siteId: t.String(), deploymentId: t.String() }),
  sitesGetDeploymentDownloadQuery: t.Object({
    type: t.Optional(t.UnionEnum(['source', 'output'], { default: 'source' })),
  }),
  sitesUpdateDeploymentStatusParams: t.Object({ siteId: t.String(), deploymentId: t.String() }),
  sitesListLogsParams: t.Object({ siteId: t.String() }),
  sitesListLogsQuery: t.Object({ queries: t.Optional(t.String({ default: [] })) }),
  sitesGetLogParams: t.Object({ siteId: t.String(), logId: t.String() }),
  sitesDeleteLogParams: t.Object({ siteId: t.String(), logId: t.String() }),
  sitesListVariablesParams: t.Object({ siteId: t.String() }),
  sitesCreateVariableParams: t.Object({ siteId: t.String() }),
  sitesCreateVariableBody: t.Object({
    key: t.String({ description: 'Variable key. Max length: 255 chars.' }),
    value: t.String({ description: 'Variable value. Max length: 8192 chars.' }),
    secret: t.Optional(
      t.Boolean({
        description:
          'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
      }),
    ),
  }),
  sitesGetVariableParams: t.Object({ siteId: t.String(), variableId: t.String() }),
  sitesUpdateVariableParams: t.Object({ siteId: t.String(), variableId: t.String() }),
  sitesUpdateVariableBody: t.Object({
    key: t.String({ description: 'Variable key. Max length: 255 chars.' }),
    value: t.Optional(t.String({ description: 'Variable value. Max length: 8192 chars.' })),
    secret: t.Optional(
      t.Boolean({
        description:
          'Secret variables can be updated or deleted, but only sites can read them during build and runtime.',
      }),
    ),
  }),
  sitesDeleteVariableParams: t.Object({ siteId: t.String(), variableId: t.String() }),
} as const

export type SitesModel = { [k in keyof typeof SitesModel]: UnwrapSchema<(typeof SitesModel)[k]> }
