import { Elysia, t } from 'elysia'
import { GetClubsForTopicModel } from './model'

export const getClubsForTopic = new Elysia().post('/get_clubs_for_topic', ({ body }) => { throw new Error('Not implemented') }, {
  body: GetClubsForTopicModel.postGet_clubs_for_topicBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'looks up clubs by topic.', operationId: 'postGet_clubs_for_topic' },
})
