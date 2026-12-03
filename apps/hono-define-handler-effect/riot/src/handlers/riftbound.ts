import { Hono } from 'hono'
import { getRiftboundContentV1ContentsHandler } from '../routes'

export const riftboundHandler = new Hono().get(
  '/riftbound/content/v1/contents',
  getRiftboundContentV1ContentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
