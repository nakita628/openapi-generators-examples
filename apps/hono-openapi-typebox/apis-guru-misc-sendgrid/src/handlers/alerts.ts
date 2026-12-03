import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      created_at: Type.Integer({
                        description: 'A Unix timestamp indicating when the alert was created.',
                      }),
                      email_to: Type.String({
                        description: 'The email address that the alert will be sent to.',
                      }),
                      frequency: Type.Optional(
                        Type.String({
                          description:
                            'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
                        }),
                      ),
                      id: Type.Integer({ description: 'The ID of the alert.' }),
                      percentage: Type.Optional(
                        Type.Integer({
                          description:
                            'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                        }),
                      ),
                      type: Type.Union(
                        [Type.Literal('usage_limit'), Type.Literal('stats_notification')],
                        { description: 'The type of alert.' },
                      ),
                      updated_at: Type.Optional(
                        Type.Integer({
                          description:
                            'A Unix timestamp indicating when the alert was last modified.',
                        }),
                      ),
                    }),
                    { description: 'The list of alerts.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    created_at: Type.Integer({
                      description: 'A Unix timestamp indicating when the alert was created.',
                    }),
                    email_to: Type.String({
                      format: 'email',
                      description: 'The email address that the alert will be sent to.',
                    }),
                    frequency: Type.Optional(
                      Type.String({
                        description:
                          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example, "daily", "weekly", or "monthly".',
                      }),
                    ),
                    id: Type.Integer({ description: 'The ID of the alert.' }),
                    percentage: Type.Optional(
                      Type.Integer({
                        description:
                          '"If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                      }),
                    ),
                    type: Type.String({ description: 'The type of alert.' }),
                    updated_at: Type.Integer({
                      description: 'A Unix timestamp indicating when the alert was last modified.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    field: Type.Optional(Type.String()),
                    message: Type.Optional(Type.String()),
                  }),
                ),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'on-behalf-of': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            email_to: Type.Union([
              Type.String({
                format: 'email',
                description:
                  'The email address the alert will be sent to.\nExample: test@example.com',
              }),
              Type.Null(),
            ]),
            frequency: Type.Optional(
              Type.String({
                description:
                  'Required for stats_notification. How frequently the alert will be sent.\nExample: daily',
              }),
            ),
            percentage: Type.Optional(
              Type.Integer({
                description:
                  'Required for usage_alert. When this usage threshold is reached, the alert will be sent.\nExample: 90',
              }),
            ),
            type: Type.Union([Type.Literal('stats_notification'), Type.Literal('usage_limit')], {
              description:
                'The type of alert you want to create. Can be either usage_limit or stats_notification.\nExample: usage_limit',
            }),
          },
          {
            examples: [
              { email_to: 'example@example.com', frequency: 'daily', type: 'stats_notification' },
            ],
          },
        ),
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
                toStandardSchemaV1(
                  Type.Object({
                    created_at: Type.Integer({
                      description: 'A Unix timestamp indicating when the alert was created.',
                    }),
                    email_to: Type.String({
                      description: 'The email address that the alert will be sent to.',
                    }),
                    frequency: Type.Optional(
                      Type.String({
                        description:
                          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
                      }),
                    ),
                    id: Type.Integer({ description: 'The ID of the alert.' }),
                    percentage: Type.Optional(
                      Type.Integer({
                        description:
                          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                      }),
                    ),
                    type: Type.Union(
                      [Type.Literal('usage_alert'), Type.Literal('stats_notification')],
                      { description: 'The type of alert.' },
                    ),
                    updated_at: Type.Integer({
                      description: 'A Unix timestamp indicating when the alert was last modified.',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          alert_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete an alert',
      tags: ['Alerts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          alert_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    created_at: Type.Integer({
                      description: 'A Unix timestamp indicating when the alert was created.',
                    }),
                    email_to: Type.String({
                      description: 'The email address that the alert will be sent to.',
                    }),
                    frequency: Type.Optional(
                      Type.String({
                        description:
                          'If the alert is of type stats_notification, this indicates how frequently the stats notifications will be sent. For example: "daily", "weekly", or "monthly".',
                      }),
                    ),
                    id: Type.Integer({ description: 'The ID of the alert.' }),
                    percentage: Type.Optional(
                      Type.Integer({
                        description:
                          'If the alert is of type usage_limit, this indicates the percentage of email usage that must be reached before the alert will be sent.',
                      }),
                    ),
                    type: Type.Union(
                      [Type.Literal('usage_alert'), Type.Literal('stats_notification')],
                      { description: 'The type of alert.' },
                    ),
                    updated_at: Type.Integer({
                      description: 'A Unix timestamp indicating when the alert was last modified.',
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          alert_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            email_to: Type.Optional(
              Type.String({
                description:
                  'The new email address you want your alert to be sent to.\nExample: test@example.com',
              }),
            ),
            frequency: Type.Optional(
              Type.String({
                description:
                  'The new frequency at which to send the stats_notification alert.\nExample: monthly',
              }),
            ),
            percentage: Type.Optional(
              Type.Integer({
                description:
                  'The new percentage threshold at which the usage_limit alert will be sent.\nExample: 90',
              }),
            ),
          },
          { examples: [{ email_to: 'example@example.com' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
