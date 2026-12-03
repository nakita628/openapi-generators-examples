import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PresetUpsertSchemaSchema } from '../components'

export const presetsHandler = new Hono()
  .get('/presets', (c) => { throw new Error('Not implemented') })
  .get(
    '/presets/:presetId',
    tbValidator('param', Type.Object({ presetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/presets/:presetId',
    tbValidator('param', Type.Object({ presetId: Type.String() })),
    tbValidator('json', PresetUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/presets/:presetId',
    tbValidator('param', Type.Object({ presetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
