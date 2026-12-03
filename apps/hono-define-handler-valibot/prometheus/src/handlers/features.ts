import { Hono } from 'hono'
import { getFeaturesHandler } from '../routes'

export const featuresHandler = new Hono().get(
  '/features',
  getFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
)
