import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncCollection: t.procedure
    .input(
      type({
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
          type({
            'audio?': 'string',
            'audio_channels?': 'string',
            'collected_at?': 'string',
            'hdr?': 'string',
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'media_type?': 'string',
            'resolution?': 'string',
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({
                'episodes?': type(
                  type({
                    'audio?': 'string',
                    'audio_channels?': 'string',
                    'media_type?': 'string',
                    number: 'number',
                    'resolution?': 'string',
                  }),
                ).array(),
                number: 'number',
              }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncCollectionRemove: t.procedure
    .input(
      type({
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
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncCollectionType: t.procedure.input(type({ type: "'movies' | 'shows'" })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncHistory: t.procedure
    .input(
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'watched_at?': 'string',
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'watched_at?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({
            'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }),
            'watched_at?': 'string',
          }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({
                'episodes?': type(type({ number: 'number', 'watched_at?': 'string' })).array(),
                number: 'number',
                'watched_at?': 'string',
              }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncHistoryRemove: t.procedure
    .input(
      type({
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
        'ids?': 'number[]',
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
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncHistoryTypeId: t.procedure
    .input(
      type({
        type: "'movies' | 'shows' | 'seasons' | 'episodes'",
        id: 'number.integer',
        'start_at?': 'string',
        'end_at?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncLastActivities: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSyncPlaybackId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSyncPlaybackType: t.procedure
    .input(type({ type: "'movies' | 'episodes'", 'start_at?': 'string', 'end_at?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRatings: t.procedure
    .input(
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'rating?': 'number',
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'rated_at?': 'string',
            rating: 'number',
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({
            'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }),
            'rating?': 'number',
          }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'rating?': 'number',
            seasons: type(
              type({
                'episodes?': type(type({ number: 'number', rating: 'number' })).array(),
                number: 'number',
                'rating?': 'number',
              }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRatingsRemove: t.procedure
    .input(
      type({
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
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncRatingsTypeRating: t.procedure
    .input(
      type({
        type: "'movies' | 'shows' | 'seasons' | 'episodes' | 'all'",
        rating: "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendations: t.procedure
    .input(
      type({
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'notes?': 'string',
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'notes?': 'string',
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendationsRemove: t.procedure
    .input(
      type({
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
        'shows?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncRecommendationsReorder: t.procedure.input(type({ 'rank?': 'number[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSyncRecommendationsTypeSort: t.procedure
    .input(type({ type: "'movies' | 'shows'", sort: "'rank' | 'added' | 'released' | 'title'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncWatchedType: t.procedure.input(type({ type: "'movies' | 'shows'" })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSyncWatchlist: t.procedure
    .input(
      type({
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
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'notes?': 'string',
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'notes?': 'string',
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlistRemove: t.procedure
    .input(
      type({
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
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncWatchlistReorder: t.procedure.input(type({ 'rank?': 'number[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSyncWatchlistTypeSort: t.procedure
    .input(
      type({
        type: "'movies' | 'shows' | 'seasons' | 'episodes'",
        sort: "'rank' | 'added' | 'released' | 'title'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
