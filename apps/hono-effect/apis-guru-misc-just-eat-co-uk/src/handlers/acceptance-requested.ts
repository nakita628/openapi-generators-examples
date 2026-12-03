import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AcceptanceRequestedSchema } from '../components'

export const acceptanceRequestedHandler = new Hono().post(
  '/acceptance-requested',
  sValidator('json', Schema.toStandardSchemaV1(AcceptanceRequestedSchema)),
  (c) => { throw new Error('Not implemented') },
)
