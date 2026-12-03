import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EnvironmentSchema, ServiceSchema } from '../components'

const t = initTRPC.create()

export const linesRouter = t.router({
  getLines: t.procedure.output(EnvironmentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLinesLineServices: t.procedure
    .input(type({ line: 'string' }))
    .output(type(ServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
