import { Hono } from 'hono'
import { postRefreshHandler } from '../routes'

export const refreshHandler = new Hono().post(
  '/refresh',
  postRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
