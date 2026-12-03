import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntercomVersionSchema } from '../components'

export const awayStatusReasonsHandler = new Hono().get(
  '/away_status_reasons',
  sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
  (c) => { throw new Error('Not implemented') },
)
