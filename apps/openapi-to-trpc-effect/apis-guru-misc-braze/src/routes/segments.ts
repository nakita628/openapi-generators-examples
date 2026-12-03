import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegmentsDataSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-27T23:59:59-5:00'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['desc'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
