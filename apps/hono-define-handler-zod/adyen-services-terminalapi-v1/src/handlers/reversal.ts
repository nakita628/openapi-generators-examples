import { Hono } from 'hono'
import { postReversalHandler } from '../routes'

export const reversalHandler = new Hono().post(
  '/reversal',
  postReversalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
