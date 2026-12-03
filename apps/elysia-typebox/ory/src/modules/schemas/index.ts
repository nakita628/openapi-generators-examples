import { Elysia } from 'elysia'
import {
  ErrorGenericSchema,
  GenericErrorSchema,
  IdentitySchemaSchema,
  IdentitySchemaContainerSchema,
  IdentitySchemasSchema,
} from '../../components/schemas'
import { SchemasModel } from './model'

export const schemas = new Elysia()
  .model({
    ErrorGeneric: ErrorGenericSchema,
    GenericError: GenericErrorSchema,
    IdentitySchema: IdentitySchemaSchema,
    IdentitySchemaContainer: IdentitySchemaContainerSchema,
    IdentitySchemas: IdentitySchemasSchema,
  })
  .get('/schemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchemasModel.listIdentitySchemasQuery,
    response: { 200: 'IdentitySchemas', default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'Get all Identity Schemas',
      description: 'Returns a list of all identity schemas currently in use.',
      operationId: 'listIdentitySchemas',
    },
  })
  .get('/schemas/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SchemasModel.getIdentitySchemaParams,
    response: { 200: 'IdentitySchema', 404: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'Get Identity JSON Schema',
      description: 'Return a specific identity schema.',
      operationId: 'getIdentitySchema',
    },
  })
