import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSourceRegionsRouter = t.router({
  getActionDescribeSourceRegions: t.procedure
    .input(
      type({
        'RegionName?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeSourceRegions'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSourceRegions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeSourceRegions'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
