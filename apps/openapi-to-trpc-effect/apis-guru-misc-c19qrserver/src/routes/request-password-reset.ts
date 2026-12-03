import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RequestPasswordResetResponseSchema } from '../components'

const t = initTRPC.create()

export const requestPasswordResetRouter = t.router({
  postRequestPasswordReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The user whose password you want to reset',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestPasswordResetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
