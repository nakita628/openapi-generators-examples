import { Elysia, t } from 'elysia'
import { ResourceWrappedSchema } from '../../components/schemas'
import { ResourcesJsonModel } from './model'

export const resourcesJson = new Elysia()
  .model({ ResourceWrapped: ResourceWrappedSchema })
  .get('/resources.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesJsonModel.getResourcesJsonQuery,
    response: { 200: ResourcesJsonModel.getResourcesJsonResponse200, 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['resources'],
      summary: 'Get Resources by search query',
      description: 'Global search',
      operationId: 'getResources.json',
    },
  })
