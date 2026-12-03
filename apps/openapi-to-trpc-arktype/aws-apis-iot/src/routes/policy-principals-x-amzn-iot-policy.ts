import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPolicyPrincipalsResponseSchema } from '../components'

const t = initTRPC.create()

export const policyPrincipalsXAmznIotPolicyRouter = t.router({
  getPolicyPrincipalsXAmznIotPolicy: t.procedure
    .input(
      type({
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
        'isAscendingOrder?': 'boolean',
      }),
    )
    .output(ListPolicyPrincipalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
