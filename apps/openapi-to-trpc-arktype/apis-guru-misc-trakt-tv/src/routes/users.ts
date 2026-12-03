import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersHiddenSection: t.procedure
    .input(
      type({
        section:
          "'calendar' | 'progress_watched' | 'progress_watched_reset' | 'progress_collected' | 'recommendations' | 'comments'",
        'type?': "'movie' | 'show' | 'season' | 'user'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersHiddenSection: t.procedure
    .input(
      type({
        section: "'calendar' | 'progress_watched' | 'progress_collected' | 'recommendations'",
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(type({ 'ids?': type({ 'trakt?': 'number' }) })).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'seasons?': type(type({ 'number?': 'number' })).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersHiddenSectionRemove: t.procedure
    .input(
      type({
        section:
          "'calendar' | 'progress_watched' | 'progress_collected' | 'recommendations' | 'comments'",
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(type({ 'ids?': type({ 'trakt?': 'number' }) })).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'seasons?': type(type({ 'number?': 'number' })).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersRequests: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersRequestsFollowing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersRequestsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersRequestsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersSavedFiltersSection: t.procedure
    .input(type({ section: "'movies' | 'shows' | 'calendars' | 'search'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdCollectionType: t.procedure
    .input(type({ id: 'string', type: "'movies' | 'shows'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCommentsCommentTypeType: t.procedure
    .input(
      type({
        id: 'string',
        comment_type: "'all' | 'reviews' | 'shouts'",
        type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
        'include_replies?': "'true' | 'false' | 'only'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdFollow: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersIdFollow: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFollowers: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFollowing: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdFriends: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdHistoryTypeItemId: t.procedure
    .input(
      type({
        id: 'string',
        type: "'movies' | 'shows' | 'seasons' | 'episodes'",
        item_id: 'number.integer',
        'start_at?': 'string',
        'end_at?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLikesType: t.procedure
    .input(type({ id: 'string', type: "'comments' | 'lists'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLists: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersIdLists: t.procedure
    .input(
      type({
        id: 'string',
        'allow_comments?': 'boolean',
        'description?': 'string',
        'display_numbers?': 'boolean',
        'name?': 'string',
        'privacy?': 'string',
        'sort_by?': 'string',
        'sort_how?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsCollaborations: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersIdListsReorder: t.procedure
    .input(type({ id: 'string', 'rank?': 'number[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListId: t.procedure.input(type({ id: 'string', list_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersIdListsListId: t.procedure
    .input(
      type({
        id: 'string',
        list_id: 'string',
        'display_numbers?': 'boolean',
        'name?': 'string',
        'privacy?': 'string',
        'sort_by?': 'string',
        'sort_how?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdListsListId: t.procedure
    .input(type({ id: 'string', list_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdCommentsSort: t.procedure
    .input(
      type({ id: 'string', list_id: 'string', sort: "'newest' | 'oldest' | 'likes' | 'replies'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItems: t.procedure
    .input(
      type({
        id: 'string',
        list_id: 'string',
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'movies?': type(
          type({ ids: type({ 'imdb?': 'string', 'trakt?': 'number' }), 'notes?': 'string' }),
        ).array(),
        'people?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'name?': 'string',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({ 'trakt?': 'number' }),
            'notes?': 'string',
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItemsRemove: t.procedure
    .input(
      type({
        id: 'string',
        list_id: 'string',
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'movies?': type(type({ ids: type({ 'imdb?': 'string', 'trakt?': 'number' }) })).array(),
        'people?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'name?': 'string',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({ 'trakt?': 'number' }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdItemsReorder: t.procedure
    .input(type({ id: 'string', list_id: 'string', 'rank?': 'number[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdItemsType: t.procedure
    .input(
      type({
        id: 'string',
        list_id: 'string',
        type: "'movie' | 'show' | 'season' | 'episode' | 'person'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdListsListIdLike: t.procedure
    .input(type({ id: 'string', list_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdListsListIdLike: t.procedure
    .input(type({ id: 'string', list_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdListsListIdLikes: t.procedure
    .input(type({ id: 'string', list_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdRatingsTypeRating: t.procedure
    .input(
      type({
        id: 'string',
        type: "'movies' | 'shows' | 'seasons' | 'episodes' | 'all'",
        rating: "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdRecommendationsTypeSort: t.procedure
    .input(
      type({
        id: 'string',
        type: "'movies' | 'shows'",
        sort: "'rank' | 'added' | 'released' | 'title'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStats: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdWatchedType: t.procedure
    .input(type({ id: 'string', type: "'movies' | 'shows'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdWatching: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdWatchlistTypeSort: t.procedure
    .input(
      type({
        id: 'string',
        type: "'movies' | 'shows' | 'seasons' | 'episodes'",
        sort: "'rank' | 'added' | 'released' | 'title'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
