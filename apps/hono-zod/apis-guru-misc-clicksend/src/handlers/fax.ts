import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const faxHandler = new Hono()
  .get(
    '/fax/history/export?filename=:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/history?date_from=:date_from&date_to=:date_to&q=:q&order_by=:order_by',
    sValidator(
      'param',
      z.object({
        date_from: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        date_to: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        q: z.string(),
        order_by: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/price',
    sValidator(
      'json',
      z
        .object({
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          from: z
            .string()
            .meta({ description: 'Your sender id. Must be a valid fax number.' })
            .exactOptional(),
          from_email: z
            .string()
            .meta({ description: 'An email address where the reply should be emailed to.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          messages: z.array(z.any()).meta({ description: 'Your messages.' }),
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
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fax/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/fax/receipts',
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
    '/fax/receipts-read',
    sValidator(
      'json',
      z
        .object({
          date_before: z
            .number()
            .meta({
              description:
                'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ date_before: 1441958441 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/receipts/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    sValidator(
      'json',
      z
        .object({
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          from: z
            .string()
            .meta({ description: 'Your sender id. Must be a valid fax number.' })
            .exactOptional(),
          from_email: z
            .string()
            .meta({ description: 'An email address where the reply should be emailed to.' })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          messages: z.array(z.any()).meta({ description: 'Your messages.' }),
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
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
