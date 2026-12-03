import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { WorkflowsStepfailedModel } from './model'

export const workflowsStepfailed = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/workflows.stepFailed', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WorkflowsStepfailedModel.workflows_stepFailedQuery,
    headers: WorkflowsStepfailedModel.workflows_stepFailedHeaders,
    response: {
      200: WorkflowsStepfailedModel.workflows_stepFailedResponse200,
      default: WorkflowsStepfailedModel.workflows_stepFailedResponsedefault,
    },
    detail: {
      tags: ['workflows'],
      description: "Indicate that an app's step in a workflow failed to execute.",
      operationId: 'workflows_stepFailed',
      security: [{ slackAuth: ['workflow.steps:execute'] }],
    },
  })
