import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreatePhoneSwitchRequestSchema, IntercomVersionSchema } from '../components'

export const phoneCallRedirectsHandler = new Hono().post(
  '/phone_call_redirects',
  sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
  sValidator('json', CreatePhoneSwitchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
