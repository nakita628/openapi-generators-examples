import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SagemakerRequestSchema } from '../components'

export const invocationsHandler = new Hono().post(
  '/invocations',
  sValidator('json', SagemakerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
