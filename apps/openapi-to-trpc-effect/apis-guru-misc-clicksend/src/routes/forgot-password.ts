import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const forgotPasswordRouter = t.router({
  putForgotPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ description: 'Your username.' }),
        }).annotate({ jsonSchemaExamples: [{ username: '0F6pKiiuca' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putForgotPasswordVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activation_token: Schema.String.annotate({ description: 'Your email activation token.' }),
          password: Schema.String.annotate({ description: 'Your new password.' }),
          subaccount_id: Schema.Number.annotate({ description: 'Your subaccount id.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
