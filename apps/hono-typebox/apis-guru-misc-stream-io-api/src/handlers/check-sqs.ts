import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CheckSQSRequestSchema } from '../components'

export const checkSqsHandler = new Hono().post(
  '/check_sqs',
  tbValidator('json', CheckSQSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
