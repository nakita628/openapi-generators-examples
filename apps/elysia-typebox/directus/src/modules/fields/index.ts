import { Elysia, t } from 'elysia'
import { ErrorSchema, FieldsSchema } from '../../components/schemas'
import { FieldsModel } from './model'

export const fields = new Elysia()
  .model({ Error: ErrorSchema, Fields: FieldsSchema })
  .get('/fields', () => { throw new Error('Not implemented') }, {
    response: {
      200: FieldsModel.getFieldsResponse200,
      401: FieldsModel.getFieldsResponse401,
      404: FieldsModel.getFieldsResponse404,
    },
    detail: {
      tags: ['Fields'],
      summary: 'List All Fields',
      description: 'Returns a list of the fields available in the project.',
      operationId: 'getFields',
    },
  })
  .get('/fields/:collection', ({ params }) => { throw new Error('Not implemented') }, {
    params: FieldsModel.getCollectionFieldsParams,
    response: {
      200: FieldsModel.getCollectionFieldsResponse200,
      401: FieldsModel.getCollectionFieldsResponse401,
      404: FieldsModel.getCollectionFieldsResponse404,
    },
    detail: {
      tags: ['Fields'],
      summary: 'List Fields in Collection',
      description: 'Returns a list of the fields available in the given collection.',
      operationId: 'getCollectionFields',
    },
  })
  .post('/fields/:collection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FieldsModel.createFieldParams,
    body: FieldsModel.createFieldBody,
    response: {
      200: FieldsModel.createFieldResponse200,
      401: FieldsModel.createFieldResponse401,
      404: FieldsModel.createFieldResponse404,
    },
    detail: {
      tags: ['Fields'],
      summary: 'Create Field in Collection',
      description: 'Create a new field in a given collection.',
      operationId: 'createField',
    },
  })
  .get('/fields/:collection/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FieldsModel.getCollectionFieldParams,
    response: {
      200: FieldsModel.getCollectionFieldResponse200,
      401: FieldsModel.getCollectionFieldResponse401,
      404: FieldsModel.getCollectionFieldResponse404,
    },
    detail: {
      tags: ['Fields'],
      summary: 'Retrieve a Field',
      description: 'Retrieves the details of a single field in a given collection.',
      operationId: 'getCollectionField',
    },
  })
  .delete('/fields/:collection/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FieldsModel.deleteFieldParams,
    response: {
      200: t.Void(),
      401: FieldsModel.deleteFieldResponse401,
      404: FieldsModel.deleteFieldResponse404,
    },
    detail: {
      tags: ['Fields'],
      summary: 'Delete a Field',
      description: 'Delete an existing field.',
      operationId: 'deleteField',
    },
  })
  .patch('/fields/:collection/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FieldsModel.updateFieldParams,
    body: FieldsModel.updateFieldBody,
    response: {
      200: FieldsModel.updateFieldResponse200,
      401: FieldsModel.updateFieldResponse401,
      404: FieldsModel.updateFieldResponse404,
    },
    detail: {
      tags: ['Fields'],
      summary: 'Update a Field',
      description: 'Update an existing field.',
      operationId: 'updateField',
    },
  })
