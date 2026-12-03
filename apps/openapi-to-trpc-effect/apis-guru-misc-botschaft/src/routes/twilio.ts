import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TwilioMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const twilioRouter = t.router({
  getTwilio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: Schema.String,
          message: Schema.optionalKey(Schema.String),
          base64_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTwilio: t.procedure
    .input(Schema.toStandardSchemaV1(TwilioMessageRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
