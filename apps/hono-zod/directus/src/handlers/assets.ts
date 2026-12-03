import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const assetsHandler = new Hono().get(
  '/assets/:id',
  sValidator('param', z.object({ id: z.string() })),
  sValidator(
    'query',
    z.object({
      key: z.string().exactOptional(),
      transforms: z.string().exactOptional(),
      download: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
