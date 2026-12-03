import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stateNamemediaTypeExtensionHandler = new Hono().get(
  '/:stateName:mediaTypeExtension',
  sValidator('param', z.object({ mediaTypeExtension: z.literal('.json'), stateName: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
