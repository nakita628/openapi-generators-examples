import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelYearDistRespSchema } from '../components'

const t = initTRPC.create()

export const modelYearDistRouter = t.router({
  getModelYearDist: t.procedure
    .input(
      type({ jwt: 'string', modelName: 'string', brandName: 'string', 'regionName?': 'string' }),
    )
    .output(ModelYearDistRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
