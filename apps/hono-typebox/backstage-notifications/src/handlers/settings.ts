import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { NotificationSettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .post('/settings', tbValidator('json', NotificationSettingsSchema), (c) => { throw new Error('Not implemented') })
