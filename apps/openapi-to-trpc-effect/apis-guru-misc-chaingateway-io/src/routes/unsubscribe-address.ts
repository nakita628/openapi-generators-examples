import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnsubscribeAddressRequestSchema, UnsubscribeAddressSchema } from '../components'

const t = initTRPC.create()

export const unsubscribeAddressRouter = t.router({
  postUnsubscribeAddress: t.procedure
    .input(Schema.toStandardSchemaV1(UnsubscribeAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(UnsubscribeAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
