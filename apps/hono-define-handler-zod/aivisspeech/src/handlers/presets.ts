import { Hono } from 'hono'
import { getPresetsHandler } from '../routes'

export const presetsHandler = new Hono().get(
  '/presets',
  getPresetsHandler(async (c) => { throw new Error('Not implemented') }),
)
