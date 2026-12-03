import { Hono } from 'hono'
import { postCashoutsHandler } from '../routes'

export const cashoutsHandler = new Hono().post(
  '/cashouts',
  postCashoutsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
