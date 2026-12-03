import { Hono } from 'hono'
import { getReactionsGetHandler } from '../routes'

export const reactionsGetHandler = new Hono().get(
  '/reactions.get',
  getReactionsGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
