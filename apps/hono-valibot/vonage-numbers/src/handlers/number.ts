import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CountrySchema, NumberDetailsSchema, NumberDetailsUpdateSchema } from '../components'

export const numberHandler = new Hono()
  .post('/number/buy', sValidator('form', NumberDetailsSchema), (c) => { throw new Error('Not implemented') })
  .post('/number/cancel', sValidator('form', NumberDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/number/search',
    sValidator(
      'query',
      v.object({
        country: CountrySchema,
        type: v.optional(v.picklist(['landline', 'mobile-lvn', 'landline-toll-free'])),
        pattern: v.optional(v.string()),
        search_pattern: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        features: v.optional(
          v.picklist(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE']),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        index: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/number/update', sValidator('form', NumberDetailsUpdateSchema), (c) => { throw new Error('Not implemented') })
