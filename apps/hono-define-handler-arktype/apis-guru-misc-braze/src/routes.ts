import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getCampaignsDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({ 'campaign_id?': 'string', 'length?': 'string', 'ending_at?': 'string' })[
      '~standard'
    ],
  },
})

export const getCampaignsDetailsHandler = defineHandler({
  query: { '~standard': type({ 'campaign_id?': 'string' })['~standard'] },
})

export const getCampaignsListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'include_archived?': 'string',
      'sort_direction?': 'string',
      'last_edit.time[gt]?': 'string',
    })['~standard'],
  },
})

export const getCanvasDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'canvas_id?': 'string',
      'ending_at?': 'string',
      'starting_at?': 'string',
      'length?': 'string',
      'include_variant_breakdown?': 'string',
      'include_step_breakdown?': 'string',
      'include_deleted_step_data?': 'string',
    })['~standard'],
  },
})

export const getCanvasDataSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'canvas_id?': 'string',
      'ending_at?': 'string',
      'starting_at?': 'string',
      'length?': 'string',
      'include_variant_breakdown?': 'string',
      'include_step_breakdown?': 'string',
      'include_deleted_step_data?': 'string',
    })['~standard'],
  },
})

export const getCanvasDetailsHandler = defineHandler({
  query: { '~standard': type({ 'canvas_id?': 'string' })['~standard'] },
})

export const getCanvasListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'include_archived?': 'string',
      'sort_direction?': 'string',
      'last_edit.time[gt]?': 'string',
    })['~standard'],
  },
})

export const postCanvasTriggerScheduleCreateHandler = defineHandler({
  json: {
    '~standard': type({
      'audience?': type({
        'AND?': type(
          type({
            'custom_attribute?': type({
              'comparison?': 'string',
              'custom_attribute_name?': 'string',
              'value?': 'string',
            }),
          }),
        ).array(),
      }),
      'broadcast?': 'boolean',
      'canvas_entry_properties?': type({}),
      'canvas_id?': 'string',
      'recipients?': type(
        type({
          'canvas_entry_properties?': type({}),
          'external_user_id?': 'string',
          'trigger_properties?': 'string',
          'user_alias?': 'string',
        }),
      ).array(),
      'schedule?': type({
        'at_optimal_time?': 'boolean',
        'in_local_time?': 'boolean',
        'time?': 'string',
      }),
    })['~standard'],
  },
})

export const getContentBlocksInfoHandler = defineHandler({
  query: {
    '~standard': type({ 'content_block_id?': 'string', 'include_inclusion_data?': 'string' })[
      '~standard'
    ],
  },
})

export const getContentBlocksListHandler = defineHandler({
  query: {
    '~standard': type({
      'modified_after?': 'string',
      'modified_before?': 'string',
      'limit?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
})

export const getEmailHardBouncesHandler = defineHandler({
  query: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'limit?': 'string',
      'offset?': 'string',
      'email?': 'string',
    })['~standard'],
  },
})

export const getEmailUnsubscribesHandler = defineHandler({
  query: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'limit?': 'string',
      'offset?': 'string',
      'sort_direction?': 'string',
      'email?': 'string',
    })['~standard'],
  },
})

export const getEventsDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'event?': 'string',
      'length?': 'string',
      'unit?': 'string',
      'ending_at?': 'string',
      'app_id?': 'string',
      'segment_id?': 'string',
    })['~standard'],
  },
})

export const getEventsListHandler = defineHandler({
  query: { '~standard': type({ 'page?': 'string' })['~standard'] },
})

export const getFeedDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'card_id?': 'string',
      'length?': 'string',
      'unit?': 'string',
      'ending_at?': 'string',
    })['~standard'],
  },
})

export const getFeedDetailsHandler = defineHandler({
  query: { '~standard': type({ 'card_id?': 'string' })['~standard'] },
})

export const getFeedListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': 'string',
      'include_archived?': 'string',
      'sort_direction?': 'string',
    })['~standard'],
  },
})

export const getKpiDauDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' })[
      '~standard'
    ],
  },
})

export const getKpiMauDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' })[
      '~standard'
    ],
  },
})

export const getKpiNewUsersDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' })[
      '~standard'
    ],
  },
})

export const getKpiUninstallsDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({ 'length?': 'string', 'ending_at?': 'string', 'app_id?': 'string' })[
      '~standard'
    ],
  },
})

export const getMessagesScheduledBroadcastsHandler = defineHandler({
  query: { '~standard': type({ 'end_time?': 'string' })['~standard'] },
})

export const getSegmentsDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({ 'segment_id?': 'string', 'length?': 'string', 'ending_at?': 'string' })[
      '~standard'
    ],
  },
})

export const getSegmentsDetailsHandler = defineHandler({
  query: { '~standard': type({ 'segment_id?': 'string' })['~standard'] },
})

export const getSegmentsListHandler = defineHandler({
  query: { '~standard': type({ 'page?': 'string', 'sort_direction?': 'string' })['~standard'] },
})

export const getSendsDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'campaign_id?': 'string',
      'send_id?': 'string',
      'length?': 'string',
      'ending_at?': 'string',
    })['~standard'],
  },
})

export const getSessionsDataSeriesHandler = defineHandler({
  query: {
    '~standard': type({
      'length?': 'string',
      'unit?': 'string',
      'ending_at?': 'string',
      'app_id?': 'string',
      'segment_id?': 'string',
    })['~standard'],
  },
})

export const getSubscriptionStatusGetHandler = defineHandler({
  query: {
    '~standard': type({
      'subscription_group_id?': 'string',
      'external_id?': 'string',
      'phone?': 'string',
    })['~standard'],
  },
})

export const getSubscriptionUserStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'external_id?': 'string',
      'limit?': 'string',
      'offset?': 'string',
      'phone?': 'string',
    })['~standard'],
  },
})

export const getTemplatesEmailInfoHandler = defineHandler({
  query: { '~standard': type({ 'email_template_id?': 'string' })['~standard'] },
})

export const getTemplatesEmailListHandler = defineHandler({
  query: {
    '~standard': type({
      'modified_after?': 'string',
      'modified_before?': 'string',
      'limit?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
})
