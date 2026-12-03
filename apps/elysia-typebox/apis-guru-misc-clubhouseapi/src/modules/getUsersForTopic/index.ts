import { Elysia, t } from 'elysia'
import { GetUsersForTopicModel } from './model'

export const getUsersForTopic = new Elysia().get('/get_users_for_topic', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetUsersForTopicModel.getGet_users_for_topicQuery,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'looks up users by topic.', operationId: 'getGet_users_for_topic' },
})
