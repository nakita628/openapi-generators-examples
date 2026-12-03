import { Elysia } from 'elysia'
import {
  EmptySchema,
  ErrorSchema,
  PatchWorkflowExecutionIdSchema,
  PatchWorkflowIdSchema,
  PostWorkflowExecutionsSchema,
  PostWorkflowsSchema,
  WorkflowSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowsSchema,
} from '../../components/schemas'
import { WorkflowsModel } from './model'

export const workflows = new Elysia()
  .model({
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchWorkflowExecutionId: PatchWorkflowExecutionIdSchema,
    PatchWorkflowId: PatchWorkflowIdSchema,
    PostWorkflowExecutions: PostWorkflowExecutionsSchema,
    PostWorkflows: PostWorkflowsSchema,
    Workflow: WorkflowSchema,
    WorkflowExecution: WorkflowExecutionSchema,
    WorkflowExecutions: WorkflowExecutionsSchema,
    Workflows: WorkflowsSchema,
  })
  .get('/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.getWorkflowsQuery,
    response: {
      200: 'Workflows',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getWorkflows',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows:read'] }],
    },
  })
  .post('/workflows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WorkflowsModel.postWorkflowsHeaders,
    body: 'PostWorkflows',
    response: {
      200: 'Workflow',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postWorkflows',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows:write'] }],
    },
  })
  .options('/workflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsWorkflows' },
  })
  .get('/workflows/:workflowId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowsByWorkflowIdParams,
    response: {
      200: 'Workflow',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getWorkflowsByWorkflowId',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows:read'] }],
    },
  })
  .delete('/workflows/:workflowId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.deleteWorkflowsByWorkflowIdParams,
    response: {
      200: 'Workflow',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deleteWorkflowsByWorkflowId',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows:read'] }],
    },
  })
  .options('/workflows/:workflowId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.optionsWorkflowsByWorkflowIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsWorkflowsByWorkflowId' },
  })
  .patch('/workflows/:workflowId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.patchWorkflowsByWorkflowIdParams,
    headers: WorkflowsModel.patchWorkflowsByWorkflowIdHeaders,
    body: 'PatchWorkflowId',
    response: {
      200: 'Workflow',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchWorkflowsByWorkflowId',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows:write'] }],
    },
  })
  .get('/workflows/:workflowId/executions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowsByWorkflowIdExecutionsParams,
    query: WorkflowsModel.getWorkflowsByWorkflowIdExecutionsQuery,
    response: {
      200: 'WorkflowExecutions',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getWorkflowsByWorkflowIdExecutions',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:read'] }],
    },
  })
  .post('/workflows/:workflowId/executions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.postWorkflowsByWorkflowIdExecutionsParams,
    headers: WorkflowsModel.postWorkflowsByWorkflowIdExecutionsHeaders,
    body: 'PostWorkflowExecutions',
    response: {
      200: 'WorkflowExecution',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postWorkflowsByWorkflowIdExecutions',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:write'] }],
    },
  })
  .options('/workflows/:workflowId/executions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.optionsWorkflowsByWorkflowIdExecutionsParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsWorkflowsByWorkflowIdExecutions' },
  })
  .get('/workflows/:workflowId/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowsByWorkflowIdExecutionsByExecutionIdParams,
    response: {
      200: 'WorkflowExecution',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getWorkflowsByWorkflowIdExecutionsByExecutionId',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:read'] }],
    },
  })
  .delete('/workflows/:workflowId/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.deleteWorkflowsByWorkflowIdExecutionsByExecutionIdParams,
    response: {
      200: 'WorkflowExecution',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deleteWorkflowsByWorkflowIdExecutionsByExecutionId',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:read'] }],
    },
  })
  .options('/workflows/:workflowId/executions/:executionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.optionsWorkflowsByWorkflowIdExecutionsByExecutionIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsWorkflowsByWorkflowIdExecutionsByExecutionId' },
  })
  .patch('/workflows/:workflowId/executions/:executionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.patchWorkflowsByWorkflowIdExecutionsByExecutionIdParams,
    headers: WorkflowsModel.patchWorkflowsByWorkflowIdExecutionsByExecutionIdHeaders,
    body: 'PatchWorkflowExecutionId',
    response: {
      200: 'WorkflowExecution',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchWorkflowsByWorkflowIdExecutionsByExecutionId',
      security: [{ OAuth2: ['api.lucidtech.ai/workflows.executions:write'] }],
    },
  })
