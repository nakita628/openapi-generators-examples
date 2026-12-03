import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const queryHandler = new Hono()
  .get(
    '/query/jobs',
    sValidator(
      'query',
      v.object({
        queryStatus: v.optional(
          v.picklist(['accepted', 'in_progress', 'completed', 'failed', 'cancelled']),
        ),
        pageSize: v.pipe(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/jobs',
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/jobs/:job-id',
    sValidator(
      'param',
      v.object({
        'job-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/query/jobs/:job-id',
    sValidator(
      'param',
      v.object({
        'job-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.string(),
        'zuora-entity-ids': v.optional(v.string()),
        'zuora-track-id': v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
