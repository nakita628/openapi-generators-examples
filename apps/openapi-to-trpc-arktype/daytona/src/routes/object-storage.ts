import { initTRPC, TRPCError } from '@trpc/server'
import { StorageAccessDtoSchema } from '../components'

const t = initTRPC.create()

export const objectStorageRouter = t.router({
  getObjectStoragePushAccess: t.procedure.output(StorageAccessDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
