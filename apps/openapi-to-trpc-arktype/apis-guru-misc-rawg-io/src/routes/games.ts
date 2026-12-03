import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GamePersonListSchema,
  GameSchema,
  GameSingleSchema,
  GameStoreFullSchema,
  MovieSchema,
  ParentAchievementSchema,
  RedditSchema,
  ScreenShotSchema,
  TwitchSchema,
  YoutubeSchema,
} from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGames: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
        'search_precise?': 'boolean',
        'search_exact?': 'boolean',
        'parent_platforms?': 'string',
        'platforms?': 'string',
        'stores?': 'string',
        'developers?': 'string',
        'publishers?': 'string',
        'genres?': 'string',
        'tags?': 'string',
        'creators?': 'string',
        'dates?': 'string',
        'updated?': 'string',
        'platforms_count?': 'number.integer',
        'metacritic?': 'string',
        'exclude_collection?': 'number.integer',
        'exclude_additions?': 'boolean',
        'exclude_parents?': 'boolean',
        'exclude_game_series?': 'boolean',
        'exclude_stores?': 'string',
        'ordering?': 'string',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GameSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkAdditions: t.procedure
    .input(type({ game_pk: 'string', 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GameSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkDevelopmentTeam: t.procedure
    .input(
      type({
        game_pk: 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GamePersonListSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkGameSeries: t.procedure
    .input(type({ game_pk: 'string', 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GameSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkParentGames: t.procedure
    .input(type({ game_pk: 'string', 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GameSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkScreenshots: t.procedure
    .input(
      type({
        game_pk: 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(ScreenShotSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkStores: t.procedure
    .input(
      type({
        game_pk: 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(GameStoreFullSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GameSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdAchievements: t.procedure
    .input(type({ id: 'string' }))
    .output(ParentAchievementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdMovies: t.procedure
    .input(type({ id: 'string' }))
    .output(MovieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdReddit: t.procedure
    .input(type({ id: 'string' }))
    .output(RedditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdSuggested: t.procedure
    .input(type({ id: 'string' }))
    .output(GameSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdTwitch: t.procedure
    .input(type({ id: 'string' }))
    .output(TwitchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdYoutube: t.procedure
    .input(type({ id: 'string' }))
    .output(YoutubeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
