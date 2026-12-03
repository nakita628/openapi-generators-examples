import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { NotificationSettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .post('/settings', sValidator('json', NotificationSettingsSchema), (c) => { throw new Error('Not implemented') })
