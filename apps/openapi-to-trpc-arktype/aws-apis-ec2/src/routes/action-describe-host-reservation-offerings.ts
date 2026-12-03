import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeHostReservationOfferingsRouter = t.router({
  getActionDescribeHostReservationOfferings: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxDuration?': 'number.integer',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 500',
        'MinDuration?': 'number.integer',
        'NextToken?': 'string',
        'OfferingId?': 'string',
        Action: "'DescribeHostReservationOfferings'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeHostReservationOfferings: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeHostReservationOfferings'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
