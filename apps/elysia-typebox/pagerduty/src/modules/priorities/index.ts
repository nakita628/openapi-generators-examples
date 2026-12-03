import { Elysia } from 'elysia'
import { PaginationSchema, PrioritySchema } from '../../components/schemas'
import { PrioritiesModel } from './model'

export const priorities = new Elysia()
  .model({ Pagination: PaginationSchema, Priority: PrioritySchema })
  .get('/priorities', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PrioritiesModel.listPrioritiesQuery,
    headers: PrioritiesModel.listPrioritiesHeaders,
    response: {
      200: PrioritiesModel.listPrioritiesResponse200,
      400: PrioritiesModel.listPrioritiesResponse400,
      401: PrioritiesModel.listPrioritiesResponse401,
      402: PrioritiesModel.listPrioritiesResponse402,
      403: PrioritiesModel.listPrioritiesResponse403,
      429: PrioritiesModel.listPrioritiesResponse429,
    },
    detail: {
      tags: ['Priorities'],
      summary: 'List priorities',
      description:
        'List existing priorities, in order (most to least severe).\n\nA priority is a label representing the importance and impact of an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#priorities)\n\nScoped OAuth requires: `priorities.read`\n',
      operationId: 'listPriorities',
    },
  })
