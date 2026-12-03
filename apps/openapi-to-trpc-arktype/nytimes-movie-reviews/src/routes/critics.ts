import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CriticSchema } from '../components'

const t = initTRPC.create()

export const criticsRouter = t.router({
  getCriticsResourceTypeJson: t.procedure
    .input(type({ 'resource-type': 'string' }))
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(CriticSchema).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
