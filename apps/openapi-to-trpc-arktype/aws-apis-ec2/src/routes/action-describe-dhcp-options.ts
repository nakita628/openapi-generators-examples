import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DhcpOptionsIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDhcpOptionsRouter = t.router({
  getActionDescribeDhcpOptions: t.procedure
    .input(
      type({
        'DhcpOptionsId?': type(type(DhcpOptionsIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        Action: "'DescribeDhcpOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDhcpOptions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeDhcpOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
