import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const mmsHandler = new Hono()
  .put('/mms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/mms/history/export?filename=:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mms/history?q=:q&order_by=:order_by&date_from=:date_from&date_to=:date_to',
    tbValidator(
      'param',
      Type.Object({
        q: Type.String(),
        order_by: Type.String(),
        date_from: Type.String(),
        date_to: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/price',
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
          media_file: Type.String({ description: 'Media file you want to send.' }),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          source: Type.Optional(
            Type.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
          ),
          subject: Type.String({ description: 'Subject line. Maximum 20 characters.' }),
          to: Type.String({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mms/receipts', (c) => { throw new Error('Not implemented') })
  .put('/mms/receipts-read', (c) => { throw new Error('Not implemented') })
  .get(
    '/mms/receipts/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/send',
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
                'The number to send from. Either leave blank or use a ClickSend number only.',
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
          media_file: Type.String({ description: 'Media file you want to send.' }),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          source: Type.Optional(
            Type.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
          ),
          subject: Type.String({ description: 'Subject line. Maximum 20 characters.' }),
          to: Type.String({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mms/:message_id/cancel',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
