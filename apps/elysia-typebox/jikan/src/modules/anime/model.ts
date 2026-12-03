import { t, type UnwrapSchema } from 'elysia'
import {
  AnimeSchema,
  AnimeEpisodeSchema,
  AnimeFullSchema,
  RelationSchema,
} from '../../components/schemas'

export const AnimeModel = {
  getAnimeFullByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeFullByIdResponse200: t.Object({ data: t.Optional(AnimeFullSchema) }),
  getAnimeByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeByIdResponse200: t.Object({ data: t.Optional(AnimeSchema) }),
  getAnimeCharactersParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeStaffParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeEpisodesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeEpisodesQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getAnimeEpisodeByIdParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    episode: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAnimeEpisodeByIdResponse200: t.Object({ data: t.Optional(AnimeEpisodeSchema) }),
  getAnimeNewsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeNewsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getAnimeForumParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeForumQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['all', 'episode', 'other'], { default: undefined })),
  }),
  getAnimeVideosParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeVideosEpisodesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeVideosEpisodesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAnimePicturesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeStatisticsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeMoreInfoParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeRecommendationsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeUserUpdatesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeUserUpdatesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAnimeReviewsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeReviewsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    preliminary: t.Optional(t.Boolean()),
    spoilers: t.Optional(t.Boolean()),
  }),
  getAnimeRelationsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeRelationsResponse200: t.Object({ data: t.Optional(t.Array(RelationSchema)) }),
  getAnimeThemesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeExternalParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeStreamingParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getAnimeSearchQuery: t.Object({
    unapproved: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(['TV', 'OVA', 'Movie', 'Special', 'ONA', 'Music', 'CM', 'PV', 'TV Special'], {
        description: 'Anime Type',
        default: undefined,
      }),
    ),
    score: t.Optional(t.Number()),
    min_score: t.Optional(t.Number()),
    max_score: t.Optional(t.Number()),
    status: t.Optional(
      t.UnionEnum(['airing', 'complete', 'upcoming'], {
        description: 'Available Anime statuses',
        default: undefined,
      }),
    ),
    rating: t.Optional(
      t.UnionEnum(['g', 'pg', 'pg13', 'r17', 'r', 'rx'], {
        description:
          'Available Anime audience ratings<br><br><b>Ratings</b><br><ul><li>G - All Ages</li><li>PG - Children</li><li>PG-13 - Teens 13 or older</li><li>R - 17+ (violence & profanity)</li><li>R+ - Mild Nudity</li><li>Rx - Hentai</li></ul>',
        default: undefined,
      }),
    ),
    sfw: t.Optional(t.Boolean()),
    genres: t.Optional(t.String()),
    genres_exclude: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(
        [
          'mal_id',
          'title',
          'start_date',
          'end_date',
          'episodes',
          'score',
          'scored_by',
          'rank',
          'popularity',
          'members',
          'favorites',
        ],
        { description: 'Available Anime order_by properties', default: undefined },
      ),
    ),
    sort: t.Optional(
      t.UnionEnum(['desc', 'asc'], {
        description: 'Search query sort direction',
        default: undefined,
      }),
    ),
    letter: t.Optional(t.String()),
    producers: t.Optional(t.String()),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
  }),
} as const

export type AnimeModel = { [k in keyof typeof AnimeModel]: UnwrapSchema<(typeof AnimeModel)[k]> }
