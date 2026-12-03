import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1OutputFormatHandler = new Hono().get(
  '/v1.:output_format',
  sValidator('param', z.object({ output_format: z.enum(['json', 'xml', 'csv']).default('json') })),
  sValidator(
    'query',
    z.object({
      api_key: z.string().default('DEMO_KEY'),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      jurisdiction: z.string().exactOptional(),
      technology: z.string().exactOptional(),
      incentive_type: z.string().exactOptional(),
      regulation_type: z.string().exactOptional(),
      user_type: z.string().exactOptional(),
      poc: z.stringbool().default(false).exactOptional(),
      recent: z.stringbool().default(false).exactOptional(),
      expired: z.stringbool().default(false).exactOptional(),
      law_type: z.string().exactOptional(),
      keyword: z.string().exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
