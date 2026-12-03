import { Hono } from 'hono'
import { postGetTableObjectsHandler } from '../routes'

export const getTableObjectsHandler = new Hono().post(
  '/GetTableObjects',
  postGetTableObjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
