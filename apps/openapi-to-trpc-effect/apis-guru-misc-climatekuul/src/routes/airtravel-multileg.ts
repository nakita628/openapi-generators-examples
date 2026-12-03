import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AirtravelMultilegRequestSchema } from '../components'

const t = initTRPC.create()

export const airtravelMultilegRouter = t.router({
  postAirtravelMultileg: t.procedure
    .input(Schema.toStandardSchemaV1(AirtravelMultilegRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAirtravelMultilegConfirmCarbonOffset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAirtravelMultilegConfirmPayment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAirtravelMultilegConfirmPlanting: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAirtravelMultilegConfirmTransaction: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
