import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all of your alerts.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'GET_alerts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      created_at: 1451498784,
                      email_to: 'example1@example.com',
                      id: 46,
                      percentage: 90,
                      type: 'usage_limit',
                      updated_at: 1451498784,
                    },
                    {
                      created_at: 1451498812,
                      email_to: 'example2@example.com',
                      frequency: 'monthly',
                      id: 47,
                      type: 'stats_notification',
                      updated_at: 1451498812,
                    },
                    {
                      created_at: 1451520930,
                      email_to: 'example3@example.com',
                      frequency: 'daily',
                      id: 48,
                      type: 'stats_notification',
                      updated_at: 1451520930,
                    },
                  ],
                },
              },
              schema: resolver(
                v.pipe(
                  v.array(
                    v.object({
                      created_at: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('A Unix timestamp indicating when the alert was created.'),
                      ),
                      email_to: v.pipe(
                        v.string(),
                        v.description('The email address that the alert will be sent to.'),
                      ),
                      frequency: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
                          ),
                        ),
                      ),
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The ID of the alert.'),
                      ),
                      percentage: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                          ),
                        ),
                      ),
                      type: v.pipe(
                        v.picklist(['usage_limit', 'stats_notification']),
                        v.description('The type of alert.'),
                      ),
                      updated_at: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'A Unix timestamp indicating when the alert was last modified.',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.description('The list of alerts.'),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all alerts',
      tags: ['Alerts'],
    }),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string()),
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts',
    describeRoute({
      description:
        '**This endpoint allows you to create a new alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. There are two types of alerts that can be created with this endpoint:\n\n* `usage_limit` allows you to set the threshold at which an alert will be sent.\n* `stats_notification` allows you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'POST_alerts',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: 1451520930,
                    email_to: 'test@example.com',
                    frequency: 'daily',
                    id: 48,
                    type: 'stats_notification',
                    updated_at: 1451520930,
                  },
                },
              },
              schema: resolver(
                v.object({
                  created_at: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('A Unix timestamp indicating when the alert was created.'),
                  ),
                  email_to: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('The email address that the alert will be sent to.'),
                  ),
                  frequency: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
                      ),
                    ),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The ID of the alert.'),
                  ),
                  percentage: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                      ),
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('The type of alert.')),
                  updated_at: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('A Unix timestamp indicating when the alert was last modified.'),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ field: v.string(), message: v.string() }))),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a new Alert',
      tags: ['Alerts'],
    }),
    validator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'on-behalf-of': v.string() })),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          email_to: v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description(
              'The email address the alert will be sent to.\nExample: test@example.com',
            ),
          ),
          frequency: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
              ),
            ),
          ),
          percentage: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
              ),
            ),
          ),
          type: v.pipe(
            v.picklist(['stats_notification', 'usage_limit']),
            v.description(
              'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
            ),
          ),
        }),
        v.metadata({
          examples: [
            { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alert_id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a specific alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'GET_alerts-alert_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: 1451520930,
                    email_to: 'example@example.com',
                    frequency: 'daily',
                    id: 48,
                    type: 'stats_notification',
                    updated_at: 1451520930,
                  },
                },
              },
              schema: resolver(
                v.object({
                  created_at: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('A Unix timestamp indicating when the alert was created.'),
                  ),
                  email_to: v.pipe(
                    v.string(),
                    v.description('The email address that the alert will be sent to.'),
                  ),
                  frequency: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
                      ),
                    ),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The ID of the alert.'),
                  ),
                  percentage: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                      ),
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['usage_alert', 'stats_notification']),
                    v.description('The type of alert.'),
                  ),
                  updated_at: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('A Unix timestamp indicating when the alert was last modified.'),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a specific alert',
      tags: ['Alerts'],
    }),
    validator(
      'param',
      v.object({
        alert_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string()),
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/alerts/:alert_id',
    describeRoute({
      description:
        '**This endpoint allows you to delete an alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'DELETE_alerts-alert_id',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(v.partial(v.object({}))) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete an alert',
      tags: ['Alerts'],
    }),
    validator(
      'param',
      v.object({
        alert_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/alerts/:alert_id',
    describeRoute({
      description:
        '**This endpoint allows you to update an alert.**\n\nAlerts allow you to specify an email address to receive notifications regarding your email usage or statistics. \n* Usage alerts allow you to set the threshold at which an alert will be sent.\n* Stats notifications allow you to set how frequently you would like to receive email statistics reports. For example, "daily", "weekly", or "monthly".\n\nFor more information about alerts, please see our [Alerts documentation](https://sendgrid.com/docs/ui/account-and-settings/alerts/).',
      operationId: 'PATCH_alerts-alert_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    created_at: 1451520930,
                    email_to: 'example@example.com',
                    frequency: 'daily',
                    id: 48,
                    type: 'stats_notification',
                    updated_at: 1451522691,
                  },
                },
              },
              schema: resolver(
                v.object({
                  created_at: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('A Unix timestamp indicating when the alert was created.'),
                  ),
                  email_to: v.pipe(
                    v.string(),
                    v.description('The email address that the alert will be sent to.'),
                  ),
                  frequency: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
                      ),
                    ),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The ID of the alert.'),
                  ),
                  percentage: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                      ),
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['usage_alert', 'stats_notification']),
                    v.description('The type of alert.'),
                  ),
                  updated_at: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('A Unix timestamp indicating when the alert was last modified.'),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update an alert',
      tags: ['Alerts'],
    }),
    validator(
      'param',
      v.object({
        alert_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            email_to: v.pipe(
              v.string(),
              v.description(
                'The new email address you want your alert to be sent to.\nExample: test@example.com',
              ),
            ),
            frequency: v.pipe(
              v.string(),
              v.description(
                'The new frequency at which to send the stats_notification alert.\nExample: monthly',
              ),
            ),
            percentage: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ email_to: 'example@example.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
