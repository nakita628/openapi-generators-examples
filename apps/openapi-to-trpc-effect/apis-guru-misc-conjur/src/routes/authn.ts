import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountNameSchema, RoleTypeSchema } from '../components'

const t = initTRPC.create()

export const authnRouter = t.router({
  putAuthnAccountApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account: AccountNameSchema, role: Schema.optionalKey(RoleTypeSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthnAccountLogin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthnAccountPassword: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnAccountLoginAuthenticate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          login: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['admin'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
