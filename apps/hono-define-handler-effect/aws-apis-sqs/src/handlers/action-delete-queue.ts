import { Hono } from 'hono'
import { postActionDeleteQueueHandler } from '../routes'

export const actionDeleteQueueHandler = new Hono().post(
  '/#Action=DeleteQueue',
  postActionDeleteQueueHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
