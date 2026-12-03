import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const serviceVersionsHandler = new Hono().get(
  '/service_versions',
  sValidator(
    'query',
    z.object({
      visible_until: z
        .enum(['end-of-availability', 'end-of-life'])
        .default('end-of-availability')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
