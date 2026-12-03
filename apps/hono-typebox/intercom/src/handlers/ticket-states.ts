import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntercomVersionSchema } from '../components'

export const ticketStatesHandler = new Hono().get(
  '/ticket_states',
  tbValidator('header', Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
  (c) => { throw new Error('Not implemented') },
)
