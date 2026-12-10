import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceSchema } from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesName: t.procedure
    .input(type({ name: 'string' }))
    .output(ResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesServiceServiceId: t.procedure
    .input(type({ serviceId: 'string' }))
    .output(type(ResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
