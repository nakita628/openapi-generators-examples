import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const topicRouter = t.router({
  getTopicTopicName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic_name: Schema.String,
          message: Schema.optionalKey(Schema.String),
          base64_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
