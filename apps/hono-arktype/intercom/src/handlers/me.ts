import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntercomVersionSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
  (c) => { throw new Error('Not implemented') },
)
