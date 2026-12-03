import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeRegionsRouter = t.router({
  getActionDescribeRegions: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'RegionName?': type(type(StringSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'AllRegions?': 'boolean',
        Action: "'DescribeRegions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeRegions: t.procedure
    .input(type({ Action: "'DescribeRegions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
