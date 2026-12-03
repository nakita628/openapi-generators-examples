import { t, type UnwrapSchema } from 'elysia'

export const PhonePlaybackModel = {
  PhonePlaybackBody: t.Object({
    'audio-url': t.String({
      description:
        'A URL to a valid audio file. Accepted audio formats are: <ul> <li>MP3</li> <li>WAV</li> <li>OGG</li> </ul>You can use the following MP3 URL for testing: <br>https://www.neutrinoapi.com/test-files/test1.mp3',
    }),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Limit the total number of calls allowed to the supplied phone number, if the limit is reached within the TTL then error code 14 will be returned',
        default: 3,
      }),
    ),
    'limit-ttl': t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Set the TTL in number of days that the 'limit' option will remember a phone number (the default is 1 day and the maximum is 365 days)",
        default: 1,
      }),
    ),
    number: t.String({
      description: 'The phone number to call. Must be in valid international format',
    }),
  }),
} as const

export type PhonePlaybackModel = {
  [k in keyof typeof PhonePlaybackModel]: UnwrapSchema<(typeof PhonePlaybackModel)[k]>
}
