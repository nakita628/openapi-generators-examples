import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeEngineDefaultClusterParametersRouter = t.router({
  getActionDescribeEngineDefaultClusterParameters: t.procedure
    .input(
      type({
        DBParameterGroupFamily: 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeEngineDefaultClusterParameters'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEngineDefaultClusterParameters: t.procedure
    .input(type({ Action: "'DescribeEngineDefaultClusterParameters'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
