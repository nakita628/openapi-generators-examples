import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServiceUpdateStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeServiceUpdatesRouter = t.router({
  getActionDescribeServiceUpdates: t.procedure
    .input(
      type({
        'ServiceUpdateName?': 'string',
        'ServiceUpdateStatus?': type(type(ServiceUpdateStatusSchema).array()).and(
          type('unknown[] <= 3'),
        ),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeServiceUpdates'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeServiceUpdates: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeServiceUpdates'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
