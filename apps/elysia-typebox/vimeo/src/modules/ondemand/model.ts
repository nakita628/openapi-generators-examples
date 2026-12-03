import { t, type UnwrapSchema } from 'elysia'

export const OndemandModel = {
  get_vod_genreParams: t.Object({ genre_id: t.String({ example: 'animation' }) }),
  get_genre_vodsParams: t.Object({ genre_id: t.String({ example: 'animation' }) }),
  get_genre_vodsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.UnionEnum(['country', 'my_region'], { default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    query: t.Optional(t.String({ example: 'Stop motion' })),
    sort: t.Optional(
      t.UnionEnum(['alphabetical', 'date', 'name', 'publish.time', 'videos'], {
        default: undefined,
      }),
    ),
  }),
  get_genre_vodParams: t.Object({
    genre_id: t.String({ example: 'animation' }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  get_vodParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  delete_vod_draftParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  edit_vodParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_backgroundsParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_backgroundsQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_vod_backgroundParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_backgroundParams: t.Object({
    background_id: t.Number({ example: 12345 }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  delete_vod_backgroundParams: t.Object({
    background_id: t.Number({ example: 12345 }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  edit_vod_backgroundParams: t.Object({
    background_id: t.Number({ example: 12345 }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  get_vod_genres_by_ondemand_idParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_genre_by_ondemand_idParams: t.Object({
    genre_id: t.String({ example: 'animation' }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  add_vod_genreParams: t.Object({
    genre_id: t.String({ example: 'animation' }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  delete_vod_genreParams: t.Object({
    genre_id: t.String({ example: 'animation' }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  get_vod_likesParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_likesQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.UnionEnum(['extra', 'main', 'trailer'], { default: undefined })),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.UnionEnum(['alphabetical', 'date'], { default: undefined })),
  }),
  get_vod_postersParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_postersQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  add_vod_posterParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_posterParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    poster_id: t.Number({ example: 12345 }),
  }),
  edit_vod_posterParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    poster_id: t.Number({ example: 12345 }),
  }),
  get_vod_promotionsParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_promotionsQuery: t.Object({
    filter: t.UnionEnum(['batch', 'default', 'single', 'vip'], { default: undefined }),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  create_vod_promotionParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_promotionParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    promotion_id: t.Number({ example: 12345 }),
  }),
  delete_vod_promotionParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    promotion_id: t.Number({ example: 12345 }),
  }),
  get_vod_promotion_codesParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    promotion_id: t.Number({ example: 12345 }),
  }),
  get_vod_promotion_codesQuery: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
  }),
  get_vod_regionsParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  set_vod_regionsParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  delete_vod_regionsParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_regionParams: t.Object({
    country: t.String({ example: 'US' }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  add_vod_regionParams: t.Object({
    country: t.String({ example: 'US' }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  delete_vod_regionParams: t.Object({
    country: t.String({ example: 'US' }),
    ondemand_id: t.Number({ example: 61326 }),
  }),
  get_vod_seasonsParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_seasonsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(t.Literal('viewable')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(t.UnionEnum(['date', 'manual'], { default: undefined })),
  }),
  get_vod_seasonParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    season_id: t.Number({ example: 12345 }),
  }),
  get_vod_season_videosParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    season_id: t.Number({ example: 12345 }),
  }),
  get_vod_season_videosQuery: t.Object({
    filter: t.Optional(t.Literal('viewable')),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(
      t.UnionEnum(['date', 'default', 'manual', 'name', 'purchase_time', 'release_date'], {
        default: undefined,
      }),
    ),
  }),
  get_vod_videosParams: t.Object({ ondemand_id: t.Number({ example: 61326 }) }),
  get_vod_videosQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    filter: t.Optional(
      t.UnionEnum(
        [
          'all',
          'buy',
          'expiring_soon',
          'extra',
          'main',
          'main.viewable',
          'rent',
          'trailer',
          'unwatched',
          'viewable',
          'watched',
        ],
        { default: undefined },
      ),
    ),
    page: t.Optional(t.Number({ example: 1 })),
    per_page: t.Optional(t.Number({ example: 10 })),
    sort: t.Optional(
      t.UnionEnum(
        ['date', 'default', 'episode', 'manual', 'name', 'purchase_time', 'release_date'],
        { default: undefined },
      ),
    ),
  }),
  get_vod_videoParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    video_id: t.Number({ example: 12345 }),
  }),
  add_video_to_vodParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    video_id: t.Number({ example: 12345 }),
  }),
  delete_video_from_vodParams: t.Object({
    ondemand_id: t.Number({ example: 61326 }),
    video_id: t.Number({ example: 12345 }),
  }),
  get_regionParams: t.Object({ country: t.String({ example: 'US' }) }),
} as const

export type OndemandModel = {
  [k in keyof typeof OndemandModel]: UnwrapSchema<(typeof OndemandModel)[k]>
}
