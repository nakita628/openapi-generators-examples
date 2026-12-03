import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAvailabilityZonesRouter = t.router({
  getActionDescribeAvailabilityZones: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'ZoneName?': type(type(StringSchema).and('unknown')).array(),
        'ZoneId?': type(type(StringSchema).and('unknown')).array(),
        'AllAvailabilityZones?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'DescribeAvailabilityZones'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAvailabilityZones: t.procedure
    .input(type({ Action: "'DescribeAvailabilityZones'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
