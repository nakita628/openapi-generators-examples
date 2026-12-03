import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeEngineDefaultParametersRouter = t.router({
  getActionDescribeEngineDefaultParameters: t.procedure
    .input(
      type({
        CacheParameterGroupFamily: 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeEngineDefaultParameters'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEngineDefaultParameters: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeEngineDefaultParameters'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
