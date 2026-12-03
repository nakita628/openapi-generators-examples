import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VariableMetadataSchema } from '../components'

const t = initTRPC.create()

export const varsRouter = t.router({
  getVars: t.procedure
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
    .output(type(VariableMetadataSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
