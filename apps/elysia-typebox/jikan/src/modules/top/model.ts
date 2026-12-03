import { t, type UnwrapSchema } from 'elysia'
import {
  AnimeMetaSchema,
  AnimeReviewSchema,
  MangaMetaSchema,
  MangaReviewSchema,
  PaginationSchema,
  UserMetaSchema,
} from '../../components/schemas'

export const TopModel = {
  getTopAnimeQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['TV', 'OVA', 'Movie', 'Special', 'ONA', 'Music', 'CM', 'PV', 'TV Special'], {
        description: 'Anime Type',
        default: undefined,
      }),
    ),
    filter: t.Optional(
      t.UnionEnum(['airing', 'upcoming', 'bypopularity', 'favorite'], {
        description: 'Top items filter types',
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
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTopMangaQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['manga', 'novel', 'lightnovel', 'oneshot', 'doujin', 'manhwa', 'manhua'], {
        description: 'Available Manga types',
        default: undefined,
      }),
    ),
    filter: t.Optional(
      t.UnionEnum(['publishing', 'upcoming', 'bypopularity', 'favorite'], {
        description: 'Top items filter types',
        default: undefined,
      }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTopPeopleQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTopCharactersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTopReviewsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(
      t.UnionEnum(['anime', 'manga'], {
        description: 'The type of reviews to filter by. Defaults to anime.',
        default: undefined,
      }),
    ),
    preliminary: t.Optional(t.Boolean()),
    spoilers: t.Optional(t.Boolean()),
  }),
  getTopReviewsResponse200: t.Object({
    data: t.Optional(
      t.Intersect([
        t.Object({
          data: t.Optional(
            t.Array(
              t.Union([
                t.Intersect([
                  t.Object({ user: t.Optional(UserMetaSchema) }),
                  t.Object({ anime: t.Optional(AnimeMetaSchema) }),
                  AnimeReviewSchema,
                ]),
                t.Intersect([
                  t.Object({ user: t.Optional(UserMetaSchema) }),
                  t.Object({ manga: t.Optional(MangaMetaSchema) }),
                  MangaReviewSchema,
                ]),
              ]),
            ),
          ),
        }),
        PaginationSchema,
      ]),
    ),
  }),
} as const

export type TopModel = { [k in keyof typeof TopModel]: UnwrapSchema<(typeof TopModel)[k]> }
