import { Hono } from 'hono'
import { getLinksHandler } from '../routes'

export const linksHandler = new Hono().get(
  '/links',
  getLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
