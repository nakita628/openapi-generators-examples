import { initTRPC, TRPCError } from '@trpc/server'
import { InputQRCodeSchema } from '../components'

const t = initTRPC.create()

export const GenerateQRCodeRouter = t.router({
  postGenerateQRCode: t.procedure.input(InputQRCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
