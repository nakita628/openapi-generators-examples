import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WorkflowWithCursorSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      type({
        'name?': 'string[]',
        'ownerId?': 'string[]',
        'workflowID?': 'string[]',
        'environmentId?': 'string[]',
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(WorkflowWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflows: t.procedure
    .input(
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
    )
    .output(
      type({
        id: 'string',
        name: 'string',
        ownerId: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        buildConfig:
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesBuildConfig,
        runCommand: type('string').describe('Command to run the workflow.'),
        region: Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesRegion,
        'environmentId?': 'string',
        'slug?': 'string',
        'autoDeployTrigger?':
          Paths1workflowsPostRequestBodyContentApplication1jsonSchemaPropertiesAutoDeployTrigger,
        'defaultVersionId?': type('string').describe(
          'ID of the workflow version that new task runs use by default. Omitted until a version has been registered.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure
    .input(type({ workflowId: 'string' }))
    .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowId: t.procedure.input(type({ workflowId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      type({
        workflowId: 'string',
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
    )
    .output(Paths1workflowsPostResponses201ContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
