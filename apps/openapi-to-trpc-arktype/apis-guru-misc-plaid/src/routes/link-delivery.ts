import { initTRPC, TRPCError } from '@trpc/server'
import {
  LinkDeliveryCreateRequestSchema,
  LinkDeliveryCreateResponseSchema,
  LinkDeliveryGetRequestSchema,
  LinkDeliveryGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const linkDeliveryRouter = t.router({
  postLinkDeliveryCreate: t.procedure
    .input(LinkDeliveryCreateRequestSchema)
    .output(LinkDeliveryCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkDeliveryGet: t.procedure
    .input(LinkDeliveryGetRequestSchema)
    .output(LinkDeliveryGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
