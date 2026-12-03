import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mmsHandler = new Hono()
  .put('/mms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/mms/history/export?filename=:filename',
    sValidator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mms/history?q=:q&order_by=:order_by&date_from=:date_from&date_to=:date_to',
    sValidator(
      'param',
      type({ q: 'string', order_by: 'string', date_from: 'string', date_to: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/price',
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
        media_file: type('string').describe('Media file you want to send.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        subject: type('string').describe('Subject line. Maximum 20 characters.'),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mms/receipts', (c) => { throw new Error('Not implemented') })
  .put('/mms/receipts-read', (c) => { throw new Error('Not implemented') })
  .get('/mms/receipts/:message_id', sValidator('param', type({ message_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/mms/send',
    sValidator(
      'json',
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'from?': type('string').describe(
          'The number to send from. Either leave blank or use a ClickSend number only.',
        ),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        media_file: type('string').describe('Media file you want to send.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        subject: type('string').describe('Subject line. Maximum 20 characters.'),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/mms/:message_id/cancel', sValidator('param', type({ message_id: 'string' })), (c) => { throw new Error('Not implemented') })
