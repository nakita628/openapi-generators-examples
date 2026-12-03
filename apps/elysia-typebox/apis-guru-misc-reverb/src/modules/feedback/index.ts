import { Elysia, t } from 'elysia'
import { FeedbackModel } from './model'

export const feedback = new Elysia().get('/feedback/:feedback_id', ({ params }) => { throw new Error('Not implemented') }, {
  params: FeedbackModel.getFeedbackByFeedback_idParams,
  response: { default: t.Void() },
  detail: {
    tags: ['feedback'],
    summary: 'Feedback details',
    description: 'Feedback details',
    operationId: 'getFeedbackByFeedback_id',
  },
})
