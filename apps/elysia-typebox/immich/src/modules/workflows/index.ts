import { Elysia, t } from 'elysia'
import {
  WorkflowCreateDtoSchema,
  WorkflowLogEntryDtoSchema,
  WorkflowResponseDtoSchema,
  WorkflowResultSchema,
  WorkflowShareResponseDtoSchema,
  WorkflowShareStepDtoSchema,
  WorkflowStepDtoSchema,
  WorkflowTriggerSchema,
  WorkflowTriggerResponseDtoSchema,
  WorkflowTypeSchema,
  WorkflowUpdateDtoSchema,
} from '../../components/schemas'
import { WorkflowsModel } from './model'

export const workflows = new Elysia()
  .model({
    WorkflowCreateDto: WorkflowCreateDtoSchema,
    WorkflowLogEntryDto: WorkflowLogEntryDtoSchema,
    WorkflowResponseDto: WorkflowResponseDtoSchema,
    WorkflowResult: WorkflowResultSchema,
    WorkflowShareResponseDto: WorkflowShareResponseDtoSchema,
    WorkflowShareStepDto: WorkflowShareStepDtoSchema,
    WorkflowStepDto: WorkflowStepDtoSchema,
    WorkflowTrigger: WorkflowTriggerSchema,
    WorkflowTriggerResponseDto: WorkflowTriggerResponseDtoSchema,
    WorkflowType: WorkflowTypeSchema,
    WorkflowUpdateDto: WorkflowUpdateDtoSchema,
  })
  .get('/workflows', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkflowsModel.searchWorkflowsQuery,
    response: { 200: WorkflowsModel.searchWorkflowsResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'List all workflows',
      description: 'Retrieve a list of workflows available to the authenticated user.',
      operationId: 'searchWorkflows',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/workflows', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WorkflowCreateDto',
    response: { 201: 'WorkflowResponseDto' },
    detail: {
      tags: ['Workflows'],
      summary: 'Create a workflow',
      description:
        'Create a new workflow, the workflow can also be created with empty filters and actions.',
      operationId: 'createWorkflow',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/workflows/triggers', () => { throw new Error('Not implemented') }, {
    response: { 200: WorkflowsModel.getWorkflowTriggersResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'List all workflow triggers',
      description: 'Retrieve a list of all available workflow triggers.',
      operationId: 'getWorkflowTriggers',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/workflows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowParams,
    response: { 200: 'WorkflowResponseDto' },
    detail: {
      tags: ['Workflows'],
      summary: 'Retrieve a workflow',
      description: 'Retrieve information about a specific workflow by its ID.',
      operationId: 'getWorkflow',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/workflows/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.updateWorkflowParams,
    body: 'WorkflowUpdateDto',
    response: { 200: 'WorkflowResponseDto' },
    detail: {
      tags: ['Workflows'],
      summary: 'Update a workflow',
      description:
        'Update the information of a specific workflow by its ID. This endpoint can be used to update the workflow name, description, trigger type, filters and actions order, etc.',
      operationId: 'updateWorkflow',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/workflows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.deleteWorkflowParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Workflows'],
      summary: 'Delete a workflow',
      description: 'Delete a workflow by its ID.',
      operationId: 'deleteWorkflow',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/workflows/:id/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowLogsParams,
    query: WorkflowsModel.getWorkflowLogsQuery,
    response: { 200: WorkflowsModel.getWorkflowLogsResponse200 },
    detail: {
      tags: ['Workflows'],
      summary: 'Retrieve workflow logs',
      description: 'Retrieve logs of a workflows runs by ID',
      operationId: 'getWorkflowLogs',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/workflows/:id/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkflowsModel.getWorkflowForShareParams,
    response: { 200: 'WorkflowShareResponseDto' },
    detail: {
      tags: ['Workflows'],
      summary: 'Retrieve a workflow',
      description: 'Retrieve a workflow details without ids, default values, etc.',
      operationId: 'getWorkflowForShare',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
