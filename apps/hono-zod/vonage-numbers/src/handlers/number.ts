import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CountrySchema, NumberDetailsSchema, NumberDetailsUpdateSchema } from '../components'

export const numberHandler = new Hono()
  .post('/number/buy', sValidator('form', NumberDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post('/number/cancel', sValidator('form', NumberDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number/search',
    sValidator(
      'query',
      z.object({
        country: CountrySchema,
        type: z.enum(['landline', 'mobile-lvn', 'landline-toll-free']).exactOptional(),
        pattern: z.string().exactOptional(),
        search_pattern: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1), z.literal(2)]),
          )
          .default(0)
          .exactOptional(),
        features: z
          .enum(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE'])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .exactOptional(),
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/number/update', sValidator('form', NumberDetailsUpdateSchema), (c) => { throw new Error('Not implemented') })
