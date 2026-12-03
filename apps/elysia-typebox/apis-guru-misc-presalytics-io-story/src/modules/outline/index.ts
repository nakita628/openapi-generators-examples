import { Elysia, t } from 'elysia'
import { ProblemDetailSchema, StatusSchema } from '../../components/schemas'
import { OutlineModel } from './model'

export const outline = new Elysia()
  .model({ ProblemDetail: ProblemDetailSchema, Status: StatusSchema })
  .get('/:id/outline', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutlineModel.story_id_outline_getParams,
    response: {
      200: OutlineModel.story_id_outline_getResponse200,
      202: 'Status',
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
      410: t.Void(),
    },
    detail: {
      tags: ['Story'],
      summary: 'Story: Get Story Outline',
      description: "Returns Story's outline",
      operationId: 'story_id_outline_get',
    },
  })
  .post('/:id/outline', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OutlineModel.story_id_outline_postParams,
    body: OutlineModel.story_id_outline_postBody,
    response: { 204: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Post Story Outline',
      description: 'Update a story outline.',
      operationId: 'story_id_outline_post',
    },
  })
