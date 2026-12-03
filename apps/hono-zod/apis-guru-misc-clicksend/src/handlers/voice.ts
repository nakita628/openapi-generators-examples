import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const voiceHandler = new Hono()
  .put('/voice/cancel-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/voice/history/export?filename=:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/voice/history?date_from=:date_from&date_to=:date_to',
    sValidator('param', z.object({ date_from: z.string(), date_to: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/voice/lang', (c) => { throw new Error('Not implemented') })
  .post(
    '/voice/price',
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z
            .string()
            .meta({ description: 'The country of the recipient.' })
            .exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          lang: z
            .string()
            .meta({ description: 'au (string, required) - See section on available languages.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          require_input: z
            .number()
            .meta({
              description:
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
          voice: z.string().meta({ description: "Either 'female' or 'male'." }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/voice/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/voice/receipts',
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
    '/voice/receipts-read?date_before=:date_before',
    sValidator(
      'param',
      z.object({
        date_before: z.preprocess(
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
    '/voice/receipts/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/voice/send',
    sValidator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z
            .string()
            .meta({ description: 'The country of the recipient.' })
            .exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          lang: z
            .string()
            .meta({ description: 'au (string, required) - See section on available languages.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description:
                "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
            })
            .exactOptional(),
          machine_detection: z
            .number()
            .meta({
              description:
                'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
            })
            .exactOptional(),
          require_input: z
            .number()
            .meta({
              description:
                'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
          voice: z.string().meta({ description: "Either 'female' or 'male'." }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/voice/:message_id/cancel',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
