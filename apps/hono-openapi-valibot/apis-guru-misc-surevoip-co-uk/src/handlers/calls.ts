import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.partial(
        v.object({
          validate: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
              schema: resolver(v.partial(v.object({ Call: v.string(), Location: v.string() }))),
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
      v.object({
        announcement_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'is in seconds. Just take 120 secs away from the hangup_at time for a announcement to be played 2 mins before the end of the call. If provided announcement_id is required\n',
            ),
            v.metadata({ examples: [180] }),
          ),
        ),
        announcement_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'is the announcement id (from https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}) to play for example “your call is about to end in 2 mins”. We only allow a wav file, but we may allow "words", which will use SureVoIP provided text to speech. If provided announcement_at is required\n',
            ),
            v.metadata({ examples: ['hgCRVfWB4hGRSEAkICyA'] }),
          ),
        ),
        caller_id: v.pipe(
          v.string(),
          v.description('The caller ID to show the b leg (to).'),
          v.metadata({ examples: [1224900123] }),
        ),
        from: v.pipe(
          v.string(),
          v.description(
            'The person making the call, i.e the a leg. This person must answer in order for the b leg to be rung',
          ),
          v.metadata({ examples: [442035159999] }),
        ),
        hangup_announcement_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the id of a thank you announcement or similar. You can manage these as you would with any RESTful resource at https://api.surevoip.co.uk/announcements and https://api.surevoip.co.uk/customers/{customer}/announcements/{announcement_id}. It will be played at the end of the call at hangup. If provided hangup_at is required.\n',
            ),
            v.metadata({ examples: ['RVfWB4hGRSEAkIXYCyA'] }),
          ),
        ),
        hangup_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'length in seconds from when the call is *answered* to when the system hangs up. If "hangup_announcement_id" is present, this will be played at hangup\n',
            ),
            v.metadata({ examples: [300] }),
          ),
        ),
        options: v.optional(
          v.partial(
            v.object({
              a_leg_caller_id: v.pipe(
                v.string(),
                v.description('Change the caller ID shown to the a leg (from)'),
                v.metadata({ examples: [1224900123] }),
              ),
              a_leg_only: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Do not ring the "to" number, only the from and show "caller_id"'),
                v.metadata({ examples: [1] }),
              ),
              cancel_key: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The phone keypad number to press to hangup the call and not place the second leg of the call. Default 2',
                ),
                v.metadata({ examples: [2] }),
              ),
              connect_key: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The phone keypad number to press in order to place the call to the b leg, i.e. press to confirm. Default 1',
                ),
                v.metadata({ examples: [1] }),
              ),
              play_audio: v.array(
                v.partial(
                  v.object({
                    announcement_id: v.pipe(
                      v.string(),
                      v.description(
                        'Id of announcement audio file which will play to the a leg of the call, i.e. the person that must answer the call first. This plays one or more audio files you have uploaded. The use case being you want to play audio to let the a leg of the call know what the call is about. Imagine a call center agent needs to know that they are calling a customer. These audio files may play a customer account number to the agent for example. \nHave lots of audio files in this array to build up a message\n',
                      ),
                      v.metadata({ examples: ['zgL4QmsB6hGmv5YnsW_4lQ'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.description('The b leg of the call, i.e. the person you are calling'),
          v.metadata({ examples: [442035159995] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
