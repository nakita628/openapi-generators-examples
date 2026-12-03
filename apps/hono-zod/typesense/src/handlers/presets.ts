import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PresetUpsertSchemaSchema } from '../components'

export const presetsHandler = new Hono()
  .get('/presets', (c) => { throw new Error('Not implemented') })
  .get('/presets/:presetId', sValidator('param', z.object({ presetId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/presets/:presetId',
    sValidator('param', z.object({ presetId: z.string() })),
    sValidator('json', PresetUpsertSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/presets/:presetId', sValidator('param', z.object({ presetId: z.string() })), (c) => { throw new Error('Not implemented') })
