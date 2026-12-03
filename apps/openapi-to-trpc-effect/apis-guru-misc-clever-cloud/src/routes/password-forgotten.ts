import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const passwordForgottenRouter = t.router({
  getPasswordForgotten: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPasswordForgotten: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          login: Schema.optionalKey(Schema.String),
          drop_tokens: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPasswordForgottenKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPasswordForgottenKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          pass: Schema.optionalKey(Schema.String),
          pass2: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
