import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListContactFlowModulesResponseSchema } from '../components'

const t = initTRPC.create()

export const contactFlowModulesSummaryRouter = t.router({
  getContactFlowModulesSummaryInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'state?': "'ACTIVE' | 'ARCHIVED'",
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListContactFlowModulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
