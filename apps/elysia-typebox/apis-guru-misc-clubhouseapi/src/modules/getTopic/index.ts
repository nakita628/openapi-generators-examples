import { Elysia, t } from 'elysia'
import { GetTopicModel } from './model'

export const getTopic = new Elysia().post('/get_topic', ({ body }) => { throw new Error('Not implemented') }, {
  body: GetTopicModel.postGet_topicBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'looks up topic by ID.', operationId: 'postGet_topic' },
})
