import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const accountVerifyRouter = t.router({
  putAccountVerifySend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          user_phone: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountVerifyVerifyActivationToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ activation_token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
