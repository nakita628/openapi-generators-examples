import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pageNamemediaTypeExtensionHandler = new Hono().get(
  '/:pageName:mediaTypeExtension',
  sValidator('param', z.object({ mediaTypeExtension: z.literal('.json'), pageName: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
