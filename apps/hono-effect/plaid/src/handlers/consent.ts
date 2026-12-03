import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConsentEventsGetRequestSchema } from '../components'

export const consentHandler = new Hono().post(
  '/consent/events/get',
  sValidator('json', Schema.toStandardSchemaV1(ConsentEventsGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
