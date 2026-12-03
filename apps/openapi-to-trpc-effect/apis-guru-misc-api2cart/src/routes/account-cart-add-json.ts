import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountCartAddSchema } from '../components'

const t = initTRPC.create()

export const accountCartAddJsonRouter = t.router({
  postAccountCartAddJson: t.procedure
    .input(Schema.toStandardSchemaV1(AccountCartAddSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({ store_key: Schema.optionalKey(Schema.String) }),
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
