import { Elysia, t } from 'elysia'
import { GetSuggestedFollowsSimilarModel } from './model'

export const getSuggestedFollowsSimilar = new Elysia().post(
  '/get_suggested_follows_similar',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: GetSuggestedFollowsSimilarModel.postGet_suggested_follows_similarBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "find similar users. (The Sparkles button on Clubhouse's profile page)",
      operationId: 'postGet_suggested_follows_similar',
    },
  },
)
