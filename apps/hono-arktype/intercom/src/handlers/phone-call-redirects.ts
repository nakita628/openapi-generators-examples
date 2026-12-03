import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePhoneSwitchRequestSchema, IntercomVersionSchema } from '../components'

export const phoneCallRedirectsHandler = new Hono().post(
  '/phone_call_redirects',
  sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
  sValidator('json', CreatePhoneSwitchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
