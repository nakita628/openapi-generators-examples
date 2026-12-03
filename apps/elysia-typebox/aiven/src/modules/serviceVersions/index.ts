import { Elysia } from 'elysia'
import { ListServiceVersionsResponseSchema } from '../../components/schemas'
import { ServiceVersionsModel } from './model'

export const serviceVersions = new Elysia()
  .model({ ListServiceVersionsResponse: ListServiceVersionsResponseSchema })
  .get('/service_versions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServiceVersionsModel.ListServiceVersionsQuery,
    response: { 200: 'ListServiceVersionsResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List service versions',
      operationId: 'ListServiceVersions',
    },
  })
