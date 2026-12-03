import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigurationAggregatorNameSchema,
  ExpressionSchema,
  LimitSchema,
  SelectAggregateResourceConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceSelectAggregateResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceSelectAggregateResourceConfig: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        Expression: type(ExpressionSchema).and(
          type('unknown').describe('The SQL query SELECT command. '),
        ),
        ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
          type('unknown').describe('The name of the configuration aggregator.'),
        ),
        'MaxResults?': type(LimitSchema).and(
          type('unknown').describe(
            'The maximum number of query results returned on each page. Config also allows the Limit request parameter.',
          ),
        ),
      }),
    )
    .output(SelectAggregateResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
