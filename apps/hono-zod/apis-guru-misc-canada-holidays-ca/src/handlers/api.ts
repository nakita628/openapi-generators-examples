import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get('/api/v1', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/holidays',
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2016).max(2029),
          )
          .default(2023)
          .exactOptional(),
        federal: z.enum(['1', '0', 'true', 'false']).exactOptional(),
        optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/holidays/:holidayId',
    sValidator(
      'param',
      z.object({
        holidayId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(32),
          )
          .meta({ examples: [2] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2016).max(2029),
          )
          .default(2023)
          .exactOptional(),
        optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces',
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2016).max(2029),
          )
          .default(2023)
          .exactOptional(),
        optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces/:provinceId',
    sValidator(
      'param',
      z.object({
        provinceId: z
          .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
          .meta({ examples: ['MB'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2016).max(2029),
          )
          .default(2023)
          .exactOptional(),
        optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/spec', (c) => { throw new Error('Not implemented') })
