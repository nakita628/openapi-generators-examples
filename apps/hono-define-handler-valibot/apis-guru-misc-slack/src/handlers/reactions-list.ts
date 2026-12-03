import { Hono } from 'hono'
import { getReactionsListHandler } from '../routes'

export const reactionsListHandler = new Hono().get(
  '/reactions.list',
  getReactionsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
