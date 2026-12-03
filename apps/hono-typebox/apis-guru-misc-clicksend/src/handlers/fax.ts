import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const faxHandler = new Hono()
  .get(
    '/fax/history/export?filename=:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/history?date_from=:date_from&date_to=:date_to&q=:q&order_by=:order_by',
    tbValidator(
      'param',
      Type.Object({
        date_from: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        date_to: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        q: Type.String(),
        order_by: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/price',
    tbValidator(
      'json',
      Type.Object(
        {
          country: Type.Optional(Type.String({ description: 'Recipient country.' })),
          custom_string: Type.Optional(
            Type.String({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          file_url: Type.String({ description: 'Your URL to your PDF file.' }),
          from: Type.Optional(
            Type.String({ description: 'Your sender id. Must be a valid fax number.' }),
          ),
          from_email: Type.Optional(
            Type.String({ description: 'An email address where the reply should be emailed to.' }),
          ),
          list_id: Type.Optional(
            Type.Number({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          messages: Type.Array(Type.Any(), { description: 'Your messages.' }),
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/fax/receipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/fax/receipts',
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
    '/fax/receipts-read',
    tbValidator(
      'json',
      Type.Object(
        {
          date_before: Type.Optional(
            Type.Number({
              description:
                'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
            }),
          ),
        },
        { examples: [{ date_before: 1441958441 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/receipts/:message_id',
    tbValidator('param', Type.Object({ message_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    tbValidator(
      'json',
      Type.Object(
        {
          country: Type.Optional(Type.String({ description: 'Recipient country.' })),
          custom_string: Type.Optional(
            Type.String({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            }),
          ),
          file_url: Type.String({ description: 'Your URL to your PDF file.' }),
          from: Type.Optional(
            Type.String({ description: 'Your sender id. Must be a valid fax number.' }),
          ),
          from_email: Type.Optional(
            Type.String({ description: 'An email address where the reply should be emailed to.' }),
          ),
          list_id: Type.Optional(
            Type.Number({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            }),
          ),
          messages: Type.Array(Type.Any(), { description: 'Your messages.' }),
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
