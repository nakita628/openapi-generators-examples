import { t, type UnwrapSchema } from 'elysia'

export const FunctionsModel = {
  functionsListQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  functionsCreateBody: t.Object({
    functionId: t.String({
      description:
        "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Function name. Max length: 128 chars.' }),
    runtime: t.UnionEnum(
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
      { description: 'Execution runtime.', default: undefined },
    ),
    execute: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      }),
    ),
    events: t.Optional(
      t.Array(t.String(), { description: 'Events list. Maximum of 100 events are allowed.' }),
    ),
    schedule: t.Optional(t.String({ description: 'Schedule CRON syntax.' })),
    timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Function maximum execution time in seconds.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
      }),
    ),
    logging: t.Optional(
      t.Boolean({
        description:
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
      }),
    ),
    entrypoint: t.Optional(
      t.String({
        description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
      }),
    ),
    commands: t.Optional(t.String({ description: 'Build Commands.' })),
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
      }),
    ),
    installationId: t.Optional(
      t.String({
        description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
      }),
    ),
    providerRepositoryId: t.Optional(
      t.String({ description: 'Repository ID of the repo linked to the function.' }),
    ),
    providerBranch: t.Optional(
      t.String({ description: 'Production branch for the repo linked to the function.' }),
    ),
    providerSilentMode: t.Optional(
      t.Boolean({
        description:
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
      }),
    ),
    providerRootDirectory: t.Optional(
      t.String({ description: 'Path to function code in the linked repo.' }),
    ),
    specification: t.Optional(
      t.String({ description: 'Runtime specification for the function and builds.' }),
    ),
  }),
  functionsGetParams: t.Object({ functionId: t.String() }),
  functionsUpdateParams: t.Object({ functionId: t.String() }),
  functionsUpdateBody: t.Object({
    name: t.String({ description: 'Function name. Max length: 128 chars.' }),
    runtime: t.Optional(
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
        { description: 'Execution runtime.', default: undefined },
      ),
    ),
    execute: t.Optional(
      t.Array(t.String(), {
        description:
          'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
      }),
    ),
    events: t.Optional(
      t.Array(t.String(), { description: 'Events list. Maximum of 100 events are allowed.' }),
    ),
    schedule: t.Optional(t.String({ description: 'Schedule CRON syntax.' })),
    timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum execution time in seconds.' }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
      }),
    ),
    logging: t.Optional(
      t.Boolean({
        description:
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
      }),
    ),
    entrypoint: t.Optional(
      t.String({
        description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
      }),
    ),
    commands: t.Optional(t.String({ description: 'Build Commands.' })),
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
      }),
    ),
    installationId: t.Optional(
      t.String({
        description: 'Appwrite Installation ID for VCS (Version Controle System) deployment.',
      }),
    ),
    providerRepositoryId: t.Optional(
      t.String({ description: 'Repository ID of the repo linked to the function' }),
    ),
    providerBranch: t.Optional(
      t.String({ description: 'Production branch for the repo linked to the function' }),
    ),
    providerSilentMode: t.Optional(
      t.Boolean({
        description:
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
      }),
    ),
    providerRootDirectory: t.Optional(
      t.String({ description: 'Path to function code in the linked repo.' }),
    ),
    specification: t.Optional(
      t.String({ description: 'Runtime specification for the function and builds.' }),
    ),
  }),
  functionsDeleteParams: t.Object({ functionId: t.String() }),
  functionsUpdateFunctionDeploymentParams: t.Object({ functionId: t.String() }),
  functionsUpdateFunctionDeploymentBody: t.Object({
    deploymentId: t.String({ description: 'Deployment ID.' }),
  }),
  functionsListDeploymentsParams: t.Object({ functionId: t.String() }),
  functionsListDeploymentsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  functionsCreateDeploymentParams: t.Object({ functionId: t.String() }),
  functionsCreateDeploymentBody: t.Form({
    entrypoint: t.Optional(t.String({ description: 'Entrypoint File.' })),
    commands: t.Optional(t.String({ description: 'Build Commands.' })),
    code: t.String({
      description:
        'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
    }),
    activate: t.BooleanString({
      description: 'Automatically activate the deployment when it is finished building.',
    }),
  }),
  functionsCreateDuplicateDeploymentParams: t.Object({ functionId: t.String() }),
  functionsCreateDuplicateDeploymentBody: t.Object({
    deploymentId: t.String({ description: 'Deployment ID.' }),
    buildId: t.Optional(t.String({ description: 'Build unique ID.' })),
  }),
  functionsCreateTemplateDeploymentParams: t.Object({ functionId: t.String() }),
  functionsCreateTemplateDeploymentBody: t.Object({
    repository: t.String({ description: 'Repository name of the template.' }),
    owner: t.String({ description: 'The name of the owner of the template.' }),
    rootDirectory: t.String({ description: 'Path to function code in the template repo.' }),
    version: t.String({
      description: 'Version (tag) for the repo linked to the function template.',
    }),
    activate: t.Optional(
      t.Boolean({
        description: 'Automatically activate the deployment when it is finished building.',
      }),
    ),
  }),
  functionsCreateVcsDeploymentParams: t.Object({ functionId: t.String() }),
  functionsCreateVcsDeploymentBody: t.Object({
    type: t.UnionEnum(['branch', 'commit'], {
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
  functionsGetDeploymentParams: t.Object({ functionId: t.String(), deploymentId: t.String() }),
  functionsDeleteDeploymentParams: t.Object({ functionId: t.String(), deploymentId: t.String() }),
  functionsGetDeploymentDownloadParams: t.Object({
    functionId: t.String(),
    deploymentId: t.String(),
  }),
  functionsGetDeploymentDownloadQuery: t.Object({
    type: t.Optional(t.UnionEnum(['source', 'output'], { default: 'source' })),
  }),
  functionsUpdateDeploymentStatusParams: t.Object({
    functionId: t.String(),
    deploymentId: t.String(),
  }),
  functionsListExecutionsParams: t.Object({ functionId: t.String() }),
  functionsListExecutionsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
  }),
  functionsCreateExecutionParams: t.Object({ functionId: t.String() }),
  functionsCreateExecutionBody: t.Object({
    body: t.Optional(
      t.String({ description: 'HTTP body of execution. Default value is empty string.' }),
    ),
    async: t.Optional(
      t.Boolean({ description: 'Execute code in the background. Default value is false.' }),
    ),
    path: t.Optional(
      t.String({
        description: 'HTTP path of execution. Path can include query params. Default value is /',
      }),
    ),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'], {
        description: 'HTTP method of execution. Default value is GET.',
        default: undefined,
      }),
    ),
    headers: t.Optional(t.String({ description: 'HTTP headers of execution. Defaults to empty.' })),
    scheduledAt: t.Optional(
      t.String({
        description:
          'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
      }),
    ),
  }),
  functionsGetExecutionParams: t.Object({ functionId: t.String(), executionId: t.String() }),
  functionsDeleteExecutionParams: t.Object({ functionId: t.String(), executionId: t.String() }),
  functionsListVariablesParams: t.Object({ functionId: t.String() }),
  functionsCreateVariableParams: t.Object({ functionId: t.String() }),
  functionsCreateVariableBody: t.Object({
    key: t.String({ description: 'Variable key. Max length: 255 chars.' }),
    value: t.String({ description: 'Variable value. Max length: 8192 chars.' }),
    secret: t.Optional(
      t.Boolean({
        description:
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
      }),
    ),
  }),
  functionsGetVariableParams: t.Object({ functionId: t.String(), variableId: t.String() }),
  functionsUpdateVariableParams: t.Object({ functionId: t.String(), variableId: t.String() }),
  functionsUpdateVariableBody: t.Object({
    key: t.String({ description: 'Variable key. Max length: 255 chars.' }),
    value: t.Optional(t.String({ description: 'Variable value. Max length: 8192 chars.' })),
    secret: t.Optional(
      t.Boolean({
        description:
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
      }),
    ),
  }),
  functionsDeleteVariableParams: t.Object({ functionId: t.String(), variableId: t.String() }),
} as const

export type FunctionsModel = {
  [k in keyof typeof FunctionsModel]: UnwrapSchema<(typeof FunctionsModel)[k]>
}
