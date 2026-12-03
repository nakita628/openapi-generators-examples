import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotifyShopperRequestSchema, NotifyShopperResultSchema } from '../components'

const t = initTRPC.create()

export const notifyShopperRouter = t.router({
  postNotifyShopper: t.procedure
    .input(Schema.toStandardSchemaV1(NotifyShopperRequestSchema))
    .output(Schema.toStandardSchemaV1(NotifyShopperResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
