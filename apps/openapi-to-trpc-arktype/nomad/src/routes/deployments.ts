import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeploymentSchema } from '../components'

const t = initTRPC.create()

export const deploymentsRouter = t.router({
  getDeployments: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
      }),
    )
    .output(type(DeploymentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
