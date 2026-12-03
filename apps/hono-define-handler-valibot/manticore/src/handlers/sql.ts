import { Hono } from 'hono'
import { postSqlHandler } from '../routes'

export const sqlHandler = new Hono().post(
  '/sql',
  postSqlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
