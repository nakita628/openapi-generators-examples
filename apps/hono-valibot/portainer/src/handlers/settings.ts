import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SettingsSettingsUpdatePayloadSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .put('/settings', sValidator('json', SettingsSettingsUpdatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/public', (c) => { throw new Error('Not implemented') })
