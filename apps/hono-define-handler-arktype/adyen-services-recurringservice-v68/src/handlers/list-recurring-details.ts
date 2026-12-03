import { Hono } from 'hono'
import { postListRecurringDetailsHandler } from '../routes'

export const listRecurringDetailsHandler = new Hono().post(
  '/listRecurringDetails',
  postListRecurringDetailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
