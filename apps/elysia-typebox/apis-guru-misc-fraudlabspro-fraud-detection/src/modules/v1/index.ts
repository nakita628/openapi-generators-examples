import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .post('/v1/order/feedback', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.postV1OrderFeedbackQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Feedback the status of an order transaction.',
      operationId: 'postV1OrderFeedback',
    },
  })
  .post('/v1/order/screen', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.postV1OrderScreenQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Screen order for payment fraud.',
      operationId: 'postV1OrderScreen',
    },
  })
