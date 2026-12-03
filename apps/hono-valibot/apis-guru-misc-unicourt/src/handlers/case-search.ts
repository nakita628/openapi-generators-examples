import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const caseSearchHandler = new Hono()
  .get(
    '/caseSearch',
    sValidator(
      'query',
      v.object({
        q: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000)),
        sort: v.pipe(
          v.optional(v.picklist(['filedDate', 'relevancy']), 'filedDate'),
          v.metadata({ examples: ['filedDate'] }),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['desc'] }),
        ),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseSearch/:caseSearchId',
    sValidator('param', v.object({ caseSearchId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
