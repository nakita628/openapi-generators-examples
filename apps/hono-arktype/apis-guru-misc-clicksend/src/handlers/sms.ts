import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const smsHandler = new Hono()
  .put('/sms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get('/sms/email-sms', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms',
    sValidator(
      'json',
      type({
        email_address: type('string').describe('Your email address.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/email-sms-stripped-strings', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms-stripped-strings',
    sValidator(
      'json',
      type({
        strip_string: type('string').describe(
          'The string that you want to strip from the body of email.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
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
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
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
        'strip_string?': type('string').describe(
          'The string that you want to strip from the body of email.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      type({
        rule_id: type('string').pipe((data, ctx) => {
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
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      type({
        email_address_id: type('string').pipe((data, ctx) => {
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
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      type({
        email_address_id: type('string').pipe((data, ctx) => {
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
        email_address: type('string').describe('Your email address.'),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      type({
        email_address_id: type('string').pipe((data, ctx) => {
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
    '/sms/history/export?filename=:filename',
    sValidator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history?date_from=:date_from&date_to=:date_to',
    sValidator('param', type({ date_from: 'string', date_to: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/inbound',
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
    '/sms/inbound-read',
    sValidator(
      'json',
      type({
        date_before: type('number').describe(
          'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read/:message_id',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/inbound/:outbound_message_id',
    sValidator('param', type({ outbound_message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/price',
    sValidator(
      'json',
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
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
  .get('/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/receipts',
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
    '/sms/receipts-read',
    sValidator(
      'json',
      type({
        'date_before?': type('number').describe(
          'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/receipts/:message_id', sValidator('param', type({ message_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/send',
    sValidator(
      'json',
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        ),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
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
  .get('/sms/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/templates',
    sValidator(
      'json',
      type({
        body: type('string').describe('Your template body.'),
        template_name: type('string').describe('Your template name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
      'json',
      type({
        body: type('string').describe('Your template body.'),
        template_name: type('string').describe('Your template name.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/sms/:message_id/cancel', sValidator('param', type({ message_id: 'string' })), (c) => { throw new Error('Not implemented') })
