import { Hono } from 'hono'
import { postHandler } from '../routes'

export const rootHandler = new Hono().post(
  '/',
  postHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
