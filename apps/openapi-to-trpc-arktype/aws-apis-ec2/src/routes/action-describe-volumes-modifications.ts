import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VolumeIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVolumesModificationsRouter = t.router({
  getActionDescribeVolumesModifications: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'VolumeId?': type(type(VolumeIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer',
        Action: "'DescribeVolumesModifications'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVolumesModifications: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVolumesModifications'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
