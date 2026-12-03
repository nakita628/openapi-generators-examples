import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PlayerSchema } from '../components'

const t = initTRPC.create()

export const rosterRouter = t.router({
  getRoster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2009)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
