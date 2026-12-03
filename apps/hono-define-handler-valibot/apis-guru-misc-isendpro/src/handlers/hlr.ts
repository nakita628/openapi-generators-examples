import { Hono } from 'hono'
import { postHlrHandler } from '../routes'

export const hlrHandler = new Hono().post(
  '/hlr',
  postHlrHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
