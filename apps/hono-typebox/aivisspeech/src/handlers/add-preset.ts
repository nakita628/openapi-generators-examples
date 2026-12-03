import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PresetSchema } from '../components'

export const addPresetHandler = new Hono().post(
  '/add_preset',
  tbValidator('json', PresetSchema),
  (c) => { throw new Error('Not implemented') },
)
