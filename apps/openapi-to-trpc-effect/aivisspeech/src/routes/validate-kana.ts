import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const validateKanaRouter = t.router({
  postValidateKana: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ text: Schema.String.annotate({ description: '判定する対象の文字列' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
