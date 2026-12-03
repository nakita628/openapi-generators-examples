import { Hono } from 'hono'
import { postCheckSqsHandler } from '../routes'

export const checkSqsHandler = new Hono().post(
  '/check_sqs',
  postCheckSqsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
