import { Hono } from 'hono'
import { getLatestpostsTopicSlugHandler } from '../routes'

export const latestpostsHandler = new Hono().get(
  '/latestposts/:topic_slug',
  getLatestpostsTopicSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
