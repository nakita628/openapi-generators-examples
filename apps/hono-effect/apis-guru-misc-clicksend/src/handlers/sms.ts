import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const smsHandler = new Hono()
  .put('/sms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get('/sms/email-sms', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address: Schema.String.annotate({ description: 'Your email address.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/email-sms-stripped-strings', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/email-sms-stripped-strings',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strip_string: Schema.String.annotate({
            description: 'The string that you want to strip from the body of email.',
          }),
        }).annotate({ jsonSchemaExamples: [{ strip_string: '~~~test~~~' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          strip_string: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The string that you want to strip from the body of email.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ strip_string: '~~~test1~~~' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms-stripped-strings/:rule_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rule_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address: Schema.String.annotate({ description: 'Your email address.' }),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ email_address: 'pfvRZ@gmail.com', from: '+17128842283' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms/:email_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history/export?filename=:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history?date_from=:date_from&date_to=:date_to',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ date_from: Schema.String, date_to: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sms/inbound', (c) => { throw new Error('Not implemented') })
  .post(
    '/sms/inbound',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
        }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_before: Schema.Number.annotate({
            description:
              'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
          }),
        }).annotate({ jsonSchemaExamples: [{ date_before: 1442398100 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read/:message_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/inbound/:outbound_message_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ outbound_message_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/price',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your message.' }),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recipient country.' }),
          ),
          custom_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
            }),
          ),
          to: Schema.String.annotate({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
        }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/receipts-read',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_before: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ date_before: 1441958441 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/receipts/:message_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/send',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your message.' }),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'Recipient country.' }),
          ),
          custom_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            }),
          ),
          from_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
            }),
          ),
          to: Schema.String.annotate({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your template body.' }),
          template_name: Schema.String.annotate({ description: 'Your template name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your template body.' }),
          template_name: Schema.String.annotate({ description: 'Your template name.' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/:message_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
