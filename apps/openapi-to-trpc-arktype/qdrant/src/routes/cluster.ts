import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClusterStatusSchema, DistributedTelemetryDataSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  getCluster: t.procedure
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': ClusterStatusSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterTelemetry: t.procedure
    .input(type({ 'details_level?': 'number.integer', 'timeout?': 'number.integer >= 1' }))
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': DistributedTelemetryDataSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterRecover: t.procedure
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterPeerPeerId: t.procedure
    .input(
      type({ peer_id: 'number.integer', 'timeout?': 'number.integer >= 1', 'force?': 'boolean' }),
    )
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
