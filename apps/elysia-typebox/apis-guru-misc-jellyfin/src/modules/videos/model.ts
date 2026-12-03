import { t, type UnwrapSchema } from 'elysia'

export const VideosModel = {
  StopEncodingProcessQuery: t.Object({
    deviceId: t.Optional(
      t.Union([
        t.String({
          description:
            'The device id of the client requesting. Used to stop encoding processes when needed.',
        }),
        t.Null(),
      ]),
    ),
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'The play session id.' }), t.Null()]),
    ),
  }),
  MergeVersionsQuery: t.Object({
    ids: t.Array(t.String({ format: 'uuid' }), {
      description: 'Item id list. This allows multiple, comma delimited.',
    }),
  }),
  GetAdditionalPartParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetAdditionalPartQuery: t.Object({
    userId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Optional. Filter by user id, and attach user data.',
        }),
        t.Null(),
      ]),
    ),
  }),
  DeleteAlternateSourcesParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  UploadSubtitleParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item the subtitle belongs to.' }),
  }),
  DeleteSubtitleParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
    index: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index of the subtitle file.',
    }),
  }),
  GetHlsPlaylistLegacyParams: t.Object({
    videoId: t.String({ description: 'The video id.' }),
    playlistId: t.String({ description: 'The playlist id.' }),
  }),
  GetLiveHlsStreamParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetLiveHlsStreamQuery: t.Object({
    container: t.Optional(t.Union([t.String({ description: 'The audio container.' }), t.Null()])),
    static: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    params: t.Optional(t.Union([t.String({ description: 'The streaming parameters.' }), t.Null()])),
    tag: t.Optional(t.Union([t.String({ description: 'The tag.' }), t.Null()])),
    deviceProfileId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. The dlna device profile id to utilize.' }),
        t.Null(),
      ]),
    ),
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'The play session id.' }), t.Null()]),
    ),
    segmentContainer: t.Optional(
      t.Union([t.String({ description: 'The segment container.' }), t.Null()]),
    ),
    segmentLength: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The segment lenght.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minSegments: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The minimum number of segments.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    mediaSourceId: t.Optional(
      t.Union([
        t.String({ description: 'The media version id, if playing an alternate version.' }),
        t.Null(),
      ]),
    ),
    deviceId: t.Optional(
      t.Union([
        t.String({
          description:
            'The device id of the client requesting. Used to stop encoding processes when needed.',
        }),
        t.Null(),
      ]),
    ),
    audioCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        }),
        t.Null(),
      ]),
    ),
    enableAutoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowVideoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the video stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowAudioStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the audio stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    breakOnNonKeyFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to break on non key frames.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioSampleRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxAudioBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum audio bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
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
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    profile: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        }),
        t.Null(),
      ]),
    ),
    level: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        }),
        t.Null(),
      ]),
    ),
    framerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxFramerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    copyTimestamps: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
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
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls'], { default: undefined }),
    ),
    maxRefFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxVideoBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum video bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireAvc: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Whether to require avc.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    deInterlace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to deinterlace the video.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireNonAnamorphic: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to require a non anamorphic stream.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    transcodingMaxAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cpuCoreLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The limit of how many cpu cores to use.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    liveStreamId: t.Optional(t.Union([t.String({ description: 'The live stream id.' }), t.Null()])),
    enableMpegtsM2TsMode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        }),
        t.Null(),
      ]),
    ),
    subtitleCodec: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Specify a subtitle codec to encode to.' }),
        t.Null(),
      ]),
    ),
    transcodeReasons: t.Optional(
      t.Union([t.String({ description: 'Optional. The transcoding reason.' }), t.Null()]),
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
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    context: t.Optional(t.UnionEnum(['Streaming', 'Static'], { default: undefined })),
    streamOptions: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Optional. The streaming options.' }),
        t.Null(),
      ]),
    ),
    maxWidth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The max width.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxHeight: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The max height.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    enableSubtitlesInManifest: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable subtitles in the manifest.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  GetVariantHlsVideoPlaylistParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetVariantHlsVideoPlaylistQuery: t.Object({
    static: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    params: t.Optional(t.Union([t.String({ description: 'The streaming parameters.' }), t.Null()])),
    tag: t.Optional(t.Union([t.String({ description: 'The tag.' }), t.Null()])),
    deviceProfileId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. The dlna device profile id to utilize.' }),
        t.Null(),
      ]),
    ),
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'The play session id.' }), t.Null()]),
    ),
    segmentContainer: t.Optional(
      t.Union([t.String({ description: 'The segment container.' }), t.Null()]),
    ),
    segmentLength: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The segment length.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minSegments: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The minimum number of segments.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    mediaSourceId: t.Optional(
      t.Union([
        t.String({ description: 'The media version id, if playing an alternate version.' }),
        t.Null(),
      ]),
    ),
    deviceId: t.Optional(
      t.Union([
        t.String({
          description:
            'The device id of the client requesting. Used to stop encoding processes when needed.',
        }),
        t.Null(),
      ]),
    ),
    audioCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        }),
        t.Null(),
      ]),
    ),
    enableAutoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowVideoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the video stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowAudioStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the audio stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    breakOnNonKeyFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to break on non key frames.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioSampleRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxAudioBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum audio bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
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
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    profile: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        }),
        t.Null(),
      ]),
    ),
    level: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        }),
        t.Null(),
      ]),
    ),
    framerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxFramerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    copyTimestamps: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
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
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls'], { default: undefined }),
    ),
    maxRefFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxVideoBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum video bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireAvc: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Whether to require avc.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    deInterlace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to deinterlace the video.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireNonAnamorphic: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to require a non anamorphic stream.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    transcodingMaxAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cpuCoreLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The limit of how many cpu cores to use.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    liveStreamId: t.Optional(t.Union([t.String({ description: 'The live stream id.' }), t.Null()])),
    enableMpegtsM2TsMode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        }),
        t.Null(),
      ]),
    ),
    subtitleCodec: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Specify a subtitle codec to encode to.' }),
        t.Null(),
      ]),
    ),
    transcodeReasons: t.Optional(
      t.Union([t.String({ description: 'Optional. The transcoding reason.' }), t.Null()]),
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
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    context: t.Optional(t.UnionEnum(['Streaming', 'Static'], { default: undefined })),
    streamOptions: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Optional. The streaming options.' }),
        t.Null(),
      ]),
    ),
  }),
  GetMasterHlsVideoPlaylistParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetMasterHlsVideoPlaylistQuery: t.Object({
    static: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    params: t.Optional(t.Union([t.String({ description: 'The streaming parameters.' }), t.Null()])),
    tag: t.Optional(t.Union([t.String({ description: 'The tag.' }), t.Null()])),
    deviceProfileId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. The dlna device profile id to utilize.' }),
        t.Null(),
      ]),
    ),
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'The play session id.' }), t.Null()]),
    ),
    segmentContainer: t.Optional(
      t.Union([t.String({ description: 'The segment container.' }), t.Null()]),
    ),
    segmentLength: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The segment length.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minSegments: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The minimum number of segments.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    mediaSourceId: t.String({
      description: 'The media version id, if playing an alternate version.',
    }),
    deviceId: t.Optional(
      t.Union([
        t.String({
          description:
            'The device id of the client requesting. Used to stop encoding processes when needed.',
        }),
        t.Null(),
      ]),
    ),
    audioCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        }),
        t.Null(),
      ]),
    ),
    enableAutoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowVideoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the video stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowAudioStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the audio stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    breakOnNonKeyFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to break on non key frames.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioSampleRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxAudioBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum audio bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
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
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    profile: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        }),
        t.Null(),
      ]),
    ),
    level: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        }),
        t.Null(),
      ]),
    ),
    framerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxFramerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    copyTimestamps: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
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
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls'], { default: undefined }),
    ),
    maxRefFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxVideoBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum video bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireAvc: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Whether to require avc.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    deInterlace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to deinterlace the video.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireNonAnamorphic: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to require a non anamorphic stream.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    transcodingMaxAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cpuCoreLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The limit of how many cpu cores to use.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    liveStreamId: t.Optional(t.Union([t.String({ description: 'The live stream id.' }), t.Null()])),
    enableMpegtsM2TsMode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        }),
        t.Null(),
      ]),
    ),
    subtitleCodec: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Specify a subtitle codec to encode to.' }),
        t.Null(),
      ]),
    ),
    transcodeReasons: t.Optional(
      t.Union([t.String({ description: 'Optional. The transcoding reason.' }), t.Null()]),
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
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    context: t.Optional(t.UnionEnum(['Streaming', 'Static'], { default: undefined })),
    streamOptions: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Optional. The streaming options.' }),
        t.Null(),
      ]),
    ),
    enableAdaptiveBitrateStreaming: t.Optional(
      t.Boolean({ description: 'Enable adaptive bitrate streaming.', default: true }),
    ),
  }),
  HeadMasterHlsVideoPlaylistParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  HeadMasterHlsVideoPlaylistQuery: t.Object({
    static: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    params: t.Optional(t.Union([t.String({ description: 'The streaming parameters.' }), t.Null()])),
    tag: t.Optional(t.Union([t.String({ description: 'The tag.' }), t.Null()])),
    deviceProfileId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. The dlna device profile id to utilize.' }),
        t.Null(),
      ]),
    ),
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'The play session id.' }), t.Null()]),
    ),
    segmentContainer: t.Optional(
      t.Union([t.String({ description: 'The segment container.' }), t.Null()]),
    ),
    segmentLength: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The segment length.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minSegments: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The minimum number of segments.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    mediaSourceId: t.String({
      description: 'The media version id, if playing an alternate version.',
    }),
    deviceId: t.Optional(
      t.Union([
        t.String({
          description:
            'The device id of the client requesting. Used to stop encoding processes when needed.',
        }),
        t.Null(),
      ]),
    ),
    audioCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        }),
        t.Null(),
      ]),
    ),
    enableAutoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowVideoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the video stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowAudioStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the audio stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    breakOnNonKeyFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to break on non key frames.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioSampleRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxAudioBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum audio bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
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
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    profile: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        }),
        t.Null(),
      ]),
    ),
    level: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        }),
        t.Null(),
      ]),
    ),
    framerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxFramerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    copyTimestamps: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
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
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls'], { default: undefined }),
    ),
    maxRefFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxVideoBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum video bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireAvc: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Whether to require avc.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    deInterlace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to deinterlace the video.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireNonAnamorphic: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to require a non anamorphic stream.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    transcodingMaxAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cpuCoreLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The limit of how many cpu cores to use.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    liveStreamId: t.Optional(t.Union([t.String({ description: 'The live stream id.' }), t.Null()])),
    enableMpegtsM2TsMode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        }),
        t.Null(),
      ]),
    ),
    subtitleCodec: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Specify a subtitle codec to encode to.' }),
        t.Null(),
      ]),
    ),
    transcodeReasons: t.Optional(
      t.Union([t.String({ description: 'Optional. The transcoding reason.' }), t.Null()]),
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
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    context: t.Optional(t.UnionEnum(['Streaming', 'Static'], { default: undefined })),
    streamOptions: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Optional. The streaming options.' }),
        t.Null(),
      ]),
    ),
    enableAdaptiveBitrateStreaming: t.Optional(
      t.Boolean({ description: 'Enable adaptive bitrate streaming.', default: true }),
    ),
  }),
  GetVideoStreamParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetVideoStreamQuery: t.Object({
    container: t.Optional(
      t.Union([
        t.String({
          description:
            'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        }),
        t.Null(),
      ]),
    ),
    static: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    params: t.Optional(t.Union([t.String({ description: 'The streaming parameters.' }), t.Null()])),
    tag: t.Optional(t.Union([t.String({ description: 'The tag.' }), t.Null()])),
    deviceProfileId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. The dlna device profile id to utilize.' }),
        t.Null(),
      ]),
    ),
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'The play session id.' }), t.Null()]),
    ),
    segmentContainer: t.Optional(
      t.Union([t.String({ description: 'The segment container.' }), t.Null()]),
    ),
    segmentLength: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The segment length.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minSegments: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The minimum number of segments.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    mediaSourceId: t.Optional(
      t.Union([
        t.String({ description: 'The media version id, if playing an alternate version.' }),
        t.Null(),
      ]),
    ),
    deviceId: t.Optional(
      t.Union([
        t.String({
          description:
            'The device id of the client requesting. Used to stop encoding processes when needed.',
        }),
        t.Null(),
      ]),
    ),
    audioCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        }),
        t.Null(),
      ]),
    ),
    enableAutoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowVideoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the video stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowAudioStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the audio stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    breakOnNonKeyFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to break on non key frames.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioSampleRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxAudioBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum audio bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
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
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    profile: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        }),
        t.Null(),
      ]),
    ),
    level: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        }),
        t.Null(),
      ]),
    ),
    framerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxFramerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    copyTimestamps: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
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
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls'], { default: undefined }),
    ),
    maxRefFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxVideoBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum video bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireAvc: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Whether to require avc.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    deInterlace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to deinterlace the video.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireNonAnamorphic: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to require a non anamorphic stream.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    transcodingMaxAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cpuCoreLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The limit of how many cpu cores to use.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    liveStreamId: t.Optional(t.Union([t.String({ description: 'The live stream id.' }), t.Null()])),
    enableMpegtsM2TsMode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        }),
        t.Null(),
      ]),
    ),
    subtitleCodec: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Specify a subtitle codec to encode to.' }),
        t.Null(),
      ]),
    ),
    transcodeReasons: t.Optional(
      t.Union([t.String({ description: 'Optional. The transcoding reason.' }), t.Null()]),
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
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    context: t.Optional(t.UnionEnum(['Streaming', 'Static'], { default: undefined })),
    streamOptions: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Optional. The streaming options.' }),
        t.Null(),
      ]),
    ),
  }),
  HeadVideoStreamParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  HeadVideoStreamQuery: t.Object({
    container: t.Optional(
      t.Union([
        t.String({
          description:
            'The video container. Possible values are: ts, webm, asf, wmv, ogv, mp4, m4v, mkv, mpeg, mpg, avi, 3gp, wmv, wtv, m2ts, mov, iso, flv.',
        }),
        t.Null(),
      ]),
    ),
    static: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Optional. If true, the original file will be streamed statically without any encoding. Use either no url extension or the original file extension. true/false.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    params: t.Optional(t.Union([t.String({ description: 'The streaming parameters.' }), t.Null()])),
    tag: t.Optional(t.Union([t.String({ description: 'The tag.' }), t.Null()])),
    deviceProfileId: t.Optional(
      t.Union([
        t.String({ description: 'Optional. The dlna device profile id to utilize.' }),
        t.Null(),
      ]),
    ),
    playSessionId: t.Optional(
      t.Union([t.String({ description: 'The play session id.' }), t.Null()]),
    ),
    segmentContainer: t.Optional(
      t.Union([t.String({ description: 'The segment container.' }), t.Null()]),
    ),
    segmentLength: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The segment length.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    minSegments: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'The minimum number of segments.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    mediaSourceId: t.Optional(
      t.Union([
        t.String({ description: 'The media version id, if playing an alternate version.' }),
        t.Null(),
      ]),
    ),
    deviceId: t.Optional(
      t.Union([
        t.String({
          description:
            'The device id of the client requesting. Used to stop encoding processes when needed.',
        }),
        t.Null(),
      ]),
    ),
    audioCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a audio codec to encode to, e.g. mp3. If omitted the server will auto-select using the url's extension. Options: aac, mp3, vorbis, wma.",
        }),
        t.Null(),
      ]),
    ),
    enableAutoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to allow automatic stream copy if requested values match the original source. Defaults to true.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowVideoStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the video stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    allowAudioStreamCopy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether or not to allow copying of the audio stream url.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    breakOnNonKeyFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to break on non key frames.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioSampleRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. Specify a specific audio sample rate, e.g. 44100.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxAudioBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum audio bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify an audio bitrate to encode to, e.g. 128000. If omitted this will be left to encoder defaults.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    audioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a specific number of audio channels to encode to, e.g. 2.',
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
                description:
                  'Optional. Specify a maximum number of audio channels to encode to, e.g. 2.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    profile: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a specific an encoder profile (varies by encoder), e.g. main, baseline, high.',
        }),
        t.Null(),
      ]),
    ),
    level: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional. Specify a level for the encoder profile (varies by encoder), e.g. 3, 3.1.',
        }),
        t.Null(),
      ]),
    ),
    framerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxFramerate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Number({
                format: 'float',
                description:
                  'Optional. A specific maximum video framerate to encode to, e.g. 23.976. Generally this should be omitted unless the device has specific requirements.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    copyTimestamps: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Whether or not to copy timestamps when transcoding with an offset. Defaults to false.',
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
                description: 'Optional. Specify a starting offset, in ticks. 1 tick = 10000 ms.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    width: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed horizontal resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    height: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The fixed vertical resolution of the encoded video.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoBitRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. Specify a video bitrate to encode to, e.g. 500000. If omitted this will be left to encoder defaults.',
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
                description:
                  'Optional. The index of the subtitle stream to use. If omitted no subtitles will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    subtitleMethod: t.Optional(
      t.UnionEnum(['Encode', 'Embed', 'External', 'Hls'], { default: undefined }),
    ),
    maxRefFrames: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    maxVideoBitDepth: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum video bit depth.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireAvc: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Optional. Whether to require avc.' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    deInterlace: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to deinterlace the video.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    requireNonAnamorphic: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to require a non anamorphic stream.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    transcodingMaxAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum number of audio channels to transcode.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cpuCoreLimit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The limit of how many cpu cores to use.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    liveStreamId: t.Optional(t.Union([t.String({ description: 'The live stream id.' }), t.Null()])),
    enableMpegtsM2TsMode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable the MpegtsM2Ts mode.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoCodec: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. Specify a video codec to encode to, e.g. h264. If omitted the server will auto-select using the url's extension. Options: h265, h264, mpeg4, theora, vpx, wmv.",
        }),
        t.Null(),
      ]),
    ),
    subtitleCodec: t.Optional(
      t.Union([
        t.String({ description: 'Optional. Specify a subtitle codec to encode to.' }),
        t.Null(),
      ]),
    ),
    transcodeReasons: t.Optional(
      t.Union([t.String({ description: 'Optional. The transcoding reason.' }), t.Null()]),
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
                description:
                  'Optional. The index of the audio stream to use. If omitted the first audio stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    videoStreamIndex: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  'Optional. The index of the video stream to use. If omitted the first video stream will be used.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    context: t.Optional(t.UnionEnum(['Streaming', 'Static'], { default: undefined })),
    streamOptions: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), { description: 'Optional. The streaming options.' }),
        t.Null(),
      ]),
    ),
  }),
  GetSubtitleParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
    mediaSourceId: t.String({ description: 'The media source id.' }),
    index: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The subtitle stream index.',
    }),
    format: t.String({ description: 'The format of the returned subtitle.' }),
  }),
  GetSubtitleQuery: t.Object({
    endPositionTicks: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Optional. The end position of the subtitle in ticks.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    copyTimestamps: t.Optional(
      t.Boolean({ description: 'Optional. Whether to copy the timestamps.', default: false }),
    ),
    addVttTimeMap: t.Optional(
      t.Boolean({ description: 'Optional. Whether to add a VTT time map.', default: false }),
    ),
    startPositionTicks: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Optional. The start position of the subtitle in ticks.',
        default: 0,
      }),
    ),
  }),
  GetSubtitlePlaylistParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
    index: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The subtitle stream index.',
    }),
    mediaSourceId: t.String({ description: 'The media source id.' }),
  }),
  GetSubtitlePlaylistQuery: t.Object({
    segmentLength: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The subtitle segment length.',
    }),
  }),
  GetSubtitleWithTicksParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'The item id.' }),
    mediaSourceId: t.String({ description: 'The media source id.' }),
    index: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The subtitle stream index.',
    }),
    startPositionTicks: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Optional. The start position of the subtitle in ticks.',
    }),
    format: t.String({ description: 'The format of the returned subtitle.' }),
  }),
  GetSubtitleWithTicksQuery: t.Object({
    endPositionTicks: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Optional. The end position of the subtitle in ticks.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    copyTimestamps: t.Optional(
      t.Boolean({ description: 'Optional. Whether to copy the timestamps.', default: false }),
    ),
    addVttTimeMap: t.Optional(
      t.Boolean({ description: 'Optional. Whether to add a VTT time map.', default: false }),
    ),
  }),
  GetAttachmentParams: t.Object({
    videoId: t.String({ format: 'uuid', description: 'Video ID.' }),
    mediaSourceId: t.String({ description: 'Media Source ID.' }),
    index: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Attachment Index.',
    }),
  }),
} as const

export type VideosModel = { [k in keyof typeof VideosModel]: UnwrapSchema<(typeof VideosModel)[k]> }
