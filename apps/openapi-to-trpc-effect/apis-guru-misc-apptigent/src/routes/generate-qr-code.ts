import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputQRCodeSchema } from '../components'

const t = initTRPC.create()

export const GenerateQRCodeRouter = t.router({
  postGenerateQRCode: t.procedure
    .input(Schema.toStandardSchemaV1(InputQRCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
