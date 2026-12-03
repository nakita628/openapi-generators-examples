import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const smsCampaignsHandler = new Hono()
  .get('/sms-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms-campaigns/price',
    sValidator(
      'json',
      type({
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms-campaigns/send',
    sValidator(
      'json',
      type({
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        url_to_shorten: type('string').describe(
          'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-export?filename=:filename',
    sValidator(
      'param',
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        filename: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-statistics',
    sValidator(
      'param',
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-tracking',
    sValidator(
      'param',
      type({
        campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:sms_campaign_id',
    sValidator(
      'param',
      type({
        sms_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id',
    sValidator(
      'param',
      type({
        sms_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        body: type('string').describe('Your campaign message.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        list_id: type('number').describe('Your list id.'),
        name: type('string').describe('Your campaign name.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id/cancel',
    sValidator(
      'param',
      type({
        sms_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
