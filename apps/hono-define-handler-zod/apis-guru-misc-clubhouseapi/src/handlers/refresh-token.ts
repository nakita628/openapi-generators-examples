import { Hono } from 'hono'
import { postRefreshTokenHandler } from '../routes'

export const refreshTokenHandler = new Hono().post(
  '/refresh_token',
  postRefreshTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
