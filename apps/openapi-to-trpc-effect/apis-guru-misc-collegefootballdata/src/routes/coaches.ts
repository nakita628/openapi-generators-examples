import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CoachSchema } from '../components'

const t = initTRPC.create()

export const coachesRouter = t.router({
  getCoaches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1869)),
          ),
          minYear: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1869)),
          ),
          maxYear: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1869)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CoachSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
