import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Example114Schema } from '../components'

const t = initTRPC.create()

export const scanResultsRouter = t.router({
  getScanResults: t.procedure.output(type(Example114Schema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
