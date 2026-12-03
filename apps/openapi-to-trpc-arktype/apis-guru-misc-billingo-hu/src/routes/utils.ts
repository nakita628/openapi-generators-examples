import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IdSchema } from '../components'

const t = initTRPC.create()

export const utilsRouter = t.router({
  getUtilsConvertLegacyIdId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(IdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
