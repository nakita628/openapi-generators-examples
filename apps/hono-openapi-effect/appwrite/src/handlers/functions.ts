import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FunctionListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FunctionSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          functionId: Schema.String.annotate({
            description:
              "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Function name. Max length: 128 chars.' }),
          runtime: Schema.Literals([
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
          ]).annotate({ description: 'Execution runtime.' }),
          execute: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Events list. Maximum of 100 events are allowed.',
            }),
          ),
          schedule: Schema.optionalKey(
            Schema.String.annotate({ description: 'Schedule CRON syntax.' }),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Function maximum execution time in seconds.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
            }),
          ),
          logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When disabled, executions will exclude logs and errors, and will be slightly faster.',
            }),
          ),
          entrypoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
            }),
          ),
          commands: Schema.optionalKey(Schema.String.annotate({ description: 'Build Commands.' })),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
            }),
          ),
          installationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
            }),
          ),
          providerRepositoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Repository ID of the repo linked to the function.',
            }),
          ),
          providerBranch: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Production branch for the repo linked to the function.',
            }),
          ),
          providerSilentMode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
            }),
          ),
          providerRootDirectory: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to function code in the linked repo.' }),
          ),
          specification: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Runtime specification for the function and builds.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RuntimeListSchema)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SpecificationListSchema)),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FunctionSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FunctionSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Function name. Max length: 128 chars.' }),
          runtime: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Execution runtime.' }),
          ),
          execute: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Events list. Maximum of 100 events are allowed.',
            }),
          ),
          schedule: Schema.optionalKey(
            Schema.String.annotate({ description: 'Schedule CRON syntax.' }),
          ),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum execution time in seconds.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
            }),
          ),
          logging: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When disabled, executions will exclude logs and errors, and will be slightly faster.',
            }),
          ),
          entrypoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
            }),
          ),
          commands: Schema.optionalKey(Schema.String.annotate({ description: 'Build Commands.' })),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
            }),
          ),
          installationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Appwrite Installation ID for VCS (Version Controle System) deployment.',
            }),
          ),
          providerRepositoryId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Repository ID of the repo linked to the function',
            }),
          ),
          providerBranch: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Production branch for the repo linked to the function',
            }),
          ),
          providerSilentMode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
            }),
          ),
          providerRootDirectory: Schema.optionalKey(
            Schema.String.annotate({ description: 'Path to function code in the linked repo.' }),
          ),
          specification: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Runtime specification for the function and builds.',
            }),
          ),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FunctionSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeploymentListSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entrypoint: Schema.optionalKey(
            Schema.String.annotate({ description: 'Entrypoint File.' }),
          ),
          commands: Schema.optionalKey(Schema.String.annotate({ description: 'Build Commands.' })),
          code: Schema.String.annotate({
            description:
              'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
          }),
          activate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Automatically activate the deployment when it is finished building.',
            }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }),
          buildId: Schema.optionalKey(Schema.String.annotate({ description: 'Build unique ID.' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String.annotate({ description: 'Repository name of the template.' }),
          owner: Schema.String.annotate({ description: 'The name of the owner of the template.' }),
          rootDirectory: Schema.String.annotate({
            description: 'Path to function code in the template repo.',
          }),
          version: Schema.String.annotate({
            description: 'Version (tag) for the repo linked to the function template.',
          }),
          activate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Automatically activate the deployment when it is finished building.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['branch', 'commit']).annotate({
            description: 'Type of reference passed. Allowed values are: branch, commit',
          }),
          reference: Schema.String.annotate({
            description:
              'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
          }),
          activate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Automatically activate the deployment when it is finished building.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['source', 'output']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('source')),
          ),
        }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExecutionListSchema)),
            },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
        }),
      ),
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
          content: {
            'multipart/form-data': { schema: resolver(Schema.toStandardSchemaV1(ExecutionSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP body of execution. Default value is empty string.',
            }),
          ),
          async: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Execute code in the background. Default value is false.',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'HTTP path of execution. Path can include query params. Default value is /',
            }),
          ),
          method: Schema.optionalKey(
            Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']).annotate({
              description: 'HTTP method of execution. Default value is GET.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP headers of execution. Defaults to empty.',
            }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ExecutionSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, executionId: Schema.String }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, executionId: Schema.String }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'Variable key. Max length: 255 chars.' }),
          value: Schema.String.annotate({ description: 'Variable value. Max length: 8192 chars.' }),
          secret: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'Variable key. Max length: 255 chars.' }),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Variable value. Max length: 8192 chars.' }),
          ),
          secret: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
            }),
          ),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
