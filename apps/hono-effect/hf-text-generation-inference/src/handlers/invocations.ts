import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SagemakerRequestSchema } from '../components'

export const invocationsHandler = new Hono().post(
  '/invocations',
  sValidator('json', Schema.toStandardSchemaV1(SagemakerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
