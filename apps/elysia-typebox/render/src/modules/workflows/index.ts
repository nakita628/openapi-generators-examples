import { Elysia, t } from 'elysia'
import { CursorSchema, ErrorSchema, WorkflowWithCursorSchema } from '../../components/schemas'
import { WorkflowsModel } from './model'

export const workflows = new Elysia()
  .model({ Cursor: CursorSchema, Error: ErrorSchema, WorkflowWithCursor: WorkflowWithCursorSchema })
  .get('/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.listWorkflowsQuery,
    response: {
      200: WorkflowsModel.listWorkflowsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'List workflows',
      description:
        'List workflows that match the provided filters. If no filters are provided, all workflows accessible by the authenticated user are returned.',
      operationId: 'listWorkflows',
    },
  })
  .post('/workflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: WorkflowsModel.createWorkflowBody,
    response: {
      201: WorkflowsModel.createWorkflowResponse201,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Create a workflow',
      description: 'Create a new workflow service with the specified configuration.',
      operationId: 'createWorkflow',
    },
  })
  .get('/workflows/:workflowId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowParams,
    response: {
      200: WorkflowsModel.getWorkflowResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Retrieve workflow',
      description: 'Retrieve the workflow service with the provided ID.',
      operationId: 'getWorkflow',
    },
  })
  .delete('/workflows/:workflowId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.deleteWorkflowParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Delete workflow',
      description: 'Delete the workflow service with the provided ID.',
      operationId: 'deleteWorkflow',
    },
  })
  .patch('/workflows/:workflowId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.updateWorkflowParams,
    body: WorkflowsModel.updateWorkflowBody,
    response: {
      200: WorkflowsModel.updateWorkflowResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Update workflow',
      description: 'Update the workflow service with the provided ID.',
      operationId: 'updateWorkflow',
    },
  })
