import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const sentryAppsHandler = new Hono()
  .get(
    '/sentry-apps/:sentry_app_id_or_slug/',
    describeRoute({
      operationId: 'getSentryApp',
      description: 'Retrieve a custom integration.',
      summary: 'Retrieve a custom integration by ID or slug.',
      tags: ['Integration'],
      security: [
        {
          auth_token: [
            'event:admin',
            'event:read',
            'event:write',
            'member:read',
            'org:read',
            'project:read',
            'project:releases',
            'team:read',
          ],
        },
      ],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  allowedOrigins: z
                    .array(z.string())
                    .meta({ description: 'Allowed origins for CORS' }),
                  avatars: z
                    .array(
                      z.object({
                        avatarType: z
                          .string()
                          .meta({ description: 'Avatar type: `default` or `upload`' }),
                        avatarUuid: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                          }),
                        avatarUrl: z
                          .url()
                          .meta({ description: 'Absolute URL of the avatar image' }),
                        color: z
                          .boolean()
                          .meta({
                            description:
                              'Whether this is the color logo (`true`) or the simple icon (`false`)',
                          }),
                        photoType: z
                          .string()
                          .meta({
                            description:
                              'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                          }),
                      }),
                    )
                    .meta({ description: 'Avatars of the custom integration' }),
                  events: z
                    .array(z.string())
                    .meta({
                      description:
                        "Resources the integration's webhooks are subscribed to, such as issue",
                    }),
                  webhookEvents: z
                    .array(z.string())
                    .meta({
                      description:
                        'Webhook events the integration is subscribed to, such as issue.resolved',
                    }),
                  featureData: z
                    .array(z.string())
                    .meta({
                      description:
                        'Features the integration supports. Empty for internal integrations',
                    }),
                  isAlertable: z
                    .boolean()
                    .meta({ description: 'Whether the integration can be used in alert rules' }),
                  metadata: z.string().meta({ description: 'Metadata of the integration' }),
                  name: z.string().meta({ description: 'Name of the custom integration' }),
                  schema: z
                    .string()
                    .meta({
                      description:
                        "UI components schema used to render the integration's UI elements",
                    }),
                  scopes: z
                    .array(z.string())
                    .meta({ description: 'Permission scopes for API access' }),
                  slug: z.string().meta({ description: 'Slug of the custom integration' }),
                  status: z
                    .enum([
                      'unpublished',
                      'published',
                      'internal',
                      'publish_request_inprogress',
                      'deletion_in_progress',
                    ])
                    .meta({ description: 'Status of the integration' }),
                  uuid: z.uuid().meta({ description: 'UUID of the custom integration' }),
                  verifyInstall: z
                    .boolean()
                    .meta({
                      description: 'Whether installations of the integration must be verified',
                    }),
                  webhookHeaders: z
                    .array(z.string())
                    .meta({
                      description:
                        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                    }),
                  isDisabled: z
                    .boolean()
                    .meta({ description: 'Whether the integration is disabled' })
                    .exactOptional(),
                  author: z
                    .string()
                    .nullable()
                    .meta({ description: 'Author of the integration' })
                    .exactOptional(),
                  overview: z
                    .string()
                    .nullable()
                    .meta({ description: 'Description of the integration' })
                    .exactOptional(),
                  popularity: z
                    .int()
                    .nullable()
                    .meta({ description: 'Popularity score of the integration' })
                    .exactOptional(),
                  redirectUrl: z
                    .string()
                    .nullable()
                    .meta({ description: 'URL to redirect to after installation' })
                    .exactOptional(),
                  webhookUrl: z
                    .string()
                    .nullable()
                    .meta({ description: 'Webhook destination URL' })
                    .exactOptional(),
                  clientSecret: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                    })
                    .exactOptional(),
                  datePublished: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'When the integration was published (ISO 8601). Only set for published integrations',
                    })
                    .exactOptional(),
                  clientId: z
                    .string()
                    .meta({
                      description:
                        'OAuth client ID. Only included for members of the owner organization',
                    })
                    .exactOptional(),
                  owner: z
                    .object({
                      id: z
                        .int()
                        .meta({ description: 'ID of the organization that owns the integration' }),
                      slug: z
                        .string()
                        .meta({
                          description: 'Slug of the organization that owns the integration',
                        }),
                    })
                    .meta({
                      description:
                        'Organization that owns the integration. Only included for members of the owner organization',
                    })
                    .exactOptional(),
                }),
              ),
              examples: {
                RetrieveACustomIntegration: {
                  value: {
                    allowedOrigins: [],
                    author: 'ACME Corp',
                    avatars: [
                      {
                        avatarType: 'avatar',
                        avatarUuid: '6c25b771-a576-4c18-a1c3-ab059c1d42ba',
                        avatarUrl: 'https://example.com/avatar.png',
                        color: false,
                        photoType: 'icon',
                      },
                    ],
                    events: ['issue'],
                    webhookEvents: [
                      'issue.assigned',
                      'issue.created',
                      'issue.ignored',
                      'issue.resolved',
                      'issue.unresolved',
                    ],
                    isAlertable: false,
                    isDisabled: false,
                    metadata: '',
                    name: 'ACME Corp Integration',
                    overview: null,
                    popularity: 27,
                    redirectUrl: null,
                    featureData: [],
                    schema: '',
                    scopes: ['event:read', 'org:read'],
                    slug: 'acme-corp-integration',
                    status: 'unpublished',
                    uuid: '77cebea3-019e-484d-8673-6c3969698827',
                    verifyInstall: true,
                    webhookUrl: 'https://example.com/webhook',
                    webhookHeaders: ['X-Custom-Header: value'],
                    clientId: 'ed06141686bb60102d878c607eff449fa9907fa7a8cb70f0d337a8fb0b6566c3',
                    clientSecret: '**********',
                    owner: { id: 42, slug: 'acme-corp' },
                  },
                  summary: 'Retrieve a custom integration',
                },
              },
            },
          },
          description: '',
        },
      },
    }),
    validator('param', z.object({ sentry_app_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentry-apps/:sentry_app_id_or_slug/',
    describeRoute({
      operationId: 'updateSentryApp',
      description: 'Update an existing custom integration.',
      summary: 'Update an existing custom integration.',
      tags: ['Integration'],
      security: [{ auth_token: ['org:admin', 'org:write'] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  allowedOrigins: z
                    .array(z.string())
                    .meta({ description: 'Allowed origins for CORS' }),
                  avatars: z
                    .array(
                      z.object({
                        avatarType: z
                          .string()
                          .meta({ description: 'Avatar type: `default` or `upload`' }),
                        avatarUuid: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                          }),
                        avatarUrl: z
                          .url()
                          .meta({ description: 'Absolute URL of the avatar image' }),
                        color: z
                          .boolean()
                          .meta({
                            description:
                              'Whether this is the color logo (`true`) or the simple icon (`false`)',
                          }),
                        photoType: z
                          .string()
                          .meta({
                            description:
                              'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                          }),
                      }),
                    )
                    .meta({ description: 'Avatars of the custom integration' }),
                  events: z
                    .array(z.string())
                    .meta({
                      description:
                        "Resources the integration's webhooks are subscribed to, such as issue",
                    }),
                  webhookEvents: z
                    .array(z.string())
                    .meta({
                      description:
                        'Webhook events the integration is subscribed to, such as issue.resolved',
                    }),
                  featureData: z
                    .array(z.string())
                    .meta({
                      description:
                        'Features the integration supports. Empty for internal integrations',
                    }),
                  isAlertable: z
                    .boolean()
                    .meta({ description: 'Whether the integration can be used in alert rules' }),
                  metadata: z.string().meta({ description: 'Metadata of the integration' }),
                  name: z.string().meta({ description: 'Name of the custom integration' }),
                  schema: z
                    .string()
                    .meta({
                      description:
                        "UI components schema used to render the integration's UI elements",
                    }),
                  scopes: z
                    .array(z.string())
                    .meta({ description: 'Permission scopes for API access' }),
                  slug: z.string().meta({ description: 'Slug of the custom integration' }),
                  status: z
                    .enum([
                      'unpublished',
                      'published',
                      'internal',
                      'publish_request_inprogress',
                      'deletion_in_progress',
                    ])
                    .meta({ description: 'Status of the integration' }),
                  uuid: z.uuid().meta({ description: 'UUID of the custom integration' }),
                  verifyInstall: z
                    .boolean()
                    .meta({
                      description: 'Whether installations of the integration must be verified',
                    }),
                  webhookHeaders: z
                    .array(z.string())
                    .meta({
                      description:
                        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                    }),
                  isDisabled: z
                    .boolean()
                    .meta({ description: 'Whether the integration is disabled' })
                    .exactOptional(),
                  author: z
                    .string()
                    .nullable()
                    .meta({ description: 'Author of the integration' })
                    .exactOptional(),
                  overview: z
                    .string()
                    .nullable()
                    .meta({ description: 'Description of the integration' })
                    .exactOptional(),
                  popularity: z
                    .int()
                    .nullable()
                    .meta({ description: 'Popularity score of the integration' })
                    .exactOptional(),
                  redirectUrl: z
                    .string()
                    .nullable()
                    .meta({ description: 'URL to redirect to after installation' })
                    .exactOptional(),
                  webhookUrl: z
                    .string()
                    .nullable()
                    .meta({ description: 'Webhook destination URL' })
                    .exactOptional(),
                  clientSecret: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                    })
                    .exactOptional(),
                  datePublished: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'When the integration was published (ISO 8601). Only set for published integrations',
                    })
                    .exactOptional(),
                  clientId: z
                    .string()
                    .meta({
                      description:
                        'OAuth client ID. Only included for members of the owner organization',
                    })
                    .exactOptional(),
                  owner: z
                    .object({
                      id: z
                        .int()
                        .meta({ description: 'ID of the organization that owns the integration' }),
                      slug: z
                        .string()
                        .meta({
                          description: 'Slug of the organization that owns the integration',
                        }),
                    })
                    .meta({
                      description:
                        'Organization that owns the integration. Only included for members of the owner organization',
                    })
                    .exactOptional(),
                }),
              ),
              examples: {
                UpdateACustomIntegration: {
                  value: {
                    allowedOrigins: [],
                    author: 'ACME Corp',
                    avatars: [
                      {
                        avatarType: 'avatar',
                        avatarUuid: '6c25b771-a576-4c18-a1c3-ab059c1d42ba',
                        avatarUrl: 'https://example.com/avatar.png',
                        color: false,
                        photoType: 'icon',
                      },
                    ],
                    events: ['issue'],
                    webhookEvents: [
                      'issue.assigned',
                      'issue.created',
                      'issue.ignored',
                      'issue.resolved',
                      'issue.unresolved',
                    ],
                    isAlertable: false,
                    isDisabled: false,
                    metadata: '',
                    name: 'ACME Corp Integration',
                    overview: null,
                    popularity: 27,
                    redirectUrl: null,
                    featureData: [],
                    schema: '',
                    scopes: ['event:read', 'org:read'],
                    slug: 'acme-corp-integration',
                    status: 'unpublished',
                    uuid: '77cebea3-019e-484d-8673-6c3969698827',
                    verifyInstall: true,
                    webhookUrl: 'https://example.com/webhook',
                    webhookHeaders: ['X-Custom-Header: value'],
                    clientId: 'ed06141686bb60102d878c607eff449fa9907fa7a8cb70f0d337a8fb0b6566c3',
                    clientSecret: '**********',
                    owner: { id: 42, slug: 'acme-corp' },
                  },
                  summary: 'Update a custom integration',
                },
              },
            },
          },
          description: '',
        },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', z.object({ sentry_app_id_or_slug: z.string() })),
    validator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the custom integration.' }),
        scopes: z
          .array(z.string())
          .nullable()
          .meta({ description: "The custom integration's permission scopes for API access." }),
        author: z
          .string()
          .nullable()
          .meta({ description: "The custom integration's author." })
          .exactOptional(),
        events: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Webhook events the custom integration is subscribed to.' })
          .exactOptional(),
        features: z
          .array(
            z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
                z.literal(8),
                z.literal(9),
                z.literal(11),
                z.literal(12),
                z.literal(''),
                z.literal(null),
              ])
              .meta({
                description:
                  '* `0` - integrations-api\n* `1` - integrations-issue-link\n* `2` - integrations-stacktrace-link\n* `3` - integrations-event-hooks\n* `4` - integrations-project-management\n* `5` - integrations-incident-management\n* `6` - integrations-feature-flag\n* `7` - integrations-alert-rule\n* `8` - integrations-release-management\n* `9` - integrations-visualization\n* `11` - integrations-chat\n* `12` - integrations-session-replay',
              }),
          )
          .nullable()
          .meta({ description: 'The list of features that the custom integration supports.' })
          .exactOptional(),
        schema: z
          .record(z.string(), z.any())
          .nullable()
          .meta({
            description:
              "The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
          })
          .exactOptional(),
        webhookUrl: z
          .url()
          .max(512)
          .nullable()
          .meta({ description: 'The webhook destination URL.' })
          .exactOptional(),
        redirectUrl: z
          .url()
          .max(200)
          .nullable()
          .meta({ description: 'The post-installation redirect URL.' })
          .exactOptional(),
        isInternal: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether or not the integration is internal only. False means the integration is public.',
          })
          .exactOptional(),
        isAlertable: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Marks whether or not the custom integration can be used in an alert rule.',
          })
          .exactOptional(),
        overview: z
          .string()
          .nullable()
          .meta({ description: "The custom integration's description." })
          .exactOptional(),
        verifyInstall: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether or not an installation of the custom integration should be verified.',
          })
          .exactOptional(),
        allowedOrigins: z
          .array(z.string().max(255))
          .meta({ description: 'The list of allowed origins for CORS.' })
          .exactOptional(),
        webhookHeaders: z
          .array(z.string().max(1024))
          .meta({
            description:
              "Custom headers sent with every webhook request. Each entry is a single 'Header-Name: value' pair.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentry-apps/:sentry_app_id_or_slug/',
    describeRoute({
      operationId: 'deleteSentryApp',
      description: 'Delete a custom integration.',
      summary: 'Delete a custom integration.',
      tags: ['Integration'],
      security: [{ auth_token: ['org:admin'] }],
      responses: { '204': { description: 'No Content' }, '403': { description: 'Forbidden' } },
    }),
    validator('param', z.object({ sentry_app_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
