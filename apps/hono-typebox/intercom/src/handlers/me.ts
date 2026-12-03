import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntercomVersionSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  tbValidator('header', Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
  (c) => { throw new Error('Not implemented') },
)
