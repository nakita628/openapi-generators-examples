import { Elysia } from 'elysia'
import { ErrorModelSchema, LinkCollectionSchema } from '../../components/schemas'
import { SchemasModel } from './model'

export const schemas = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, LinkCollection: LinkCollectionSchema })
  .get('/Schemas', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SchemasModel.GetSchemasHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Schemas'],
      summary: 'Get a list of all available schemas',
      description: 'Returns a collection of links to all the available data object schemas',
      operationId: 'GetSchemas',
    },
  })
  .get('/Schemas/:DtoDataType', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SchemasModel.GetSchemaParams,
    headers: SchemasModel.GetSchemaHeaders,
    response: {
      200: SchemasModel.GetSchemaResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Schemas'],
      summary: 'Get XSD schema',
      description: 'Returns the XSD schema for the specified data type',
      operationId: 'GetSchema',
    },
  })
