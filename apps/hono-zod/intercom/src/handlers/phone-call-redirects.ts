import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreatePhoneSwitchRequestSchema, IntercomVersionSchema } from '../components'

export const phoneCallRedirectsHandler = new Hono().post(
  '/phone_call_redirects',
  sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
  sValidator('json', CreatePhoneSwitchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
