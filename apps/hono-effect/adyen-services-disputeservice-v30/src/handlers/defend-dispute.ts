import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DefendDisputeRequestSchema } from '../components'

export const defendDisputeHandler = new Hono().post(
  '/defendDispute',
  sValidator('json', Schema.toStandardSchemaV1(DefendDisputeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
