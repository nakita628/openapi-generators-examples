import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const subscriptionRouter = t.router({
  getSubscriptionStatusGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_group_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{subscription_group_id}}'] }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{external_identifier}}'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+11112223333'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionUserStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{external_id}}'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          phone: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+11112223333'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
