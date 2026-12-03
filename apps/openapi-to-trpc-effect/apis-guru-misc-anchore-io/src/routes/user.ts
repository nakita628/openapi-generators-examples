import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessCredentialSchema, CredentialListSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserCredentials: t.procedure
    .output(Schema.toStandardSchemaV1(CredentialListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(AccessCredentialSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
