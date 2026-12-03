import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const smsHandler = new Hono()
  .put('/sms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get('/sms/email-sms', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms',
    sValidator(
      'json',
      v.pipe(
        v.object({
          email_address: v.pipe(v.string(), v.description('Your email address.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/email-sms-stripped-strings', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms-stripped-strings',
    sValidator(
      'json',
      v.pipe(
        v.object({
          strip_string: v.pipe(
            v.string(),
            v.description('The string that you want to strip from the body of email.'),
          ),
        }),
        v.metadata({ examples: [{ strip_string: '~~~test~~~' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            strip_string: v.pipe(
              v.string(),
              v.description('The string that you want to strip from the body of email.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ strip_string: '~~~test1~~~' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      v.object({
        rule_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          email_address: v.pipe(v.string(), v.description('Your email address.')),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{ email_address: 'pfvRZ@gmail.com', from: '+17128842283' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history/export?filename=:filename',
    sValidator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history?date_from=:date_from&date_to=:date_to',
    sValidator('param', v.object({ date_from: v.string(), date_to: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/inbound',
    sValidator(
      'json',
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read',
    sValidator(
      'json',
      v.pipe(
        v.object({
          date_before: v.pipe(
            v.number(),
            v.description(
              'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
            ),
          ),
        }),
        v.metadata({ examples: [{ date_before: 1442398100 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read/:message_id',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/inbound/:outbound_message_id',
    sValidator('param', v.object({ outbound_message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/price',
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  from: 'sendmobile',
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  from: 'sendlist',
                  list_id: 428,
                  schedule: 1436876011,
                  source: 'php',
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/receipts',
    sValidator(
      'json',
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/receipts-read',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            date_before: v.pipe(
              v.number(),
              v.description(
                'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ date_before: 1441958441 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/receipts/:message_id',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  from: 'sendmobile',
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  from: 'sendlist',
                  list_id: 428,
                  schedule: 1436876011,
                  source: 'php',
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/templates',
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your template body.')),
          template_name: v.pipe(v.string(), v.description('Your template name.')),
        }),
        v.metadata({
          examples: [
            {
              body: 'This is a sample content: H7YI68B3yk for this template.',
              template_name: 'Template 501916',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/templates/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your template body.')),
          template_name: v.pipe(v.string(), v.description('Your template name.')),
        }),
        v.metadata({
          examples: [
            {
              body: 'This is a sample content: Sc0KNWgSMG for this template.',
              template_name: 'I am updated',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/templates/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/:message_id/cancel',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
