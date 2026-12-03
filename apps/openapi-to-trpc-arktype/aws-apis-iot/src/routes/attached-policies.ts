import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAttachedPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const attachedPoliciesRouter = t.router({
  postAttachedPoliciesTarget: t.procedure
    .input(
      type({
        target: 'string',
        'recursive?': 'boolean',
        'marker?': type('string')
          .and(/[A-Za-z0-9+\/]+={0,2}/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'pageSize?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListAttachedPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
