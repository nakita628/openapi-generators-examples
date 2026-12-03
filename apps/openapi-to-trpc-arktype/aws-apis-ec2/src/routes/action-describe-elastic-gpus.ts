import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ElasticGpuIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeElasticGpusRouter = t.router({
  getActionDescribeElasticGpus: t.procedure
    .input(
      type({
        'ElasticGpuId?': type(type(ElasticGpuIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 10 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'DescribeElasticGpus'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeElasticGpus: t.procedure
    .input(type({ Action: "'DescribeElasticGpus'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
