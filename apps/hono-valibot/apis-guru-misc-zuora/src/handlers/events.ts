import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventsHandler = new Hono()
  .get(
    '/events/event-triggers',
    sValidator(
      'query',
      v.object({
        baseObject: v.optional(v.string()),
        eventTypeName: v.optional(v.string()),
        active: v.optional(v.string()),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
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
    '/events/event-triggers',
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
    '/events/event-triggers/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
  .put(
    '/events/event-triggers/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
    '/events/event-triggers/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
