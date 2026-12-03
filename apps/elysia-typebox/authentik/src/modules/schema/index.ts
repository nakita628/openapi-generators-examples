import { Elysia } from 'elysia'
import { GenericErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { SchemaModel } from './model'

export const schema = new Elysia()
  .model({ GenericError: GenericErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/schema', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchemaModel.schema_retrieveQuery,
    response: {
      200: SchemaModel.schema_retrieveResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['schema'],
      description:
        'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
      operationId: 'schema_retrieve',
      security: [{ authentik: [] }, {}],
    },
  })
