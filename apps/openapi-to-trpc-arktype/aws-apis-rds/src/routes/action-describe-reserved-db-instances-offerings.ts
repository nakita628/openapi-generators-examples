import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedDBInstancesOfferingsRouter = t.router({
  getActionDescribeReservedDBInstancesOfferings: t.procedure
    .input(
      type({
        'ReservedDBInstancesOfferingId?': 'string',
        'DBInstanceClass?': 'string',
        'Duration?': 'string',
        'ProductDescription?': 'string',
        'OfferingType?': 'string',
        'MultiAZ?': 'boolean',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeReservedDBInstancesOfferings'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedDBInstancesOfferings: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeReservedDBInstancesOfferings'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
