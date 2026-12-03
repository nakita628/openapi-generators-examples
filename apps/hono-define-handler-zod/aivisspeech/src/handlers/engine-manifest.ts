import { Hono } from 'hono'
import { getEngineManifestHandler } from '../routes'

export const engineManifestHandler = new Hono().get(
  '/engine_manifest',
  getEngineManifestHandler(async (c) => { throw new Error('Not implemented') }),
)
