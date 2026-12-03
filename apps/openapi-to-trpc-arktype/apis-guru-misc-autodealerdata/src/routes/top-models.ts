import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TopModelRespSchema } from '../components'

const t = initTRPC.create()

export const topModelsRouter = t.router({
  getTopModels: t.procedure
    .input(type({ jwt: 'string', 'regionName?': 'string' }))
    .output(TopModelRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
