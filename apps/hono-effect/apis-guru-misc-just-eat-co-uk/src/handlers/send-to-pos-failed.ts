import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SendToPosFailedSchema } from '../components'

export const sendToPosFailedHandler = new Hono().post(
  '/send-to-pos-failed',
  sValidator('json', Schema.toStandardSchemaV1(SendToPosFailedSchema)),
  (c) => { throw new Error('Not implemented') },
)
