import { Elysia, t } from 'elysia'
import { GetSuggestedFollowsAllModel } from './model'

export const getSuggestedFollowsAll = new Elysia().get(
  '/get_suggested_follows_all',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: GetSuggestedFollowsAllModel.getGet_suggested_follows_allQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'gets suggested follows during signup',
      operationId: 'getGet_suggested_follows_all',
    },
  },
)
