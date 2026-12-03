import { t, type UnwrapSchema } from 'elysia'

export const LivestreamsModel = {
  CloseLiveStreamQuery: t.Object({ liveStreamId: t.String({ description: 'The livestream id.' }) }),
  OpenLiveStreamQuery: t.Object({
    openToken: t.Optional(t.Union([t.String({ description: 'The open token.' }), t.Null()])),
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'The user id.' }), t.Null()]),
    ),
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'The play session id.' }), t.Null()]),
    ),
    maxStreamingBitrate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum streaming bitrate.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    startTimeTicks: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'The start time in ticks.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The audio stream index.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    subtitleStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The subtitle stream index.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The maximum number of audio channels.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    itemId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'The item id.' }), t.Null()]),
    ),
    enableDirectPlay: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Whether to enable direct play. Default: true.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableDirectStream: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Whether to enable direct stream. Default: true.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
} as const

export type LivestreamsModel = {
  [k in keyof typeof LivestreamsModel]: UnwrapSchema<(typeof LivestreamsModel)[k]>
}
