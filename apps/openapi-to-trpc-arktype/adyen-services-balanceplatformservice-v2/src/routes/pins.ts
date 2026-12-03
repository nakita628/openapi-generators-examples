import { initTRPC, TRPCError } from '@trpc/server'
import {
  PinChangeRequestSchema,
  PinChangeResponseSchema,
  RevealPinRequestSchema,
  RevealPinResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pinsRouter = t.router({
  postPinsChange: t.procedure
    .input(PinChangeRequestSchema)
    .output(PinChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsReveal: t.procedure
    .input(RevealPinRequestSchema)
    .output(RevealPinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
