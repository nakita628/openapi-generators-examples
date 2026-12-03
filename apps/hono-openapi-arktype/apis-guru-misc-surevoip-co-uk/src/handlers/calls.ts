import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
      type({
        'validate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
              schema: resolver(type({ 'Call?': 'string', 'Location?': 'string' })),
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
      type({
        'announcement_at?': type('string').describe(
          'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
        ),
        'announcement_id?': type('string').describe(
          'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
        ),
        caller_id: type('string').describe('The caller ID to show the b leg (to).'),
        from: type('string').describe(
          'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
        ),
        'hangup_announcement_id?': type('string').describe(
          'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
        ),
        'hangup_at?': type('string').describe(
          'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
        ),
        'options?': type({
          'a_leg_caller_id?': type('string').describe(
            'Change the caller ID shown to the a leg (from)',
          ),
          'a_leg_only?': type('number.integer').describe(
            'Do not ring the "to" number, only the from and show "caller_id"',
          ),
          'cancel_key?': type('number.integer').describe(
            'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
          ),
          'connect_key?': type('number.integer').describe(
            'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
          ),
          'play_audio?': type(
            type({
              'announcement_id?': type('string').describe(
                'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
              ),
            }),
          ).array(),
        }),
        to: type('string').describe('The b leg of the call, i.e. the person you are calling'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
