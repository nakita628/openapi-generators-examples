import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    sValidator(
      'query',
      v.object({
        action: v.literal('read'),
        json: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    sValidator(
      'query',
      v.object({
        action: v.picklist(['del', 'write']),
        json: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        id: v.optional(v.string()),
        nick: v.optional(v.string()),
        empfaenger: v.optional(v.string()),
        email: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
