import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const ChannelsModel = {
  get_channelsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('featured')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'followers', 'relevant', 'videos'], {
        default: undefined,
      }),
    ),
  }),
  get_channelParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  delete_channelParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  edit_channelParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  get_channel_categoriesParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  add_channel_categoriesParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  add_channel_categoriesBody: t.Object({
    channels: t.Array(t.String(), { description: 'The array of category URIs to add.' }),
  }),
  categorize_channelParams: t.Object({
    category: t.String({ example: 'animation' }),
    channel_id: t.Number({ example: 927 }),
  }),
  delete_channel_categoryParams: t.Object({
    category: t.String({ example: 'animation' }),
    channel_id: t.Number({ example: 927 }),
  }),
  get_channel_moderatorsParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  get_channel_moderatorsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  add_channel_moderatorsParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  add_channel_moderatorsBody: t.Object({
    user_uri: t.String({
      example: '/users/152184',
      description: 'The URI of a user to add as a moderator.',
    }),
  }),
  remove_channel_moderatorsParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  replace_channel_moderatorsParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  replace_channel_moderatorsBody: t.Object({
    user_uri: t.String({
      example: '/users/152184',
      description: 'The URI of the user to add as a moderator.',
    }),
  }),
  replace_channel_moderatorsResponse200: t.Array(UserSchema),
  get_channel_moderatorParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    user_id: t.Number({ example: 152184 }),
  }),
  add_channel_moderatorParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    user_id: t.Number({ example: 152184 }),
  }),
  remove_channel_moderatorParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_channel_privacy_usersParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  get_channel_privacy_usersQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  set_channel_privacy_usersParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  set_channel_privacy_userParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    user_id: t.Number({ example: 152184 }),
  }),
  delete_channel_privacy_userParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    user_id: t.Number({ example: 152184 }),
  }),
  get_channel_tagsParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  add_tags_to_channelParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  check_if_channel_has_tagParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    word: t.String({ example: 'awesome' }),
  }),
  add_channel_tagParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    word: t.String({ example: 'awesome' }),
  }),
  delete_tag_from_channelParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    word: t.String({ example: 'awesome' }),
  }),
  get_channel_subscribersParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  get_channel_subscribersQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Literal('moderators'),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  get_channel_videosParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  get_channel_videosQuery: t.Object({
    containing_uri: t.Optional(t.String({ example: '/videos/258684937' })),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('embeddable')),
    filter_embeddable: t.Optional(t.Boolean({ example: 'true' })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'added',
          'alphabetical',
          'comments',
          'date',
          'default',
          'duration',
          'likes',
          'manual',
          'modified_time',
          'plays',
        ],
        { default: undefined },
      ),
    ),
  }),
  add_videos_to_channelParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  add_videos_to_channelBody: t.Object({
    video_uri: t.String({
      example: '/videos/258684937',
      description: 'The URI of a video to add.',
    }),
  }),
  remove_videos_from_channelParams: t.Object({ channel_id: t.Number({ example: 927 }) }),
  remove_videos_from_channelBody: t.Object({
    video_uri: t.String({
      example: '/videos/258684937',
      description: 'The URI of a video to remove.',
    }),
  }),
  get_channel_videoParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  add_video_to_channelParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_from_channelParams: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_comments_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_comments_alt1Query: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_comment_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_credits_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_credits_alt1Query: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  add_video_credit_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_likes_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_likes_alt1Query: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  get_video_thumbnails_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_thumbnails_alt1Query: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_video_thumbnail_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_privacy_users_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_privacy_users_alt1Query: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  add_video_privacy_users_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_text_tracks_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  create_text_track_alt1Params: t.Object({
    channel_id: t.Number({ example: 927 }),
    video_id: t.Number({ example: 258684937 }),
  }),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
