import { Hono } from 'hono'
import { postListFleetsHandler } from '../routes'

export const listFleetsHandler = new Hono().post(
  '/listFleets',
  postListFleetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
