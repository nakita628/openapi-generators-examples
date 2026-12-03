import { Hono } from 'hono'
import { postUpdateHandler } from '../routes'

export const updateHandler = new Hono().post(
  '/update',
  postUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
