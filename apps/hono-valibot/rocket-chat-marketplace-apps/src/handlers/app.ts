import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appHandler = new Hono().get(
  '/app/:id/logs',
  sValidator(
    'param',
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['fc96e832-5472-49e4-aace-1521a7ebeaa6'] })),
    }),
  ),
  sValidator(
    'query',
    v.partial(
      v.object({
        method: v.pipe(v.string(), v.metadata({ examples: ['app:construct'] })),
        logLevel: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        startDate: v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        endDate: v.pipe(v.string(), v.metadata({ examples: ['2025-05-25T06:06:45.954Z'] })),
        offset: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [50] }),
        ),
        count: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [10] }),
        ),
        sort: v.string(),
      }),
    ),
  ),
  sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
