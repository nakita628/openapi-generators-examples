import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const smsHandler = new Hono().post(
  '/sms',
  sValidator(
    'query',
    v.object({
      text: v.string(),
      to: v.string(),
      from: v.optional(v.string()),
      foreign_id: v.optional(v.pipe(v.string(), v.regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
      label: v.optional(v.pipe(v.string(), v.regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/))),
      udh: v.optional(v.string()),
      delay: v.optional(v.string()),
      debug: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      no_reload: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      unicode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      flash: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      utf8: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      details: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      return_msg_id: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      json: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      performance_tracking: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1, 0] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(0)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
