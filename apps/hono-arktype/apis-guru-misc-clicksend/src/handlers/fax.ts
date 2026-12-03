import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const faxHandler = new Hono()
  .get(
    '/fax/history/export?filename=:filename',
    sValidator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/history?date_from=:date_from&date_to=:date_to&q=:q&order_by=:order_by',
    sValidator(
      'param',
      type({
        date_from: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        date_to: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        q: 'string',
        order_by: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/price',
    sValidator(
      'json',
      type({
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        messages: type('unknown[]').describe('Your messages.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fax/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/fax/receipts',
    sValidator(
      'json',
      type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fax/receipts-read',
    sValidator(
      'json',
      type({
        'date_before?': type('number').describe(
          'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fax/receipts/:message_id', sValidator('param', type({ message_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/fax/send',
    sValidator(
      'json',
      type({
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        messages: type('unknown[]').describe('Your messages.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
