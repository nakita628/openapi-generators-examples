import { Hono } from 'hono'
import { postMatchHandler } from '../routes'

export const matchHandler = new Hono().post(
  '/match',
  postMatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
