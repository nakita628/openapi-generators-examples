import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stateNamemediaTypeExtensionHandler = new Hono().get(
  '/:stateName:mediaTypeExtension',
  sValidator('param', v.object({ mediaTypeExtension: v.literal('.json'), stateName: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
