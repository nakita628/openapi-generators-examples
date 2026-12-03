import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PresetUpsertSchemaSchema } from '../components'

export const presetsHandler = new Hono()
  .get('/presets', (c) => { throw new Error('Not implemented') })
  .get('/presets/:presetId', sValidator('param', type({ presetId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/presets/:presetId',
    sValidator('param', type({ presetId: 'string' })),
    sValidator('json', PresetUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/presets/:presetId', sValidator('param', type({ presetId: 'string' })), (c) => { throw new Error('Not implemented') })
