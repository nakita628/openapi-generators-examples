import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'title?': 'string',
        'tags?': 'string[]',
        'metadata?': 'string[]',
        'description?': 'string',
        'liveStreamId?': 'string',
        'sortBy?': 'string',
        'sortOrder?': 'string',
        'currentPage?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(VideosListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideos: t.procedure
    .input(VideoCreatePayloadSchema)
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoId: t.procedure
    .input(type({ videoId: 'string' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoId: t.procedure.input(type({ videoId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchVideosVideoId: t.procedure
    .input(
      type({
        videoId: 'string',
        'description?': type('string').describe('A brief description of the video.'),
        'metadata?': type(MetadataSchema)
          .array()
          .describe(
            'A list (array) of dictionaries where each dictionary contains a key value pair that describes the video. As with tags, you must send the complete list of metadata you want as whatever you send here will overwrite the existing metadata for the video. [Dynamic Metadata](https://api.video/blog/endpoints/dynamic-metadata) allows you to define a key that allows any value pair.',
          ),
        'mp4Support?': type('boolean').describe('Whether the player supports the mp4 format.'),
        'panoramic?': type('boolean').describe(
          'Whether the video is a 360 degree or immersive video.',
        ),
        'playerId?': type('string').describe(
          'The unique ID for the player you want to associate with your video.',
        ),
        'public?': type('boolean').describe(
          'Whether the video is publicly available or not. False means it is set to private. Default is true. Tutorials on [private videos](https://api.video/blog/endpoints/private-videos).',
        ),
        'tags?': type('string[]').describe(
          'A list of terms or words you want to tag the video with. Make sure the list includes all the tags you want as whatever you send in this list will overwrite the existing list for the video.',
        ),
        'title?': type('string').describe('The title you want to use for your video.'),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCaptions: t.procedure
    .input(
      type({ videoId: 'string', 'currentPage?': 'number.integer', 'pageSize?': 'number.integer' }),
    )
    .output(CaptionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdCaptionsLanguage: t.procedure
    .input(type({ videoId: 'string', language: 'string' }))
    .output(SubtitleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdCaptionsLanguage: t.procedure
    .input(type({ videoId: 'string', language: 'string' }))
    .output(SubtitleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdCaptionsLanguage: t.procedure
    .input(type({ videoId: 'string', language: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdCaptionsLanguage: t.procedure
    .input(type({ videoId: 'string', language: 'string', 'default?': 'boolean' }))
    .output(SubtitleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdChapters: t.procedure
    .input(
      type({ videoId: 'string', 'currentPage?': 'number.integer', 'pageSize?': 'number.integer' }),
    )
    .output(ChaptersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdChaptersLanguage: t.procedure
    .input(type({ videoId: 'string', language: 'string' }))
    .output(ChapterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdChaptersLanguage: t.procedure
    .input(type({ videoId: 'string', language: 'string' }))
    .output(ChapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideosVideoIdChaptersLanguage: t.procedure
    .input(type({ videoId: 'string', language: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdSource: t.procedure
    .input(type({ videoId: 'string' }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideosVideoIdStatus: t.procedure
    .input(type({ videoId: 'string' }))
    .output(VideostatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideosVideoIdThumbnail: t.procedure
    .input(type({ videoId: 'string' }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVideosVideoIdThumbnail: t.procedure
    .input(
      type({
        videoId: 'string',
        timecode: type('string')
          .and(/00:00:00.00/)
          .describe(
            'Frame in video to be used as a placeholder before the video plays. \nExample: \'"00:01:00.000" for 1 minute into the video.\'\nValid Patterns: \n"hh:mm:ss.ms"\n"hh:mm:ss:frameNumber"\n"124" (integer value is reported as seconds) \nIf selection is out of range, "00:00:00.00" will be chosen.',
          ),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
