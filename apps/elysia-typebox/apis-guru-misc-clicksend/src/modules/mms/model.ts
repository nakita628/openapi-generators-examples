import { t, type UnwrapSchema } from 'elysia'

export const MmsModel = {
  ExportMMSHistoryParams: t.Object({ filename: t.String() }),
  GetPriceBody: t.Object(
    {
      body: t.String({ description: 'Your message.' }),
      country: t.Optional(t.String({ description: 'Recipient country.' })),
      custom_string: t.Optional(
        t.String({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      from: t.Optional(
        t.String({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      from_email: t.Optional(
        t.String({
          description:
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        }),
      ),
      list_id: t.Optional(
        t.Number({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      media_file: t.String({ description: 'Media file you want to send.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: t.Optional(
        t.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
      ),
      subject: t.String({ description: 'Subject line. Maximum 20 characters.' }),
      to: t.String({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    },
    {
      example: {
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
    },
  ),
  GetDeliveryReceiptParams: t.Object({ message_id: t.String() }),
  SendMMSBody: t.Object(
    {
      body: t.String({ description: 'Your message.' }),
      country: t.Optional(t.String({ description: 'Recipient country.' })),
      custom_string: t.Optional(
        t.String({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      from: t.Optional(
        t.String({
          description:
            'The number to send from. Either leave blank or use a ClickSend number only.',
        }),
      ),
      from_email: t.Optional(
        t.String({
          description:
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        }),
      ),
      list_id: t.Optional(
        t.Number({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      media_file: t.String({ description: 'Media file you want to send.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: t.Optional(
        t.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
      ),
      subject: t.String({ description: 'Subject line. Maximum 20 characters.' }),
      to: t.String({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    },
    {
      example: {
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
    },
  ),
  CancelMMSParams: t.Object({ message_id: t.String() }),
} as const

export type MmsModel = { [k in keyof typeof MmsModel]: UnwrapSchema<(typeof MmsModel)[k]> }
