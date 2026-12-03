import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RiftboundContentV1RiftboundContentDTOSchema } from '../components'

const t = initTRPC.create()

export const riftboundRouter = t.router({
  getRiftboundContentV1Contents: t.procedure
    .input(type({ 'locale?': 'string' }))
    .output(RiftboundContentV1RiftboundContentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
