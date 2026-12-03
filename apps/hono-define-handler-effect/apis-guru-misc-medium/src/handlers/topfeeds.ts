import { Hono } from 'hono'
import { getTopfeedsTagModeHandler } from '../routes'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  getTopfeedsTagModeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
