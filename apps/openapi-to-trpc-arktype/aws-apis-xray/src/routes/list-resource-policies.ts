import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListResourcePoliciesResultSchema } from '../components'

const t = initTRPC.create()

export const ListResourcePoliciesRouter = t.router({
  postListResourcePolicies: t.procedure
    .input(type({ 'NextToken?': 'string' }))
    .output(ListResourcePoliciesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
