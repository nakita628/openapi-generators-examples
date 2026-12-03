import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(FunctionListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FunctionSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          functionId: Type.String({
            description:
              "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Type.String({ description: 'Function name. Max length: 128 chars.' }),
          runtime: Type.Union(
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
            { description: 'Execution runtime.' },
          ),
          execute: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            }),
          ),
          events: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Events list. Maximum of 100 events are allowed.',
            }),
          ),
          schedule: Type.Optional(Type.String({ description: 'Schedule CRON syntax.' })),
          timeout: Type.Optional(
            Type.Integer({ description: 'Function maximum execution time in seconds.' }),
          ),
          enabled: Type.Optional(
            Type.Boolean({
              description:
                "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
            }),
          ),
          logging: Type.Optional(
            Type.Boolean({
              description:
                'When disabled, executions will exclude logs and errors, and will be slightly faster.',
            }),
          ),
          entrypoint: Type.Optional(
            Type.String({
              description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
            }),
          ),
          commands: Type.Optional(Type.String({ description: 'Build Commands.' })),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
            }),
          ),
          installationId: Type.Optional(
            Type.String({
              description: 'Appwrite Installation ID for VCS (Version Control System) deployment.',
            }),
          ),
          providerRepositoryId: Type.Optional(
            Type.String({ description: 'Repository ID of the repo linked to the function.' }),
          ),
          providerBranch: Type.Optional(
            Type.String({ description: 'Production branch for the repo linked to the function.' }),
          ),
          providerSilentMode: Type.Optional(
            Type.Boolean({
              description:
                'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
            }),
          ),
          providerRootDirectory: Type.Optional(
            Type.String({ description: 'Path to function code in the linked repo.' }),
          ),
          specification: Type.Optional(
            Type.String({ description: 'Runtime specification for the function and builds.' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RuntimeListSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(SpecificationListSchema)) },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FunctionSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FunctionSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'Function name. Max length: 128 chars.' }),
          runtime: Type.Optional(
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
              { description: 'Execution runtime.' },
            ),
          ),
          execute: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            }),
          ),
          events: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Events list. Maximum of 100 events are allowed.',
            }),
          ),
          schedule: Type.Optional(Type.String({ description: 'Schedule CRON syntax.' })),
          timeout: Type.Optional(
            Type.Integer({ description: 'Maximum execution time in seconds.' }),
          ),
          enabled: Type.Optional(
            Type.Boolean({
              description:
                "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
            }),
          ),
          logging: Type.Optional(
            Type.Boolean({
              description:
                'When disabled, executions will exclude logs and errors, and will be slightly faster.',
            }),
          ),
          entrypoint: Type.Optional(
            Type.String({
              description: 'Entrypoint File. This path is relative to the "providerRootDirectory".',
            }),
          ),
          commands: Type.Optional(Type.String({ description: 'Build Commands.' })),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
            }),
          ),
          installationId: Type.Optional(
            Type.String({
              description: 'Appwrite Installation ID for VCS (Version Controle System) deployment.',
            }),
          ),
          providerRepositoryId: Type.Optional(
            Type.String({ description: 'Repository ID of the repo linked to the function' }),
          ),
          providerBranch: Type.Optional(
            Type.String({ description: 'Production branch for the repo linked to the function' }),
          ),
          providerSilentMode: Type.Optional(
            Type.Boolean({
              description:
                'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
            }),
          ),
          providerRootDirectory: Type.Optional(
            Type.String({ description: 'Path to function code in the linked repo.' }),
          ),
          specification: Type.Optional(
            Type.String({ description: 'Runtime specification for the function and builds.' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FunctionSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ deploymentId: Type.String({ description: 'Deployment ID.' }) }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          entrypoint: Type.Optional(Type.String({ description: 'Entrypoint File.' })),
          commands: Type.Optional(Type.String({ description: 'Build Commands.' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          deploymentId: Type.String({ description: 'Deployment ID.' }),
          buildId: Type.Optional(Type.String({ description: 'Build unique ID.' })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          repository: Type.String({ description: 'Repository name of the template.' }),
          owner: Type.String({ description: 'The name of the owner of the template.' }),
          rootDirectory: Type.String({
            description: 'Path to function code in the template repo.',
          }),
          version: Type.String({
            description: 'Version (tag) for the repo linked to the function template.',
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([Type.Literal('branch'), Type.Literal('commit')], {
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), deploymentId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), deploymentId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), deploymentId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), deploymentId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ExecutionListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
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
            'multipart/form-data': { schema: resolver(toStandardSchemaV1(ExecutionSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          body: Type.Optional(
            Type.String({ description: 'HTTP body of execution. Default value is empty string.' }),
          ),
          async: Type.Optional(
            Type.Boolean({
              description: 'Execute code in the background. Default value is false.',
            }),
          ),
          path: Type.Optional(
            Type.String({
              description:
                'HTTP path of execution. Path can include query params. Default value is /',
            }),
          ),
          method: Type.Optional(
            Type.Union(
              [
                Type.Literal('GET'),
                Type.Literal('POST'),
                Type.Literal('PUT'),
                Type.Literal('PATCH'),
                Type.Literal('DELETE'),
                Type.Literal('OPTIONS'),
              ],
              { description: 'HTTP method of execution. Default value is GET.' },
            ),
          ),
          headers: Type.Optional(
            Type.String({ description: 'HTTP headers of execution. Defaults to empty.' }),
          ),
          scheduledAt: Type.Optional(
            Type.String({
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
            'application/json': { schema: resolver(toStandardSchemaV1(ExecutionSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), executionId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), executionId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(VariableListSchema)) },
          },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ functionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          key: Type.String({ description: 'Variable key. Max length: 255 chars.' }),
          value: Type.String({ description: 'Variable value. Max length: 8192 chars.' }),
          secret: Type.Optional(
            Type.Boolean({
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), variableId: Type.String() })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
      },
      security: [{ Project: [], Key: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), variableId: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ functionId: Type.String(), variableId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
