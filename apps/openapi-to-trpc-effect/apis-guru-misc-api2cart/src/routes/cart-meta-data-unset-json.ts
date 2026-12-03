import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const cartMetaDataUnsetJsonRouter = t.router({
  deleteCartMetaDataUnsetJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String,
          entity: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product'))),
          store_id: Schema.optionalKey(Schema.String),
          key: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({ status: Schema.optionalKey(Schema.Boolean) })),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
