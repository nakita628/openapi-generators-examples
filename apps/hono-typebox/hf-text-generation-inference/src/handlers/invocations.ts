import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SagemakerRequestSchema } from '../components'

export const invocationsHandler = new Hono().post(
  '/invocations',
  tbValidator('json', SagemakerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
