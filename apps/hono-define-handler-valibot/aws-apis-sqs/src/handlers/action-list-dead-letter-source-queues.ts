import { Hono } from 'hono'
import { postActionListDeadLetterSourceQueuesHandler } from '../routes'

export const actionListDeadLetterSourceQueuesHandler = new Hono().post(
  '/#Action=ListDeadLetterSourceQueues',
  postActionListDeadLetterSourceQueuesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
