import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema } from '../components'

export const commoditiesHandler = new Hono().get(
  '/commodities',
  sValidator(
    'query',
    z.object({
      symbol: z.string().exactOptional(),
      category: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
