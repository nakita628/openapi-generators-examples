import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetHypeTrainStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const hypetrainRouter = t.router({
  getHypetrainStatus: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetHypeTrainStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
