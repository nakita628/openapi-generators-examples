import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const bridgeUpdateJsonRouter = t.router({
  postBridgeUpdateJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ updated: Schema.optionalKey(Schema.Boolean) }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
