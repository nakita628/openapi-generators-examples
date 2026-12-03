import { Hono } from 'hono'
import { getOncallsHandler } from '../routes'

export const oncallsHandler = new Hono().get(
  '/oncalls',
  getOncallsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
