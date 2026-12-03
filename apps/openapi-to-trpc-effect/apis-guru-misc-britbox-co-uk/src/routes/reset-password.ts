import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const resetPasswordRouter = t.router({
  postResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          password: Schema.String.annotate({ description: 'The new password for the account.' }),
          resetToken: Schema.String.annotate({ description: 'The ITV reset token.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
