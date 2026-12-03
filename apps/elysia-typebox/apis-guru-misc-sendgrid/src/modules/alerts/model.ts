import { t, type UnwrapSchema } from 'elysia'

export const AlertsModel = {
  GET_alertsHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_alertsResponse200: t.Array(
    t.Object({
      created_at: t.Integer({
        maximum: 9007199254740991,
        description: 'A Unix timestamp indicating when the alert was created.',
      }),
      email_to: t.String({ description: 'The email address that the alert will be sent to.' }),
      frequency: t.Optional(
        t.String({
          description:
            'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
        }),
      ),
      id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the alert.' }),
      percentage: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        }),
      ),
      type: t.UnionEnum(['usage_limit', 'stats_notification'], {
        description: 'The type of alert.',
        default: undefined,
      }),
      updated_at: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'A Unix timestamp indicating when the alert was last modified.',
        }),
      ),
    }),
    { description: 'The list of alerts.' },
  ),
  POST_alertsHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'on-behalf-of': t.Optional(t.String()),
  }),
  POST_alertsBody: t.Object(
    {
      email_to: t.Union([
        t.String({
          format: 'email',
          description: 'The email address the alert will be sent to.\nExample: test@example.com',
        }),
        t.Null(),
      ]),
      frequency: t.Optional(
        t.String({
          description:
            'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
        }),
      ),
      percentage: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
        }),
      ),
      type: t.UnionEnum(['stats_notification', 'usage_limit'], {
        description:
          'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
        default: undefined,
      }),
    },
    {
      example: { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
    },
  ),
  POST_alertsResponse201: t.Object({
    created_at: t.Integer({
      maximum: 9007199254740991,
      description: 'A Unix timestamp indicating when the alert was created.',
    }),
    email_to: t.String({
      format: 'email',
      description: 'The email address that the alert will be sent to.',
    }),
    frequency: t.Optional(
      t.String({
        description:
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
      }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the alert.' }),
    percentage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      }),
    ),
    type: t.String({ description: 'The type of alert.' }),
    updated_at: t.Integer({
      maximum: 9007199254740991,
      description: 'A Unix timestamp indicating when the alert was last modified.',
    }),
  }),
  POST_alertsResponse400: t.Object({
    field: t.Optional(t.String()),
    message: t.Optional(t.String()),
  }),
  GETAlertsAlertIdParams: t.Object({ alert_id: t.Integer({ maximum: 9007199254740991 }) }),
  GETAlertsAlertIdHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAlertsAlertIdResponse200: t.Object({
    created_at: t.Integer({
      maximum: 9007199254740991,
      description: 'A Unix timestamp indicating when the alert was created.',
    }),
    email_to: t.String({ description: 'The email address that the alert will be sent to.' }),
    frequency: t.Optional(
      t.String({
        description:
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
      }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the alert.' }),
    percentage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      }),
    ),
    type: t.UnionEnum(['usage_alert', 'stats_notification'], {
      description: 'The type of alert.',
      default: undefined,
    }),
    updated_at: t.Integer({
      maximum: 9007199254740991,
      description: 'A Unix timestamp indicating when the alert was last modified.',
    }),
  }),
  DELETEAlertsAlertIdParams: t.Object({ alert_id: t.Integer({ maximum: 9007199254740991 }) }),
  DELETEAlertsAlertIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEAlertsAlertIdResponse204: t.Object({}),
  PATCHAlertsAlertIdParams: t.Object({ alert_id: t.Integer({ maximum: 9007199254740991 }) }),
  PATCHAlertsAlertIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHAlertsAlertIdBody: t.Object(
    {
      email_to: t.Optional(
        t.String({
          description:
            'The new email address you want your alert to be sent to.\nExample: test@example.com',
        }),
      ),
      frequency: t.Optional(
        t.String({
          description:
            'The new frequency at which to send the stats_notification alert.\nExample: monthly',
        }),
      ),
      percentage: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
        }),
      ),
    },
    { example: { email_to: 'example@example.com' } },
  ),
  PATCHAlertsAlertIdResponse200: t.Object({
    created_at: t.Integer({
      maximum: 9007199254740991,
      description: 'A Unix timestamp indicating when the alert was created.',
    }),
    email_to: t.String({ description: 'The email address that the alert will be sent to.' }),
    frequency: t.Optional(
      t.String({
        description:
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
      }),
    ),
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the alert.' }),
    percentage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
      }),
    ),
    type: t.UnionEnum(['usage_alert', 'stats_notification'], {
      description: 'The type of alert.',
      default: undefined,
    }),
    updated_at: t.Integer({
      maximum: 9007199254740991,
      description: 'A Unix timestamp indicating when the alert was last modified.',
    }),
  }),
} as const

export type AlertsModel = { [k in keyof typeof AlertsModel]: UnwrapSchema<(typeof AlertsModel)[k]> }
