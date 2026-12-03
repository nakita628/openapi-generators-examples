import { Hono } from 'hono'
import { postAbortHandler } from '../routes'

export const abortHandler = new Hono().post(
  '/abort',
  postAbortHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
