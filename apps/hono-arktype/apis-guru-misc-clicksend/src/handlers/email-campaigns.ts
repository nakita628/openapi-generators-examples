import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const emailCampaignsHandler = new Hono()
  .get('/email-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/email-campaigns/price',
    sValidator(
      'json',
      type({
        from_email_address_id: type('number').describe('The allowed email address id.'),
        from_name: type('string').describe('The name that will appear on the email.'),
        list_id: type('number').describe('The list id you want to access.'),
        name: type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        subject: type('string').describe('The subject of the email campaign.'),
        template_id: type('number').describe('The template id you want to use.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-campaigns/send',
    sValidator(
      'json',
      type({
        from_email_address_id: type('number').describe('The allowed email address id.'),
        from_name: type('string').describe('The name that will appear on the email.'),
        list_id: type('number').describe('The list id you want to access.'),
        name: type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        subject: type('string').describe('The subject of the email campaign.'),
        template_id: type('number').describe('The template id you want to use.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-campaigns/:campaign_id/history',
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
    '/email-campaigns/:email_campaign_id',
    sValidator(
      'param',
      type({
        email_campaign_id: type('string').pipe((data, ctx) => {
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
    '/email-campaigns/:email_campaign_id',
    sValidator(
      'param',
      type({
        email_campaign_id: type('string').pipe((data, ctx) => {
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
        'from_email_address_id?': type('number').describe('The allowed email address id.'),
        'from_name?': type('string').describe('The name that will appear on the email.'),
        'list_id?': type('number').describe('The list id you want to access.'),
        'name?': type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'subject?': type('string').describe('The subject of the email campaign.'),
        'template_id?': type('number').describe('The template id you want to use.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email-campaigns/:email_campaign_id/cancel',
    sValidator(
      'param',
      type({
        email_campaign_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
