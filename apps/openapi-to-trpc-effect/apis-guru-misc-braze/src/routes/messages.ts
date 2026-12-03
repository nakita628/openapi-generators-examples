import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesScheduledBroadcasts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_time: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-09-01T00:00:00-04:00'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
