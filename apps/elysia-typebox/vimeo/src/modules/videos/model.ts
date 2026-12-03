import { t, type UnwrapSchema } from 'elysia'

export const VideosModel = {
  search_videosQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(
      t.UnionEnum(
        [
          'CC',
          'CC-BY',
          'CC-BY-NC',
          'CC-BY-NC-ND',
          'CC-BY-NC-SA',
          'CC-BY-ND',
          'CC-BY-SA',
          'CC0',
          'categories',
          'duration',
          'in-progress',
          'minimum_likes',
          'trending',
          'upload_date',
        ],
        { default: undefined },
      ),
    ),
    links: t.Optional(
      t.String({ example: 'https://vimeo.com/122375452,https://vimeo.com/273576296' }),
    ),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.String({ example: 'staff picks' }),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'comments', 'date', 'duration', 'likes', 'plays', 'relevant'], {
        default: undefined,
      }),
    ),
    uris: t.Optional(t.String({ example: '/videos/122375452,/videos/273576296' })),
  }),
  get_videoParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  delete_videoParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  edit_videoParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_available_video_albumsParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_available_video_albumsQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  get_available_video_channelsParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_categoriesParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  suggest_video_categoryParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_commentsParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_commentsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_commentParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_commentParams: t.Object({
    comment_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_commentParams: t.Object({
    comment_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  edit_commentParams: t.Object({
    comment_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_comment_repliesParams: t.Object({
    comment_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_comment_repliesQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_comment_replyParams: t.Object({
    comment_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_creditsParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_creditsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  add_video_creditParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_creditParams: t.Object({
    credit_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_creditParams: t.Object({
    credit_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  edit_video_creditParams: t.Object({
    credit_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_likesParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_likesQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  get_video_thumbnailsParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_thumbnailsQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_video_thumbnailParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_thumbnailParams: t.Object({
    picture_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_thumbnailParams: t.Object({
    picture_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  edit_video_thumbnailParams: t.Object({
    picture_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_embed_presetParams: t.Object({
    preset_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  add_video_embed_presetParams: t.Object({
    preset_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_embed_presetParams: t.Object({
    preset_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_privacy_domainsParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_privacy_domainsQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  add_video_privacy_domainParams: t.Object({
    domain: t.String({ example: 'example.com' }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_privacy_domainParams: t.Object({
    domain: t.String({ example: 'example.com' }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_privacy_usersParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_privacy_usersQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  add_video_privacy_usersParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  add_video_privacy_userParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_video_privacy_userParams: t.Object({
    user_id: t.Number({ example: 152184 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  get_video_tagsParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  add_video_tagsParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  check_video_for_tagParams: t.Object({
    video_id: t.Number({ example: 258684937 }),
    word: t.String({ example: 'awesome' }),
  }),
  add_video_tagParams: t.Object({
    video_id: t.Number({ example: 258684937 }),
    word: t.String({ example: 'awesome' }),
  }),
  delete_video_tagParams: t.Object({
    video_id: t.Number({ example: 258684937 }),
    word: t.String({ example: 'awesome' }),
  }),
  get_text_tracksParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  create_text_trackParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_text_trackParams: t.Object({
    texttrack_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  delete_text_trackParams: t.Object({
    texttrack_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  edit_text_trackParams: t.Object({
    texttrack_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  create_video_custom_logoParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_video_custom_logoParams: t.Object({
    thumbnail_id: t.Number({ example: 12345 }),
    video_id: t.Number({ example: 258684937 }),
  }),
  create_video_versionParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_related_videosParams: t.Object({ video_id: t.Number({ example: 258684937 }) }),
  get_related_videosQuery: t.Object({
    filter: t.Optional(t.Literal('related')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
} as const

export type VideosModel = { [k in keyof typeof VideosModel]: UnwrapSchema<(typeof VideosModel)[k]> }
