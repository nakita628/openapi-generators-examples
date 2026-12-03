import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const changePasswordRouter = t.router({
  postChangePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          old_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The old (current) password',
              jsonSchemaExamples: ['hunter3'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new password',
              jsonSchemaExamples: ['hunter4'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
