import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const callsHandler = new Hono()
  .get(
    '/calls',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
            },
          },
          description: 'OK',
        },
        '400': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/400/content/application~1json/schema',
              },
            },
          },
          description: 'Bad query data',
        },
        '404': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Only partners or admins can list all live calls.',
        },
      },
      summary: 'Validate a phone number by calling it once',
      tags: ['calls'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls',
    describeRoute({
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Call: Schema.optionalKey(Schema.String),
                    Location: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Call creation request accepted.',
          headers: {
            Location: { description: 'URL of created call to monitor', schema: { type: 'string' } },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/400/content/application~1json/schema',
              },
            },
          },
          description: 'Bad data',
        },
        '403': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1announcements/post/responses/403/content/application~1json/schema',
              },
            },
          },
          description: 'Only customer accounts can create calls.',
        },
        '500': { description: 'Issue with API interface to core platform.' },
      },
      summary: 'Create phone calls with or without announcements and scheduled hangups',
      tags: ['calls'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          announcement_at: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
              jsonSchemaExamples: [180],
            }),
          ),
          announcement_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
              jsonSchemaExamples: ['hgCRVfWB4hGRSEAkICyA'],
            }),
          ),
          caller_id: Schema.String.annotate({
            description: 'The caller ID to show the b leg (to).',
            jsonSchemaExamples: [1224900123],
          }),
          from: Schema.String.annotate({
            description:
              'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
            jsonSchemaExamples: [442035159999],
          }),
          hangup_announcement_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
              jsonSchemaExamples: ['RVfWB4hGRSEAkIXYCyA'],
            }),
          ),
          hangup_at: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
              jsonSchemaExamples: [300],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Struct({
              a_leg_caller_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Change the caller ID shown to the a leg (from)',
                  jsonSchemaExamples: [1224900123],
                }),
              ),
              a_leg_only: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Do not ring the "to" number, only the from and show "caller_id"',
                  jsonSchemaExamples: [1],
                }),
              ),
              cancel_key: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
                  jsonSchemaExamples: [2],
                }),
              ),
              connect_key: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
                  jsonSchemaExamples: [1],
                }),
              ),
              play_audio: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    announcement_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                        jsonSchemaExamples: ['zgL4QmsB6hGmv5YnsW_4lQ'],
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          to: Schema.String.annotate({
            description: 'The b leg of the call, i.e. the person you are calling',
            jsonSchemaExamples: [442035159995],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
