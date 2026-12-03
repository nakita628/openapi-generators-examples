import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const forgotUsernameRouter = t.router({
  putForgotUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your email. This is required if phone_number is not present.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your phone number. This is required if email is not present.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ country: 'US', phone_number: '3108147982' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
