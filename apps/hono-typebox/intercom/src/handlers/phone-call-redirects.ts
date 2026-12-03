import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreatePhoneSwitchRequestSchema, IntercomVersionSchema } from '../components'

export const phoneCallRedirectsHandler = new Hono().post(
  '/phone_call_redirects',
  tbValidator('header', Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
  tbValidator('json', CreatePhoneSwitchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
