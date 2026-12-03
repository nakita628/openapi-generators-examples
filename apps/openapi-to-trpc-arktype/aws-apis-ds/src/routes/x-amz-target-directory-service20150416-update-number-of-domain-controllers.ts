import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateNumberOfDomainControllersRequestSchema,
  UpdateNumberOfDomainControllersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllers: t.procedure
    .input(UpdateNumberOfDomainControllersRequestSchema)
    .output(UpdateNumberOfDomainControllersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
