import { Hono } from 'hono'
import { getSettingsIdHandler } from '../routes'

export const settingsHandler = new Hono().get(
  '/settings/:id',
  getSettingsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
