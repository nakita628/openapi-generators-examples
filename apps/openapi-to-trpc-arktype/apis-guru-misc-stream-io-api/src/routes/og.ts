import { initTRPC, TRPCError } from '@trpc/server'
import { GetOGResponseSchema } from '../components'

const t = initTRPC.create()

export const ogRouter = t.router({
  getOg: t.procedure.output(GetOGResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
