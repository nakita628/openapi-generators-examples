import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendTokenRequestSchema, SendTokenSchema } from '../components'

const t = initTRPC.create()

export const sendTokenRouter = t.router({
  postSendToken: t.procedure
    .input(Schema.toStandardSchemaV1(SendTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(SendTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
