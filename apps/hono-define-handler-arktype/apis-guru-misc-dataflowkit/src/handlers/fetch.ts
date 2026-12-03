import { Hono } from 'hono'
import { postFetchHandler } from '../routes'

export const fetchHandler = new Hono().post(
  '/fetch',
  postFetchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
