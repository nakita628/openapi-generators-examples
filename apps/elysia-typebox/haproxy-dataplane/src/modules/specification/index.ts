import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { SpecificationModel } from './model'

export const specification = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/specification', () => { throw new Error('Not implemented') }, {
    response: { 200: SpecificationModel.getSpecificationResponse200, default: 'Error' },
    detail: {
      tags: ['Specification'],
      summary: 'Data Plane API Specification',
      description: 'Return Data Plane API OpenAPI specification',
      operationId: 'getSpecification',
    },
  })
