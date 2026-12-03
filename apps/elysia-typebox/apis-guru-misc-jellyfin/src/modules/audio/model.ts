import { t, type UnwrapSchema } from 'elysia'

export const AudioModel = {
  GetHlsAudioSegmentLegacyAacParams: t.Object({
    itemId: t.String({ description: 'The item id.' }),
    segmentId: t.String({ description: 'The segment id.' }),
  }),
  GetHlsAudioSegmentLegacyMp3Params: t.Object({
    itemId: t.String({ description: 'The item id.' }),
    segmentId: t.String({ description: 'The segment id.' }),
  }),
  GetVariantHlsAudioPlaylistParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetVariantHlsAudioPlaylistQuery: t.Object({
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
                description: 'Optional. The maximum streaming bitrate.',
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
  GetMasterHlsAudioPlaylistParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetMasterHlsAudioPlaylistQuery: t.Object({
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
                description: 'Optional. The maximum streaming bitrate.',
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
  HeadMasterHlsAudioPlaylistParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  HeadMasterHlsAudioPlaylistQuery: t.Object({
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
                description: 'Optional. The maximum streaming bitrate.',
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
  GetAudioStreamParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetAudioStreamQuery: t.Object({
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
  HeadAudioStreamParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  HeadAudioStreamQuery: t.Object({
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
  GetAudioStreamByContainerParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
    container: t.String({ description: 'The audio container.' }),
  }),
  GetAudioStreamByContainerQuery: t.Object({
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
              t.Boolean({ description: 'Optional. Whether to require a non anamporphic stream.' }),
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
  HeadAudioStreamByContainerParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
    container: t.String({ description: 'The audio container.' }),
  }),
  HeadAudioStreamByContainerQuery: t.Object({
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
              t.Boolean({ description: 'Optional. Whether to require a non anamporphic stream.' }),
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
  GetUniversalAudioStreamParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  GetUniversalAudioStreamQuery: t.Object({
    container: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Optional. The audio container.' }), t.Null()]),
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
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. The user id.' }), t.Null()]),
    ),
    audioCodec: t.Optional(
      t.Union([t.String({ description: 'Optional. The audio codec to transcode to.' }), t.Null()]),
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
                description: 'Optional. The maximum number of audio channels.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    transcodingAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The number of how many audio channels to transcode to.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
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
                description: 'Optional. The maximum streaming bitrate.',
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
    transcodingContainer: t.Optional(
      t.Union([t.String({ description: 'Optional. The container to transcode to.' }), t.Null()]),
    ),
    transcodingProtocol: t.Optional(
      t.Union([t.String({ description: 'Optional. The transcoding protocol.' }), t.Null()]),
    ),
    maxAudioSampleRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum audio sample rate.',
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
    enableRemoteMedia: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable remote media.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    breakOnNonKeyFrames: t.Optional(
      t.Boolean({ description: 'Optional. Whether to break on non key frames.' }),
    ),
    enableRedirection: t.Optional(
      t.Boolean({ description: 'Whether to enable redirection. Defaults to true.', default: true }),
    ),
  }),
  HeadUniversalAudioStreamParams: t.Object({
    itemId: t.String({ format: 'uuid', description: 'The item id.' }),
  }),
  HeadUniversalAudioStreamQuery: t.Object({
    container: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Optional. The audio container.' }), t.Null()]),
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
    userId: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Optional. The user id.' }), t.Null()]),
    ),
    audioCodec: t.Optional(
      t.Union([t.String({ description: 'Optional. The audio codec to transcode to.' }), t.Null()]),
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
                description: 'Optional. The maximum number of audio channels.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    transcodingAudioChannels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The number of how many audio channels to transcode to.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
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
                description: 'Optional. The maximum streaming bitrate.',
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
    transcodingContainer: t.Optional(
      t.Union([t.String({ description: 'Optional. The container to transcode to.' }), t.Null()]),
    ),
    transcodingProtocol: t.Optional(
      t.Union([t.String({ description: 'Optional. The transcoding protocol.' }), t.Null()]),
    ),
    maxAudioSampleRate: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description: 'Optional. The maximum audio sample rate.',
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
    enableRemoteMedia: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Optional. Whether to enable remote media.' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    breakOnNonKeyFrames: t.Optional(
      t.Boolean({ description: 'Optional. Whether to break on non key frames.' }),
    ),
    enableRedirection: t.Optional(
      t.Boolean({ description: 'Whether to enable redirection. Defaults to true.', default: true }),
    ),
  }),
} as const

export type AudioModel = { [k in keyof typeof AudioModel]: UnwrapSchema<(typeof AudioModel)[k]> }
