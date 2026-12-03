import { Hono } from 'hono'
import { getUmprnUmprnHandler } from '../routes'

export const umprnHandler = new Hono().get(
  '/umprn/:umprn',
  getUmprnUmprnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
