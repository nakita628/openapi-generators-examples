import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceWrappedSchema } from '../components'

const t = initTRPC.create()

export const resourcesJsonRouter = t.router({
  getResourcesJson: t.procedure
    .input(type({ q: 'string' }))
    .output(type(ResourceWrappedSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
