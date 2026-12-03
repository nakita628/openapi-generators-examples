import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const functionsHandler = new Hono()
  .get(
    '/functions',
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions',
    sValidator(
      'json',
      v.object({
        functionId: v.pipe(
          v.string(),
          v.description(
            "Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Function name. Max length: 128 chars.')),
        runtime: v.pipe(
          v.picklist([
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
          ]),
          v.description('Execution runtime.'),
        ),
        execute: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Events list. Maximum of 100 events are allowed.'),
          ),
        ),
        schedule: v.optional(v.pipe(v.string(), v.description('Schedule CRON syntax.'))),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Function maximum execution time in seconds.'),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When disabled, executions will exclude logs and errors, and will be slightly faster.',
            ),
          ),
        ),
        entrypoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Entrypoint File. This path is relative to the "providerRootDirectory".'),
          ),
        ),
        commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.',
            ),
          ),
        ),
        installationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Appwrite Installation ID for VCS (Version Control System) deployment.'),
          ),
        ),
        providerRepositoryId: v.optional(
          v.pipe(v.string(), v.description('Repository ID of the repo linked to the function.')),
        ),
        providerBranch: v.optional(
          v.pipe(
            v.string(),
            v.description('Production branch for the repo linked to the function.'),
          ),
        ),
        providerSilentMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
            ),
          ),
        ),
        providerRootDirectory: v.optional(
          v.pipe(v.string(), v.description('Path to function code in the linked repo.')),
        ),
        specification: v.optional(
          v.pipe(v.string(), v.description('Runtime specification for the function and builds.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/functions/runtimes', (c) => { throw new Error('Not implemented') })
  .get('/functions/specifications', (c) => { throw new Error('Not implemented') })
  .get(
    '/functions/:functionId',
    sValidator('param', v.object({ functionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/functions/:functionId',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('Function name. Max length: 128 chars.')),
        runtime: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Execution runtime.'),
          ),
        ),
        execute: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of role strings with execution permissions. By default no user is granted with any execute permissions. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.',
            ),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Events list. Maximum of 100 events are allowed.'),
          ),
        ),
        schedule: v.optional(v.pipe(v.string(), v.description('Schedule CRON syntax.'))),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum execution time in seconds.'),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.",
            ),
          ),
        ),
        logging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When disabled, executions will exclude logs and errors, and will be slightly faster.',
            ),
          ),
        ),
        entrypoint: v.optional(
          v.pipe(
            v.string(),
            v.description('Entrypoint File. This path is relative to the "providerRootDirectory".'),
          ),
        ),
        commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.',
            ),
          ),
        ),
        installationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Appwrite Installation ID for VCS (Version Controle System) deployment.'),
          ),
        ),
        providerRepositoryId: v.optional(
          v.pipe(v.string(), v.description('Repository ID of the repo linked to the function')),
        ),
        providerBranch: v.optional(
          v.pipe(
            v.string(),
            v.description('Production branch for the repo linked to the function'),
          ),
        ),
        providerSilentMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.',
            ),
          ),
        ),
        providerRootDirectory: v.optional(
          v.pipe(v.string(), v.description('Path to function code in the linked repo.')),
        ),
        specification: v.optional(
          v.pipe(v.string(), v.description('Runtime specification for the function and builds.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId',
    sValidator('param', v.object({ functionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:functionId/deployment',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'json',
      v.object({ deploymentId: v.pipe(v.string(), v.description('Deployment ID.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        search: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'form',
      v.object({
        entrypoint: v.optional(v.pipe(v.string(), v.description('Entrypoint File.'))),
        commands: v.optional(v.pipe(v.string(), v.description('Build Commands.'))),
        code: v.pipe(
          v.string(),
          v.description(
            'Gzip file with your code package. When used with the Appwrite CLI, pass the path to your code directory, and the CLI will automatically package your code. Use a path that is within the current directory.',
          ),
        ),
        activate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Automatically activate the deployment when it is finished building.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments/duplicate',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'json',
      v.object({
        deploymentId: v.pipe(v.string(), v.description('Deployment ID.')),
        buildId: v.optional(v.pipe(v.string(), v.description('Build unique ID.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments/template',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'json',
      v.object({
        repository: v.pipe(v.string(), v.description('Repository name of the template.')),
        owner: v.pipe(v.string(), v.description('The name of the owner of the template.')),
        rootDirectory: v.pipe(
          v.string(),
          v.description('Path to function code in the template repo.'),
        ),
        version: v.pipe(
          v.string(),
          v.description('Version (tag) for the repo linked to the function template.'),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically activate the deployment when it is finished building.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/deployments/vcs',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'json',
      v.object({
        type: v.pipe(
          v.picklist(['branch', 'commit']),
          v.description('Type of reference passed. Allowed values are: branch, commit'),
        ),
        reference: v.pipe(
          v.string(),
          v.description(
            'VCS reference to create deployment from. Depending on type this can be: branch name, commit hash',
          ),
        ),
        activate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Automatically activate the deployment when it is finished building.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId',
    sValidator('param', v.object({ functionId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/deployments/:deploymentId',
    sValidator('param', v.object({ functionId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/deployments/:deploymentId/download',
    sValidator('param', v.object({ functionId: v.string(), deploymentId: v.string() })),
    sValidator('query', v.object({ type: v.optional(v.picklist(['source', 'output']), 'source') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:functionId/deployments/:deploymentId/status',
    sValidator('param', v.object({ functionId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/executions',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'query',
      v.object({
        queries: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/executions',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          body: v.pipe(
            v.string(),
            v.description('HTTP body of execution. Default value is empty string.'),
          ),
          async: v.pipe(
            v.boolean(),
            v.description('Execute code in the background. Default value is false.'),
          ),
          path: v.pipe(
            v.string(),
            v.description(
              'HTTP path of execution. Path can include query params. Default value is /',
            ),
          ),
          method: v.pipe(
            v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']),
            v.description('HTTP method of execution. Default value is GET.'),
          ),
          headers: v.pipe(
            v.string(),
            v.description('HTTP headers of execution. Defaults to empty.'),
          ),
          scheduledAt: v.pipe(
            v.string(),
            v.description(
              'Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/executions/:executionId',
    sValidator('param', v.object({ functionId: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/executions/:executionId',
    sValidator('param', v.object({ functionId: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/variables',
    sValidator('param', v.object({ functionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/:functionId/variables',
    sValidator('param', v.object({ functionId: v.string() })),
    sValidator(
      'json',
      v.object({
        key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
        value: v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
        secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:functionId/variables/:variableId',
    sValidator('param', v.object({ functionId: v.string(), variableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/functions/:functionId/variables/:variableId',
    sValidator('param', v.object({ functionId: v.string(), variableId: v.string() })),
    sValidator(
      'json',
      v.object({
        key: v.pipe(v.string(), v.description('Variable key. Max length: 255 chars.')),
        value: v.optional(
          v.pipe(v.string(), v.description('Variable value. Max length: 8192 chars.')),
        ),
        secret: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Secret variables can be updated or deleted, but only functions can read them during build and runtime.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/functions/:functionId/variables/:variableId',
    sValidator('param', v.object({ functionId: v.string(), variableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
