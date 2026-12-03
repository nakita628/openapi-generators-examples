import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const phonePlaybackHandler = new Hono().post(
  '/phone-playback',
  sValidator(
    'form',
    z.object({
      'audio-url': z
        .string()
        .meta({
          description:
            'A URL to a valid audio file. Accepted audio formats are: <ul> <li>MP3</li> <li>WAV</li> <li>OGG</li> </ul>You can use the following MP3 URL for testing: <br>https://www.neutrinoapi.com/test-files/test1.mp3',
        }),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(3)
        .meta({
          description:
            'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        })
        .exactOptional(),
      'limit-ttl': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({
          description:
            "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        })
        .exactOptional(),
      number: z
        .string()
        .meta({ description: 'The phone number to call. Must be in valid international format' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
