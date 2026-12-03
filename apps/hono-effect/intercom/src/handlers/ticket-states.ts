import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IntercomVersionSchema } from '../components'

export const ticketStatesHandler = new Hono().get(
  '/ticket_states',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
