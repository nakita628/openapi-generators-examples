import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartMetaDataSetJsonHandler = new Hono().post(
  '/cart.meta_data.set.json',
  sValidator(
    'query',
    z.object({
      entity_id: z.string(),
      entity: z.string().default('product').exactOptional(),
      store_id: z.string().exactOptional(),
      key: z.string(),
      value: z.string(),
      namespace: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
