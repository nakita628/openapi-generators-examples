import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PublishBatchRequestEntrySchema } from '../components'

const t = initTRPC.create()

export const ActionPublishBatchRouter = t.router({
  getActionPublishBatch: t.procedure
    .input(
      type({
        TopicArn: 'string',
        PublishBatchRequestEntries: type(PublishBatchRequestEntrySchema).array(),
        Action: "'PublishBatch'",
        Version: "'2010-03-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPublishBatch: t.procedure
    .input(type({ Action: "'PublishBatch'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
