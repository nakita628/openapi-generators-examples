import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
} from '../components'

export const intentHandler = new Hono()
  .post(
    '/intent/addMedia',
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
        'request-timeout': type('string')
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
    sValidator('json', type(AddMediaIntentHandlingInvocationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/intent/playMedia',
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
        'request-timeout': type('string')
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
    sValidator('json', type(PlayMediaIntentHandlingInvocationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/intent/updateMediaAffinity',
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
        'request-timeout': type('string')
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
    sValidator('json', type(UpdateMediaAffinityIntentHandlingInvocationSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
