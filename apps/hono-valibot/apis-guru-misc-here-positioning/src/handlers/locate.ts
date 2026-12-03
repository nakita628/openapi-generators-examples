import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LocateSchema } from '../components'

export const locateHandler = new Hono().post(
  '/locate',
  sValidator(
    'query',
    v.object({
      confidence: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 50, maximum: 99 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(50),
            v.maxValue(99),
          ),
          '68',
        ),
        v.metadata({ default: 68 }),
      ),
      fallback: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['any', 'area', 'singleWifi'])),
        ),
      ),
      desired: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('altitude')),
        ),
      ),
      required: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('altitude')),
        ),
      ),
    }),
  ),
  sValidator(
    'header',
    v.partial(v.object({ 'content-encoding': v.literal('gzip'), 'x-request-id': v.string() })),
  ),
  sValidator('json', LocateSchema),
  (c) => { throw new Error('Not implemented') },
)
