import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTargetsForPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const policyTargetsRouter = t.router({
  postPolicyTargetsPolicyName: t.procedure
    .input(
      type({
        policyName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListTargetsForPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
