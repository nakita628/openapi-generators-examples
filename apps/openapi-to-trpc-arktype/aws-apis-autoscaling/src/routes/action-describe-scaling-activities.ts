import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeScalingActivitiesRouter = t.router({
  getActionDescribeScalingActivities: t.procedure
    .input(
      type({
        'ActivityIds?': type(XmlStringSchema).array(),
        'AutoScalingGroupName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'IncludeDeletedGroups?': 'boolean',
        'MaxRecords?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeScalingActivities'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeScalingActivities: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeScalingActivities'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
