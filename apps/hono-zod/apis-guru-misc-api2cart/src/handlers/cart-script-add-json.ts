import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartScriptAddJsonHandler = new Hono().post(
  '/cart.script.add.json',
  sValidator(
    'query',
    z.object({
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      html: z.string().exactOptional(),
      src: z.string().exactOptional(),
      load_method: z.string().exactOptional(),
      scope: z.string().default('storefront').exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
