import { Hono } from 'hono'
import { getFeaturesConfigHandler } from '../routes'

export const featuresHandler = new Hono().get(
  '/features/config',
  getFeaturesConfigHandler(async (c) => { throw new Error('Not implemented') }),
)
