import { initTRPC, TRPCError } from '@trpc/server'
import { OperatingSystemListSchema } from '../components'

const t = initTRPC.create()

export const operatingSystemsRouter = t.router({
  getOperatingSystems: t.procedure.output(OperatingSystemListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
