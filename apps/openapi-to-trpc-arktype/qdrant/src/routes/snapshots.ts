import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SnapshotDescriptionSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .output(
      type({
        'usage?': type(UsageSchema).or('unknown | null'),
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': type(SnapshotDescriptionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshots: t.procedure
    .input(type({ 'wait?': 'boolean' }))
    .output(
      type({
        'time?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Time spent to process this request'),
        'status?': 'string',
        'result?': SnapshotDescriptionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsSnapshotName: t.procedure.input(type({ snapshot_name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteSnapshotsSnapshotName: t.procedure
    .input(type({ snapshot_name: 'string', 'wait?': 'boolean' }))
    .output(
      type({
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
