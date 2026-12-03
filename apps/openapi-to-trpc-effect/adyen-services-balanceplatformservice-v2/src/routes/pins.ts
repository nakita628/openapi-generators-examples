import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PinChangeRequestSchema,
  PinChangeResponseSchema,
  RevealPinRequestSchema,
  RevealPinResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pinsRouter = t.router({
  postPinsChange: t.procedure
    .input(Schema.toStandardSchemaV1(PinChangeRequestSchema))
    .output(Schema.toStandardSchemaV1(PinChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPinsReveal: t.procedure
    .input(Schema.toStandardSchemaV1(RevealPinRequestSchema))
    .output(Schema.toStandardSchemaV1(RevealPinResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
