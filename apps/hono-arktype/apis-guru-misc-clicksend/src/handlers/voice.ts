import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const voiceHandler = new Hono()
  .put('/voice/cancel-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/voice/history/export?filename=:filename',
    sValidator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice/history?date_from=:date_from&date_to=:date_to',
    sValidator('param', type({ date_from: 'string', date_to: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/voice/lang', (c) => { throw new Error('Not implemented') })
  .post(
    '/voice/price',
    sValidator(
      'json',
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('The country of the recipient.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'lang?': type('string').describe(
          'au (string, required) - See section on available languages.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        'require_input?': type('number').describe(
          'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        ),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
        voice: type('string').describe("Either 'female' or 'male'."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/voice/receipts',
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
    '/voice/receipts-read?date_before=:date_before',
    sValidator(
      'param',
      type({
        date_before: type('string').pipe((data, ctx) => {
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
    '/voice/receipts/:message_id',
    sValidator('param', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice/send',
    sValidator(
      'json',
      type({
        body: type('string').describe('Your message.'),
        'country?': type('string').describe('The country of the recipient.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        'lang?': type('string').describe(
          'au (string, required) - See section on available languages.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
        ),
        'machine_detection?': type('number').describe(
          'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
        ),
        'require_input?': type('number').describe(
          'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        ),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
        voice: type('string').describe("Either 'female' or 'male'."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/voice/:message_id/cancel', sValidator('param', type({ message_id: 'string' })), (c) => { throw new Error('Not implemented') })
