import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FormatEnumSchema } from '../components'

export const apiUsageHandler = new Hono().get(
  '/api_usage',
  sValidator(
    'query',
    z.object({
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      timezone: z.string().default('UTC').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
