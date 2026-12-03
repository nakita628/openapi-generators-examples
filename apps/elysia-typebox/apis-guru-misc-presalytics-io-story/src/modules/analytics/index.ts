import { Elysia, t } from 'elysia'
import { ProblemDetailSchema } from '../../components/schemas'
import { AnalyticsModel } from './model'

export const analytics = new Elysia()
  .model({ ProblemDetail: ProblemDetailSchema })
  .get('/:id/analytics', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.story_id_analyticsParams,
    response: {
      200: AnalyticsModel.story_id_analyticsResponse200,
      400: 'ProblemDetail',
      401: t.Void(),
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story'],
      summary: 'Story: View Analytics',
      description: 'returns an html document containing session and event metrics for the story',
      operationId: 'story_id_analytics',
    },
  })
