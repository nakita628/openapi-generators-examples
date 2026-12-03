import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntercomVersionSchema } from '../components'

export const awayStatusReasonsHandler = new Hono().get(
  '/away_status_reasons',
  tbValidator('header', Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
  (c) => { throw new Error('Not implemented') },
)
