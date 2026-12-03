import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TeamMatchupSchema, TeamSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ conference: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsFbs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1869)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsMatchup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team1: Schema.String,
          team2: Schema.String,
          minYear: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1869)),
          ),
          maxYear: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1869)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMatchupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
