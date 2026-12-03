import { Elysia } from 'elysia'
import {
  CreateSchemaSchema,
  ListSchemasResponseSchema,
  SchemaInfoSchema,
  SecurablePropertiesMapSchema,
  UpdateSchemaSchema,
} from '../../components/schemas'
import { SchemasModel } from './model'

export const schemas = new Elysia()
  .model({
    CreateSchema: CreateSchemaSchema,
    ListSchemasResponse: ListSchemasResponseSchema,
    SchemaInfo: SchemaInfoSchema,
    SecurablePropertiesMap: SecurablePropertiesMapSchema,
    UpdateSchema: UpdateSchemaSchema,
  })
  .get('/schemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchemasModel.listSchemasQuery,
    response: { 200: 'ListSchemasResponse' },
    detail: {
      tags: ['Schemas'],
      summary: 'List schemas',
      description:
        'Gets an array of schemas for a catalog.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      operationId: 'listSchemas',
    },
  })
  .post('/schemas', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateSchema',
    response: { 200: 'SchemaInfo' },
    detail: {
      tags: ['Schemas'],
      summary: 'Create a schema',
      description: 'Creates a new schema in the specified catalog.\n',
      operationId: 'createSchema',
    },
  })
  .get('/schemas/:full_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchemasModel.getSchemaParams,
    query: SchemasModel.getSchemaQuery,
    response: { 200: 'SchemaInfo' },
    detail: {
      tags: ['Schemas'],
      summary: 'Get a schema',
      description: 'Gets the specified schema for a catalog.\n',
      operationId: 'getSchema',
    },
  })
  .delete('/schemas/:full_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SchemasModel.deleteSchemaParams,
    query: SchemasModel.deleteSchemaQuery,
    response: { 200: SchemasModel.deleteSchemaResponse200 },
    detail: {
      tags: ['Schemas'],
      summary: 'Delete a schema',
      description: 'Deletes the specified schema from the parent catalog.\n',
      operationId: 'deleteSchema',
    },
  })
  .patch('/schemas/:full_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SchemasModel.updateSchemaParams,
    body: 'UpdateSchema',
    response: { 200: 'SchemaInfo' },
    detail: {
      tags: ['Schemas'],
      summary: 'Update a schema',
      description: 'Updates the specified schema.\n',
      operationId: 'updateSchema',
    },
  })
