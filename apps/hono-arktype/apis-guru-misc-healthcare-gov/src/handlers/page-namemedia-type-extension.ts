import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pageNamemediaTypeExtensionHandler = new Hono().get(
  '/:pageName:mediaTypeExtension',
  sValidator('param', type({ mediaTypeExtension: "'.json'", pageName: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
