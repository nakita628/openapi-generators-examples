import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  allowedOrigins: v.pipe(
                    v.array(v.string()),
                    v.description('Allowed origins for CORS'),
                  ),
                  avatars: v.pipe(
                    v.array(
                      v.object({
                        avatarType: v.pipe(
                          v.string(),
                          v.description('Avatar type: `default` or `upload`'),
                        ),
                        avatarUuid: v.pipe(
                          v.string(),
                          v.description(
                            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                          ),
                        ),
                        avatarUrl: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('Absolute URL of the avatar image'),
                        ),
                        color: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether this is the color logo (`true`) or the simple icon (`false`)',
                          ),
                        ),
                        photoType: v.pipe(
                          v.string(),
                          v.description(
                            'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                          ),
                        ),
                      }),
                    ),
                    v.description('Avatars of the custom integration'),
                  ),
                  events: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "Resources the integration's webhooks are subscribed to, such as issue",
                    ),
                  ),
                  webhookEvents: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Webhook events the integration is subscribed to, such as issue.resolved',
                    ),
                  ),
                  featureData: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Features the integration supports. Empty for internal integrations',
                    ),
                  ),
                  isAlertable: v.pipe(
                    v.boolean(),
                    v.description('Whether the integration can be used in alert rules'),
                  ),
                  metadata: v.pipe(v.string(), v.description('Metadata of the integration')),
                  name: v.pipe(v.string(), v.description('Name of the custom integration')),
                  schema: v.pipe(
                    v.string(),
                    v.description(
                      "UI components schema used to render the integration's UI elements",
                    ),
                  ),
                  scopes: v.pipe(
                    v.array(v.string()),
                    v.description('Permission scopes for API access'),
                  ),
                  slug: v.pipe(v.string(), v.description('Slug of the custom integration')),
                  status: v.pipe(
                    v.picklist([
                      'unpublished',
                      'published',
                      'internal',
                      'publish_request_inprogress',
                      'deletion_in_progress',
                    ]),
                    v.description('Status of the integration'),
                  ),
                  uuid: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('UUID of the custom integration'),
                  ),
                  verifyInstall: v.pipe(
                    v.boolean(),
                    v.description('Whether installations of the integration must be verified'),
                  ),
                  webhookHeaders: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                    ),
                  ),
                  isDisabled: v.optional(
                    v.pipe(v.boolean(), v.description('Whether the integration is disabled')),
                  ),
                  author: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Author of the integration')),
                  ),
                  overview: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Description of the integration')),
                  ),
                  popularity: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Popularity score of the integration'),
                    ),
                  ),
                  redirectUrl: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('URL to redirect to after installation'),
                    ),
                  ),
                  webhookUrl: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Webhook destination URL')),
                  ),
                  clientSecret: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                      ),
                    ),
                  ),
                  datePublished: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'When the integration was published (ISO 8601). Only set for published integrations',
                      ),
                    ),
                  ),
                  clientId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'OAuth client ID. Only included for members of the owner organization',
                      ),
                    ),
                  ),
                  owner: v.optional(
                    v.pipe(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ID of the organization that owns the integration'),
                        ),
                        slug: v.pipe(
                          v.string(),
                          v.description('Slug of the organization that owns the integration'),
                        ),
                      }),
                      v.description(
                        'Organization that owns the integration. Only included for members of the owner organization',
                      ),
                    ),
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
    validator('param', v.object({ sentry_app_id_or_slug: v.string() })),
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
                v.object({
                  allowedOrigins: v.pipe(
                    v.array(v.string()),
                    v.description('Allowed origins for CORS'),
                  ),
                  avatars: v.pipe(
                    v.array(
                      v.object({
                        avatarType: v.pipe(
                          v.string(),
                          v.description('Avatar type: `default` or `upload`'),
                        ),
                        avatarUuid: v.pipe(
                          v.string(),
                          v.description(
                            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                          ),
                        ),
                        avatarUrl: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('Absolute URL of the avatar image'),
                        ),
                        color: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether this is the color logo (`true`) or the simple icon (`false`)',
                          ),
                        ),
                        photoType: v.pipe(
                          v.string(),
                          v.description(
                            'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                          ),
                        ),
                      }),
                    ),
                    v.description('Avatars of the custom integration'),
                  ),
                  events: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "Resources the integration's webhooks are subscribed to, such as issue",
                    ),
                  ),
                  webhookEvents: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Webhook events the integration is subscribed to, such as issue.resolved',
                    ),
                  ),
                  featureData: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Features the integration supports. Empty for internal integrations',
                    ),
                  ),
                  isAlertable: v.pipe(
                    v.boolean(),
                    v.description('Whether the integration can be used in alert rules'),
                  ),
                  metadata: v.pipe(v.string(), v.description('Metadata of the integration')),
                  name: v.pipe(v.string(), v.description('Name of the custom integration')),
                  schema: v.pipe(
                    v.string(),
                    v.description(
                      "UI components schema used to render the integration's UI elements",
                    ),
                  ),
                  scopes: v.pipe(
                    v.array(v.string()),
                    v.description('Permission scopes for API access'),
                  ),
                  slug: v.pipe(v.string(), v.description('Slug of the custom integration')),
                  status: v.pipe(
                    v.picklist([
                      'unpublished',
                      'published',
                      'internal',
                      'publish_request_inprogress',
                      'deletion_in_progress',
                    ]),
                    v.description('Status of the integration'),
                  ),
                  uuid: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('UUID of the custom integration'),
                  ),
                  verifyInstall: v.pipe(
                    v.boolean(),
                    v.description('Whether installations of the integration must be verified'),
                  ),
                  webhookHeaders: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                    ),
                  ),
                  isDisabled: v.optional(
                    v.pipe(v.boolean(), v.description('Whether the integration is disabled')),
                  ),
                  author: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Author of the integration')),
                  ),
                  overview: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Description of the integration')),
                  ),
                  popularity: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Popularity score of the integration'),
                    ),
                  ),
                  redirectUrl: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('URL to redirect to after installation'),
                    ),
                  ),
                  webhookUrl: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('Webhook destination URL')),
                  ),
                  clientSecret: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                      ),
                    ),
                  ),
                  datePublished: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'When the integration was published (ISO 8601). Only set for published integrations',
                      ),
                    ),
                  ),
                  clientId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'OAuth client ID. Only included for members of the owner organization',
                      ),
                    ),
                  ),
                  owner: v.optional(
                    v.pipe(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ID of the organization that owns the integration'),
                        ),
                        slug: v.pipe(
                          v.string(),
                          v.description('Slug of the organization that owns the integration'),
                        ),
                      }),
                      v.description(
                        'Organization that owns the integration. Only included for members of the owner organization',
                      ),
                    ),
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
    validator('param', v.object({ sentry_app_id_or_slug: v.string() })),
    validator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the custom integration.')),
        scopes: v.pipe(
          v.nullable(v.array(v.string())),
          v.description("The custom integration's permission scopes for API access."),
        ),
        author: v.optional(
          v.pipe(v.nullable(v.string()), v.description("The custom integration's author.")),
        ),
        events: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Webhook events the custom integration is subscribed to.'),
          ),
        ),
        features: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(
                  v.union([
                    v.literal(0),
                    v.literal(1),
                    v.literal(2),
                    v.literal(3),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                    v.literal(8),
                    v.literal(9),
                    v.literal(11),
                    v.literal(12),
                    v.literal(''),
                    v.null(),
                  ]),
                  v.description(
                    '* `0` - integrations-api\n* `1` - integrations-issue-link\n* `2` - integrations-stacktrace-link\n* `3` - integrations-event-hooks\n* `4` - integrations-project-management\n* `5` - integrations-incident-management\n* `6` - integrations-feature-flag\n* `7` - integrations-alert-rule\n* `8` - integrations-release-management\n* `9` - integrations-visualization\n* `11` - integrations-chat\n* `12` - integrations-session-replay',
                  ),
                ),
              ),
            ),
            v.description('The list of features that the custom integration supports.'),
          ),
        ),
        schema: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.any())),
            v.description(
              "The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
            ),
          ),
        ),
        webhookUrl: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(512))),
            v.description('The webhook destination URL.'),
          ),
        ),
        redirectUrl: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
            v.description('The post-installation redirect URL.'),
          ),
        ),
        isInternal: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether or not the integration is internal only. False means the integration is public.',
          ),
        ),
        isAlertable: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Marks whether or not the custom integration can be used in an alert rule.',
          ),
        ),
        overview: v.optional(
          v.pipe(v.nullable(v.string()), v.description("The custom integration's description.")),
        ),
        verifyInstall: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether or not an installation of the custom integration should be verified.',
          ),
        ),
        allowedOrigins: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('The list of allowed origins for CORS.'),
          ),
        ),
        webhookHeaders: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              "Custom headers sent with every webhook request. Each entry is a single 'Header-Name: value' pair.",
            ),
          ),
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
    validator('param', v.object({ sentry_app_id_or_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
