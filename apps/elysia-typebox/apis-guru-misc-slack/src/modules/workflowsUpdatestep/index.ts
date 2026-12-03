import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { WorkflowsUpdatestepModel } from './model'

export const workflowsUpdatestep = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/workflows.updateStep', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: WorkflowsUpdatestepModel.workflows_updateStepQuery,
    headers: WorkflowsUpdatestepModel.workflows_updateStepHeaders,
    response: {
      200: WorkflowsUpdatestepModel.workflows_updateStepResponse200,
      default: WorkflowsUpdatestepModel.workflows_updateStepResponsedefault,
    },
    detail: {
      tags: ['workflows'],
      description: 'Update the configuration for a workflow extension step.',
      operationId: 'workflows_updateStep',
      security: [{ slackAuth: ['workflow.steps:execute'] }],
    },
  })
