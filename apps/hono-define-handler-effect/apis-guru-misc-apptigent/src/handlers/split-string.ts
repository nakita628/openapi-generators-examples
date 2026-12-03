import { Hono } from 'hono'
import { postSplitStringHandler } from '../routes'

export const splitStringHandler = new Hono().post(
  '/SplitString',
  postSplitStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
