import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertVolumeSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertVolumeRouter = t.router({
  postConvertVolume: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertVolumeSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
