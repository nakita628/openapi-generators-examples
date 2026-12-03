import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mmsHandler = new Hono()
  .put('/mms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/mms/history/export?filename=:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mms/history?q=:q&order_by=:order_by&date_from=:date_from&date_to=:date_to',
    sValidator(
      'param',
      z.object({ q: z.string(), order_by: z.string(), date_from: z.string(), date_to: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/price',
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
          media_file: z.string().meta({ description: 'Media file you want to send.' }),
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
          subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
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
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mms/receipts', (c) => { throw new Error('Not implemented') })
  .put('/mms/receipts-read', (c) => { throw new Error('Not implemented') })
  .get(
    '/mms/receipts/:message_id',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/send',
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
                'The number to send from. Either leave blank or use a ClickSend number only.',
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
          media_file: z.string().meta({ description: 'Media file you want to send.' }),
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
          subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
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
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mms/:message_id/cancel',
    sValidator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
