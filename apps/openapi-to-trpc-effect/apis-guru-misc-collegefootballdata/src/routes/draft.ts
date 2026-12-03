import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

const t = initTRPC.create()

export const draftRouter = t.router({
  getDraftPicks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nflTeam: Schema.optionalKey(Schema.String),
          college: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DraftPickSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftPositions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DraftPositionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftTeams: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DraftTeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
