import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaymentsProgramOnboardingResponseSchema,
  PaymentsProgramResponseSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsProgramRouter = t.router({
  getPaymentsProgramMarketplaceIdPaymentsProgramType: t.procedure
    .input(type({ marketplace_id: 'string', payments_program_type: 'string' }))
    .output(PaymentsProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsProgramMarketplaceIdPaymentsProgramTypeOnboarding: t.procedure
    .input(type({ marketplace_id: 'string', payments_program_type: 'string' }))
    .output(PaymentsProgramOnboardingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
