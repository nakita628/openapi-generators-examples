import { Hono } from 'hono'
import { postUserCreateHandler } from '../routes'

export const userHandler = new Hono().post(
  '/user/create',
  postUserCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
