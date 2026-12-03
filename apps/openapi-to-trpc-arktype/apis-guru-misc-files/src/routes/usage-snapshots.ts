import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UsageSnapshotEntitySchema } from '../components'

const t = initTRPC.create()

export const usageSnapshotsRouter = t.router({
  getUsageSnapshots: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(UsageSnapshotEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
