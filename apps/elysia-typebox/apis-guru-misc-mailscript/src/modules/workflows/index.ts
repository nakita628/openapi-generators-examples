import { Elysia, t } from 'elysia'
import {
  AddWorkflowRequestSchema,
  ErrorResponseSchema,
  GetAllWorkflowsResponseSchema,
  KeyValuePairSchema,
  SetWorkflowRequestSchema,
  WorkflowSchema,
} from '../../components/schemas'
import { WorkflowsModel } from './model'

export const workflows = new Elysia()
  .model({
    AddWorkflowRequest: AddWorkflowRequestSchema,
    ErrorResponse: ErrorResponseSchema,
    GetAllWorkflowsResponse: GetAllWorkflowsResponseSchema,
    KeyValuePair: KeyValuePairSchema,
    SetWorkflowRequest: SetWorkflowRequestSchema,
    Workflow: WorkflowSchema,
  })
  .get('/workflows', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetAllWorkflowsResponse', 403: 'ErrorResponse', 405: 'ErrorResponse' },
    detail: {
      tags: ['workflows'],
      summary: 'Get all workflows you have access to',
      operationId: 'getAllWorkflows',
    },
  })
  .post('/workflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddWorkflowRequest',
    response: { 201: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 405: 'ErrorResponse' },
    detail: { tags: ['workflows'], summary: 'Setup workflow', operationId: 'addWorkflow' },
  })
  .post('/workflows/set', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetWorkflowRequest',
    response: { 204: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: {
      tags: ['workflows'],
      summary: 'Set a property on a workflow',
      operationId: 'setWorkflow',
    },
  })
  .put('/workflows/:workflow', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.updateWorkflowParams,
    body: 'AddWorkflowRequest',
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['workflows'], summary: 'Update an workflow', operationId: 'updateWorkflow' },
  })
  .delete('/workflows/:workflow', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.deleteWorkflowParams,
    response: { 204: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse', 404: 'ErrorResponse' },
    detail: { tags: ['workflows'], summary: 'Delete a workflow', operationId: 'deleteWorkflow' },
  })
