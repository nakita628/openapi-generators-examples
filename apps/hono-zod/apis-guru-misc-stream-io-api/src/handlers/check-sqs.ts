import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CheckSQSRequestSchema } from '../components'

export const checkSqsHandler = new Hono().post(
  '/check_sqs',
  sValidator('json', CheckSQSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
