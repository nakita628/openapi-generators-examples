import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PlayerCountsResponseSchema,
  PlayerHeroesResponseSchema,
  PlayerMatchesResponseSchema,
  PlayerPeersResponseSchema,
  PlayerProsResponseSchema,
  PlayerRankingsResponseSchema,
  PlayerRatingsResponseSchema,
  PlayerTotalsResponseSchema,
  PlayerWardMapResponseSchema,
  PlayerWinLossResponseSchema,
  PlayerWordCloudResponseSchema,
  PlayersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const playersRouter = t.router({
  getPlayersAccountId: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(PlayersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWl: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(PlayerWinLossResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRecentMatches: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdMatches: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
        'project?': 'string',
      }),
    )
    .output(type(PlayerMatchesResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdHeroes: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(type(PlayerHeroesResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdPeers: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(type(PlayerPeersResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdPros: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(type(PlayerProsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdTotals: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(type(PlayerTotalsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdCounts: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(PlayerCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdHistogramsField: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
        field: 'string',
      }),
    )
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWardmap: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(PlayerWardMapResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWordcloud: t.procedure
    .input(
      type({
        account_id: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'win?': 'number.integer',
        'patch?': 'number.integer',
        'game_mode?': 'number.integer',
        'lobby_type?': 'number.integer',
        'region?': 'number.integer',
        'date?': 'number.integer',
        'lane_role?': 'number.integer',
        'hero_id?': 'number.integer',
        'is_radiant?': 'number.integer',
        'included_account_id?': 'number.integer',
        'excluded_account_id?': 'number.integer',
        'with_hero_id?': 'number.integer',
        'against_hero_id?': 'number.integer',
        'significant?': 'number.integer',
        'having?': 'number.integer',
        'sort?': 'string',
      }),
    )
    .output(PlayerWordCloudResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRatings: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(PlayerRatingsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRankings: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type(PlayerRankingsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayersAccountIdRefresh: t.procedure
    .input(type({ account_id: 'number.integer' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
