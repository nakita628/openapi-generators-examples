import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getCampaignsDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
      length: v.pipe(v.string(), v.metadata({ examples: ['7'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2020-06-28T23:59:59-5:00'] })),
    }),
  ),
})

export const getCampaignsDetailsHandler = defineHandler({
  query: v.partial(
    v.object({
      campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
    }),
  ),
})

export const getCampaignsListHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      include_archived: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
      sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
      'last_edit.time[gt]': v.pipe(
        v.string(),
        v.metadata({ examples: ['2020-06-28T23:59:59-5:00'] }),
      ),
    }),
  ),
})

export const getCanvasDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      canvas_id: v.pipe(v.string(), v.metadata({ examples: ['{{canvas_id}}'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-05-30T23:59:59-5:00'] })),
      starting_at: v.pipe(v.string(), v.metadata({ examples: ['2018-05-28T23:59:59-5:00'] })),
      length: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
      include_variant_breakdown: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      include_step_breakdown: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      include_deleted_step_data: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
    }),
  ),
})

export const getCanvasDataSummaryHandler = defineHandler({
  query: v.partial(
    v.object({
      canvas_id: v.pipe(v.string(), v.metadata({ examples: ['{{canvas_id}}'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-05-30T23:59:59-5:00'] })),
      starting_at: v.pipe(v.string(), v.metadata({ examples: ['2018-05-28T23:59:59-5:00'] })),
      length: v.pipe(v.string(), v.metadata({ examples: ['5'] })),
      include_variant_breakdown: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      include_step_breakdown: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      include_deleted_step_data: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
    }),
  ),
})

export const getCanvasDetailsHandler = defineHandler({
  query: v.partial(
    v.object({
      canvas_id: v.pipe(v.string(), v.metadata({ examples: ['{{canvas_identifier}}'] })),
    }),
  ),
})

export const getCanvasListHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      include_archived: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
      sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
      'last_edit.time[gt]': v.pipe(
        v.string(),
        v.metadata({ examples: ['2020-06-28T23:59:59-5:00'] }),
      ),
    }),
  ),
})

export const postCanvasTriggerScheduleCreateHandler = defineHandler({
  json: v.partial(
    v.object({
      audience: v.partial(
        v.object({
          AND: v.array(
            v.partial(
              v.object({
                custom_attribute: v.partial(
                  v.object({
                    comparison: v.pipe(v.string(), v.metadata({ examples: ['equals'] })),
                    custom_attribute_name: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['eye_color'] }),
                    ),
                    value: v.pipe(v.string(), v.metadata({ examples: ['blue'] })),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      broadcast: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      canvas_entry_properties: v.partial(v.object({})),
      canvas_id: v.pipe(v.string(), v.metadata({ examples: ['canvas_identifier'] })),
      recipients: v.array(
        v.partial(
          v.object({
            canvas_entry_properties: v.partial(v.object({})),
            external_user_id: v.pipe(
              v.string(),
              v.metadata({ examples: ['external_user_identifier'] }),
            ),
            trigger_properties: v.pipe(v.string(), v.metadata({ examples: [''] })),
            user_alias: v.pipe(v.string(), v.metadata({ examples: ['example_alias'] })),
          }),
        ),
      ),
      schedule: v.partial(
        v.object({
          at_optimal_time: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          in_local_time: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          time: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    }),
  ),
})

export const getContentBlocksInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      content_block_id: v.pipe(v.string(), v.metadata({ examples: ['{{content_block_id}}'] })),
      include_inclusion_data: v.pipe(v.string(), v.metadata({ examples: ['No'] })),
    }),
  ),
})

export const getContentBlocksListHandler = defineHandler({
  query: v.partial(
    v.object({
      modified_after: v.pipe(v.string(), v.metadata({ examples: ['2020-01-01T01:01:01.000000'] })),
      modified_before: v.pipe(v.string(), v.metadata({ examples: ['2020-02-01T01:01:01.000000'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
      offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  ),
})

export const getEmailHardBouncesHandler = defineHandler({
  query: v.partial(
    v.object({
      start_date: v.pipe(v.string(), v.metadata({ examples: ['2019-01-01'] })),
      end_date: v.pipe(v.string(), v.metadata({ examples: ['2019-02-01'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
      offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      email: v.pipe(v.string(), v.metadata({ examples: ['example@braze.com'] })),
    }),
  ),
})

export const getEmailUnsubscribesHandler = defineHandler({
  query: v.partial(
    v.object({
      start_date: v.pipe(v.string(), v.metadata({ examples: ['2020-01-01'] })),
      end_date: v.pipe(v.string(), v.metadata({ examples: ['2020-02-01'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
      email: v.pipe(v.string(), v.metadata({ examples: ['example@braze.com'] })),
    }),
  ),
})

export const getEventsDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      event: v.pipe(v.string(), v.metadata({ examples: ['event_name'] })),
      length: v.pipe(v.string(), v.metadata({ examples: ['24'] })),
      unit: v.pipe(v.string(), v.metadata({ examples: ['hour'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2014-12-10T23:59:59-05:00'] })),
      app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
      segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
    }),
  ),
})

export const getEventsListHandler = defineHandler({
  query: v.partial(v.object({ page: v.pipe(v.string(), v.metadata({ examples: ['3'] })) })),
})

export const getFeedDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      card_id: v.pipe(v.string(), v.metadata({ examples: ['{{card_identifier}}'] })),
      length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
      unit: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
    }),
  ),
})

export const getFeedDetailsHandler = defineHandler({
  query: v.partial(
    v.object({ card_id: v.pipe(v.string(), v.metadata({ examples: ['{{card_identifier}}'] })) }),
  ),
})

export const getFeedListHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      include_archived: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
    }),
  ),
})

export const getKpiDauDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      length: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
      app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
    }),
  ),
})

export const getKpiMauDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      length: v.pipe(v.string(), v.metadata({ examples: ['7'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-05:00'] })),
      app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
    }),
  ),
})

export const getKpiNewUsersDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
      app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
    }),
  ),
})

