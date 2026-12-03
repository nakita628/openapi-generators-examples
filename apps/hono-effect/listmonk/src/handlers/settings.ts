import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SMTPTestSchema, SettingsSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings', (c) => { throw new Error('Not implemented') })
  .put('/settings', sValidator('json', Schema.toStandardSchemaV1(SettingsSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/smtp/test',
    sValidator('json', Schema.toStandardSchemaV1(SMTPTestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
