import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServicepackSchema } from '../components'

const t = initTRPC.create()

export const servicepacksRouter = t.router({
  getServicepacks: t.procedure.output(type(ServicepackSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
