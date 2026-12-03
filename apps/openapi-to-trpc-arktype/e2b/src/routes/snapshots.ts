import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SnapshotInfoSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  getSnapshots: t.procedure
    .input(
      type({
        'sandboxID?': type('string').describe('Filter snapshots by source sandbox ID'),
        'name?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'nextToken?': 'string',
      }),
    )
    .output(type(SnapshotInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
