import { t, type UnwrapSchema } from 'elysia'
import { UploadSubtitleDtoSchema } from '../../components/schemas'

export const VideosModel = {
  GetSubtitlePlaylistParams: t.Object({
    routeItemId: t.String({ format: 'uuid' }),
    routeIndex: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    routeMediaSourceId: t.String(),
  }),
  GetSubtitlePlaylistQuery: t.Object({
    segmentLength: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  UploadSubtitleParams: t.Object({ routeItemId: t.String({ format: 'uuid' }) }),
  UploadSubtitleBody: UploadSubtitleDtoSchema,
  DeleteSubtitleParams: t.Object({
    routeItemId: t.String({ format: 'uuid' }),
    index: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetSubtitleWithTicksParams: t.Object({
    routeItemId: t.String({ format: 'uuid' }),
    routeMediaSourceId: t.String(),
    routeIndex: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    routeStartPositionTicks: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    routeFormat: t.String(),
  }),
  GetSubtitleWithTicksQuery: t.Object({
    itemId: t.Optional(t.String({ format: 'uuid' })),
    mediaSourceId: t.Optional(t.String()),
    index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startPositionTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    format: t.Optional(t.String()),
    endPositionTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    copyTimestamps: t.Optional(t.Boolean({ default: false })),
    addVttTimeMap: t.Optional(t.Boolean({ default: false })),
  }),
  GetSubtitleParams: t.Object({
    routeItemId: t.String({ format: 'uuid' }),
    routeMediaSourceId: t.String(),
    routeIndex: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    routeFormat: t.String(),
  }),
  GetSubtitleQuery: t.Object({
    itemId: t.Optional(t.String({ format: 'uuid' })),
    mediaSourceId: t.Optional(t.String()),
    index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    format: t.Optional(t.String()),
    endPositionTicks: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    copyTimestamps: t.Optional(t.Boolean({ default: false })),
    addVttTimeMap: t.Optional(t.Boolean({ default: false })),
    startPositionTicks: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 }),
    ),
  }),
  GetTrickplayHlsPlaylistParams: t.Object({
    routeItemId: t.String({ format: 'uuid' }),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetTrickplayHlsPlaylistQuery: t.Object({
    mediaSourceId: t.Optional(t.String({ format: 'uuid' })),
  }),
  GetAttachmentParams: t.Object({
    routeItemId: t.String({ format: 'uuid' }),
    routeMediaSourceId: t.String(),
    index: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetAdditionalPartParams: t.Object({ routeItemId: t.String({ format: 'uuid' }) }),
  GetAdditionalPartQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  DeleteAlternateSourcesParams: t.Object({ routeItemId: t.String({ format: 'uuid' }) }),
  GetVideoStreamParams: t.Object({ routeItemId: t.String({ format: 'uuid' }) }),
  GetVideoStreamQuery: t.Object({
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
    maxWidth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxHeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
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
  HeadVideoStreamParams: t.Object({ routeItemId: t.String({ format: 'uuid' }) }),
  HeadVideoStreamQuery: t.Object({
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
    maxWidth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxHeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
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
  GetVideoStreamByContainerParams: t.Object({
    routeItemId: t.String({ format: 'uuid' }),
    container: t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' }),
  }),
  GetVideoStreamByContainerQuery: t.Object({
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
    maxWidth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxHeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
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
  HeadVideoStreamByContainerParams: t.Object({
    routeItemId: t.String({ format: 'uuid' }),
    container: t.String({ pattern: '^[a-zA-Z0-9\\-\\._,|]{0,40}$' }),
  }),
  HeadVideoStreamByContainerQuery: t.Object({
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
    maxWidth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    maxHeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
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
  MergeVersionsQuery: t.Object({ ids: t.Array(t.String({ format: 'uuid' })) }),
} as const

export type VideosModel = { [k in keyof typeof VideosModel]: UnwrapSchema<(typeof VideosModel)[k]> }
