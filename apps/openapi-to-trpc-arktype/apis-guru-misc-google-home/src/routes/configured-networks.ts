import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Example113Schema } from '../components'

const t = initTRPC.create()

export const configuredNetworksRouter = t.router({
  getConfiguredNetworks: t.procedure.output(type(Example113Schema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
