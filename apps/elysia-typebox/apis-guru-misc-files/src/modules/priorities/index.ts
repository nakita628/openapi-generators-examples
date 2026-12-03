import { Elysia, t } from 'elysia'
import { PriorityEntitySchema } from '../../components/schemas'
import { PrioritiesModel } from './model'

export const priorities = new Elysia()
  .model({ PriorityEntity: PriorityEntitySchema })
  .get('/priorities', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrioritiesModel.GetPrioritiesQuery,
    response: {
      200: PrioritiesModel.GetPrioritiesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['priorities'],
      summary: 'List Priorities',
      description: 'List Priorities',
      operationId: 'GetPriorities',
    },
  })
