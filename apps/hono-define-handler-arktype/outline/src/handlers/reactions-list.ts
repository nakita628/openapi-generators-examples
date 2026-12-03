import { Hono } from 'hono'
import { postReactionsListHandler } from '../routes'

export const reactionsListHandler = new Hono().post(
  '/reactions.list',
  postReactionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
