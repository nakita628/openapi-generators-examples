import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConversionTaskIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConversionTasksRouter = t.router({
  getActionDescribeConversionTasks: t.procedure
    .input(
      type({
        'ConversionTaskId?': type(type(ConversionTaskIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeConversionTasks'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConversionTasks: t.procedure
    .input(type({ Action: "'DescribeConversionTasks'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
