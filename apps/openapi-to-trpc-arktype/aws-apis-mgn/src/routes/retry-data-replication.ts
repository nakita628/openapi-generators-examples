import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const RetryDataReplicationRouter = t.router({
  postRetryDataReplication: t.procedure
    .input(
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Retry data replication for Source Server ID.'),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
