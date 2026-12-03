import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema } from '../components'

export const awayStatusReasonsHandler = new Hono().get(
  '/away_status_reasons',
  sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
