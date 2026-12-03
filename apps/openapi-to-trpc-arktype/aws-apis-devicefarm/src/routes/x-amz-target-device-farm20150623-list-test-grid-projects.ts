import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTestGridProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridProjectsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridProjects: t.procedure
    .input(type({ 'maxResult?': 'string', 'nextToken?': 'string' }))
    .output(ListTestGridProjectsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
