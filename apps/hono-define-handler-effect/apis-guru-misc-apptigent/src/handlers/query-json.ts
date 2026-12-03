import { Hono } from 'hono'
import { postQueryJSONHandler } from '../routes'

export const queryJsonHandler = new Hono().post(
  '/QueryJSON',
  postQueryJSONHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
