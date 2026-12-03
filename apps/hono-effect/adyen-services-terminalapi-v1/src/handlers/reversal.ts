import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReversalRequestSchema } from '../components'

export const reversalHandler = new Hono().post(
  '/reversal',
  sValidator('json', Schema.toStandardSchemaV1(ReversalRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
