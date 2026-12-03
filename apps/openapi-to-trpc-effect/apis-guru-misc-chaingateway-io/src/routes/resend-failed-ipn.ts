import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResendFailedIPNRequestSchema, ResendFailedIPNSchema } from '../components'

const t = initTRPC.create()

export const resendFailedIPNRouter = t.router({
  postResendFailedIPN: t.procedure
    .input(Schema.toStandardSchemaV1(ResendFailedIPNRequestSchema))
    .output(Schema.toStandardSchemaV1(ResendFailedIPNSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
