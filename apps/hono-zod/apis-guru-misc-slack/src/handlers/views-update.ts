import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const viewsUpdateHandler = new Hono().get(
  '/views.update',
  sValidator(
    'query',
    z.object({
      view_id: z.string().exactOptional(),
      external_id: z.string().exactOptional(),
      view: z.string().exactOptional(),
      hash: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
