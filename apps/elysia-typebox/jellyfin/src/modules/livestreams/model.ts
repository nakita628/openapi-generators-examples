import { t, type UnwrapSchema } from 'elysia'
import { OpenLiveStreamDtoSchema } from '../../components/schemas'

export const LivestreamsModel = {
  CloseLiveStreamQuery: t.Object({ liveStreamId: t.String() }),
  OpenLiveStreamQuery: t.Object({
    openToken: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    playSessionId: t.Optional(t.String()),
    maxStreamingBitrate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startTimeTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    audioStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    itemId: t.Optional(t.String({ format: 'uuid' })),
    enableDirectPlay: t.Optional(t.Boolean()),
    enableDirectStream: t.Optional(t.Boolean()),
    alwaysBurnInSubtitleWhenTranscoding: t.Optional(t.Boolean()),
  }),
  OpenLiveStreamBody: OpenLiveStreamDtoSchema,
} as const

export type LivestreamsModel = {
  [k in keyof typeof LivestreamsModel]: UnwrapSchema<(typeof LivestreamsModel)[k]>
}
