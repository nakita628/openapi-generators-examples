import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  allowedOrigins: type('string[]').describe('Allowed origins for CORS'),
                  avatars: type(
                    type({
                      avatarType: type('string').describe('Avatar type: `default` or `upload`'),
                      avatarUuid: type('string').describe(
                        'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                      ),
                      avatarUrl: type('string.url').describe('Absolute URL of the avatar image'),
                      color: type('boolean').describe(
                        'Whether this is the color logo (`true`) or the simple icon (`false`)',
                      ),
                      photoType: type('string').describe(
                        'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                      ),
                    }),
                  )
                    .array()
                    .describe('Avatars of the custom integration'),
                  events: type('string[]').describe(
                    "Resources the integration's webhooks are subscribed to, such as issue",
                  ),
                  webhookEvents: type('string[]').describe(
                    'Webhook events the integration is subscribed to, such as issue.resolved',
                  ),
                  featureData: type('string[]').describe(
                    'Features the integration supports. Empty for internal integrations',
                  ),
                  isAlertable: type('boolean').describe(
                    'Whether the integration can be used in alert rules',
                  ),
                  metadata: type('string').describe('Metadata of the integration'),
                  name: type('string').describe('Name of the custom integration'),
                  schema: type('string').describe(
                    "UI components schema used to render the integration's UI elements",
                  ),
                  scopes: type('string[]').describe('Permission scopes for API access'),
                  slug: type('string').describe('Slug of the custom integration'),
                  status: type(
                    "'unpublished' | 'published' | 'internal' | 'publish_request_inprogress' | 'deletion_in_progress'",
                  ).describe('Status of the integration'),
                  uuid: type('string.uuid').describe('UUID of the custom integration'),
                  verifyInstall: type('boolean').describe(
                    'Whether installations of the integration must be verified',
                  ),
                  webhookHeaders: type('string[]').describe(
                    'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                  ),
                  'isDisabled?': type('boolean').describe('Whether the integration is disabled'),
                  'author?': type('string | null').describe('Author of the integration'),
                  'overview?': type('string | null').describe('Description of the integration'),
                  'popularity?': type('number.integer | null').describe(
                    'Popularity score of the integration',
                  ),
                  'redirectUrl?': type('string | null').describe(
                    'URL to redirect to after installation',
                  ),
                  'webhookUrl?': type('string | null').describe('Webhook destination URL'),
                  'clientSecret?': type('string | null').describe(
                    'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                  ),
                  'datePublished?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'When the integration was published (ISO 8601). Only set for published integrations',
                  ),
                  'clientId?': type('string').describe(
                    'OAuth client ID. Only included for members of the owner organization',
                  ),
                  'owner?': type({
                    id: type('number.integer').describe(
                      'ID of the organization that owns the integration',
                    ),
                    slug: type('string').describe(
                      'Slug of the organization that owns the integration',
                    ),
                  }).describe(
                    'Organization that owns the integration. Only included for members of the owner organization',
                  ),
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
    validator('param', type({ sentry_app_id_or_slug: 'string' })),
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
                type({
                  allowedOrigins: type('string[]').describe('Allowed origins for CORS'),
                  avatars: type(
                    type({
                      avatarType: type('string').describe('Avatar type: `default` or `upload`'),
                      avatarUuid: type('string').describe(
                        'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                      ),
                      avatarUrl: type('string.url').describe('Absolute URL of the avatar image'),
                      color: type('boolean').describe(
                        'Whether this is the color logo (`true`) or the simple icon (`false`)',
                      ),
                      photoType: type('string').describe(
                        'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                      ),
                    }),
                  )
                    .array()
                    .describe('Avatars of the custom integration'),
                  events: type('string[]').describe(
                    "Resources the integration's webhooks are subscribed to, such as issue",
                  ),
                  webhookEvents: type('string[]').describe(
                    'Webhook events the integration is subscribed to, such as issue.resolved',
                  ),
                  featureData: type('string[]').describe(
                    'Features the integration supports. Empty for internal integrations',
                  ),
                  isAlertable: type('boolean').describe(
                    'Whether the integration can be used in alert rules',
                  ),
                  metadata: type('string').describe('Metadata of the integration'),
                  name: type('string').describe('Name of the custom integration'),
                  schema: type('string').describe(
                    "UI components schema used to render the integration's UI elements",
                  ),
                  scopes: type('string[]').describe('Permission scopes for API access'),
                  slug: type('string').describe('Slug of the custom integration'),
                  status: type(
                    "'unpublished' | 'published' | 'internal' | 'publish_request_inprogress' | 'deletion_in_progress'",
                  ).describe('Status of the integration'),
                  uuid: type('string.uuid').describe('UUID of the custom integration'),
                  verifyInstall: type('boolean').describe(
                    'Whether installations of the integration must be verified',
                  ),
                  webhookHeaders: type('string[]').describe(
                    'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                  ),
                  'isDisabled?': type('boolean').describe('Whether the integration is disabled'),
                  'author?': type('string | null').describe('Author of the integration'),
                  'overview?': type('string | null').describe('Description of the integration'),
                  'popularity?': type('number.integer | null').describe(
                    'Popularity score of the integration',
                  ),
                  'redirectUrl?': type('string | null').describe(
                    'URL to redirect to after installation',
                  ),
                  'webhookUrl?': type('string | null').describe('Webhook destination URL'),
                  'clientSecret?': type('string | null').describe(
                    'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                  ),
                  'datePublished?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'When the integration was published (ISO 8601). Only set for published integrations',
                  ),
                  'clientId?': type('string').describe(
                    'OAuth client ID. Only included for members of the owner organization',
                  ),
                  'owner?': type({
                    id: type('number.integer').describe(
                      'ID of the organization that owns the integration',
                    ),
                    slug: type('string').describe(
                      'Slug of the organization that owns the integration',
                    ),
                  }).describe(
                    'Organization that owns the integration. Only included for members of the owner organization',
                  ),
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
    validator('param', type({ sentry_app_id_or_slug: 'string' })),
    validator(
      'json',
      type({
        name: type('string').describe('The name of the custom integration.'),
        scopes: type('string[] | null').describe(
          "The custom integration's permission scopes for API access.",
        ),
        'author?': type('string | null').describe("The custom integration's author."),
        'events?': type('string[] | null').describe(
          'Webhook events the custom integration is subscribed to.',
        ),
        'features?': type(
          type(
            type
              .enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, '', null)
              .describe(
                '* `0` - integrations-api\n* `1` - integrations-issue-link\n* `2` - integrations-stacktrace-link\n* `3` - integrations-event-hooks\n* `4` - integrations-project-management\n* `5` - integrations-incident-management\n* `6` - integrations-feature-flag\n* `7` - integrations-alert-rule\n* `8` - integrations-release-management\n* `9` - integrations-visualization\n* `11` - integrations-chat\n* `12` - integrations-session-replay',
              ),
          ).array(),
        )
          .or('null')
          .describe('The list of features that the custom integration supports.'),
        'schema?': type(type({ '[string]': 'unknown' }))
          .or('null')
          .describe(
            "The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
          ),
        'webhookUrl?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
          ),
        )
          .or('null')
          .describe('The webhook destination URL.'),
        'redirectUrl?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        )
          .or('null')
          .describe('The post-installation redirect URL.'),
        'isInternal?': type('boolean').describe(
          'Whether or not the integration is internal only. False means the integration is public.',
        ),
        'isAlertable?': type('boolean').describe(
          'Marks whether or not the custom integration can be used in an alert rule.',
        ),
        'overview?': type('string | null').describe("The custom integration's description."),
        'verifyInstall?': type('boolean').describe(
          'Whether or not an installation of the custom integration should be verified.',
        ),
        'allowedOrigins?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .array()
          .describe('The list of allowed origins for CORS.'),
        'webhookHeaders?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
          ),
        )
          .array()
          .describe(
            "Custom headers sent with every webhook request. Each entry is a single 'Header-Name: value' pair.",
          ),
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
    validator('param', type({ sentry_app_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
