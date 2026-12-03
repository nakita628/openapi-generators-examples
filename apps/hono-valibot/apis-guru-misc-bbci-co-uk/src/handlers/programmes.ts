import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const programmesHandler = new Hono()
  .get(
    '/programmes/:pid',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        initial_child_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/programmes/:pid/episodes',
    sValidator(
      'param',
      v.object({
        pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        initial_child_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(4),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
