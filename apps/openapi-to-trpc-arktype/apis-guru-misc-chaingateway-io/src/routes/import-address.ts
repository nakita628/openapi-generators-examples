import { initTRPC, TRPCError } from '@trpc/server'
import { ImportAddressRequestSchema, ImportAddressSchema } from '../components'

const t = initTRPC.create()

export const importAddressRouter = t.router({
  postImportAddress: t.procedure
    .input(ImportAddressRequestSchema)
    .output(ImportAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
