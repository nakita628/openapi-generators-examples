import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string()),
        'critics-pick': v.optional(v.picklist(['Y', 'N'])),
        reviewer: v.optional(v.string()),
        'publication-date': v.optional(v.string()),
        'opening-date': v.optional(v.string()),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        order: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:resource-type.json',
    sValidator('param', v.object({ 'resource-type': v.picklist(['all', 'picks']) })),
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        order: v.optional(
          v.picklist(['by-title', 'by-publication-date', 'by-opening-date']),
          'by-publication-date',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
