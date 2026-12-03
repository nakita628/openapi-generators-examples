import { Hono } from 'hono'
import { postActionTagQueueHandler } from '../routes'

export const actionTagQueueHandler = new Hono().post(
  '/#Action=TagQueue',
  postActionTagQueueHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
