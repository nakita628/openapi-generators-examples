import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeOrderableDBInstanceOptionsRouter = t.router({
  getActionDescribeOrderableDBInstanceOptions: t.procedure
    .input(
      type({
        Engine: 'string',
        'EngineVersion?': 'string',
        'DBInstanceClass?': 'string',
        'LicenseModel?': 'string',
        'AvailabilityZoneGroup?': 'string',
        'Vpc?': 'boolean',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeOrderableDBInstanceOptions'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeOrderableDBInstanceOptions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeOrderableDBInstanceOptions'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
