import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const zebraRouter = t.router({
  getZebra: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.String,
          value: Schema.String,
          showlabel: Schema.optionalKey(Schema.Boolean),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
