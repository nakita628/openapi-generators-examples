import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LogoutRequestSchema, LogoutResponseSchema } from '../components'

const t = initTRPC.create()

export const logoutRouter = t.router({
  postLogout: t.procedure
    .input(Schema.toStandardSchemaV1(LogoutRequestSchema))
    .output(Schema.toStandardSchemaV1(LogoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
