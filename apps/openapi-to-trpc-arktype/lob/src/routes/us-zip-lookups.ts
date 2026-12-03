import { initTRPC, TRPCError } from '@trpc/server'
import { Zip5Schema, ZipSchema } from '../components'

const t = initTRPC.create()

export const usZipLookupsRouter = t.router({
  postUsZipLookups: t.procedure
    .input(Zip5Schema)
    .output(ZipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
