import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const verifyPasswordChangeRouter = t.router({
  postVerifyPasswordChange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The password reset code',
              jsonSchemaExamples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new password',
              jsonSchemaExamples: ['hunter3'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
