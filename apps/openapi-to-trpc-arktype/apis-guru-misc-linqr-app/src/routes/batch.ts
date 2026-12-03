import { initTRPC, TRPCError } from '@trpc/server'
import { AutoQRCodeBatchSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchQrcode: t.procedure.input(AutoQRCodeBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
