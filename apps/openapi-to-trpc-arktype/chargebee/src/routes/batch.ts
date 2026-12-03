import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchUsageEvents: t.procedure
    .output(
      type({
        batch_id: type('string')
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
          .describe('The unique identifier for the batch of usage events processed.\n'),
        failed_events: 'unknown[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
