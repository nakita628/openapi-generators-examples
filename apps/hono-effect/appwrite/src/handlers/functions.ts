import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const functionsHandler = new Hono()
  .get(
    '/functions',
    sValidator(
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
    sValidator(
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
  .get('/functions/runtimes', (c) => { throw new Error('Not implemented') })
  .get('/functions/specifications', (c) => { throw new Error('Not implemented') })
  .get(
    '/functions/:functionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/functions/:functionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:functionId/deployment',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ deploymentId: Schema.String.annotate({ description: 'Deployment ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/deployments/:deploymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/executions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/executions/:executionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, executionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/variables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/variables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ functionId: Schema.String }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/functions/:functionId/variables/:variableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionId: Schema.String, variableId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
