import { Hono } from 'hono'
import { getReactionsHandler } from '../routes'

export const reactionsHandler = new Hono().get(
  '/reactions',
  getReactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
