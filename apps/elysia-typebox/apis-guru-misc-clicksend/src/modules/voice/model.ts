import { t, type UnwrapSchema } from 'elysia'

export const VoiceModel = {
  ExportVoiceHistoryParams: t.Object({ filename: t.String() }),
  postVoicePriceBody: t.Object(
    {
      body: t.String({ description: 'Your message.' }),
      country: t.Optional(t.String({ description: 'The country of the recipient.' })),
      custom_string: t.Optional(
        t.String({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      lang: t.Optional(
        t.String({ description: 'au (string, required) - See section on available languages.' }),
      ),
      list_id: t.Optional(
        t.Number({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      require_input: t.Optional(
        t.Number({
          description:
            'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
      voice: t.String({ description: "Either 'female' or 'male'." }),
    },
    {
      example: {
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
    },
  ),
  postVoiceReceiptsBody: t.Object(
    {
      url: t.String({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    },
    { example: { url: 'http://yourdomain.com' } },
  ),
  MarkedVoiceReceiptsAsReadParams: t.Object({ date_before: t.Number() }),
  GetSpecificVoiceReceiptParams: t.Object({ message_id: t.String() }),
  SendAVoiceCallBody: t.Object(
    {
      body: t.String({ description: 'Your message.' }),
      country: t.Optional(t.String({ description: 'The country of the recipient.' })),
      custom_string: t.Optional(
        t.String({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      lang: t.Optional(
        t.String({ description: 'au (string, required) - See section on available languages.' }),
      ),
      list_id: t.Optional(
        t.Number({
          description:
            "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
        }),
      ),
      machine_detection: t.Optional(
        t.Number({
          description:
            'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
        }),
      ),
      require_input: t.Optional(
        t.Number({
          description:
            'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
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
      voice: t.String({ description: "Either 'female' or 'male'." }),
    },
    {
      example: {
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
    },
  ),
  CancelASpecificVoiceCallParams: t.Object({ message_id: t.String() }),
} as const

export type VoiceModel = { [k in keyof typeof VoiceModel]: UnwrapSchema<(typeof VoiceModel)[k]> }
