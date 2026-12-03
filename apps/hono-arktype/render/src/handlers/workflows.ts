import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workflowsHandler = new Hono()
  .get(
    '/workflows',
    sValidator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowID?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'environmentId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workflows',
    sValidator(
      'json',
      type({
        name: 'string',
        ownerId: 'string',
        buildConfig: type({
          'branch?': type('string').describe('The branch to use for the build, if applicable.'),
          buildCommand: type('string').describe(
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          ),
          repo: type('string')
            .and(/\S/)
            .describe('The repository URL to use for the build. Cannot be blank.'),
          'rootDir?': type('string').describe(
            'The root directory of the repository to use for the build, if applicable.',
          ),
          runtime:
            Paths1workflows1WorkflowIdPatchRequestBodyContentApplication1jsonSchemaPropertiesBuildConfigPropertiesRuntime,
        }),
        runCommand: type('string')
          .and(/\S/)
          .describe('The command to run the workflow. Cannot be blank.'),
        region: type("'frankfurt' | 'oregon' | 'ohio' | 'singapore' | 'virginia'").describe(
          'Defaults to "oregon"',
        ),
        'autoDeployTrigger?': type("'commit' | 'off' | 'checksPass'").describe(
          'Controls autodeploy behavior. "commit" deploys when a commit is pushed to the branch. "checksPass" waits for CI checks to pass before deploying. "off" disables autodeploy.',
        ),
        'envVars?': Paths1services1ServiceId1envVarsPutRequestBodyContentApplication1jsonSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workflows/:workflowId', sValidator('param', type({ workflowId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/workflows/:workflowId', sValidator('param', type({ workflowId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/workflows/:workflowId',
    sValidator('param', type({ workflowId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': 'string',
        'buildConfig?': type({
          'branch?': type('string').describe('The branch to use for the build, if applicable.'),
          'buildCommand?': type('string').describe(
            'The command to run to build the workflow. Required for every runtime except docker, which builds from its Dockerfile.',
          ),
          'repo?': type('string')
            .and(/\S/)
            .describe('The repository URL to use for the build. Cannot be blank.'),
          'rootDir?': type('string').describe(
            'The root directory of the repository to use for the build, if applicable.',
          ),
          'runtime?': type("'elixir' | 'go' | 'node' | 'python' | 'ruby'").describe(
            'The runtime environment for the workflow (e.g., node, python, etc.).',
          ),
        }).describe(
          "A partial update to a workflow's build config. Every field is optional; omitted fields are left unchanged.",
        ),
        'runCommand?': type('string')
          .and(/\S/)
          .describe('The command to run the workflow. Cannot be blank.'),
        'autoDeployTrigger?':
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
