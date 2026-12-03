import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollaboratorVariableSchema,
  CompletionRuleVariableSchema,
  OutcomeSchema,
  RoleVariableSchema,
  UserBaseSchema,
  WorkflowSchema,
  WorkflowMiniSchema,
  WorkflowsSchema,
} from '../../components/schemas'
import { WorkflowsModel } from './model'

export const workflows = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    CollaboratorVariable: CollaboratorVariableSchema,
    CompletionRuleVariable: CompletionRuleVariableSchema,
    Outcome: OutcomeSchema,
    RoleVariable: RoleVariableSchema,
    UserBase: UserBaseSchema,
    Workflow: WorkflowSchema,
    WorkflowMini: WorkflowMiniSchema,
    Workflows: WorkflowsSchema,
  })
  .get('/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.get_workflowsQuery,
    response: { 200: 'Workflows', 400: 'ClientError', 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Workflows'],
      summary: 'List workflows',
      description:
        'Returns list of workflows that act on a given `folder ID`, and\nhave a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in to use this endpoint.',
      operationId: 'get_workflows',
    },
  })
  .post('/workflows/:workflow_id/start', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.post_workflows_id_startParams,
    body: WorkflowsModel.post_workflows_id_startBody,
    response: {
      204: t.Void(),
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Starts workflow based on request body',
      description:
        'Initiates a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console.',
      operationId: 'post_workflows_id_start',
    },
  })
