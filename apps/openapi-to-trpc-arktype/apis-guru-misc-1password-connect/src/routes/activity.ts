import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { APIRequestSchema } from '../components'

const t = initTRPC.create()

export const activityRouter = t.router({
  getActivity: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(type(APIRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
