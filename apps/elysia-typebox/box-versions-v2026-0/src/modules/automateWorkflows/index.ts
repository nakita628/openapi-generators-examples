import { Elysia, t } from 'elysia'
import {
  AutomateWorkflowActionSchema,
  AutomateWorkflowReferenceSchema,
  AutomateWorkflowStartRequestSchema,
  AutomateWorkflowsSchema,
  ClientErrorSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { AutomateWorkflowsModel } from './model'

export const automateWorkflows = new Elysia()
  .model({
    AutomateWorkflowAction: AutomateWorkflowActionSchema,
    AutomateWorkflowReference: AutomateWorkflowReferenceSchema,
    AutomateWorkflowStartRequest: AutomateWorkflowStartRequestSchema,
    AutomateWorkflows: AutomateWorkflowsSchema,
    ClientError: ClientErrorSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/automate_workflows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AutomateWorkflowsModel.getAutomateWorkflowsV20260Query,
    headers: AutomateWorkflowsModel.getAutomateWorkflowsV20260Headers,
    response: { 200: 'AutomateWorkflows', default: 'ClientError' },
    detail: {
      tags: ['Automate Workflows'],
      summary: 'List Automate workflows defined as callable actions',
      description:
        'Returns workflow actions from Automate for a folder, using the\n`WORKFLOW` action category.',
      operationId: 'get_automate_workflows_v2026.0',
    },
  })
  .post('/automate_workflows/:workflow_id/start', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AutomateWorkflowsModel.postAutomateWorkflowsIdStartV20260Params,
    headers: AutomateWorkflowsModel.postAutomateWorkflowsIdStartV20260Headers,
    body: 'AutomateWorkflowStartRequest',
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Automate Workflows'],
      summary: 'Start Automate workflow',
      description:
        'Starts an Automate workflow manually by using a workflow action ID and file IDs.',
      operationId: 'post_automate_workflows_id_start_v2026.0',
    },
  })
