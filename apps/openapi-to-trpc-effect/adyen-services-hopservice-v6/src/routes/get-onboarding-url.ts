import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOnboardingUrlRequestSchema, GetOnboardingUrlResponseSchema } from '../components'

const t = initTRPC.create()

export const getOnboardingUrlRouter = t.router({
  postGetOnboardingUrl: t.procedure
    .input(Schema.toStandardSchemaV1(GetOnboardingUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(GetOnboardingUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
