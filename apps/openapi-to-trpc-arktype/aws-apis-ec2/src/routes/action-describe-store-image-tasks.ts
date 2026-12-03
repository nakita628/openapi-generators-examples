import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ImageIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeStoreImageTasksRouter = t.router({
  getActionDescribeStoreImageTasks: t.procedure
    .input(
      type({
        'ImageId?': type(type(ImageIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 200',
        Action: "'DescribeStoreImageTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStoreImageTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeStoreImageTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
