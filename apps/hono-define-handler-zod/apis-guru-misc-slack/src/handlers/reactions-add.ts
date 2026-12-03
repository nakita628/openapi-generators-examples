import { Hono } from 'hono'
import { postReactionsAddHandler } from '../routes'

export const reactionsAddHandler = new Hono().post(
  '/reactions.add',
  postReactionsAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
