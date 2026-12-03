import { Elysia, t } from 'elysia'
import { GetAllTopicsModel } from './model'

export const getAllTopics = new Elysia().get('/get_all_topics', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'gets all topics.', operationId: 'getGet_all_topics' },
})
