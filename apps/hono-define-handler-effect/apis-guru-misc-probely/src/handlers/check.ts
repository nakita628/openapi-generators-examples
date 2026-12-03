import { Hono } from 'hono'
import { postCheckIndexHandler } from '../routes'

export const checkHandler = new Hono().post(
  '/check/',
  postCheckIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
