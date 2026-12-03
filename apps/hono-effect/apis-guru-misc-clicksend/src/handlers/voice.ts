import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const voiceHandler = new Hono()
  .put('/voice/cancel-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/voice/history/export?filename=:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice/history?date_from=:date_from&date_to=:date_to',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ date_from: Schema.String, date_to: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/voice/lang', (c) => { throw new Error('Not implemented') })
  .post(
    '/voice/price',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your message.' }),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'The country of the recipient.' }),
          ),
          custom_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          lang: Schema.optionalKey(
            Schema.String.annotate({
              description: 'au (string, required) - See section on available languages.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          require_input: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
          voice: Schema.String.annotate({ description: "Either 'female' or 'male'." }),
        }).annotate({
          jsonSchemaExamples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  lang: 'en-au',
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                  voice: 'female',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  lang: 'en-au',
                  list_id: 428,
                  require_input: 1,
                  schedule: 1436876011,
                  source: 'php',
                  voice: 'female',
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/voice/receipts',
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
    '/voice/receipts-read?date_before=:date_before',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_before: Schema.String.check(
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
    '/voice/receipts/:message_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice/send',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your message.' }),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: 'The country of the recipient.' }),
          ),
          custom_string: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          lang: Schema.optionalKey(
            Schema.String.annotate({
              description: 'au (string, required) - See section on available languages.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
            }),
          ),
          machine_detection: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
            }),
          ),
          require_input: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
          voice: Schema.String.annotate({ description: "Either 'female' or 'male'." }),
        }).annotate({
          jsonSchemaExamples: [
            {
              messages: [
                {
                  body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                  custom_string: 'this is a test',
                  lang: 'en-au',
                  machine_detection: 1,
                  require_input: 1,
                  schedule: 1436874701,
                  source: 'php',
                  to: '+61411111111',
                  voice: 'female',
                },
                {
                  body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                  custom_string: 'this is a test',
                  lang: 'en-au',
                  list_id: 428,
                  schedule: 1436876011,
                  source: 'php',
                  voice: 'female',
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice/:message_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
