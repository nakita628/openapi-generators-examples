import { Hono } from 'hono'
import { postGetSuggestedFollowsSimilarHandler } from '../routes'

export const getSuggestedFollowsSimilarHandler = new Hono().post(
  '/get_suggested_follows_similar',
  postGetSuggestedFollowsSimilarHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
