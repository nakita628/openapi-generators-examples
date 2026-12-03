import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportHandler = new Hono()
  .get(
    '/report/country/all',
    sValidator(
      'query',
      z.object({
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/code',
    sValidator(
      'query',
      z.object({
        code: z.string(),
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/name',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/totals',
    sValidator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
