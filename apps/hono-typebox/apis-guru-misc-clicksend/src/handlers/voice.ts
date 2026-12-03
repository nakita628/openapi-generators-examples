import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const voiceHandler = new Hono()
  .put('/voice/cancel-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/voice/history/export?filename=:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice/history?date_from=:date_from&date_to=:date_to',
    tbValidator('param', Type.Object({ date_from: Type.String(), date_to: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/voice/lang', (c) => { throw new Error('Not implemented') })
  .post(
    '/voice/price',
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your message.' }),
          country: Type.Optional(Type.String({ description: 'The country of the recipient.' })),
          custom_string: Type.Optional(
            Type.String({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          lang: Type.Optional(
            Type.String({
              description: 'au (string, required) - See section on available languages.',
            }),
          ),
          list_id: Type.Optional(
            Type.Number({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          require_input: Type.Optional(
            Type.Number({
              description:
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
          voice: Type.String({ description: "Either 'female' or 'male'." }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/voice/receipts',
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
    '/voice/receipts-read?date_before=:date_before',
    tbValidator(
      'param',
      Type.Object({
        date_before: Codec(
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
    '/voice/receipts/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice/send',
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.String({ description: 'Your message.' }),
          country: Type.Optional(Type.String({ description: 'The country of the recipient.' })),
          custom_string: Type.Optional(
            Type.String({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          lang: Type.Optional(
            Type.String({
              description: 'au (string, required) - See section on available languages.',
            }),
          ),
          list_id: Type.Optional(
            Type.Number({
              description:
                "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
            }),
          ),
          machine_detection: Type.Optional(
            Type.Number({
              description:
                'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
            }),
          ),
          require_input: Type.Optional(
            Type.Number({
              description:
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
          voice: Type.String({ description: "Either 'female' or 'male'." }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice/:message_id/cancel',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
