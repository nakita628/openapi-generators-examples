import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.optionalKey(Schema.Literals(['createdAt', 'updatedAt'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          currentPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayers: t.procedure
    .input(Schema.toStandardSchemaV1(PlayerCreationPayloadSchema))
    .output(Schema.toStandardSchemaV1(PlayerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersPlayerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlayersPlayerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPlayersPlayerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playerId: Schema.String, body: PlayerUpdatePayloadSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayersPlayerIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PlayerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlayersPlayerIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playerId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
