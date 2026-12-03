import { Hono } from 'hono'
import { postPasswordHandler } from '../routes'

export const passwordHandler = new Hono().post(
  '/password',
  postPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
