import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsDataSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['event_name'] })),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['24'] })),
          unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hour'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2014-12-10T23:59:59-05:00'] }),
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
  getEventsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
