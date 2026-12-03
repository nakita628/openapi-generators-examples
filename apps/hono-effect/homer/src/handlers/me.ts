import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserSettingUpsertSchema } from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .get('/me/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/me/settings/:category',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserSettingUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/settings/:category',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/me/dashboards/reset', (c) => { throw new Error('Not implemented') })
