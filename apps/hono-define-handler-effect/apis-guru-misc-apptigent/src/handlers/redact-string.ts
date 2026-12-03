import { Hono } from 'hono'
import { postRedactStringHandler } from '../routes'

export const redactStringHandler = new Hono().post(
  '/RedactString',
  postRedactStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
