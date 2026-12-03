import { initTRPC, TRPCError } from '@trpc/server'
import { EnableLDAPSRequestSchema, EnableLDAPSResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416EnableLDAPSRouter = t.router({
  postXAmzTargetDirectoryService20150416EnableLDAPS: t.procedure
    .input(EnableLDAPSRequestSchema)
    .output(EnableLDAPSResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
