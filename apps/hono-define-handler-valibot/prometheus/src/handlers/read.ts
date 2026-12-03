import { Hono } from 'hono'
import { postReadHandler } from '../routes'

export const readHandler = new Hono().post(
  '/read',
  postReadHandler(async (c) => { throw new Error('Not implemented') }),
)
