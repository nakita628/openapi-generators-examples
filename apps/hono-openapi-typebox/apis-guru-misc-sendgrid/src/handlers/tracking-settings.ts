import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClickTrackingSchema,
  GoogleAnalyticsSettingsSchema,
  SubscriptionTrackingSettingsSchema,
} from '../components'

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

export const trackingSettingsHandler = new Hono()
  .get(
    '/tracking_settings',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all tracking settings on your account.**',
      operationId: 'GET_tracking_settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        description: 'lorem ipsum... .',
                        enabled: true,
                        name: 'open',
                        title: 'Open Tracking',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    result: Type.Optional(
                      Type.Array(
                        Type.Object({
                          description: Type.Optional(
                            Type.String({
                              description: 'A description about the event that is being tracked.',
                            }),
                          ),
                          enabled: Type.Optional(
                            Type.Boolean({
                              description:
                                'Indicates if this tracking setting is currently enabled.',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The name of the event being tracked.' }),
                          ),
                          title: Type.Optional(
                            Type.String({ description: 'The title of the tracking setting.' }),
                          ),
                        }),
                        { description: 'The list of all tracking settings.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve Tracking Settings',
      tags: ['Settings - Tracking'],
    }),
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
  .get(
    '/tracking_settings/click',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current click tracking setting.**\n\nClick Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).\n\nClick tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email',
      operationId: 'GET_tracking_settings-click',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { enable_text: false, enabled: true } } },
              schema: resolver(toStandardSchemaV1(ClickTrackingSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve Click Track Settings',
      tags: ['Settings - Tracking'],
    }),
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
    '/tracking_settings/click',
    describeRoute({
      description:
        '**This endpoint allows you to enable or disable your current click tracking setting.**\n\nClick Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).\n\nClick tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email',
      operationId: 'PATCH_tracking_settings-click',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { enable_text: false, enabled: true } } },
              schema: resolver(toStandardSchemaV1(ClickTrackingSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Click Tracking Settings',
      tags: ['Settings - Tracking'],
    }),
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
            enabled: Type.Optional(
              Type.Boolean({ description: 'The setting you want to use for click tracking.' }),
            ),
          },
          { examples: [{ enabled: true }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_settings/google_analytics',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current setting for Google Analytics.**\n\n\nGoogle Analytics helps you understand how users got to your site and what they\'re doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).\n\nWe default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).',
      operationId: 'GET_tracking_settings-google_analytics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    utm_campaign: '',
                    utm_content: 'lotsandlotsofcontent',
                    utm_medium: '',
                    utm_source: '',
                    utm_term: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(GoogleAnalyticsSettingsSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve Google Analytics Settings',
      tags: ['Settings - Tracking'],
    }),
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
    '/tracking_settings/google_analytics',
    describeRoute({
      description:
        '**This endpoint allows you to update your current setting for Google Analytics.**\n\nGoogle Analytics helps you understand how users got to your site and what they\'re doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).\n\nWe default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).',
      operationId: 'PATCH_tracking_settings-google_analytics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    utm_campaign: '',
                    utm_content: 'lotsandlotsofcontent',
                    utm_medium: '',
                    utm_source: '',
                    utm_term: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(GoogleAnalyticsSettingsSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Google Analytics Settings',
      tags: ['Settings - Tracking'],
    }),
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
    validator('json', toStandardSchemaV1(GoogleAnalyticsSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_settings/open',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current settings for open tracking.**\n\nOpen Tracking adds an invisible image at the end of the email which can track email opens.\n\nIf the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.\n\nThese events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.',
      operationId: 'GET_tracking_settings-open',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { enabled: true } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Boolean({
                      description: 'Indicates if open tracking is enabled.',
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
      summary: 'Get Open Tracking Settings',
      tags: ['Settings - Tracking'],
    }),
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
    '/tracking_settings/open',
    describeRoute({
      description:
        '**This endpoint allows you to update your current settings for open tracking.**\n\nOpen Tracking adds an invisible image at the end of the email which can track email opens.\n\nIf the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.\n\nThese events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.',
      operationId: 'PATCH_tracking_settings-open',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { enabled: true } } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Boolean({
                      description: 'Indicates if open tracking is enabled.',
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
      summary: 'Update Open Tracking Settings',
      tags: ['Settings - Tracking'],
    }),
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
            enabled: Type.Optional(
              Type.Boolean({
                description: 'The new status that you want to set for open tracking.',
              }),
            ),
          },
          { examples: [{ enabled: true }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracking_settings/subscription',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current settings for subscription tracking.**\n\nSubscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.',
      operationId: 'GET_tracking_settings-subscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    html_content:
                      '<p>Something something unsubscribe <% %> something something</p>\n',
                    landing: '<p>subscribehere</p>\n',
                    plain_content: 'Something something unsubscribe <% %> something something',
                    replace: 'thetag',
                    url: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SubscriptionTrackingSettingsSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve Subscription Tracking Settings',
      tags: ['Settings - Tracking'],
    }),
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
    '/tracking_settings/subscription',
    describeRoute({
      description:
        '**This endpoint allows you to update your current settings for subscription tracking.**\n\nSubscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.',
      operationId: 'PATCH_tracking_settings-subscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enabled: true,
                    html_content: 'html content',
                    landing: 'landing page html',
                    plain_content: 'text content',
                    replace: 'replacement tag',
                    url: 'url',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SubscriptionTrackingSettingsSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Subscription Tracking Settings',
      tags: ['Settings - Tracking'],
    }),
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
    validator('json', toStandardSchemaV1(SubscriptionTrackingSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
