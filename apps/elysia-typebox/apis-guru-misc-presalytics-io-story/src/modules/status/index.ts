import { Elysia, t } from 'elysia'
import { ProblemDetailSchema, StatusSchema } from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({ ProblemDetail: ProblemDetailSchema, Status: StatusSchema })
  .get('/:id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: StatusModel.story_id_status_getParams,
    response: {
      200: 'Status',
      204: t.Void(),
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story'],
      summary: 'Story: Get Story Status',
      description:
        'Returns code indicating whether story has active running background and is healthy (e.g., the latest outline is valid)',
      operationId: 'story_id_status_get',
    },
  })
