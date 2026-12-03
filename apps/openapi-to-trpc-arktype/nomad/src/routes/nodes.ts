import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NodeListStubSchema } from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        'resources?': 'boolean',
      }),
    )
    .output(type(NodeListStubSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
