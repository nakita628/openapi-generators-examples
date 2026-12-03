import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputStringToFileSchema } from '../components'

const t = initTRPC.create()

export const StringToFileRouter = t.router({
  postStringToFile: t.procedure
    .input(Schema.toStandardSchemaV1(InputStringToFileSchema))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
