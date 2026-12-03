import { t, type UnwrapSchema } from 'elysia'

export const FaxModel = {
  ExportFaxHistoryParams: t.Object({ filename: t.String() }),
  postFaxPriceBody: t.Object(
    {
      country: t.Optional(t.String({ description: 'Recipient country.' })),
      custom_string: t.Optional(
        t.String({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      file_url: t.String({ description: 'Your URL to your PDF file.' }),
      from: t.Optional(t.String({ description: 'Your sender id. Must be a valid fax number.' })),
      from_email: t.Optional(
        t.String({ description: 'An email address where the reply should be emailed to.' }),
      ),
      list_id: t.Optional(
        t.Number({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      messages: t.Array(t.Unknown(), { description: 'Your messages.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: t.Optional(
        t.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
      ),
      to: t.String({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    },
    {
      example: {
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
    },
  ),
  AddATestDeliveryReceiptBody: t.Object(
    {
      url: t.String({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    },
    { example: { url: 'http://yourdomain.com' } },
  ),
  MarkFaxDeliveryReceiptsAsReadBody: t.Object(
    {
      date_before: t.Optional(
        t.Number({
          description:
            'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        }),
      ),
    },
    { example: { date_before: 1441958441 } },
  ),
  GetASpecificFaxDeliveryReceiptParams: t.Object({ message_id: t.String() }),
  SendFaxBody: t.Object(
    {
      country: t.Optional(t.String({ description: 'Recipient country.' })),
      custom_string: t.Optional(
        t.String({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      file_url: t.String({ description: 'Your URL to your PDF file.' }),
      from: t.Optional(t.String({ description: 'Your sender id. Must be a valid fax number.' })),
      from_email: t.Optional(
        t.String({ description: 'An email address where the reply should be emailed to.' }),
      ),
      list_id: t.Optional(
        t.Number({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      messages: t.Array(t.Unknown(), { description: 'Your messages.' }),
      schedule: t.Optional(
        t.Number({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: t.Optional(
        t.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
      ),
      to: t.String({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    },
    {
      example: {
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
    },
  ),
} as const

export type FaxModel = { [k in keyof typeof FaxModel]: UnwrapSchema<(typeof FaxModel)[k]> }
