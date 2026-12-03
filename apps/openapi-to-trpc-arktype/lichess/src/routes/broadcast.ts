import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BroadcastPlayerEntrySchema,
  BroadcastPlayerEntryWithFideAndGamesSchema,
  BroadcastRoundNewSchema,
  BroadcastRoundSchema,
  BroadcastTeamLeaderboardEntrySchema,
  BroadcastWithRoundsSchema,
  OkSchema,
} from '../components'

const t = initTRPC.create()

export const broadcastRouter = t.router({
  postBroadcastNew: t.procedure.output(BroadcastWithRoundsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBroadcastBroadcastTournamentIdPlayers: t.procedure
    .input(
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(type(BroadcastPlayerEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdPlayersPlayerId: t.procedure
    .input(
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        playerId: 'string',
      }),
    )
    .output(BroadcastPlayerEntryWithFideAndGamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastBroadcastTournamentIdTeamsStandings: t.procedure
    .input(
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(type(BroadcastTeamLeaderboardEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastBroadcastTournamentIdEdit: t.procedure
    .input(
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastBroadcastTournamentIdNew: t.procedure
    .input(
      type({
        broadcastTournamentId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
      }),
    )
    .output(BroadcastRoundNewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastRoundBroadcastRoundIdEdit: t.procedure
    .input(
      type({
        broadcastRoundId: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        'patch?': 'boolean',
      }),
    )
    .output(BroadcastRoundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
