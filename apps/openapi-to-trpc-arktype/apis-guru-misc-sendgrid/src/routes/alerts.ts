import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure
    .output(
      type(
        type({
          created_at: type('number.integer').describe(
            'A Unix timestamp indicating when the alert was created.',
          ),
          email_to: type('string').describe('The email address that the alert will be sent to.'),
          'frequency?': type('string').describe(
            'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
          ),
          id: type('number.integer').describe('The ID of the alert.'),
          'percentage?': type('number.integer').describe(
            'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
          ),
          type: type("'usage_limit' | 'stats_notification'").describe('The type of alert.'),
          'updated_at?': type('number.integer').describe(
            'A Unix timestamp indicating when the alert was last modified.',
          ),
        }),
      )
        .array()
        .describe('The list of alerts.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlerts: t.procedure
    .input(
      type({
        email_to: type('string.email | null').describe(
          'The email address the alert will be sent to.\nExample: test@example.com',
        ),
        'frequency?': type('string').describe(
          'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
        ),
        'percentage?': type('number.integer').describe(
          'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
        ),
        type: type("'stats_notification' | 'usage_limit'").describe(
          'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
        ),
      }),
    )
    .output(
      type({
        created_at: type('number.integer').describe(
          'A Unix timestamp indicating when the alert was created.',
        ),
        email_to: type('string.email').describe(
          'The email address that the alert will be sent to.',
        ),
        'frequency?': type('string').describe(
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
        ),
        id: type('number.integer').describe('The ID of the alert.'),
        'percentage?': type('number.integer').describe(
          '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        ),
        type: type('string').describe('The type of alert.'),
        updated_at: type('number.integer').describe(
          'A Unix timestamp indicating when the alert was last modified.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlertsAlertId: t.procedure
    .input(type({ alert_id: 'number.integer' }))
    .output(
      type({
        created_at: type('number.integer').describe(
          'A Unix timestamp indicating when the alert was created.',
        ),
        email_to: type('string').describe('The email address that the alert will be sent to.'),
        'frequency?': type('string').describe(
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
        ),
        id: type('number.integer').describe('The ID of the alert.'),
        'percentage?': type('number.integer').describe(
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        ),
        type: type("'usage_alert' | 'stats_notification'").describe('The type of alert.'),
        updated_at: type('number.integer').describe(
          'A Unix timestamp indicating when the alert was last modified.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlertsAlertId: t.procedure
    .input(type({ alert_id: 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAlertsAlertId: t.procedure
    .input(
      type({
        alert_id: 'number.integer',
        'email_to?': type('string').describe(
          'The new email address you want your alert to be sent to.\nExample: test@example.com',
        ),
        'frequency?': type('string').describe(
          'The new frequency at which to send the stats_notification alert.\nExample: monthly',
        ),
        'percentage?': type('number.integer').describe(
          'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
        ),
      }),
    )
    .output(
      type({
        created_at: type('number.integer').describe(
          'A Unix timestamp indicating when the alert was created.',
        ),
        email_to: type('string').describe('The email address that the alert will be sent to.'),
        'frequency?': type('string').describe(
          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
        ),
        id: type('number.integer').describe('The ID of the alert.'),
        'percentage?': type('number.integer').describe(
          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
        ),
        type: type("'usage_alert' | 'stats_notification'").describe('The type of alert.'),
        updated_at: type('number.integer').describe(
          'A Unix timestamp indicating when the alert was last modified.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
