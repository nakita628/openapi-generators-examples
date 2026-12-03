import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SMTPTestSchema, SettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .put('/settings', sValidator('json', SettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/settings/smtp/test', sValidator('json', SMTPTestSchema), (c) => { throw new Error('Not implemented') })
