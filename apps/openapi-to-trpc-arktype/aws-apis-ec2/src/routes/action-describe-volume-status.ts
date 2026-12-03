import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VolumeIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVolumeStatusRouter = t.router({
  getActionDescribeVolumeStatus: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        'VolumeId?': type(type(VolumeIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeVolumeStatus'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVolumeStatus: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVolumeStatus'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
