import { Elysia, t } from 'elysia'
import { FeedbackModel } from './model'

export const feedback = new Elysia().post('/feedback', ({ body }) => { throw new Error('Not implemented') }, {
  body: FeedbackModel.send_feedbackBody,
  response: { 200: t.Void() },
  detail: {
    tags: ['misc'],
    summary: 'Send feedback',
    description: 'Allows users to send feedback about the trashnothing.com site or apps.',
    operationId: 'send_feedback',
  },
})
