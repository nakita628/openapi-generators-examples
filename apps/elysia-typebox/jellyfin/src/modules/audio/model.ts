import { t, type UnwrapSchema } from 'elysia'
import { RemoteLyricInfoDtoSchema } from '../../components/schemas'

export const AudioModel = {
  GetAudioStreamParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  GetAudioStreamQuery: t.Object({
    container: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    static: t.Optional(t.Boolean()),
    params: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    deviceProfileId: t.Optional(t.String()),
    playSessionId: t.Optional(t.String()),
    segmentContainer: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    segmentLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    minSegments: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mediaSourceId: t.Optional(t.String()),
    deviceId: t.Optional(t.String()),
    audioCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    enableAutoStreamCopy: t.Optional(t.Boolean()),
    allowVideoStreamCopy: t.Optional(t.Boolean()),
    allowAudioStreamCopy: t.Optional(t.Boolean()),
    audioSampleRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    profile: t.Optional(t.String()),
    level: t.Optional(t.String({ pattern: '-?[0-9]+(?:\\.[0-9]+)?' })),
    framerate: t.Optional(t.Number({ format: 'float' })),
    maxFramerate: t.Optional(t.Number({ format: 'float' })),
    copyTimestamps: t.Optional(t.Boolean()),
    startTimeTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    videoBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls', 'Drop'], {
        description: 'Delivery method to use during playback of a specific subtitle format.',
        default: undefined,
      }),
    ),
    maxRefFrames: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxVideoBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    requireAvc: t.Optional(t.Boolean()),
    deInterlace: t.Optional(t.Boolean()),
    requireNonAnamorphic: t.Optional(t.Boolean()),
    transcodingMaxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cpuCoreLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    liveStreamId: t.Optional(t.String()),
    enableMpegtsM2TsMode: t.Optional(t.Boolean()),
    videoCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    subtitleCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    transcodeReasons: t.Optional(t.String()),
    audioStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videoStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    context: t.Optional(
      t.UnionEnum(['Streaming', 'Static'], {
        description: 'The encoding context.',
        default: undefined,
      }),
    ),
    streamOptions: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
    enableAudioVbrEncoding: t.Optional(t.Boolean({ default: true })),
  }),
  HeadAudioStreamParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  HeadAudioStreamQuery: t.Object({
    container: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    static: t.Optional(t.Boolean()),
    params: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    deviceProfileId: t.Optional(t.String()),
    playSessionId: t.Optional(t.String()),
    segmentContainer: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    segmentLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    minSegments: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mediaSourceId: t.Optional(t.String()),
    deviceId: t.Optional(t.String()),
    audioCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    enableAutoStreamCopy: t.Optional(t.Boolean()),
    allowVideoStreamCopy: t.Optional(t.Boolean()),
    allowAudioStreamCopy: t.Optional(t.Boolean()),
    audioSampleRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    profile: t.Optional(t.String()),
    level: t.Optional(t.String({ pattern: '-?[0-9]+(?:\\.[0-9]+)?' })),
    framerate: t.Optional(t.Number({ format: 'float' })),
    maxFramerate: t.Optional(t.Number({ format: 'float' })),
    copyTimestamps: t.Optional(t.Boolean()),
    startTimeTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    videoBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls', 'Drop'], {
        description: 'Delivery method to use during playback of a specific subtitle format.',
        default: undefined,
      }),
    ),
    maxRefFrames: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxVideoBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    requireAvc: t.Optional(t.Boolean()),
    deInterlace: t.Optional(t.Boolean()),
    requireNonAnamorphic: t.Optional(t.Boolean()),
    transcodingMaxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cpuCoreLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    liveStreamId: t.Optional(t.String()),
    enableMpegtsM2TsMode: t.Optional(t.Boolean()),
    videoCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    subtitleCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    transcodeReasons: t.Optional(t.String()),
    audioStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videoStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    context: t.Optional(
      t.UnionEnum(['Streaming', 'Static'], {
        description: 'The encoding context.',
        default: undefined,
      }),
    ),
    streamOptions: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
    enableAudioVbrEncoding: t.Optional(t.Boolean({ default: true })),
  }),
  GetAudioStreamByContainerParams: t.Object({
    itemId: t.String({ format: 'uuid' }),
    container: t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' }),
  }),
  GetAudioStreamByContainerQuery: t.Object({
    static: t.Optional(t.Boolean()),
    params: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    deviceProfileId: t.Optional(t.String()),
    playSessionId: t.Optional(t.String()),
    segmentContainer: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    segmentLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    minSegments: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mediaSourceId: t.Optional(t.String()),
    deviceId: t.Optional(t.String()),
    audioCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    enableAutoStreamCopy: t.Optional(t.Boolean()),
    allowVideoStreamCopy: t.Optional(t.Boolean()),
    allowAudioStreamCopy: t.Optional(t.Boolean()),
    audioSampleRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    profile: t.Optional(t.String()),
    level: t.Optional(t.String({ pattern: '-?[0-9]+(?:\\.[0-9]+)?' })),
    framerate: t.Optional(t.Number({ format: 'float' })),
    maxFramerate: t.Optional(t.Number({ format: 'float' })),
    copyTimestamps: t.Optional(t.Boolean()),
    startTimeTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    videoBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls', 'Drop'], {
        description: 'Delivery method to use during playback of a specific subtitle format.',
        default: undefined,
      }),
    ),
    maxRefFrames: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxVideoBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    requireAvc: t.Optional(t.Boolean()),
    deInterlace: t.Optional(t.Boolean()),
    requireNonAnamorphic: t.Optional(t.Boolean()),
    transcodingMaxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cpuCoreLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    liveStreamId: t.Optional(t.String()),
    enableMpegtsM2TsMode: t.Optional(t.Boolean()),
    videoCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    subtitleCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    transcodeReasons: t.Optional(t.String()),
    audioStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videoStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    context: t.Optional(
      t.UnionEnum(['Streaming', 'Static'], {
        description: 'The encoding context.',
        default: undefined,
      }),
    ),
    streamOptions: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
    enableAudioVbrEncoding: t.Optional(t.Boolean({ default: true })),
  }),
  HeadAudioStreamByContainerParams: t.Object({
    itemId: t.String({ format: 'uuid' }),
    container: t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' }),
  }),
  HeadAudioStreamByContainerQuery: t.Object({
    static: t.Optional(t.Boolean()),
    params: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    deviceProfileId: t.Optional(t.String()),
    playSessionId: t.Optional(t.String()),
    segmentContainer: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    segmentLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    minSegments: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mediaSourceId: t.Optional(t.String()),
    deviceId: t.Optional(t.String()),
    audioCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    enableAutoStreamCopy: t.Optional(t.Boolean()),
    allowVideoStreamCopy: t.Optional(t.Boolean()),
    allowAudioStreamCopy: t.Optional(t.Boolean()),
    audioSampleRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    profile: t.Optional(t.String()),
    level: t.Optional(t.String({ pattern: '-?[0-9]+(?:\\.[0-9]+)?' })),
    framerate: t.Optional(t.Number({ format: 'float' })),
    maxFramerate: t.Optional(t.Number({ format: 'float' })),
    copyTimestamps: t.Optional(t.Boolean()),
    startTimeTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    videoBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls', 'Drop'], {
        description: 'Delivery method to use during playback of a specific subtitle format.',
        default: undefined,
      }),
    ),
    maxRefFrames: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxVideoBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    requireAvc: t.Optional(t.Boolean()),
    deInterlace: t.Optional(t.Boolean()),
    requireNonAnamorphic: t.Optional(t.Boolean()),
    transcodingMaxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cpuCoreLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    liveStreamId: t.Optional(t.String()),
    enableMpegtsM2TsMode: t.Optional(t.Boolean()),
    videoCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    subtitleCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    transcodeReasons: t.Optional(t.String()),
    audioStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videoStreamIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    context: t.Optional(
      t.UnionEnum(['Streaming', 'Static'], {
        description: 'The encoding context.',
        default: undefined,
      }),
    ),
    streamOptions: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Null()]))),
    enableAudioVbrEncoding: t.Optional(t.Boolean({ default: true })),
  }),
  GetLyricsParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  UploadLyricsParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  UploadLyricsQuery: t.Object({ fileName: t.String() }),
  DeleteLyricsParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  SearchRemoteLyricsParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  SearchRemoteLyricsResponse200: t.Array(RemoteLyricInfoDtoSchema),
  DownloadRemoteLyricsParams: t.Object({
    itemId: t.String({ format: 'uuid' }),
    lyricId: t.String(),
  }),
  GetUniversalAudioStreamParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  GetUniversalAudioStreamQuery: t.Object({
    container: t.Optional(t.Array(t.String())),
    mediaSourceId: t.Optional(t.String()),
    deviceId: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    audioCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    maxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    transcodingAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxStreamingBitrate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startTimeTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    transcodingContainer: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    transcodingProtocol: t.Optional(
      t.UnionEnum(['http', 'hls'], {
        description: 'Media streaming protocol.\nLowercase for backwards compatibility.',
        default: undefined,
      }),
    ),
    maxAudioSampleRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    enableRemoteMedia: t.Optional(t.Boolean()),
    enableAudioVbrEncoding: t.Optional(t.Boolean({ default: true })),
    enableRedirection: t.Optional(t.Boolean({ default: true })),
  }),
  HeadUniversalAudioStreamParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  HeadUniversalAudioStreamQuery: t.Object({
    container: t.Optional(t.Array(t.String())),
    mediaSourceId: t.Optional(t.String()),
    deviceId: t.Optional(t.String()),
    userId: t.Optional(t.String({ format: 'uuid' })),
    audioCodec: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    maxAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    transcodingAudioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxStreamingBitrate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioBitRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startTimeTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    transcodingContainer: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' })),
    transcodingProtocol: t.Optional(
      t.UnionEnum(['http', 'hls'], {
        description: 'Media streaming protocol.\nLowercase for backwards compatibility.',
        default: undefined,
      }),
    ),
    maxAudioSampleRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxAudioBitDepth: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    enableRemoteMedia: t.Optional(t.Boolean()),
    enableAudioVbrEncoding: t.Optional(t.Boolean({ default: true })),
    enableRedirection: t.Optional(t.Boolean({ default: true })),
  }),
} as const

export type AudioModel = { [k in keyof typeof AudioModel]: UnwrapSchema<(typeof AudioModel)[k]> }
