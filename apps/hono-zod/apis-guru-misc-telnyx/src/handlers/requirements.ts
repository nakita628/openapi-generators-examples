import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const requirementsHandler = new Hono()
  .get(
    '/requirements',
    sValidator(
      'query',
      z.object({
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[phone_number_type]': z
          .enum(['local', 'national', 'toll-free'])
          .meta({ examples: ['local'] })
          .exactOptional(),
        'filter[action]': z
          .enum(['ordering', 'porting'])
          .meta({ examples: ['porting'] })
          .exactOptional(),
        'sort[]': z
          .enum(['action', 'country_code', 'locality', 'phone_number_type'])
          .meta({ examples: ['country_code'] })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/requirements/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
