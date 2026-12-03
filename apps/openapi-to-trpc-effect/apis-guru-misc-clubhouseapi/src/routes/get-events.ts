import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getEventsRouter = t.router({
  getGetEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_filtered: Schema.optionalKey(Schema.Boolean),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
