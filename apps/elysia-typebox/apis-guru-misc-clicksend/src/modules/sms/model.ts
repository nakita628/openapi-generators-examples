import { t, type UnwrapSchema } from 'elysia'

export const SmsModel = {
  CreateEmailToSMSAllowedAddressBody: t.Object(
    {
      email_address: t.String({ description: 'Your email address.' }),
      from: t.Optional(
        t.String({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
    },
    { example: { email_address: 'Cv3p0@gmail.com', from: '+17128845887' } },
  ),
  CreateStrippedStringBody: t.Object(
    {
      strip_string: t.String({
        description: 'The string that you want to strip from the body of email.',
      }),
    },
    { example: { strip_string: '~~~test~~~' } },
  ),
  FindSpecificStrippedStringParams: t.Object({ rule_id: t.Number() }),
  UpdateStrippedStringParams: t.Object({ rule_id: t.Number() }),
  UpdateStrippedStringBody: t.Object(
    {
      strip_string: t.Optional(
        t.String({ description: 'The string that you want to strip from the body of email.' }),
      ),
    },
    { example: { strip_string: '~~~test1~~~' } },
  ),
  DeleteStrippedStringParams: t.Object({ rule_id: t.Number() }),
  GetSpecificEmailToSMSAllowedAddressParams: t.Object({ email_address_id: t.Number() }),
  UpdateEmailToSMSAllowedAddressParams: t.Object({ email_address_id: t.Number() }),
  UpdateEmailToSMSAllowedAddressBody: t.Object(
    {
      email_address: t.String({ description: 'Your email address.' }),
      from: t.Optional(
        t.String({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
    },
    { example: { email_address: 'pfvRZ@gmail.com', from: '+17128842283' } },
  ),
  DeleteEmailToSMSAllowedAddressParams: t.Object({ email_address_id: t.Number() }),
  ExportSMSHistoryParams: t.Object({ filename: t.String() }),
  AddATestInboundSMSBody: t.Object(
    {
      url: t.String({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    },
    { example: { url: 'http://yourdomain.com' } },
  ),
  MarkAllInboundSMSAsReadBody: t.Object(
    {
      date_before: t.Number({
        description:
          'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
      }),
    },
    { example: { date_before: 1442398100 } },
  ),
  MarkASpecificInboundSMSAsReadParams: t.Object({ message_id: t.String() }),
  GetSpecificInboundPullParams: t.Object({ outbound_message_id: t.String() }),
  postSmsPriceBody: t.Object(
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
      list_id: t.Optional(
        t.Number({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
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
    },
  ),
  postSmsReceiptsBody: t.Object(
    {
      url: t.String({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    },
    { example: { url: 'http://yourdomain.com' } },
  ),
  MarkDeliveryReceiptsAsReadBody: t.Object(
    {
      date_before: t.Optional(
        t.Number({
          description:
            'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        }),
      ),
    },
    { example: { date_before: 1441958441 } },
  ),
  GetASpecificDeliveryReceiptParams: t.Object({ message_id: t.String() }),
  SendAnSMSBody: t.Object(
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
    },
  ),
  CreateATemplateBody: t.Object(
    {
      body: t.String({ description: 'Your template body.' }),
      template_name: t.String({ description: 'Your template name.' }),
    },
    {
      example: {
        body: 'This is a sample content: H7YI68B3yk for this template.',
        template_name: 'Template 501916',
      },
    },
  ),
  UpdateATemplateParams: t.Object({ template_id: t.String() }),
  UpdateATemplateBody: t.Object(
    {
      body: t.String({ description: 'Your template body.' }),
      template_name: t.String({ description: 'Your template name.' }),
    },
    {
      example: {
        body: 'This is a sample content: Sc0KNWgSMG for this template.',
        template_name: 'I am updated',
      },
    },
  ),
  DeleteATemplateParams: t.Object({ template_id: t.String() }),
  CancelAScheduledMessageParams: t.Object({ message_id: t.String() }),
} as const

export type SmsModel = { [k in keyof typeof SmsModel]: UnwrapSchema<(typeof SmsModel)[k]> }
