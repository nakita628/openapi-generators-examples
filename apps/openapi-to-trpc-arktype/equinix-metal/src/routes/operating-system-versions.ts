import { initTRPC, TRPCError } from '@trpc/server'
import { OperatingSystemListSchema } from '../components'

const t = initTRPC.create()

export const operatingSystemVersionsRouter = t.router({
  getOperatingSystemVersions: t.procedure.output(OperatingSystemListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
