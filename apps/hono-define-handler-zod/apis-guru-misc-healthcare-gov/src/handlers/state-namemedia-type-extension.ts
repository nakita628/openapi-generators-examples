import { Hono } from 'hono'
import { getStateNameMediaTypeExtensionHandler } from '../routes'

export const stateNamemediaTypeExtensionHandler = new Hono().get(
  '/:stateName:mediaTypeExtension',
  getStateNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
