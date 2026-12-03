import { Hono } from 'hono'
import { getTopWriterTopicSlugHandler } from '../routes'

export const topWriterHandler = new Hono().get(
  '/top_writer/:topic_slug',
  getTopWriterTopicSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
