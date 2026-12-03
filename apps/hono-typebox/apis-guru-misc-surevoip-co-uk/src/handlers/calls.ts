import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const callsHandler = new Hono()
  .get(
    '/calls',
    tbValidator(
      'query',
      Type.Object({
        validate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls',
    tbValidator(
      'json',
      Type.Object({
        announcement_at: Type.Optional(
          Type.String({
            description:
              'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
            examples: [180],
          }),
        ),
        announcement_id: Type.Optional(
          Type.String({
            description:
              'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
            examples: ['hgCRVfWB4hGRSEAkICyA'],
          }),
        ),
        caller_id: Type.String({
          description: 'The caller ID to show the b leg (to).',
          examples: [1224900123],
        }),
        from: Type.String({
          description:
            'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
          examples: [442035159999],
        }),
        hangup_announcement_id: Type.Optional(
          Type.String({
            description:
              'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
            examples: ['RVfWB4hGRSEAkIXYCyA'],
          }),
        ),
        hangup_at: Type.Optional(
          Type.String({
            description:
              'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
            examples: [300],
          }),
        ),
        options: Type.Optional(
          Type.Object({
            a_leg_caller_id: Type.Optional(
              Type.String({
                description: 'Change the caller ID shown to the a leg (from)',
                examples: [1224900123],
              }),
            ),
            a_leg_only: Type.Optional(
              Type.Integer({
                description: 'Do not ring the "to" number, only the from and show "caller_id"',
                examples: [1],
              }),
            ),
            cancel_key: Type.Optional(
              Type.Integer({
                description:
                  'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
                examples: [2],
              }),
            ),
            connect_key: Type.Optional(
              Type.Integer({
                description:
                  'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
                examples: [1],
              }),
            ),
            play_audio: Type.Optional(
              Type.Array(
                Type.Object({
                  announcement_id: Type.Optional(
                    Type.String({
                      description:
                        'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                      examples: ['zgL4QmsB6hGmv5YnsW_4lQ'],
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        to: Type.String({
          description: 'The b leg of the call, i.e. the person you are calling',
          examples: [442035159995],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
