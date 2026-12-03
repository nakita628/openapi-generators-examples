import { Hono } from 'hono'
import { postDisableHandler } from '../routes'

export const disableHandler = new Hono().post(
  '/disable',
  postDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
