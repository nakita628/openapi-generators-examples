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
import { OperationsModel } from './model'

export const operations = new Elysia()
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
  .get('/operations', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationsModel.getOperationsQuery,
    response: {
      200: OperationsModel.getOperationsResponse200,
      401: OperationsModel.getOperationsResponse401,
      404: OperationsModel.getOperationsResponse404,
    },
    detail: {
      tags: ['Operations'],
      summary: 'List Operations',
      description: 'Get all operations.',
      operationId: 'getOperations',
    },
  })
  .post('/operations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OperationsModel.createOperationQuery,
    body: OperationsModel.createOperationBody,
    response: {
      200: OperationsModel.createOperationResponse200,
      401: OperationsModel.createOperationResponse401,
      404: OperationsModel.createOperationResponse404,
    },
    detail: {
      tags: ['Operations'],
      summary: 'Create an Operation',
      description: 'Create a new operation.',
      operationId: 'createOperation',
    },
  })
  .delete('/operations', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: OperationsModel.deleteOperationsResponse401 },
    detail: {
      tags: ['Operations'],
      summary: 'Delete Multiple Operations',
      description: 'Delete multiple existing operations.',
      operationId: 'deleteOperations',
    },
  })
  .patch('/operations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: OperationsModel.updateOperationsQuery,
    body: OperationsModel.updateOperationsBody,
    response: {
      200: OperationsModel.updateOperationsResponse200,
      401: OperationsModel.updateOperationsResponse401,
    },
    detail: {
      tags: ['Operations'],
      summary: 'Update Multiple Operations',
      description: 'Update multiple operations at the same time.',
      operationId: 'updateOperations',
    },
  })
  .get('/operations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OperationsModel.getOperationParams,
    response: {
      200: OperationsModel.getOperationResponse200,
      401: OperationsModel.getOperationResponse401,
      404: OperationsModel.getOperationResponse404,
    },
    detail: {
      tags: ['Operations'],
      summary: 'Retrieve an Operation',
      description: 'Retrieve a single operation by unique identifier.',
      operationId: 'getOperation',
    },
  })
  .delete('/operations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OperationsModel.deleteOperationParams,
    response: {
      200: t.Void(),
      401: OperationsModel.deleteOperationResponse401,
      404: OperationsModel.deleteOperationResponse404,
    },
    detail: {
      tags: ['Operations'],
      summary: 'Delete an Operation',
      description: 'Delete an existing operation',
      operationId: 'deleteOperation',
    },
  })
  .patch('/operations/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OperationsModel.updateOperationParams,
    query: OperationsModel.updateOperationQuery,
    body: OperationsModel.updateOperationBody,
    response: {
      200: OperationsModel.updateOperationResponse200,
      401: OperationsModel.updateOperationResponse401,
      404: OperationsModel.updateOperationResponse404,
    },
    detail: {
      tags: ['Operations'],
      summary: 'Update an Operation',
      description: 'Update an existing operation',
      operationId: 'updateOperation',
    },
  })
