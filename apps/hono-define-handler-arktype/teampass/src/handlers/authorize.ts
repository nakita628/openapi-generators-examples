import { Hono } from 'hono'
import { postAuthorizeHandler } from '../routes'

export const authorizeHandler = new Hono().post(
  '/authorize',
  postAuthorizeHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
