import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PresetUpsertSchemaSchema } from '../components'

export const presetsHandler = new Hono()
  .get('/presets', (c) => { throw new Error('Not implemented') })
  .get(
    '/presets/:presetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/presets/:presetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PresetUpsertSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/presets/:presetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
