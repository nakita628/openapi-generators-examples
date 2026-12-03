import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeploymentListSchema,
  DeploymentSchema,
  ExecutionListSchema,
  ExecutionSchema,
  FunctionListSchema,
  FunctionSchema,
  RuntimeListSchema,
  SpecificationListSchema,
  VariableListSchema,
  VariableSchema,
} from '../components'

const t = initTRPC.create()

export const functionsRouter = t.router({
  getFunctions: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(FunctionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctions: t.procedure
    .input(
      type({
        functionId: type('string').describe(
          "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        name: type('string').describe('Function name. Max length: 128 chars.'),
        runtime: type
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
          .describe('Execution runtime.'),
        'execute?': type('string[]').describe(
          'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
        'events?': type('string[]').describe('Events list. Maximum of 100 events are allowed.'),
        'schedule?': type('string').describe('Schedule CRON syntax.'),
        'timeout?': type('number.integer').describe('Function maximum execution time in seconds.'),
        'enabled?': type('boolean').describe(
          "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
        ),
        'logging?': type('boolean').describe(
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
        ),
        'entrypoint?': type('string').describe(
          'Entrypoint File. This path is relative to the "providerRootDirectory".',
        ),
        'commands?': type('string').describe('Build Commands.'),
        'scopes?': type('string[]').describe(
          'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
        ),
        'installationId?': type('string').describe(
          'Appwrite Installation ID for VCS (Version Control System) deployment.',
        ),
        'providerRepositoryId?': type('string').describe(
          'Repository ID of the repo linked to the function.',
        ),
        'providerBranch?': type('string').describe(
          'Production branch for the repo linked to the function.',
        ),
        'providerSilentMode?': type('boolean').describe(
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
        ),
        'providerRootDirectory?': type('string').describe(
          'Path to function code in the linked repo.',
        ),
        'specification?': type('string').describe(
          'Runtime specification for the function and builds.',
        ),
      }),
    )
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsRuntimes: t.procedure.output(RuntimeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFunctionsSpecifications: t.procedure.output(SpecificationListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFunctionsFunctionId: t.procedure
    .input(type({ functionId: 'string' }))
    .output(FunctionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFunctionsFunctionId: t.procedure
    .input(
      type({
        functionId: 'string',
        name: type('string').describe('Function name. Max length: 128 chars.'),
        'runtime?': type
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
          .describe('Execution runtime.'),
        'execute?': type('string[]').describe(
          'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
        ),
        'events?': type('string[]').describe('Events list. Maximum of 100 events are allowed.'),
        'schedule?': type('string').describe('Schedule CRON syntax.'),
        'timeout?': type('number.integer').describe('Maximum execution time in seconds.'),
        'enabled?': type('boolean').describe(
          "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
        ),
        'logging?': type('boolean').describe(
          'When disabled, executions will exclude logs and errors, and will be slightly faster.',
        ),
        'entrypoint?': type('string').describe(
          'Entrypoint File. This path is relative to the "providerRootDirectory".',
        ),
        'commands?': type('string').describe('Build Commands.'),
        'scopes?': type('string[]').describe(
          'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
        ),
        'installationId?': type('string').describe(
          'Appwrite Installation ID for VCS (Version Controle System) deployment.',
        ),
        'providerRepositoryId?': type('string').describe(
          'Repository ID of the repo linked to the function',
        ),
        'providerBranch?': type('string').describe(
          'Production branch for the repo linked to the function',
        ),
        'providerSilentMode?': type('boolean').describe(
          'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
        ),
        'providerRootDirectory?': type('string').describe(
          'Path to function code in the linked repo.',
        ),
        'specification?': type('string').describe(
          'Runtime specification for the function and builds.',
        ),
      }),
    )
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsFunctionId: t.procedure.input(type({ functionId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFunctionsFunctionIdDeployment: t.procedure
    .input(type({ functionId: 'string', deploymentId: type('string').describe('Deployment ID.') }))
    .output(FunctionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdDeployments: t.procedure
    .input(type({ functionId: 'string', 'queries?': 'string[]', 'search?': 'string' }))
    .output(DeploymentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdDeployments: t.procedure
    .input(type({ functionId: 'string' }))
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdDeploymentsDuplicate: t.procedure
    .input(
      type({
        functionId: 'string',
        deploymentId: type('string').describe('Deployment ID.'),
        'buildId?': type('string').describe('Build unique ID.'),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdDeploymentsTemplate: t.procedure
    .input(
      type({
        functionId: 'string',
        repository: type('string').describe('Repository name of the template.'),
        owner: type('string').describe('The name of the owner of the template.'),
        rootDirectory: type('string').describe('Path to function code in the template repo.'),
        version: type('string').describe(
          'Version (tag) for the repo linked to the function template.',
        ),
        'activate?': type('boolean').describe(
          'Automatically activate the deployment when it is finished building.',
        ),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdDeploymentsVcs: t.procedure
    .input(
      type({
        functionId: 'string',
        type: type("'branch' | 'commit'").describe(
          'Type of reference passed. Allowed values are: branch, commit',
        ),
        reference: type('string').describe(
          'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
        ),
        'activate?': type('boolean').describe(
          'Automatically activate the deployment when it is finished building.',
        ),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdDeploymentsDeploymentId: t.procedure
    .input(type({ functionId: 'string', deploymentId: 'string' }))
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsFunctionIdDeploymentsDeploymentId: t.procedure
    .input(type({ functionId: 'string', deploymentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdDeploymentsDeploymentIdDownload: t.procedure
    .input(type({ functionId: 'string', deploymentId: 'string', 'type?': "'source' | 'output'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFunctionsFunctionIdDeploymentsDeploymentIdStatus: t.procedure
    .input(type({ functionId: 'string', deploymentId: 'string' }))
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdExecutions: t.procedure
    .input(type({ functionId: 'string', 'queries?': 'string[]' }))
    .output(ExecutionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdExecutions: t.procedure
    .input(
      type({
        functionId: 'string',
        'body?': type('string').describe('HTTP body of execution. Default value is empty string.'),
        'async?': type('boolean').describe(
          'Execute code in the background. Default value is false.',
        ),
        'path?': type('string').describe(
          'HTTP path of execution. Path can include query params. Default value is /',
        ),
        'method?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'OPTIONS'").describe(
          'HTTP method of execution. Default value is GET.',
        ),
        'headers?': type('string').describe('HTTP headers of execution. Defaults to empty.'),
        'scheduledAt?': type('string').describe(
          'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdExecutionsExecutionId: t.procedure
    .input(type({ functionId: 'string', executionId: 'string' }))
    .output(ExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsFunctionIdExecutionsExecutionId: t.procedure
    .input(type({ functionId: 'string', executionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdVariables: t.procedure
    .input(type({ functionId: 'string' }))
    .output(VariableListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionsFunctionIdVariables: t.procedure
    .input(
      type({
        functionId: 'string',
        key: type('string').describe('Variable key. Max length: 255 chars.'),
        value: type('string').describe('Variable value. Max length: 8192 chars.'),
        'secret?': type('boolean').describe(
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
        ),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFunctionsFunctionIdVariablesVariableId: t.procedure
    .input(type({ functionId: 'string', variableId: 'string' }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFunctionsFunctionIdVariablesVariableId: t.procedure
    .input(
      type({
        functionId: 'string',
        variableId: 'string',
        key: type('string').describe('Variable key. Max length: 255 chars.'),
        'value?': type('string').describe('Variable value. Max length: 8192 chars.'),
        'secret?': type('boolean').describe(
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
        ),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFunctionsFunctionIdVariablesVariableId: t.procedure
    .input(type({ functionId: 'string', variableId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
