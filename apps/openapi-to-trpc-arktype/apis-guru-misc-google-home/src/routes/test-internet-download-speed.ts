import { initTRPC, TRPCError } from '@trpc/server'
import { Example16Schema, TestInternetDownloadSpeedRequestSchema } from '../components'

const t = initTRPC.create()

export const testInternetDownloadSpeedRouter = t.router({
  postTestInternetDownloadSpeed: t.procedure
    .input(TestInternetDownloadSpeedRequestSchema)
    .output(Example16Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
