import { Hono } from 'hono'
import { getGetSuggestedFollowsAllHandler } from '../routes'

export const getSuggestedFollowsAllHandler = new Hono().get(
  '/get_suggested_follows_all',
  getGetSuggestedFollowsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
