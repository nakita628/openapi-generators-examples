import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
