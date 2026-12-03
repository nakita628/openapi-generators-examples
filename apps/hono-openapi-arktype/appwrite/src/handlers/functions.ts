import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  FunctionListSchema,
  RuntimeListSchema,
  DeploymentListSchema,
  ExecutionListSchema,
  VariableListSchema,
  SpecificationListSchema,
  FunctionSchema,
  DeploymentSchema,
  ExecutionSchema,
  VariableSchema,
} from '../components'

export const functionsHandler = new Hono()
  .get(
    '/functions',
    describeRoute({
      summary: 'List functions',
      operationId: 'functionsList',
      tags: ['functions'],
      description:
        "Get a list of all the project's functions. You can use the query params to filter your results.",
      responses: {
        '200': {
          description: 'Functions List',
          content: { 'application/json': { schema: resolver(FunctionListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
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
    '/functions',
    describeRoute({
      summary: 'Create function',
      operationId: 'functionsCreate',
      tags: ['functions'],
      description:
        'Create a new function. You can pass a list of [permissions](https://appwrite.io/docs/permissions) to allow different project users or team with access to execute the function using the client API.',
      responses: {
        '201': {
          description: 'Function',
          content: { 'application/json': { schema: resolver(FunctionSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/runtimes',
    describeRoute({
      summary: 'List runtimes',
      operationId: 'functionsListRuntimes',
      tags: ['functions'],
      description: 'Get a list of all runtimes that are currently active on your instance.',
      responses: {
        '200': {
          description: 'Runtimes List',
          content: { 'application/json': { schema: resolver(RuntimeListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/specifications',
    describeRoute({
      summary: 'List specifications',
      operationId: 'functionsListSpecifications',
      tags: ['functions'],
      description: 'List allowed function specifications for this instance.',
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
    '/functions/:functionId',
    describeRoute({
      summary: 'Get function',
      operationId: 'functionsGet',
      tags: ['functions'],
      description: 'Get a function by its unique ID.',
      responses: {
        '200': {
          description: 'Function',
          content: { 'application/json': { schema: resolver(FunctionSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/functions/:functionId',
    describeRoute({
      summary: 'Update function',
      operationId: 'functionsUpdate',
      tags: ['functions'],
      description: 'Update function by its unique ID.',
      responses: {
        '200': {
          description: 'Function',
          content: { 'application/json': { schema: resolver(FunctionSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId',
    describeRoute({
      summary: 'Delete function',
      operationId: 'functionsDelete',
      tags: ['functions'],
      description: 'Delete a function by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:functionId/deployment',
    describeRoute({
      summary: "Update function's deployment",
      operationId: 'functionsUpdateFunctionDeployment',
      tags: ['functions'],
      description:
        'Update the function active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your function.',
      responses: {
        '200': {
          description: 'Function',
          content: { 'application/json': { schema: resolver(FunctionSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator('json', type({ deploymentId: type('string').describe('Deployment ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments',
    describeRoute({
      summary: 'List deployments',
      operationId: 'functionsListDeployments',
      tags: ['functions'],
      description:
        "Get a list of all the function's code deployments. You can use the query params to filter your results.",
      responses: {
        '200': {
          description: 'Deployments List',
          content: { 'application/json': { schema: resolver(DeploymentListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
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
    '/functions/:functionId/deployments',
    describeRoute({
      summary: 'Create deployment',
      operationId: 'functionsCreateDeployment',
      tags: ['functions'],
      description:
        'Create a new function code deployment. Use this endpoint to upload a new version of your code function. To execute your newly uploaded code, you\'ll need to update the function\'s deployment to use your new deployment UID.\n\nThis endpoint accepts a tar.gz file compressed with your code. Make sure to include any dependencies your code has within the compressed file. You can learn more about code packaging in the [Appwrite Cloud Functions tutorial](https://appwrite.io/docs/functions).\n\nUse the "command" param to set the entrypoint used to execute your code.',
      responses: {
        '202': {
          description: 'Deployment',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
      'form',
      type({
        'entrypoint?': type('string').describe('Entrypoint File.'),
        'commands?': type('string').describe('Build Commands.'),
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
    '/functions/:functionId/deployments/duplicate',
    describeRoute({
      summary: 'Create duplicate deployment',
      operationId: 'functionsCreateDuplicateDeployment',
      tags: ['functions'],
      description:
        "Create a new build for an existing function deployment. This endpoint allows you to rebuild a deployment with the updated function configuration, including its entrypoint and build commands if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.",
      responses: {
        '202': {
          description: 'Deployment',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
      'json',
      type({
        deploymentId: type('string').describe('Deployment ID.'),
        'buildId?': type('string').describe('Build unique ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments/template',
    describeRoute({
      summary: 'Create template deployment',
      operationId: 'functionsCreateTemplateDeployment',
      tags: ['functions'],
      description:
        'Create a deployment based on a template.\n\nUse this endpoint with combination of [listTemplates](https://appwrite.io/docs/server/functions#listTemplates) to find the template details.',
      responses: {
        '202': {
          description: 'Deployment',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments/vcs',
    describeRoute({
      summary: 'Create VCS deployment',
      operationId: 'functionsCreateVcsDeployment',
      tags: ['functions'],
      description:
        'Create a deployment when a function is connected to VCS.\n\nThis endpoint lets you create deployment from a branch, commit, or a tag.',
      responses: {
        '202': {
          description: 'Deployment',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId',
    describeRoute({
      summary: 'Get deployment',
      operationId: 'functionsGetDeployment',
      tags: ['functions'],
      description: 'Get a function deployment by its unique ID.',
      responses: {
        '200': {
          description: 'Deployment',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/deployments/:deploymentId',
    describeRoute({
      summary: 'Delete deployment',
      operationId: 'functionsDeleteDeployment',
      tags: ['functions'],
      description: 'Delete a code deployment by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId/download',
    describeRoute({
      summary: 'Get deployment download',
      operationId: 'functionsGetDeploymentDownload',
      tags: ['functions'],
      description:
        "Get a function deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
      responses: { '200': { description: 'File' } },
      security: [{ Project: [], Key: [], JWT: [] }],
    }),
    validator('param', type({ functionId: 'string', deploymentId: 'string' })),
    validator('query', type({ 'type?': "'source' | 'output'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:functionId/deployments/:deploymentId/status',
    describeRoute({
      summary: 'Update deployment status',
      operationId: 'functionsUpdateDeploymentStatus',
      tags: ['functions'],
      description:
        "Cancel an ongoing function deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.",
      responses: {
        '200': {
          description: 'Deployment',
          content: { 'application/json': { schema: resolver(DeploymentSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/executions',
    describeRoute({
      summary: 'List executions',
      operationId: 'functionsListExecutions',
      tags: ['functions'],
      description:
        'Get a list of all the current user function execution logs. You can use the query params to filter your results.',
      responses: {
        '200': {
          description: 'Executions List',
          content: { 'application/json': { schema: resolver(ExecutionListSchema) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
      'query',
      type({
        'queries?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/executions',
    describeRoute({
      summary: 'Create execution',
      operationId: 'functionsCreateExecution',
      tags: ['functions'],
      description:
        'Trigger a function execution. The returned object will return you the current execution status. You can ping the `Get Execution` endpoint to get updates on the current execution status. Once this endpoint is called, your function execution process will start asynchronously.',
      responses: {
        '201': {
          description: 'Execution',
          content: { 'multipart/form-data': { schema: resolver(ExecutionSchema) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/executions/:executionId',
    describeRoute({
      summary: 'Get execution',
      operationId: 'functionsGetExecution',
      tags: ['functions'],
      description: 'Get a function execution log by its unique ID.',
      responses: {
        '200': {
          description: 'Execution',
          content: { 'application/json': { schema: resolver(ExecutionSchema) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', type({ functionId: 'string', executionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/executions/:executionId',
    describeRoute({
      summary: 'Delete execution',
      operationId: 'functionsDeleteExecution',
      tags: ['functions'],
      description: 'Delete a function execution by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string', executionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/variables',
    describeRoute({
      summary: 'List variables',
      operationId: 'functionsListVariables',
      tags: ['functions'],
      description: 'Get a list of all variables of a specific function.',
      responses: {
        '200': {
          description: 'Variables List',
          content: { 'application/json': { schema: resolver(VariableListSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/variables',
    describeRoute({
      summary: 'Create variable',
      operationId: 'functionsCreateVariable',
      tags: ['functions'],
      description:
        'Create a new function environment variable. These variables can be accessed in the function at runtime as environment variables.',
      responses: {
        '201': {
          description: 'Variable',
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string' })),
    validator(
      'json',
      type({
        key: type('string').describe('Variable key. Max length: 255 chars.'),
        value: type('string').describe('Variable value. Max length: 8192 chars.'),
        'secret?': type('boolean').describe(
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/variables/:variableId',
    describeRoute({
      summary: 'Get variable',
      operationId: 'functionsGetVariable',
      tags: ['functions'],
      description: 'Get a variable by its unique ID.',
      responses: {
        '200': {
          description: 'Variable',
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string', variableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/functions/:functionId/variables/:variableId',
    describeRoute({
      summary: 'Update variable',
      operationId: 'functionsUpdateVariable',
      tags: ['functions'],
      description: 'Update variable by its unique ID.',
      responses: {
        '200': {
          description: 'Variable',
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string', variableId: 'string' })),
    validator(
      'json',
      type({
        key: type('string').describe('Variable key. Max length: 255 chars.'),
        'value?': type('string').describe('Variable value. Max length: 8192 chars.'),
        'secret?': type('boolean').describe(
          'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/variables/:variableId',
    describeRoute({
      summary: 'Delete variable',
      operationId: 'functionsDeleteVariable',
      tags: ['functions'],
      description: 'Delete a variable by its unique ID.',
      responses: { '204': { description: 'No content' } },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', type({ functionId: 'string', variableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
