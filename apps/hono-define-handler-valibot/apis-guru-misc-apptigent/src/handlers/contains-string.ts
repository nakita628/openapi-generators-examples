import { Hono } from 'hono'
import { postContainsStringHandler } from '../routes'

export const containsStringHandler = new Hono().post(
  '/ContainsString',
  postContainsStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
