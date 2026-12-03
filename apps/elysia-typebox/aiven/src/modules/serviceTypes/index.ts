import { Elysia } from 'elysia'
import { ListPublicServiceTypesResponseSchema } from '../../components/schemas'
import { ServiceTypesModel } from './model'

export const serviceTypes = new Elysia()
  .model({ ListPublicServiceTypesResponse: ListPublicServiceTypesResponseSchema })
  .get('/service_types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListPublicServiceTypesResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List publicly available service types',
      operationId: 'ListPublicServiceTypes',
    },
  })
