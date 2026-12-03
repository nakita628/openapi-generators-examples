import { Hono } from 'hono'
import { postLocateHandler } from '../routes'

export const locateHandler = new Hono().post(
  '/locate',
  postLocateHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
