import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const binRouter = t.router({
  getBinQuerybuilderJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          'p.limit': Schema.Number,
          '1_property': Schema.String,
          '1_property.value': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBinQuerybuilderJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          'p.limit': Schema.Number,
          '1_property': Schema.String,
          '1_property.value': Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
