import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const h323Handler = new Hono()
  .get(
    '/h323/devices',
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/h323/devices',
    sValidator(
      'json',
      type({
        encryption: type("'auto' | 'yes' | 'no'").describe(
          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        ),
        ip: type('string').describe('Device IP.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Device name.'),
        protocol: type("'H.323' | 'SIP'").describe(
          'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
        ),
      }).describe('The H.323/SIP device object.'),
    ),
    sValidator(
      'form',
      type({
        encryption: type("'auto' | 'yes' | 'no'").describe(
          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        ),
        ip: type('string').describe('Device IP.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Device name.'),
        protocol: type("'H.323' | 'SIP'").describe(
          'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
        ),
      }).describe('The H.323/SIP device object.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/h323/devices/:deviceId', sValidator('param', type({ deviceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/h323/devices/:deviceId',
    sValidator('param', type({ deviceId: 'string' })),
    sValidator(
      'json',
      type({
        encryption: type("'auto' | 'yes' | 'no'").describe(
          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        ),
        ip: type('string').describe('Device IP.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Device name.'),
        protocol: type("'H.323' | 'SIP'").describe(
          'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
        ),
      }).describe('The H.323/SIP device object.'),
    ),
    sValidator(
      'form',
      type({
        encryption: type("'auto' | 'yes' | 'no'").describe(
          'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
        ),
        ip: type('string').describe('Device IP.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Device name.'),
        protocol: type("'H.323' | 'SIP'").describe(
          'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
        ),
      }).describe('The H.323/SIP device object.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
