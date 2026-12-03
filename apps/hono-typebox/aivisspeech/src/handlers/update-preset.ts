import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PresetSchema } from '../components'

export const updatePresetHandler = new Hono().post(
  '/update_preset',
  tbValidator('json', PresetSchema),
  (c) => { throw new Error('Not implemented') },
)
