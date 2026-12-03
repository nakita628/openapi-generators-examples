import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAutoScalingInstancesRouter = t.router({
  getActionDescribeAutoScalingInstances: t.procedure
    .input(
      type({
        'InstanceIds?': type(XmlStringMaxLen19Schema).array(),
        'MaxRecords?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeAutoScalingInstances'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingInstances: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAutoScalingInstances'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
