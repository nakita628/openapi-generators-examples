import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SpecificationOpenapiv3Model } from './model'

export const specificationOpenapiv3 = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/specification_openapiv3', () => { throw new Error('Not implemented') }, {
    response: {
      200: SpecificationOpenapiv3Model.getOpenapiv3SpecificationResponse200,
      default: 'Error',
    },
    detail: {
      tags: ['SpecificationOpenapiv3'],
      summary: 'Data Plane API v3 Specification',
      description: 'Return Data Plane API OpenAPI v3 specification',
      operationId: 'getOpenapiv3Specification',
    },
  })
