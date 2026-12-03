import { Hono } from 'hono'
import { postSearchQueuesHandler } from '../routes'

export const searchQueuesHandler = new Hono().post(
  '/search-queues',
  postSearchQueuesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
