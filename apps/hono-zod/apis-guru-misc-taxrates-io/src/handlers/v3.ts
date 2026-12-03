import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v3Handler = new Hono().get(
  '/v3/tax/rates',
  sValidator(
    'query',
    z.object({
      domain: z
        .string()
        .meta({ examples: ['<string>'] })
        .exactOptional(),
      filter: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      cursor: z
        .string()
        .meta({ examples: [''] })
        .exactOptional(),
      Product_code: z
        .string()
        .meta({ examples: ['C012'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
