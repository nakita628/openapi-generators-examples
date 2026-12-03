import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const smsHandler = new Hono().post(
  '/sms',
  describeRoute({
    operationId: 'Sms',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'balance?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'debug?': 'string',
                'messages?': type(
                  type({
                    'encoding?': 'string',
                    'error?': 'string',
                    'error_text?': 'string',
                    'id?': 'string',
                    'messages?': 'string[]',
                    'parts?': 'number.integer',
                    'price?': 'number.integer',
                    'recipient?': 'string',
                    'sender?': 'string',
                    'success?': 'boolean',
                    'text?': 'string',
                  }),
                ).array(),
                'sms_type?': "'economy' | 'direct'",
                'success?': 'string',
                'total_price?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
            ),
          },
          'text/plain': {
            schema: resolver(
              type({
                'balance?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
                'debug?': 'string',
                'messages?': type(
                  type({
                    'encoding?': 'string',
                    'error?': 'string',
                    'error_text?': 'string',
                    'id?': 'string',
                    'messages?': 'string[]',
                    'parts?': 'number.integer',
                    'price?': 'number.integer',
                    'recipient?': 'string',
                    'sender?': 'string',
                    'success?': 'boolean',
                    'text?': 'string',
                  }),
                ).array(),
                'sms_type?': "'economy' | 'direct'",
                'success?': 'string',
                'total_price?': type('number')
                  .atLeast(-3.4028234663852886e38)
                  .atMost(3.4028234663852886e38),
              }),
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
    type({
      text: 'string',
      to: 'string',
      'from?': 'string',
      'foreign_id?': type('string').and(/^[A-Z|a-z|0-9|.|\-|_|@]+/),
      'label?': type('string').and(/^[A-Z|a-z|0-9|.|\-|_|@]+/),
      'udh?': 'string',
      'delay?': 'string',
      'debug?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'no_reload?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'unicode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'flash?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'utf8?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'details?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'return_msg_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'json?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'performance_tracking?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
