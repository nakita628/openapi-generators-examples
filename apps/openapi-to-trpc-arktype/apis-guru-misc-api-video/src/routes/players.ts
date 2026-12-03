import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PlayerCreationPayloadSchema,
  PlayerSchema,
  PlayerUpdatePayloadSchema,
  PlayersListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const playersRouter = t.router({
  getPlayers: t.procedure
    .input(
      type({
        'sortBy?': "'createdAt' | 'updatedAt'",
        'sortOrder?': "'asc' | 'desc'",
        'currentPage?': 'number.integer',
        'pageSize?': 'number.integer',
      }),
    )
    .output(PlayersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayers: t.procedure
    .input(PlayerCreationPayloadSchema)
    .output(PlayerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerId: t.procedure
    .input(type({ playerId: 'string' }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlayersPlayerId: t.procedure.input(type({ playerId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPlayersPlayerId: t.procedure
    .input(type({ playerId: 'string', body: PlayerUpdatePayloadSchema }))
    .output(PlayerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayersPlayerIdLogo: t.procedure
    .input(type({ playerId: 'string' }))
    .output(PlayerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlayersPlayerIdLogo: t.procedure
    .input(type({ playerId: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
