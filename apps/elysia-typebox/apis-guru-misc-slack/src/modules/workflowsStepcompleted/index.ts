import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { WorkflowsStepcompletedModel } from './model'

export const workflowsStepcompleted = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/workflows.stepCompleted', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WorkflowsStepcompletedModel.workflows_stepCompletedQuery,
    headers: WorkflowsStepcompletedModel.workflows_stepCompletedHeaders,
    response: {
      200: WorkflowsStepcompletedModel.workflows_stepCompletedResponse200,
      default: WorkflowsStepcompletedModel.workflows_stepCompletedResponsedefault,
    },
    detail: {
      tags: ['workflows'],
      description: "Indicate that an app's step in a workflow completed execution.",
      operationId: 'workflows_stepCompleted',
      security: [{ slackAuth: ['workflow.steps:execute'] }],
    },
  })
