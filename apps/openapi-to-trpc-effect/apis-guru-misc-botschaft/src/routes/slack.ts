import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SlackMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const slackRouter = t.router({
  getSlack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          message: Schema.optionalKey(Schema.String),
          base64_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSlack: t.procedure
    .input(Schema.toStandardSchemaV1(SlackMessageRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
