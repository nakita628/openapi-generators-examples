import { Hono } from 'hono'
import { getHandpickedSlugHandler } from '../routes'

export const handpickedHandler = new Hono().get(
  '/handpicked/:slug',
  getHandpickedSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
