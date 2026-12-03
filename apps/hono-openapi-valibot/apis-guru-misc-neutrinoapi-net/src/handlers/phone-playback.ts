import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIErrorSchema, PhonePlaybackResponseSchema } from '../components'

export const phonePlaybackHandler = new Hono().post(
  '/phone-playback',
  describeRoute({
    deprecated: false,
    description: 'Make an automated call to any valid phone number and playback an audio message',
    operationId: 'PhonePlayback',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PhonePlaybackResponseSchema) } },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'Phone Playback',
    tags: ['Telephony'],
  }),
  validator(
    'form',
    v.object({
      'audio-url': v.pipe(
        v.string(),
        v.description(
          'A URL to a valid audio file. Accepted audio formats are: <ul> <li>MP3</li> <li>WAV</li> <li>OGG</li> </ul>You can use the following MP3 URL for testing: <br>https://www.neutrinoapi.com/test-files/test1.mp3',
        ),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '3',
        ),
        v.description(
          'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        ),
        v.metadata({ default: 3 }),
      ),
      'limit-ttl': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '1',
        ),
        v.description(
          "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        ),
        v.metadata({ default: 1 }),
      ),
      number: v.pipe(
        v.string(),
        v.description('The phone number to call. Must be in valid international format'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
