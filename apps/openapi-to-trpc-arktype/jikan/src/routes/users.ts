import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnimeMetaSchema,
  AnimeReviewSchema,
  ExternalLinksSchema,
  MangaMetaSchema,
  MangaReviewSchema,
  PaginationSchema,
  RecommendationsSchema,
  UserAboutSchema,
  UserAnimeListStatusFilterSchema,
  UserByIdSchema,
  UserClubsSchema,
  UserFavoritesSchema,
  UserFriendsSchema,
  UserHistorySchema,
  UserMangaListStatusFilterSchema,
  UserMetaSchema,
  UserProfileFullSchema,
  UserProfileSchema,
  UserStatisticsSchema,
  UserUpdatesSchema,
  UsersSearchQueryGenderSchema,
  UsersSearchSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
        'gender?': UsersSearchQueryGenderSchema,
        'location?': 'string',
        'maxAge?': 'number.integer',
        'minAge?': 'number.integer',
      }),
    )
    .output(UsersSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserbyidId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': UserByIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFull: t.procedure
    .input(type({ username: 'string' }))
    .output(type({ 'data?': UserProfileFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({ 'data?': UserProfileSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameStatistics: t.procedure
    .input(type({ username: 'string' }))
    .output(UserStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFavorites: t.procedure
    .input(type({ username: 'string' }))
    .output(type({ 'data?': UserFavoritesSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameUserupdates: t.procedure
    .input(type({ username: 'string' }))
    .output(UserUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameAbout: t.procedure
    .input(type({ username: 'string' }))
    .output(UserAboutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameHistory: t.procedure
    .input(type({ username: 'string', 'type?': "'anime' | 'manga'" }))
    .output(UserHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameFriends: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer' }))
    .output(UserFriendsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameAnimelist: t.procedure
    .input(type({ username: 'string', 'status?': UserAnimeListStatusFilterSchema }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameMangalist: t.procedure
    .input(type({ username: 'string', 'status?': UserMangaListStatusFilterSchema }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameReviews: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer' }))
    .output(
      type({
        'data?': type(
          type({
            'data?': type(
              type(
                type(
                  type(type({ 'user?': UserMetaSchema })).and(type({ 'anime?': AnimeMetaSchema })),
                ).and(AnimeReviewSchema),
              ).or(
                type(
                  type(type({ 'user?': UserMetaSchema })).and(type({ 'manga?': MangaMetaSchema })),
                ).and(MangaReviewSchema),
              ),
            ).array(),
          }),
        ).and(PaginationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameRecommendations: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer' }))
    .output(RecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameClubs: t.procedure
    .input(type({ username: 'string', 'page?': 'number.integer' }))
    .output(UserClubsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsernameExternal: t.procedure
    .input(type({ username: 'string' }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
