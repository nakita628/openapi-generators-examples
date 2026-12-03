import { initTRPC, TRPCError } from '@trpc/server'
import { ListCloudsResponseSchema } from '../components'

const t = initTRPC.create()

export const cloudsRouter = t.router({
  getClouds: t.procedure.output(ListCloudsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
