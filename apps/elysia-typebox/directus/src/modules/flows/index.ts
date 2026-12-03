import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  FilesSchema,
  FlowsSchema,
  FoldersSchema,
  MetadataSchema,
  OperationsSchema,
  RolesSchema,
  UsersSchema,
} from '../../components/schemas'
import { FlowsModel } from './model'

export const flows = new Elysia()
  .model({
    Error: ErrorSchema,
    Files: FilesSchema,
    Flows: FlowsSchema,
    Folders: FoldersSchema,
    Metadata: MetadataSchema,
    Operations: OperationsSchema,
    Roles: RolesSchema,
    Users: UsersSchema,
  })
  .get('/flows', ({ query }) => { throw new Error('Not implemented') }, {
    query: FlowsModel.getFlowsQuery,
    response: {
      200: FlowsModel.getFlowsResponse200,
      401: FlowsModel.getFlowsResponse401,
      404: FlowsModel.getFlowsResponse404,
    },
    detail: {
      tags: ['Flows'],
      summary: 'List Flows',
      description: 'Get all flows.',
      operationId: 'getFlows',
    },
  })
  .post('/flows', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FlowsModel.createFlowQuery,
    body: FlowsModel.createFlowBody,
    response: {
      200: FlowsModel.createFlowResponse200,
      401: FlowsModel.createFlowResponse401,
      404: FlowsModel.createFlowResponse404,
    },
    detail: {
      tags: ['Flows'],
      summary: 'Create a Flow',
      description: 'Create a new flow.',
      operationId: 'createFlow',
    },
  })
  .delete('/flows', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: FlowsModel.deleteFlowsResponse401 },
    detail: {
      tags: ['Flows'],
      summary: 'Delete Multiple Flows',
      description: 'Delete multiple existing flows.',
      operationId: 'deleteFlows',
    },
  })
  .patch('/flows', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FlowsModel.updateFlowsQuery,
    body: FlowsModel.updateFlowsBody,
    response: { 200: FlowsModel.updateFlowsResponse200, 401: FlowsModel.updateFlowsResponse401 },
    detail: {
      tags: ['Flows'],
      summary: 'Update Multiple Flows',
      description: 'Update multiple flows at the same time.',
      operationId: 'updateFlows',
    },
  })
  .get('/flows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FlowsModel.getFlowParams,
    response: {
      200: FlowsModel.getFlowResponse200,
      401: FlowsModel.getFlowResponse401,
      404: FlowsModel.getFlowResponse404,
    },
    detail: {
      tags: ['Flows'],
      summary: 'Retrieve a Flow',
      description: 'Retrieve a single flow by unique identifier.',
      operationId: 'getFlow',
    },
  })
  .delete('/flows/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FlowsModel.deleteFlowParams,
    response: {
      200: t.Void(),
      401: FlowsModel.deleteFlowResponse401,
      404: FlowsModel.deleteFlowResponse404,
    },
    detail: {
      tags: ['Flows'],
      summary: 'Delete a Flow',
      description: 'Delete an existing flow',
      operationId: 'deleteFlow',
    },
  })
  .patch('/flows/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FlowsModel.updateFlowParams,
    query: FlowsModel.updateFlowQuery,
    body: FlowsModel.updateFlowBody,
    response: {
      200: FlowsModel.updateFlowResponse200,
      401: FlowsModel.updateFlowResponse401,
      404: FlowsModel.updateFlowResponse404,
    },
    detail: {
      tags: ['Flows'],
      summary: 'Update a Flow',
      description: 'Update an existing flow',
      operationId: 'updateFlow',
    },
  })
