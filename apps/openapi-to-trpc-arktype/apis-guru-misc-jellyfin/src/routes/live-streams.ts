import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeviceProfileSchema, LiveStreamResponseSchema, MediaProtocolSchema } from '../components'

const t = initTRPC.create()

export const LiveStreamsRouter = t.router({
  postLiveStreamsClose: t.procedure
    .input(type({ liveStreamId: type('string').describe('The livestream id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsOpen: t.procedure
    .input(
      type({
        'openToken?': type('string | null').describe('The open token.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'playSessionId?': type('string | null').describe('The play session id.'),
        'maxStreamingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum streaming bitrate.'),
        'startTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The start time in ticks.'),
        'audioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The audio stream index.'),
        'subtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The subtitle stream index.'),
        'maxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum number of audio channels.'),
        'itemId?': type('string.uuid | null').describe('The item id.'),
        'enableDirectPlay?': type('boolean | null').describe(
          'Whether to enable direct play. Default: true.',
        ),
        'enableDirectStream?': type('boolean | null').describe(
          'Whether to enable direct stream. Default: true.',
        ),
        'AudioStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the audio stream index.'),
        'DeviceProfile?': DeviceProfileSchema,
        'DirectPlayProtocols?': type(type(MediaProtocolSchema).array())
          .or('null')
          .describe('Gets or sets the device play protocols.'),
        'EnableDirectPlay?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enable direct play.',
        ),
        'EnableDirectStream?': type('boolean | null').describe(
          'Gets or sets a value indicating whether to enale direct stream.',
        ),
        'ItemId?': type('string.uuid | null').describe('Gets or sets the item id.'),
        'MaxAudioChannels?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max audio channels.'),
        'MaxStreamingBitrate?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the max streaming bitrate.'),
        'OpenToken?': type('string | null').describe('Gets or sets the open token.'),
        'PlaySessionId?': type('string | null').describe('Gets or sets the play session id.'),
        'StartTimeTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Gets or sets the start time in ticks.'),
        'SubtitleStreamIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Gets or sets the subtitle stream index.'),
        'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
      }),
    )
    .output(LiveStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
