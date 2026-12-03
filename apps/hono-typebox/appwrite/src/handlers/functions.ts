import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const functionsHandler = new Hono()
  .get(
    '/functions',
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
    '/functions',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/functions/runtimes', (c) => { throw new Error('Not implemented') })
  .get('/functions/specifications', (c) => { throw new Error('Not implemented') })
  .get(
    '/functions/:functionId',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/functions/:functionId',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'json',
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
        timeout: Type.Optional(Type.Integer({ description: 'Maximum execution time in seconds.' })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:functionId/deployment',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ deploymentId: Type.String({ description: 'Deployment ID.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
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
    '/functions/:functionId/deployments',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments/duplicate',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        deploymentId: Type.String({ description: 'Deployment ID.' }),
        buildId: Type.Optional(Type.String({ description: 'Build unique ID.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments/template',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        repository: Type.String({ description: 'Repository name of the template.' }),
        owner: Type.String({ description: 'The name of the owner of the template.' }),
        rootDirectory: Type.String({ description: 'Path to function code in the template repo.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments/vcs',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId',
    tbValidator('param', Type.Object({ functionId: Type.String(), deploymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/deployments/:deploymentId',
    tbValidator('param', Type.Object({ functionId: Type.String(), deploymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId/download',
    tbValidator('param', Type.Object({ functionId: Type.String(), deploymentId: Type.String() })),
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
    '/functions/:functionId/deployments/:deploymentId/status',
    tbValidator('param', Type.Object({ functionId: Type.String(), deploymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/executions',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ queries: Type.Optional(Type.Array(Type.String(), { default: [] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/executions',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        body: Type.Optional(
          Type.String({ description: 'HTTP body of execution. Default value is empty string.' }),
        ),
        async: Type.Optional(
          Type.Boolean({ description: 'Execute code in the background. Default value is false.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/executions/:executionId',
    tbValidator('param', Type.Object({ functionId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/executions/:executionId',
    tbValidator('param', Type.Object({ functionId: Type.String(), executionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/variables',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/variables',
    tbValidator('param', Type.Object({ functionId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/variables/:variableId',
    tbValidator('param', Type.Object({ functionId: Type.String(), variableId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/functions/:functionId/variables/:variableId',
    tbValidator('param', Type.Object({ functionId: Type.String(), variableId: Type.String() })),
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
              'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/variables/:variableId',
    tbValidator('param', Type.Object({ functionId: Type.String(), variableId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
