import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const smsHandler = new Hono()
  .put('/sms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get('/sms/email-sms', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms',
    sValidator(
      'json',
      z
        .object({
          email_address: z.string().meta({ description: 'Your email address.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/email-sms-stripped-strings', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms-stripped-strings',
    sValidator(
      'json',
      z
        .object({
          strip_string: z
            .string()
            .meta({ description: 'The string that you want to strip from the body of email.' }),
        })
        .meta({ examples: [{ strip_string: '~~~test~~~' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          strip_string: z
            .string()
            .meta({ description: 'The string that you want to strip from the body of email.' })
            .exactOptional(),
        })
        .meta({ examples: [{ strip_string: '~~~test1~~~' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      z.object({
        rule_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          email_address: z.string().meta({ description: 'Your email address.' }),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ email_address: 'pfvRZ@gmail.com', from: '+17128842283' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history/export?filename=:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history?date_from=:date_from&date_to=:date_to',
    sValidator('param', z.object({ date_from: z.string(), date_to: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/inbound',
    sValidator(
      'json',
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read',
    sValidator(
      'json',
      z
        .object({
          date_before: z
            .number()
            .meta({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
            }),
        })
        .meta({ examples: [{ date_before: 1442398100 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/inbound/:outbound_message_id',
    sValidator('param', z.object({ outbound_message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/price',
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/receipts',
    sValidator(
      'json',
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/receipts-read',
    sValidator(
      'json',
      z
        .object({
          date_before: z
            .number()
            .meta({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ date_before: 1441958441 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/receipts/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/send',
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          from_email: z
            .string()
            .meta({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/templates',
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your template body.' }),
          template_name: z.string().meta({ description: 'Your template name.' }),
        })
        .meta({
          examples: [
            {
              body: 'This is a sample content: H7YI68B3yk for this template.',
              template_name: 'Template 501916',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your template body.' }),
          template_name: z.string().meta({ description: 'Your template name.' }),
        })
        .meta({
          examples: [
            {
              body: 'This is a sample content: Sc0KNWgSMG for this template.',
              template_name: 'I am updated',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/:message_id/cancel',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
