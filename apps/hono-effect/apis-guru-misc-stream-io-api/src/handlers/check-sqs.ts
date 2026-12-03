import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CheckSQSRequestSchema } from '../components'

export const checkSqsHandler = new Hono().post(
  '/check_sqs',
  sValidator('json', Schema.toStandardSchemaV1(CheckSQSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
