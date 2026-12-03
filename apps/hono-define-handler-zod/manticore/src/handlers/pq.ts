import { Hono } from 'hono'
import { postPqTableSearchHandler } from '../routes'

export const pqHandler = new Hono().post(
  '/pq/:table/search',
  postPqTableSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
