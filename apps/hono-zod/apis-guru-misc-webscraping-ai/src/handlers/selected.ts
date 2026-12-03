import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const selectedHandler = new Hono().get(
  '/selected',
  sValidator(
    'query',
    z.object({
      selector: z.string().exactOptional(),
      url: z.string(),
      headers: z.record(z.string(), z.string()).exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(30000),
        )
        .default(10000)
        .exactOptional(),
      js: z.stringbool().default(true).exactOptional(),
      js_timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(20000),
        )
        .default(2000)
        .exactOptional(),
      proxy: z.enum(['datacenter', 'residential']).default('datacenter').exactOptional(),
      country: z
        .enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'])
        .default('us')
        .exactOptional(),
      device: z.enum(['desktop', 'mobile', 'tablet']).default('desktop').exactOptional(),
      error_on_404: z.stringbool().default(false).exactOptional(),
      error_on_redirect: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
