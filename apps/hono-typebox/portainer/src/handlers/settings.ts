import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SettingsSettingsUpdatePayloadSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .put('/settings', tbValidator('json', SettingsSettingsUpdatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/public', (c) => { throw new Error('Not implemented') })
