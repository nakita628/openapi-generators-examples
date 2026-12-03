import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IntercomVersionSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
  (c) => { throw new Error('Not implemented') },
)
