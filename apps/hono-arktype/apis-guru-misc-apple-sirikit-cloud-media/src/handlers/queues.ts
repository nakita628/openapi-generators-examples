import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PlayMediaRequestSchema, UpdateActivityRequestSchema } from '../components'

export const queuesHandler = new Hono()
  .post(
    '/queues/playMedia',
    sValidator(
      'header',
      type({
        'x-applecloudextension-session-id': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-applecloudextension-retry-count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'user-agent': type('string')
          .and(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'accept-language': 'string',
      }),
    ),
    sValidator('json', PlayMediaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/queues/updateActivity',
    sValidator(
      'header',
      type({
        'x-applecloudextension-session-id': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'x-applecloudextension-retry-count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'user-agent': type('string')
          .and(/AppleCloudExtension\/([0-9]+\.[0-9]+\.[0-9]+) *.*/)
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
        'accept-language': 'string',
      }),
    ),
    sValidator('json', UpdateActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
