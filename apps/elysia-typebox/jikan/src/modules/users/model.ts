import { t, type UnwrapSchema } from 'elysia'
import {
  AnimeMetaSchema,
  AnimeReviewSchema,
  MangaMetaSchema,
  MangaReviewSchema,
  PaginationSchema,
  UserByIdSchema,
  UserFavoritesSchema,
  UserMetaSchema,
  UserProfileSchema,
  UserProfileFullSchema,
} from '../../components/schemas'

export const UsersModel = {
  getUsersSearchQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    gender: t.Optional(
      t.UnionEnum(['any', 'male', 'female', 'nonbinary'], {
        description: 'Users Search Query Gender.',
        default: undefined,
      }),
    ),
    location: t.Optional(t.String()),
    maxAge: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    minAge: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUserByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUserByIdResponse200: t.Object({ data: t.Optional(UserByIdSchema) }),
  getUserFullProfileParams: t.Object({ username: t.String() }),
  getUserFullProfileResponse200: t.Object({ data: t.Optional(UserProfileFullSchema) }),
  getUserProfileParams: t.Object({ username: t.String() }),
  getUserProfileResponse200: t.Object({ data: t.Optional(UserProfileSchema) }),
  getUserStatisticsParams: t.Object({ username: t.String() }),
  getUserFavoritesParams: t.Object({ username: t.String() }),
  getUserFavoritesResponse200: t.Object({ data: t.Optional(UserFavoritesSchema) }),
  getUserUpdatesParams: t.Object({ username: t.String() }),
  getUserAboutParams: t.Object({ username: t.String() }),
  getUserHistoryParams: t.Object({ username: t.String() }),
  getUserHistoryQuery: t.Object({
    type: t.Optional(t.UnionEnum(['anime', 'manga'], { default: undefined })),
  }),
  getUserFriendsParams: t.Object({ username: t.String() }),
  getUserFriendsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getUserAnimelistParams: t.Object({ username: t.String() }),
  getUserAnimelistQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['all', 'watching', 'completed', 'onhold', 'dropped', 'plantowatch'], {
        description: "User's anime list status filter options",
        default: undefined,
      }),
    ),
  }),
  getUserAnimelistResponse200: t.Unknown(),
  getUserMangaListParams: t.Object({ username: t.String() }),
  getUserMangaListQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['all', 'reading', 'completed', 'onhold', 'dropped', 'plantoread'], {
        description: "User's anime list status filter options",
        default: undefined,
      }),
    ),
  }),
  getUserMangaListResponse200: t.Unknown(),
  getUserReviewsParams: t.Object({ username: t.String() }),
  getUserReviewsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getUserReviewsResponse200: t.Object({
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
  getUserRecommendationsParams: t.Object({ username: t.String() }),
  getUserRecommendationsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUserClubsParams: t.Object({ username: t.String() }),
  getUserClubsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getUserExternalParams: t.Object({ username: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
