import { initTRPC, TRPCError } from '@trpc/server'
import { ListInstanceProfilesRequestSchema, ListInstanceProfilesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListInstanceProfilesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListInstanceProfiles: t.procedure
    .input(ListInstanceProfilesRequestSchema)
    .output(ListInstanceProfilesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
