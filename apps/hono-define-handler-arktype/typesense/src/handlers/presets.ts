import { Hono } from 'hono'
import {
  getPresetsHandler,
  getPresetsPresetIdHandler,
  putPresetsPresetIdHandler,
  deletePresetsPresetIdHandler,
} from '../routes'

export const presetsHandler = new Hono()
  .get(
    '/presets',
    getPresetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/presets/:presetId',
    getPresetsPresetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/presets/:presetId',
    putPresetsPresetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/presets/:presetId',
    deletePresetsPresetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
