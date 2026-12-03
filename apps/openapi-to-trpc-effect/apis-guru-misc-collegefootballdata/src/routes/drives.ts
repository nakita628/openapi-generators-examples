import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DriveSchema } from '../components'

const t = initTRPC.create()

export const drivesRouter = t.router({
  getDrives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seasonType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('regular'))),
          year: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2001)),
          week: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(16),
            ),
          ),
          team: Schema.optionalKey(Schema.String),
          offense: Schema.optionalKey(Schema.String),
          defense: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          offenseConference: Schema.optionalKey(Schema.String),
          defenseConference: Schema.optionalKey(Schema.String),
          classification: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DriveSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
