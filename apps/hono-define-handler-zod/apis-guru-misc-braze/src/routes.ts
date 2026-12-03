import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getCampaignsDataSeriesHandler = defineHandler({
  query: z.object({
    campaign_id: z
      .string()
      .meta({ examples: ['{{campaign_identifier}}'] })
      .exactOptional(),
    length: z
      .string()
      .meta({ examples: ['7'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2020-06-28T23:59:59-5:00'] })
      .exactOptional(),
  }),
})

export const getCampaignsDetailsHandler = defineHandler({
  query: z.object({
    campaign_id: z
      .string()
      .meta({ examples: ['{{campaign_identifier}}'] })
      .exactOptional(),
  }),
})

export const getCampaignsListHandler = defineHandler({
  query: z.object({
    page: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
    include_archived: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
    sort_direction: z
      .string()
      .meta({ examples: ['desc'] })
      .exactOptional(),
    'last_edit.time[gt]': z
      .string()
      .meta({ examples: ['2020-06-28T23:59:59-5:00'] })
      .exactOptional(),
  }),
})

export const getCanvasDataSeriesHandler = defineHandler({
  query: z.object({
    canvas_id: z
      .string()
      .meta({ examples: ['{{canvas_id}}'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-05-30T23:59:59-5:00'] })
      .exactOptional(),
    starting_at: z
      .string()
      .meta({ examples: ['2018-05-28T23:59:59-5:00'] })
      .exactOptional(),
    length: z
      .string()
      .meta({ examples: ['10'] })
      .exactOptional(),
    include_variant_breakdown: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    include_step_breakdown: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    include_deleted_step_data: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
  }),
})

export const getCanvasDataSummaryHandler = defineHandler({
  query: z.object({
    canvas_id: z
      .string()
      .meta({ examples: ['{{canvas_id}}'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-05-30T23:59:59-5:00'] })
      .exactOptional(),
    starting_at: z
      .string()
      .meta({ examples: ['2018-05-28T23:59:59-5:00'] })
      .exactOptional(),
    length: z
      .string()
      .meta({ examples: ['5'] })
      .exactOptional(),
    include_variant_breakdown: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    include_step_breakdown: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    include_deleted_step_data: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
  }),
})

export const getCanvasDetailsHandler = defineHandler({
  query: z.object({
    canvas_id: z
      .string()
      .meta({ examples: ['{{canvas_identifier}}'] })
      .exactOptional(),
  }),
})

export const getCanvasListHandler = defineHandler({
  query: z.object({
    page: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    include_archived: z
      .string()
      .meta({ examples: ['false'] })
      .exactOptional(),
    sort_direction: z
      .string()
      .meta({ examples: ['desc'] })
      .exactOptional(),
    'last_edit.time[gt]': z
      .string()
      .meta({ examples: ['2020-06-28T23:59:59-5:00'] })
      .exactOptional(),
  }),
})

export const postCanvasTriggerScheduleCreateHandler = defineHandler({
  json: z.object({
    audience: z
      .object({
        AND: z
          .array(
            z.object({
              custom_attribute: z
                .object({
                  comparison: z
                    .string()
                    .meta({ examples: ['equals'] })
                    .exactOptional(),
                  custom_attribute_name: z
                    .string()
                    .meta({ examples: ['eye_color'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['blue'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    broadcast: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    canvas_entry_properties: z.object({}).exactOptional(),
    canvas_id: z
      .string()
      .meta({ examples: ['canvas_identifier'] })
      .exactOptional(),
    recipients: z
      .array(
        z.object({
          canvas_entry_properties: z.object({}).exactOptional(),
          external_user_id: z
            .string()
            .meta({ examples: ['external_user_identifier'] })
            .exactOptional(),
          trigger_properties: z
            .string()
            .meta({ examples: [''] })
            .exactOptional(),
          user_alias: z
            .string()
            .meta({ examples: ['example_alias'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    schedule: z
      .object({
        at_optimal_time: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        in_local_time: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        time: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getContentBlocksInfoHandler = defineHandler({
  query: z.object({
    content_block_id: z
      .string()
      .meta({ examples: ['{{content_block_id}}'] })
      .exactOptional(),
    include_inclusion_data: z
      .string()
      .meta({ examples: ['No'] })
      .exactOptional(),
  }),
})

export const getContentBlocksListHandler = defineHandler({
  query: z.object({
    modified_after: z
      .string()
      .meta({ examples: ['2020-01-01T01:01:01.000000'] })
      .exactOptional(),
    modified_before: z
      .string()
      .meta({ examples: ['2020-02-01T01:01:01.000000'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['100'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
  }),
})

export const getEmailHardBouncesHandler = defineHandler({
  query: z.object({
    start_date: z
      .string()
      .meta({ examples: ['2019-01-01'] })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ examples: ['2019-02-01'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['100'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ examples: ['example@braze.com'] })
      .exactOptional(),
  }),
})

export const getEmailUnsubscribesHandler = defineHandler({
  query: z.object({
    start_date: z
      .string()
      .meta({ examples: ['2020-01-01'] })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ examples: ['2020-02-01'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    sort_direction: z
      .string()
      .meta({ examples: ['desc'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ examples: ['example@braze.com'] })
      .exactOptional(),
  }),
})

export const getEventsDataSeriesHandler = defineHandler({
  query: z.object({
    event: z
      .string()
      .meta({ examples: ['event_name'] })
      .exactOptional(),
    length: z
      .string()
      .meta({ examples: ['24'] })
      .exactOptional(),
    unit: z
      .string()
      .meta({ examples: ['hour'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2014-12-10T23:59:59-05:00'] })
      .exactOptional(),
    app_id: z
      .string()
      .meta({ examples: ['{{app_identifier}}'] })
      .exactOptional(),
    segment_id: z
      .string()
      .meta({ examples: ['{{segment_identifier}}'] })
      .exactOptional(),
  }),
})

export const getEventsListHandler = defineHandler({
  query: z.object({
    page: z
      .string()
      .meta({ examples: ['3'] })
      .exactOptional(),
  }),
})

export const getFeedDataSeriesHandler = defineHandler({
  query: z.object({
    card_id: z
      .string()
      .meta({ examples: ['{{card_identifier}}'] })
      .exactOptional(),
    length: z
      .string()
      .meta({ examples: ['14'] })
      .exactOptional(),
    unit: z
      .string()
      .meta({ examples: ['day'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
      .exactOptional(),
  }),
})

export const getFeedDetailsHandler = defineHandler({
  query: z.object({
    card_id: z
      .string()
      .meta({ examples: ['{{card_identifier}}'] })
      .exactOptional(),
  }),
})

export const getFeedListHandler = defineHandler({
  query: z.object({
    page: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    include_archived: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    sort_direction: z
      .string()
      .meta({ examples: ['desc'] })
      .exactOptional(),
  }),
})

export const getKpiDauDataSeriesHandler = defineHandler({
  query: z.object({
    length: z
      .string()
      .meta({ examples: ['10'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
      .exactOptional(),
    app_id: z
      .string()
      .meta({ examples: ['{{app_identifier}}'] })
      .exactOptional(),
  }),
})

export const getKpiMauDataSeriesHandler = defineHandler({
  query: z.object({
    length: z
      .string()
      .meta({ examples: ['7'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-06-28T23:59:59-05:00'] })
      .exactOptional(),
    app_id: z
      .string()
      .meta({ examples: ['{{app_identifier}}'] })
      .exactOptional(),
  }),
})

export const getKpiNewUsersDataSeriesHandler = defineHandler({
  query: z.object({
    length: z
      .string()
      .meta({ examples: ['14'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
      .exactOptional(),
    app_id: z
      .string()
      .meta({ examples: ['{{app_identifier}}'] })
      .exactOptional(),
  }),
})

export const getKpiUninstallsDataSeriesHandler = defineHandler({
  query: z.object({
    length: z
      .string()
      .meta({ examples: ['14'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
      .exactOptional(),
    app_id: z
      .string()
      .meta({ examples: ['{{app_identifier}}'] })
      .exactOptional(),
  }),
})

export const getMessagesScheduledBroadcastsHandler = defineHandler({
  query: z.object({
    end_time: z
      .string()
      .meta({ examples: ['2018-09-01T00:00:00-04:00'] })
      .exactOptional(),
  }),
})

export const getSegmentsDataSeriesHandler = defineHandler({
  query: z.object({
    segment_id: z
      .string()
      .meta({ examples: ['{{segment_identifier}}'] })
      .exactOptional(),
    length: z
      .string()
      .meta({ examples: ['14'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-06-27T23:59:59-5:00'] })
      .exactOptional(),
  }),
})

export const getSegmentsDetailsHandler = defineHandler({
  query: z.object({
    segment_id: z
      .string()
      .meta({ examples: ['{{segment_identifier}}'] })
      .exactOptional(),
  }),
})

export const getSegmentsListHandler = defineHandler({
  query: z.object({
    page: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    sort_direction: z
      .string()
      .meta({ examples: ['desc'] })
      .exactOptional(),
  }),
})

export const getSendsDataSeriesHandler = defineHandler({
  query: z.object({
    campaign_id: z
      .string()
      .meta({ examples: ['{{campaign_identifier}}'] })
      .exactOptional(),
    send_id: z
      .string()
      .meta({ examples: ['{{send_identifier}}'] })
      .exactOptional(),
    length: z
      .string()
      .meta({ examples: ['30'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2014-12-10T23:59:59-05:00'] })
      .exactOptional(),
  }),
})

export const getSessionsDataSeriesHandler = defineHandler({
  query: z.object({
    length: z
      .string()
      .meta({ examples: ['14'] })
      .exactOptional(),
    unit: z
      .string()
      .meta({ examples: ['day'] })
      .exactOptional(),
    ending_at: z
      .string()
      .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
      .exactOptional(),
    app_id: z
      .string()
      .meta({ examples: ['{{app_identifier}}'] })
      .exactOptional(),
    segment_id: z
      .string()
      .meta({ examples: ['{{segment_identifier}}'] })
      .exactOptional(),
  }),
})

export const getSubscriptionStatusGetHandler = defineHandler({
  query: z.object({
    subscription_group_id: z
      .string()
      .meta({ examples: ['{{subscription_group_id}}'] })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ examples: ['{{external_identifier}}'] })
      .exactOptional(),
    phone: z
      .string()
      .meta({ examples: ['+11112223333'] })
      .exactOptional(),
  }),
})

export const getSubscriptionUserStatusHandler = defineHandler({
  query: z.object({
    external_id: z
      .string()
      .meta({ examples: ['{{external_id}}'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['100'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    phone: z
      .string()
      .meta({ examples: ['+11112223333'] })
      .exactOptional(),
  }),
})

export const getTemplatesEmailInfoHandler = defineHandler({
  query: z.object({
    email_template_id: z
      .string()
      .meta({ examples: ['{{email_template_id}}'] })
      .exactOptional(),
  }),
})

export const getTemplatesEmailListHandler = defineHandler({
  query: z.object({
    modified_after: z
      .string()
      .meta({ examples: ['2020-01-01T01:01:01.000000'] })
      .exactOptional(),
    modified_before: z
      .string()
      .meta({ examples: ['2020-02-01T01:01:01.000000'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['1'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['0'] })
      .exactOptional(),
  }),
})
