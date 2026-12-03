import { Hono } from 'hono'
import { postQueryHandler } from '../routes'

export const queryHandler = new Hono().post(
  '/Query',
  postQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
