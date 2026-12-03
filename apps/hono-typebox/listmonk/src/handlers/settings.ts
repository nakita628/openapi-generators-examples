import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SMTPTestSchema, SettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .put('/settings', tbValidator('json', SettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/smtp/test', tbValidator('json', SMTPTestSchema), (c) => { throw new Error('Not implemented') })
