import { Hono } from 'hono'
import { postReactionsRemoveHandler } from '../routes'

export const reactionsRemoveHandler = new Hono().post(
  '/reactions.remove',
  postReactionsRemoveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
