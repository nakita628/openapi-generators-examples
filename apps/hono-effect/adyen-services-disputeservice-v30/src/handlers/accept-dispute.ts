import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AcceptDisputeRequestSchema } from '../components'

export const acceptDisputeHandler = new Hono().post(
  '/acceptDispute',
  sValidator('json', Schema.toStandardSchemaV1(AcceptDisputeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
