import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const smsHandler = new Hono().post(
  '/sms',
  describeRoute({
    operationId: 'Sms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  balance: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  debug: v.string(),
                  messages: v.array(
                    v.partial(
                      v.object({
                        encoding: v.string(),
                        error: v.string(),
                        error_text: v.string(),
                        id: v.string(),
                        messages: v.array(v.string()),
                        parts: v.pipe(v.number(), v.integer()),
                        price: v.pipe(v.number(), v.integer()),
                        recipient: v.string(),
                        sender: v.string(),
                        success: v.boolean(),
                        text: v.string(),
                      }),
                    ),
                  ),
                  sms_type: v.picklist(['economy', 'direct']),
                  success: v.string(),
                  total_price: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                }),
              ),
            ),
          },
          'text/plain': {
            schema: resolver(
              v.partial(
                v.object({
                  balance: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  debug: v.string(),
                  messages: v.array(
                    v.partial(
                      v.object({
                        encoding: v.string(),
                        error: v.string(),
                        error_text: v.string(),
                        id: v.string(),
                        messages: v.array(v.string()),
                        parts: v.pipe(v.number(), v.integer()),
                        price: v.pipe(v.number(), v.integer()),
                        recipient: v.string(),
                        sender: v.string(),
                        success: v.boolean(),
                        text: v.string(),
                      }),
                    ),
                  ),
                  sms_type: v.picklist(['economy', 'direct']),
                  success: v.string(),
                  total_price: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['sms'],
  }),
  validator(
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
