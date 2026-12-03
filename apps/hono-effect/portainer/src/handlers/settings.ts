import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SettingsSettingsUpdatePayloadSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/settings',
    sValidator('json', Schema.toStandardSchemaV1(SettingsSettingsUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/public', (c) => { throw new Error('Not implemented') })
