import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CategorySchema,
  ChannelSchema,
  CommentSchema,
  CreditSchema,
  PictureSchema,
  TagSchema,
  TextTrackSchema,
  UserSchema,
  VideoSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      type({
        'direction?': "'asc' | 'desc'",
        'filter?': "'featured'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date' | 'followers' | 'relevant' | 'videos'",
      }),
    )
    .output(type(ChannelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      type({
        'description?': type('string').describe('The description of the channel.'),
        'link?': type('string').describe(
          'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`.',
        ),
        name: type('string').describe('The name of the channel.'),
        privacy: type("'anybody' | 'moderators' | 'user'").describe(
          'The privacy level of the channel.',
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelId: t.procedure
    .input(type({ channel_id: 'number' }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelId: t.procedure.input(type({ channel_id: 'number' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChannelsChannelId: t.procedure
    .input(
      type({
        channel_id: 'number',
        'description?': type('string').describe('The description of the channel.'),
        'link?': type('string').describe(
          'The link to access the channel. You can use a custom name in the URL in place of a numeric channel ID, as in `/channels/{url_custom}`. Submitting `""` for this field removes the link alias.',
        ),
        'name?': type('string').describe('The name of the channel.'),
        'privacy?': type("'anybody' | 'moderators' | 'users'").describe(
          'The privacy level of the channel.',
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdCategories: t.procedure
    .input(type({ channel_id: 'number' }))
    .output(type(CategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdCategories: t.procedure
    .input(
      type({
        channel_id: 'number',
        channels: type('string[]').describe('The array of category URIs to add.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdCategoriesCategory: t.procedure
    .input(type({ category: 'string', channel_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdCategoriesCategory: t.procedure
    .input(type({ category: 'string', channel_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdModerators: t.procedure
    .input(
      type({
        channel_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdModerators: t.procedure
    .input(
      type({
        channel_id: 'number',
        user_uri: type('string').describe('The URI of a user to add as a moderator.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdModerators: t.procedure
    .input(
      type({
        channel_id: 'number',
        user_uri: type('string').describe('The URI of a user to remove as a moderator.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsChannelIdModerators: t.procedure
    .input(
      type({
        channel_id: 'number',
        user_uri: type('string').describe('The URI of the user to add as a moderator.'),
      }),
    )
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdModeratorsUserId: t.procedure
    .input(type({ channel_id: 'number', user_id: 'number' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdModeratorsUserId: t.procedure
    .input(type({ channel_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdModeratorsUserId: t.procedure
    .input(type({ channel_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdPrivacyUsers: t.procedure
    .input(
      type({
        channel_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdPrivacyUsers: t.procedure
    .input(
      type({
        channel_id: 'number',
        users: type('string[]').describe(
          'The array of either the user URIs or the user IDs to permit to view the private channel.',
        ),
      }),
    )
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdPrivacyUsersUserId: t.procedure
    .input(type({ channel_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdPrivacyUsersUserId: t.procedure
    .input(type({ channel_id: 'number', user_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdTags: t.procedure
    .input(type({ channel_id: 'number' }))
    .output(type(TagSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdTags: t.procedure
    .input(
      type({ channel_id: 'number', tag: type('string[]').describe('An array of tags to assign.') }),
    )
    .output(type(TagSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdTagsWord: t.procedure
    .input(type({ channel_id: 'number', word: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdTagsWord: t.procedure
    .input(type({ channel_id: 'number', word: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdTagsWord: t.procedure
    .input(type({ channel_id: 'number', word: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdUsers: t.procedure
    .input(
      type({
        channel_id: 'number',
        'direction?': "'asc' | 'desc'",
        filter: "'moderators'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideos: t.procedure
    .input(
      type({
        channel_id: 'number',
        'containing_uri?': 'string',
        'direction?': "'asc' | 'desc'",
        'filter?': "'embeddable'",
        'filter_embeddable?': 'boolean',
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?':
          "'added' | 'alphabetical' | 'comments' | 'date' | 'default' | 'duration' | 'likes' | 'manual' | 'modified_time' | 'plays'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideos: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_uri: type('string').describe('The URI of a video to add.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdVideos: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_uri: type('string').describe('The URI of a video to remove.'),
      }),
    )
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoId: t.procedure
    .input(type({ channel_id: 'number', video_id: 'number' }))
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideosVideoId: t.procedure
    .input(type({ channel_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsChannelIdVideosVideoId: t.procedure
    .input(type({ channel_id: 'number', video_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdComments: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
      }),
    )
    .output(type(CommentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdComments: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_id: 'number',
        text: type('string').describe('The text of the comment.'),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdCredits: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'query?': 'string',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(CreditSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdCredits: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_id: 'number',
        email: type('string').describe('The email address of the credited person.'),
        name: type('string').describe('The name of the credited person.'),
        role: type('string').describe('The role of the credited person.'),
        user_uri: type('string').describe(
          'The URI of the Vimeo user who should be given credit in this video.',
        ),
      }),
    )
    .output(CreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdLikes: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_id: 'number',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'alphabetical' | 'date'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdPictures: t.procedure
    .input(
      type({ channel_id: 'number', video_id: 'number', 'page?': 'number', 'per_page?': 'number' }),
    )
    .output(type(PictureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdPictures: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_id: 'number',
        'active?': type('boolean').describe(
          'Whether the image created by the `time` field should be the default thumbnail for the video.',
        ),
        'time?': type('number').describe(
          'Creates an image of the video from the given time offset.',
        ),
      }),
    )
    .output(PictureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdPrivacyUsers: t.procedure
    .input(
      type({ channel_id: 'number', video_id: 'number', 'page?': 'number', 'per_page?': 'number' }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsChannelIdVideosVideoIdPrivacyUsers: t.procedure
    .input(type({ channel_id: 'number', video_id: 'number' }))
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdVideosVideoIdTexttracks: t.procedure
    .input(type({ channel_id: 'number', video_id: 'number' }))
    .output(type(TextTrackSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdVideosVideoIdTexttracks: t.procedure
    .input(
      type({
        channel_id: 'number',
        video_id: 'number',
        'active?': type('boolean').describe(
          'Active text tracks appear in the player and are visible to other users. Only one text track per language can be active.',
        ),
        language: type('string').describe(
          'The language of the text track. For a complete list of valid languages, use the [/languages?filter=texttracks](https://developer.vimeo.com/api/endpoints/videos#GET/languages) endpoint.',
        ),
        name: type('string').describe('The name of the text track.'),
        type: type("'captions' | 'chapters' | 'descriptions' | 'metadata' | 'subtitles'").describe(
          'The type of the text track.',
        ),
      }),
    )
    .output(TextTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
