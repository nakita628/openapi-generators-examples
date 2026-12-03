import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SksClusterDeprecatedResourceSchema } from '../components'

const t = initTRPC.create()

export const sksClusterDeprecatedResourcesRouter = t.router({
  getSksClusterDeprecatedResourcesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(SksClusterDeprecatedResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
