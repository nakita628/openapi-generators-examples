import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendEthereumRequestSchema, SendEthereumSchema } from '../components'

const t = initTRPC.create()

export const sendEthereumRouter = t.router({
  postSendEthereum: t.procedure
    .input(Schema.toStandardSchemaV1(SendEthereumRequestSchema))
    .output(Schema.toStandardSchemaV1(SendEthereumSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
