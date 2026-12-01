import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CallbackRequestSchema } from '../components'

export const callbackHandler = new Hono().post(
  '/callback',
  sValidator('json', Schema.toStandardSchemaV1(CallbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
