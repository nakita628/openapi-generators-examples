import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ServiceUpdateStatusSchema,
  StringSchema,
  TStampSchema,
  UpdateActionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDescribeUpdateActionsRouter = t.router({
  getActionDescribeUpdateActions: t.procedure
    .input(
      type({
        'ServiceUpdateName?': 'string',
        'ReplicationGroupIds?': type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        'CacheClusterIds?': type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        'Engine?': 'string',
        'ServiceUpdateStatus?': type(type(ServiceUpdateStatusSchema).array()).and(
          type('unknown[] <= 3'),
        ),
        'ServiceUpdateTimeRange?': type({
          'StartTime?': type(TStampSchema).and(
            type('unknown').describe('The start time of the time range filter'),
          ),
          'EndTime?': type(TStampSchema).and(
            type('unknown').describe('The end time of the time range filter'),
          ),
        }).describe(
          'Filters update actions from the service updates that are in available status during the time range.',
        ),
        'UpdateActionStatus?': type(type(UpdateActionStatusSchema).array()).and(
          type('unknown[] <= 9'),
        ),
        'ShowNodeLevelUpdateStatus?': 'boolean',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeUpdateActions'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUpdateActions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeUpdateActions'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
