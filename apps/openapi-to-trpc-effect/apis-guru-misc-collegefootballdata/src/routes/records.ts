import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TeamRecordSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1869)),
          ),
          team: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamRecordSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
