import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const scrobbleRouter = t.router({
  postScrobblePause: t.procedure
    .input(
      type({
        'app_date?': 'string',
        'app_version?': 'string',
        'movie?': type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
        'progress?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleStart: t.procedure
    .input(
      type({
        'app_date?': 'string',
        'app_version?': 'string',
        'movie?': type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
        'progress?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrobbleStop: t.procedure
    .input(
      type({
        'app_date?': 'string',
        'app_version?': 'string',
        'movie?': type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
        'progress?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
