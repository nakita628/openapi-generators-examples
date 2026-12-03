import { t, type UnwrapSchema } from 'elysia'

export const CallsModel = {
  getCallsQuery: t.Object({ validate: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getCallsResponse200: t.Unknown(),
  getCallsResponse400: t.Unknown(),
  getCallsResponse404: t.Unknown(),
  postCallsBody: t.Object({
    announcement_at: t.Optional(
      t.String({
        example: 180,
        description:
          'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
      }),
    ),
    announcement_id: t.Optional(
      t.String({
        example: 'hgCRVfWB4hGRSEAkICyA',
        description:
          'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
      }),
    ),
    caller_id: t.String({
      example: 1224900123,
      description: 'The caller ID to show the b leg (to).',
    }),
    from: t.String({
      example: 442035159999,
      description:
        'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
    }),
    hangup_announcement_id: t.Optional(
      t.String({
        example: 'RVfWB4hGRSEAkIXYCyA',
        description:
          'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
      }),
    ),
    hangup_at: t.Optional(
      t.String({
        example: 300,
        description:
          'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
      }),
    ),
    options: t.Optional(
      t.Object({
        a_leg_caller_id: t.Optional(
          t.String({
            example: 1224900123,
            description: 'Change the caller ID shown to the a leg (from)',
          }),
        ),
        a_leg_only: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Do not ring the "to" number, only the from and show "caller_id"',
          }),
        ),
        cancel_key: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description:
              'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
          }),
        ),
        connect_key: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
          }),
        ),
        play_audio: t.Optional(
          t.Array(
            t.Object({
              announcement_id: t.Optional(
                t.String({
                  example: 'zgL4QmsB6hGmv5YnsW_4lQ',
                  description:
                    'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    to: t.String({
      example: 442035159995,
      description: 'The b leg of the call, i.e. the person you are calling',
    }),
  }),
  postCallsResponse202: t.Object({
    Call: t.Optional(t.String()),
    Location: t.Optional(t.String()),
  }),
  postCallsResponse400: t.Unknown(),
  postCallsResponse403: t.Unknown(),
} as const

export type CallsModel = { [k in keyof typeof CallsModel]: UnwrapSchema<(typeof CallsModel)[k]> }
