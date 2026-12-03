import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getCampaignsDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{campaign_identifier}}'] }),
      ),
      length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['7'] })),
      ending_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-06-28T23:59:59-5:00'] }),
      ),
    }),
  ),
})

export const getCampaignsDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{campaign_identifier}}'] }),
      ),
    }),
  ),
})

export const getCampaignsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
      include_archived: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['false'] }),
      ),
      sort_direction: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
      'last_edit.time[gt]': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-06-28T23:59:59-5:00'] }),
      ),
    }),
  ),
})

export const getCanvasDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getCanvasDataSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getCanvasDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      canvas_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{canvas_identifier}}'] }),
      ),
    }),
  ),
})

export const getCanvasListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      include_archived: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['false'] }),
      ),
      sort_direction: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
      'last_edit.time[gt]': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-06-28T23:59:59-5:00'] }),
      ),
    }),
  ),
})

export const postCanvasTriggerScheduleCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
})

export const getContentBlocksInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      content_block_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{content_block_id}}'] }),
      ),
      include_inclusion_data: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['No'] }),
      ),
    }),
  ),
})

export const getContentBlocksListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      modified_after: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T01:01:01.000000'] }),
      ),
      modified_before: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-02-01T01:01:01.000000'] }),
      ),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
})

export const getEmailHardBouncesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2019-01-01'] }),
      ),
      end_date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2019-02-01'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['example@braze.com'] }),
      ),
    }),
  ),
})

export const getEmailUnsubscribesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01'] }),
      ),
      end_date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-02-01'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      sort_direction: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['example@braze.com'] }),
      ),
    }),
  ),
})

export const getEventsDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getEventsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
    }),
  ),
})

export const getFeedDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      card_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{card_identifier}}'] }),
      ),
      length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
      unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['day'] })),
      ending_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
      ),
    }),
  ),
})

export const getFeedDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      card_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{card_identifier}}'] }),
      ),
    }),
  ),
})

export const getFeedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      include_archived: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
      ),
      sort_direction: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
    }),
  ),
})

export const getKpiDauDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getKpiMauDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getKpiNewUsersDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getKpiUninstallsDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getMessagesScheduledBroadcastsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      end_time: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2018-09-01T00:00:00-04:00'] }),
      ),
    }),
  ),
})

export const getSegmentsDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getSegmentsDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      segment_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
      ),
    }),
  ),
})

export const getSegmentsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      sort_direction: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
    }),
  ),
})

export const getSendsDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{campaign_identifier}}'] }),
      ),
      send_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{send_identifier}}'] }),
      ),
      length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30'] })),
      ending_at: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2014-12-10T23:59:59-05:00'] }),
      ),
    }),
  ),
})

export const getSessionsDataSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getSubscriptionStatusGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscription_group_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{subscription_group_id}}'] }),
      ),
      external_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{external_identifier}}'] }),
      ),
      phone: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+11112223333'] })),
    }),
  ),
})

export const getSubscriptionUserStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      external_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{external_id}}'] }),
      ),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['100'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      phone: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+11112223333'] })),
    }),
  ),
})

export const getTemplatesEmailInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_template_id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{email_template_id}}'] }),
      ),
    }),
  ),
})

export const getTemplatesEmailListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      modified_after: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T01:01:01.000000'] }),
      ),
      modified_before: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-02-01T01:01:01.000000'] }),
      ),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
    }),
  ),
})
