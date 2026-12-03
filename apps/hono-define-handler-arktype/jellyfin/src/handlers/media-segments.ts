import { Hono } from 'hono'
import { getMediaSegmentsItemIdHandler } from '../routes'

export const mediaSegmentsHandler = new Hono().get(
  '/MediaSegments/:itemId',
  getMediaSegmentsItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
