import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CartConfigUpdateSchema } from '../components'

const t = initTRPC.create()

export const cartConfigUpdateJsonRouter = t.router({
  putCartConfigUpdateJson: t.procedure
    .input(Schema.toStandardSchemaV1(CartConfigUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Struct({})),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
