import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SeverityEnumSchema } from '../components'

export const reviewHandler = new Hono()
  .get(
    '/review',
    sValidator(
      'query',
      v.object({
        cameras: v.optional(v.string(), 'all'),
        labels: v.optional(v.string(), 'all'),
        zones: v.optional(v.string(), 'all'),
        reviewed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        severity: v.optional(SeverityEnumSchema),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/summary',
    sValidator(
      'query',
      v.object({
        cameras: v.optional(v.string(), 'all'),
        labels: v.optional(v.string(), 'all'),
        zones: v.optional(v.string(), 'all'),
        timezone: v.optional(v.string(), 'UTC'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/activity/motion',
    sValidator(
      'query',
      v.object({
        cameras: v.optional(v.string(), 'all'),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        scale: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/event/:event_id',
    sValidator('param', v.object({ event_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/review/:review_id', sValidator('param', v.object({ review_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/review/:review_id/regenerate_description',
    sValidator('param', v.object({ review_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:review_id/viewed',
    sValidator('param', v.object({ review_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/review/summarize/start/:start_ts/end/:end_ts',
    sValidator(
      'param',
      v.object({
        start_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_ts: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:review_id/clip.mp4',
    sValidator('param', v.object({ review_id: v.string() })),
    sValidator(
      'query',
      v.object({
        padding: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.description('Padding to apply to clip.'),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:event_id/preview',
    sValidator('param', v.object({ event_id: v.string() })),
    sValidator('query', v.object({ format: v.optional(v.picklist(['gif', 'mp4']), 'gif') })),
    (c) => { throw new Error('Not implemented') },
  )
