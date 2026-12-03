import { Elysia, t } from 'elysia'
import {
  CursorSchema,
  ErrorSchema,
  WorkflowVersionWithCursorSchema,
} from '../../components/schemas'
import { WorkflowversionsModel } from './model'

export const workflowversions = new Elysia()
  .model({
    Cursor: CursorSchema,
    Error: ErrorSchema,
    WorkflowVersionWithCursor: WorkflowVersionWithCursorSchema,
  })
  .get('/workflowversions', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkflowversionsModel.listWorkflowVersionsQuery,
    response: {
      200: WorkflowversionsModel.listWorkflowVersionsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'List workflow versions',
      description: 'List known versions of the workflow service with the provided ID.',
      operationId: 'listWorkflowVersions',
    },
  })
  .post('/workflowversions', ({ body }) => { throw new Error('Not implemented') }, {
    body: WorkflowversionsModel.createWorkflowVersionBody,
    response: {
      202: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Deploy a workflow version',
      description: 'Creates and deploys a new version of a workflow.',
      operationId: 'createWorkflowVersion',
    },
  })
  .get('/workflowversions/:workflowVersionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowversionsModel.getWorkflowVersionParams,
    response: {
      200: WorkflowversionsModel.getWorkflowVersionResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Retrieve workflow version',
      description: 'Retrieve the specific workflow service version with the provided ID.',
      operationId: 'getWorkflowVersion',
    },
  })
