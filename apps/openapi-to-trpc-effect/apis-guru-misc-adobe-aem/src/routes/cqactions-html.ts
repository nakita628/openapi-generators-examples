import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cqactionsHtmlRouter = t.router({
  postCqactionsHtml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorizableId: Schema.String, changelog: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
