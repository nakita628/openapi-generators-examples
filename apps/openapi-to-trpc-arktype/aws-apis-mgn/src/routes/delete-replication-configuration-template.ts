import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteReplicationConfigurationTemplateResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteReplicationConfigurationTemplateRouter = t.router({
  postDeleteReplicationConfigurationTemplate: t.procedure
    .input(
      type({
        replicationConfigurationTemplateID: type('string')
          .and(/^rct-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe(
            'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
          ),
      }),
    )
    .output(DeleteReplicationConfigurationTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
