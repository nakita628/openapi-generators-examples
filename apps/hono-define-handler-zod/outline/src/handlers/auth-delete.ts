import { Hono } from 'hono'
import { postAuthDeleteHandler } from '../routes'

export const authDeleteHandler = new Hono().post(
  '/auth.delete',
  postAuthDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
