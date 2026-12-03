import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const canvasRouter = t.router({
  getCanvasDataSeries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          canvas_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{canvas_id}}'] }),
          ),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-05-30T23:59:59-5:00'] }),
          ),
          starting_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-05-28T23:59:59-5:00'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          include_variant_breakdown: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          include_step_breakdown: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          include_deleted_step_data: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasDataSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          canvas_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{canvas_id}}'] }),
          ),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-05-30T23:59:59-5:00'] }),
          ),
          starting_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-05-28T23:59:59-5:00'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5'] })),
          include_variant_breakdown: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          include_step_breakdown: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          include_deleted_step_data: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          canvas_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{canvas_identifier}}'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCanvasList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          include_archived: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['false'] }),
          ),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          'last_edit.time[gt]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-06-28T23:59:59-5:00'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCanvasTriggerScheduleCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience: Schema.optionalKey(
            Schema.Struct({
              AND: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    custom_attribute: Schema.optionalKey(
                      Schema.Struct({
                        comparison: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['equals'] }),
                        ),
                        custom_attribute_name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['eye_color'] }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['blue'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          broadcast: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          canvas_entry_properties: Schema.optionalKey(Schema.Struct({})),
          canvas_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['canvas_identifier'] }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                canvas_entry_properties: Schema.optionalKey(Schema.Struct({})),
                external_user_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['external_user_identifier'] }),
                ),
                trigger_properties: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                ),
                user_alias: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['example_alias'] }),
                ),
              }),
            ),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              at_optimal_time: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              in_local_time: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              time: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
