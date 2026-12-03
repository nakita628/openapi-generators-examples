import { Hono } from 'hono'
import { getFrontendSettingsHandler } from '../routes'

export const frontendHandler = new Hono().get(
  '/frontend/settings',
  getFrontendSettingsHandler(async (c) => { throw new Error('Not implemented') }),
)
