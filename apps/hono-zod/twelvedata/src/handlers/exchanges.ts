import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypeEnumSchema, FormatEnumSchema } from '../components'

export const exchangesHandler = new Hono().get(
  '/exchanges',
  sValidator(
    'query',
    z.object({
      type: TypeEnumSchema.exactOptional(),
      name: z.string().exactOptional(),
      code: z.string().exactOptional(),
      country: z.string().exactOptional(),
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      show_plan: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
