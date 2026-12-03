import { Hono } from 'hono'
import { getBadgeHandler } from '../routes'

export const badgeHandler = new Hono().get(
  '/badge',
  getBadgeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
