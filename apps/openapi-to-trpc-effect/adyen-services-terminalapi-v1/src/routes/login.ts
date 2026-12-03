import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LoginRequestSchema, LoginResponseSchema } from '../components'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(Schema.toStandardSchemaV1(LoginRequestSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
