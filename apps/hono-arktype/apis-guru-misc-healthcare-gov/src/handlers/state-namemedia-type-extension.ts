import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stateNamemediaTypeExtensionHandler = new Hono().get(
  '/:stateName:mediaTypeExtension',
  sValidator('param', type({ mediaTypeExtension: "'.json'", stateName: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