export const getKpiUninstallsDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
      app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
    }),
  ),
})

export const getMessagesScheduledBroadcastsHandler = defineHandler({
  query: v.partial(
    v.object({
      end_time: v.pipe(v.string(), v.metadata({ examples: ['2018-09-01T00:00:00-04:00'] })),
    }),
  ),
})

export const getSegmentsDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
      length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-27T23:59:59-5:00'] })),
    }),
  ),
})

export const getSegmentsDetailsHandler = defineHandler({
  query: v.partial(
    v.object({
      segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
    }),
  ),
})

export const getSegmentsListHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      sort_direction: v.pipe(v.string(), v.metadata({ examples: ['desc'] })),
    }),
  ),
})

export const getSendsDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      campaign_id: v.pipe(v.string(), v.metadata({ examples: ['{{campaign_identifier}}'] })),
      send_id: v.pipe(v.string(), v.metadata({ examples: ['{{send_identifier}}'] })),
      length: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2014-12-10T23:59:59-05:00'] })),
    }),
  ),
})

export const getSessionsDataSeriesHandler = defineHandler({
  query: v.partial(
    v.object({
      length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
      unit: v.pipe(v.string(), v.metadata({ examples: ['day'] })),
      ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
      app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
      segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
    }),
  ),
})

export const getSubscriptionStatusGetHandler = defineHandler({
  query: v.partial(
    v.object({
      subscription_group_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['{{subscription_group_id}}'] }),
      ),
      external_id: v.pipe(v.string(), v.metadata({ examples: ['{{external_identifier}}'] })),
      phone: v.pipe(v.string(), v.metadata({ examples: ['+11112223333'] })),
    }),
  ),
})

export const getSubscriptionUserStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      external_id: v.pipe(v.string(), v.metadata({ examples: ['{{external_id}}'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
      offset: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      phone: v.pipe(v.string(), v.metadata({ examples: ['+11112223333'] })),
    }),
  ),
})

export const getTemplatesEmailInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      email_template_id: v.pipe(v.string(), v.metadata({ examples: ['{{email_template_id}}'] })),
    }),
  ),
})

export const getTemplatesEmailListHandler = defineHandler({
  query: v.partial(
    v.object({
      modified_after: v.pipe(v.string(), v.metadata({ examples: ['2020-01-01T01:01:01.000000'] })),
      modified_before: v.pipe(v.string(), v.metadata({ examples: ['2020-02-01T01:01:01.000000'] })),
      limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    }),
  ),
})
