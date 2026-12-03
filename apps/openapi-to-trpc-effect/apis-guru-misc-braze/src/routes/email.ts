import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const emailRouter = t.router({
  getEmailHardBounces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-01-01'] }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-01'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example@braze.com'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailUnsubscribes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01'] }),
          ),
          end_date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-02-01'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['example@braze.com'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
