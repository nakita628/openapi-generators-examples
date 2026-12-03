import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelRespSchema } from '../components'

const t = initTRPC.create()

export const getInactiveModelsRouter = t.router({
  getGetInactiveModels: t.procedure
    .input(type({ jwt: 'string', brandName: 'string' }))
    .output(ModelRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
