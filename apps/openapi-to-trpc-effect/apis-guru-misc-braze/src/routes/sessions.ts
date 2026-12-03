import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessionsDataSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['day'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
          segment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
