import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const kpiRouter = t.router({
  getKpiDauDataSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiMauDataSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['7'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-05:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiNewUsersDataSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiUninstallsDataSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
