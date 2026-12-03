import { Hono } from 'hono'
import { postGetGroupQueryHandler } from '../routes'

export const getGroupQueryHandler = new Hono().post(
  '/get-group-query',
  postGetGroupQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
