import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ScalingPolicyListStubSchema, ScalingPolicySchema } from '../components'

const t = initTRPC.create()

export const scalingRouter = t.router({
  getScalingPolicies: t.procedure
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
    .output(type(ScalingPolicyListStubSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScalingPolicyPolicyID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        policyID: 'string',
      }),
    )
    .output(ScalingPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
