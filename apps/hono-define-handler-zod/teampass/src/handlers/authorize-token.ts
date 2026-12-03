import { Hono } from 'hono'
import { postAuthorizeTokenHandler } from '../routes'

export const authorizeTokenHandler = new Hono().post(
  '/authorizeToken',
  postAuthorizeTokenHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
