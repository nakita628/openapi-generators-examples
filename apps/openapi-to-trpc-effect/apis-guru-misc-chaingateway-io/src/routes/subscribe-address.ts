import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubscribeAddressRequestSchema, SubscribeAddressSchema } from '../components'

const t = initTRPC.create()

export const subscribeAddressRouter = t.router({
  postSubscribeAddress: t.procedure
    .input(Schema.toStandardSchemaV1(SubscribeAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(SubscribeAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
