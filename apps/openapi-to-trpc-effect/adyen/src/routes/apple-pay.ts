import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplePaySessionRequestSchema, ApplePaySessionResponseSchema } from '../components'

const t = initTRPC.create()

export const applePayRouter = t.router({
  postApplePaySessions: t.procedure
    .input(Schema.toStandardSchemaV1(ApplePaySessionRequestSchema))
    .output(Schema.toStandardSchemaV1(ApplePaySessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
