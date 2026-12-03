import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const UpdateSourceServerReplicationTypeRouter = t.router({
  postUpdateSourceServerReplicationType: t.procedure
    .input(
      type({
        replicationType: type("'AGENT_BASED' | 'SNAPSHOT_SHIPPING'").describe(
          'Replication type to which to update source server.',
        ),
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('ID of source server on which to update replication type.'),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
