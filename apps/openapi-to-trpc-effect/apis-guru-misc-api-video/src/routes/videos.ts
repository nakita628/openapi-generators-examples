import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CaptionsListResponseSchema,
  ChapterSchema,
  ChaptersListResponseSchema,
  MetadataSchema,
  SubtitleSchema,
  VideoCreatePayloadSchema,
  VideoSchema,
  VideosListResponseSchema,
  VideostatusSchema,
} from '../components'

const t = initTRPC.create()

export const videosRouter = t.router({
  getVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(Schema.String),
          liveStreamId: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.String),
          currentPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideosListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideos: t.procedure
    .input(Schema.toStandardSchemaV1(VideoCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A brief description of the video.',
              jsonSchemaExamples: ['A film about good books.'],
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Array(MetadataSchema).annotate({
              description:
                'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
            }),
          ),
          mp4Support: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the player supports the mp4 format.',
              jsonSchemaExamples: [true],
            }),
          ),
          panoramic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the video is a 360 degree or immersive video.',
              jsonSchemaExamples: [false],
            }),
          ),
          playerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique ID for the player you want to associate with your video.',
              jsonSchemaExamples: ['pl4k0jvEUuaTdRAEjQ4Jfrgz'],
            }),
          ),
          public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
              jsonSchemaExamples: [true],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
              jsonSchemaExamples: ['["maths", "string theory", "video"]'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title you want to use for your video.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCaptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.String,
          currentPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptionsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCaptionsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(SubtitleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCaptionsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(SubtitleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCaptionsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCaptionsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.String,
          language: Schema.String,
          default: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubtitleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdChapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.String,
          currentPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChaptersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdChaptersLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ChapterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdChaptersLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ChapterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdChaptersLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String, language: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdSource: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VideostatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdThumbnail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ videoId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdThumbnail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          videoId: Schema.String,
          timecode: Schema.String.check(Schema.isPattern(/00:00:00.00/)).annotate({
            description:
              'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
