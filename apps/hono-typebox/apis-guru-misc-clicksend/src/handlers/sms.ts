import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const smsHandler = new Hono()
  .put('/sms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get('/sms/email-sms', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms',
    tbValidator(
      'json',
      Type.Object(
        {
          email_address: Type.String({ description: 'Your email address.' }),
          from: Type.Optional(
            Type.String({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
        },
        { examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/email-sms-stripped-strings', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms-stripped-strings',
    tbValidator(
      'json',
      Type.Object(
        {
          strip_string: Type.String({
            description: 'The string that you want to strip from the body of email.',
          }),
        },
        { examples: [{ strip_string: '~~~test~~~' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms-stripped-strings/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/email-sms-stripped-strings/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          strip_string: Type.Optional(
            Type.String({
              description: 'The string that you want to strip from the body of email.',
            }),
          ),
        },
        { examples: [{ strip_string: '~~~test1~~~' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms-stripped-strings/:rule_id',
    tbValidator(
      'param',
      Type.Object({
        rule_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms/:email_address_id',
    tbValidator(
      'param',
      Type.Object({
        email_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/email-sms/:email_address_id',
    tbValidator(
      'param',
      Type.Object({
        email_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          email_address: Type.String({ description: 'Your email address.' }),
          from: Type.Optional(
            Type.String({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
        },
        { examples: [{ email_address: 'pfvRZ@gmail.com', from: '+17128842283' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms/:email_address_id',
    tbValidator(
      'param',
      Type.Object({
        email_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history/export?filename=:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history?date_from=:date_from&date_to=:date_to',
    tbValidator('param', Type.Object({ date_from: Type.String(), date_to: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/inbound',
    tbValidator(
      'json',
      Type.Object(
        {
          url: Type.String({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
        },
        { examples: [{ url: 'http://yourdomain.com' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read',
    tbValidator(
      'json',
      Type.Object(
        {
          date_before: Type.Number({
            description:
              'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
          }),
        },
        { examples: [{ date_before: 1442398100 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/inbound/:outbound_message_id',
    tbValidator('param', Type.Object({ outbound_message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/price',
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your message.' }),
          country: Type.Optional(Type.String({ description: 'Recipient country.' })),
          custom_string: Type.Optional(
            Type.String({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          from: Type.Optional(
            Type.String({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          list_id: Type.Optional(
            Type.Number({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          source: Type.Optional(
            Type.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
          ),
          to: Type.String({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/receipts',
    tbValidator(
      'json',
      Type.Object(
        {
          url: Type.String({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
        },
        { examples: [{ url: 'http://yourdomain.com' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/receipts-read',
    tbValidator(
      'json',
      Type.Object(
        {
          date_before: Type.Optional(
            Type.Number({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            }),
          ),
        },
        { examples: [{ date_before: 1441958441 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/receipts/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/send',
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your message.' }),
          country: Type.Optional(Type.String({ description: 'Recipient country.' })),
          custom_string: Type.Optional(
            Type.String({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          from: Type.Optional(
            Type.String({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          from_email: Type.Optional(
            Type.String({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            }),
          ),
          list_id: Type.Optional(
            Type.Number({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          source: Type.Optional(
            Type.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
          ),
          to: Type.String({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/templates',
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your template body.' }),
          template_name: Type.String({ description: 'Your template name.' }),
        },
        {
          examples: [
            {
              body: 'This is a sample content: H7YI68B3yk for this template.',
              template_name: 'Template 501916',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your template body.' }),
          template_name: Type.String({ description: 'Your template name.' }),
        },
        {
          examples: [
            {
              body: 'This is a sample content: Sc0KNWgSMG for this template.',
              template_name: 'I am updated',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/:message_id/cancel',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
