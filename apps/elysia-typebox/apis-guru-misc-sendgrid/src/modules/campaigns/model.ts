import { t, type UnwrapSchema } from 'elysia'
import { CampaignResponseSchema } from '../../components/schemas'

export const CampaignsModel = {
  GET_campaignsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  GET_campaignsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_campaignsResponse200: t.Object({ result: t.Optional(t.Array(CampaignResponseSchema)) }),
  POST_campaignsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POST_campaignsResponse401: t.Object({}),
  GETCampaignsCampaignIdParams: t.Object({ campaign_id: t.Integer({ maximum: 9007199254740991 }) }),
  GETCampaignsCampaignIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETCampaignsCampaignIdResponse200: t.Object({
    categories: t.Optional(t.Array(t.String())),
    custom_unsubscribe_url: t.Optional(t.String()),
    html_content: t.Optional(t.String()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ip_pool: t.Optional(t.String()),
    list_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    plain_content: t.Optional(t.String()),
    segment_ids: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    sender_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.String()),
    subject: t.Optional(t.String()),
    suppression_group_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
  }),
  GETCampaignsCampaignIdResponse401: t.Object({}),
  GETCampaignsCampaignIdResponse404: t.Object({}),
  DELETECampaignsCampaignIdParams: t.Object({
    campaign_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  DELETECampaignsCampaignIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETECampaignsCampaignIdResponse204: t.Unknown(),
  DELETECampaignsCampaignIdResponse401: t.Object({}),
  DELETECampaignsCampaignIdResponse404: t.Object({}),
  PATCHCampaignsCampaignIdParams: t.Object({
    campaign_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  PATCHCampaignsCampaignIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHCampaignsCampaignIdBody: t.Object(
    {
      categories: t.Array(t.String(), {
        description: 'The categories you want to tag on this campaign.',
      }),
      html_content: t.String({ description: 'The HTML content of this campaign.' }),
      plain_content: t.String({ description: 'The plain content of this campaign.' }),
      subject: t.String({ description: 'The subject line for your campaign.' }),
      title: t.String({ description: 'The title of the campaign.' }),
    },
    {
      example: {
        categories: ['summer line'],
        html_content:
          '<html><head><title></title></head><body><p>Check out our summer line!</p></body></html>',
        plain_content: 'Check out our summer line!',
        subject: 'New Products for Summer!',
        title: 'May Newsletter',
      },
      title: 'Update a Campaign request',
    },
  ),
  PATCHCampaignsCampaignIdResponse400: t.Object({}),
  PATCHCampaignsCampaignIdResponse403: t.Object({}),
  GETCampaignsCampaignIdSchedulesParams: t.Object({
    campaign_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  GETCampaignsCampaignIdSchedulesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETCampaignsCampaignIdSchedulesResponse200: t.Object(
    { send_at: t.Integer({ format: 'int64', maximum: 9007199254740991 }) },
    { title: 'View Scheduled Time of a Campaign response' },
  ),
  POSTCampaignsCampaignIdSchedulesParams: t.Object({
    campaign_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTCampaignsCampaignIdSchedulesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTCampaignsCampaignIdSchedulesBody: t.Object(
    {
      send_at: t.Integer({
        maximum: 9007199254740991,
        description:
          'The unix timestamp for the date and time you would like your campaign to be sent out.',
      }),
    },
    { example: { send_at: 1489771528 }, title: 'Schedule a Campaign request' },
  ),
  POSTCampaignsCampaignIdSchedulesResponse201: t.Object(
    {
      id: t.Integer({ maximum: 9007199254740991, description: 'The campaign ID.' }),
      send_at: t.Integer({
        maximum: 9007199254740991,
        description: 'The date time you scheduled your campaign to be sent.',
      }),
      status: t.Literal('Scheduled', { description: 'The status of your campaign.' }),
    },
    { title: 'Schedule a Campaign response' },
  ),
  DELETECampaignsCampaignIdSchedulesParams: t.Object({
    campaign_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  DELETECampaignsCampaignIdSchedulesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETECampaignsCampaignIdSchedulesResponse204: t.Unknown(),
  PATCHCampaignsCampaignIdSchedulesParams: t.Object({
    campaign_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  PATCHCampaignsCampaignIdSchedulesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHCampaignsCampaignIdSchedulesBody: t.Object(
    { send_at: t.Integer({ format: 'int64', maximum: 9007199254740991 }) },
    { example: { send_at: 1489451436 }, title: 'Update a Scheduled Campaign request' },
  ),
  PATCHCampaignsCampaignIdSchedulesResponse200: t.Object(
    {
      id: t.Integer({ maximum: 9007199254740991, description: 'The campaign ID' }),
      send_at: t.Integer({
        maximum: 9007199254740991,
        description: 'The unix timestamp to send the campaign.',
      }),
      status: t.String({ description: 'The status of the schedule.' }),
    },
    { title: 'Update a Scheduled Campaign response' },
  ),
  POSTCampaignsCampaignIdSchedulesNowParams: t.Object({
    campaign_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTCampaignsCampaignIdSchedulesNowHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTCampaignsCampaignIdSchedulesNowResponse201: t.Object(
    { id: t.Integer({ format: 'int64', maximum: 9007199254740991 }), status: t.String() },
    { title: 'Send a Campaign response' },
  ),
  POSTCampaignsCampaignIdSchedulesTestParams: t.Object({
    campaign_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTCampaignsCampaignIdSchedulesTestHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTCampaignsCampaignIdSchedulesTestBody: t.Object(
    {
      to: t.String({
        format: 'email',
        description: 'The email address that should receive the test campaign.',
      }),
    },
    { example: { to: 'your.email@example.com' } },
  ),
  POSTCampaignsCampaignIdSchedulesTestResponse204: t.Object(
    { to: t.String() },
    { title: 'Send a Test Campaign request' },
  ),
} as const

export type CampaignsModel = {
  [k in keyof typeof CampaignsModel]: UnwrapSchema<(typeof CampaignsModel)[k]>
}
