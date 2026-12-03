import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    allowedOrigins: Schema.Array(Schema.String).annotate({
                      description: 'Allowed origins for CORS',
                    }),
                    avatars: Schema.Array(
                      Schema.Struct({
                        avatarType: Schema.String.annotate({
                          description: 'Avatar type: `default` or `upload`',
                        }),
                        avatarUuid: Schema.String.annotate({
                          description:
                            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                        }),
                        avatarUrl: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'Absolute URL of the avatar image' }),
                        color: Schema.Boolean.annotate({
                          description:
                            'Whether this is the color logo (`true`) or the simple icon (`false`)',
                        }),
                        photoType: Schema.String.annotate({
                          description:
                            'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                        }),
                      }),
                    ).annotate({ description: 'Avatars of the custom integration' }),
                    events: Schema.Array(Schema.String).annotate({
                      description:
                        "Resources the integration's webhooks are subscribed to, such as issue",
                    }),
                    webhookEvents: Schema.Array(Schema.String).annotate({
                      description:
                        'Webhook events the integration is subscribed to, such as issue.resolved',
                    }),
                    featureData: Schema.Array(Schema.String).annotate({
                      description:
                        'Features the integration supports. Empty for internal integrations',
                    }),
                    isAlertable: Schema.Boolean.annotate({
                      description: 'Whether the integration can be used in alert rules',
                    }),
                    metadata: Schema.String.annotate({
                      description: 'Metadata of the integration',
                    }),
                    name: Schema.String.annotate({ description: 'Name of the custom integration' }),
                    schema: Schema.String.annotate({
                      description:
                        "UI components schema used to render the integration's UI elements",
                    }),
                    scopes: Schema.Array(Schema.String).annotate({
                      description: 'Permission scopes for API access',
                    }),
                    slug: Schema.String.annotate({ description: 'Slug of the custom integration' }),
                    status: Schema.Literals([
                      'unpublished',
                      'published',
                      'internal',
                      'publish_request_inprogress',
                      'deletion_in_progress',
                    ]).annotate({ description: 'Status of the integration' }),
                    uuid: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'UUID of the custom integration',
                    }),
                    verifyInstall: Schema.Boolean.annotate({
                      description: 'Whether installations of the integration must be verified',
                    }),
                    webhookHeaders: Schema.Array(Schema.String).annotate({
                      description:
                        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                    }),
                    isDisabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the integration is disabled',
                      }),
                    ),
                    author: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Author of the integration',
                      }),
                    ),
                    overview: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Description of the integration',
                      }),
                    ),
                    popularity: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'Popularity score of the integration',
                      }),
                    ),
                    redirectUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'URL to redirect to after installation',
                      }),
                    ),
                    webhookUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Webhook destination URL',
                      }),
                    ),
                    clientSecret: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                      }),
                    ),
                    datePublished: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'When the integration was published (ISO 8601). Only set for published integrations',
                      }),
                    ),
                    clientId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'OAuth client ID. Only included for members of the owner organization',
                      }),
                    ),
                    owner: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'ID of the organization that owns the integration',
                        }),
                        slug: Schema.String.annotate({
                          description: 'Slug of the organization that owns the integration',
                        }),
                      }).annotate({
                        description:
                          'Organization that owns the integration. Only included for members of the owner organization',
                      }),
                    ),
                  }),
                ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sentry_app_id_or_slug: Schema.String })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    allowedOrigins: Schema.Array(Schema.String).annotate({
                      description: 'Allowed origins for CORS',
                    }),
                    avatars: Schema.Array(
                      Schema.Struct({
                        avatarType: Schema.String.annotate({
                          description: 'Avatar type: `default` or `upload`',
                        }),
                        avatarUuid: Schema.String.annotate({
                          description:
                            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                        }),
                        avatarUrl: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'Absolute URL of the avatar image' }),
                        color: Schema.Boolean.annotate({
                          description:
                            'Whether this is the color logo (`true`) or the simple icon (`false`)',
                        }),
                        photoType: Schema.String.annotate({
                          description:
                            'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                        }),
                      }),
                    ).annotate({ description: 'Avatars of the custom integration' }),
                    events: Schema.Array(Schema.String).annotate({
                      description:
                        "Resources the integration's webhooks are subscribed to, such as issue",
                    }),
                    webhookEvents: Schema.Array(Schema.String).annotate({
                      description:
                        'Webhook events the integration is subscribed to, such as issue.resolved',
                    }),
                    featureData: Schema.Array(Schema.String).annotate({
                      description:
                        'Features the integration supports. Empty for internal integrations',
                    }),
                    isAlertable: Schema.Boolean.annotate({
                      description: 'Whether the integration can be used in alert rules',
                    }),
                    metadata: Schema.String.annotate({
                      description: 'Metadata of the integration',
                    }),
                    name: Schema.String.annotate({ description: 'Name of the custom integration' }),
                    schema: Schema.String.annotate({
                      description:
                        "UI components schema used to render the integration's UI elements",
                    }),
                    scopes: Schema.Array(Schema.String).annotate({
                      description: 'Permission scopes for API access',
                    }),
                    slug: Schema.String.annotate({ description: 'Slug of the custom integration' }),
                    status: Schema.Literals([
                      'unpublished',
                      'published',
                      'internal',
                      'publish_request_inprogress',
                      'deletion_in_progress',
                    ]).annotate({ description: 'Status of the integration' }),
                    uuid: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'UUID of the custom integration',
                    }),
                    verifyInstall: Schema.Boolean.annotate({
                      description: 'Whether installations of the integration must be verified',
                    }),
                    webhookHeaders: Schema.Array(Schema.String).annotate({
                      description:
                        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                    }),
                    isDisabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the integration is disabled',
                      }),
                    ),
                    author: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Author of the integration',
                      }),
                    ),
                    overview: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Description of the integration',
                      }),
                    ),
                    popularity: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'Popularity score of the integration',
                      }),
                    ),
                    redirectUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'URL to redirect to after installation',
                      }),
                    ),
                    webhookUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Webhook destination URL',
                      }),
                    ),
                    clientSecret: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                      }),
                    ),
                    datePublished: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'When the integration was published (ISO 8601). Only set for published integrations',
                      }),
                    ),
                    clientId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'OAuth client ID. Only included for members of the owner organization',
                      }),
                    ),
                    owner: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'ID of the organization that owns the integration',
                        }),
                        slug: Schema.String.annotate({
                          description: 'Slug of the organization that owns the integration',
                        }),
                      }).annotate({
                        description:
                          'Organization that owns the integration. Only included for members of the owner organization',
                      }),
                    ),
                  }),
                ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sentry_app_id_or_slug: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the custom integration.' }),
          scopes: Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description: "The custom integration's permission scopes for API access.",
          }),
          author: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "The custom integration's author.",
            }),
          ),
          events: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Webhook events the custom integration is subscribed to.',
            }),
          ),
          features: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.NullOr(Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, ''])).annotate(
                  {
                    description:
                      '* `0` - integrations-api\n* `1` - integrations-issue-link\n* `2` - integrations-stacktrace-link\n* `3` - integrations-event-hooks\n* `4` - integrations-project-management\n* `5` - integrations-incident-management\n* `6` - integrations-feature-flag\n* `7` - integrations-alert-rule\n* `8` - integrations-release-management\n* `9` - integrations-visualization\n* `11` - integrations-chat\n* `12` - integrations-session-replay',
                  },
                ),
              ),
            ).annotate({
              description: 'The list of features that the custom integration supports.',
            }),
          ),
          schema: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
              description:
                "The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).annotate({ description: 'The webhook destination URL.' }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).annotate({ description: 'The post-installation redirect URL.' }),
          ),
          isInternal: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether or not the integration is internal only. False means the integration is public.',
          }),
          isAlertable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Marks whether or not the custom integration can be used in an alert rule.',
          }),
          overview: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "The custom integration's description.",
            }),
          ),
          verifyInstall: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether or not an installation of the custom integration should be verified.',
          }),
          allowedOrigins: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'The list of allowed origins for CORS.' }),
          ),
          webhookHeaders: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1024, {
                  expected: 'a string of at most 1024 characters',
                }),
              ),
            ).annotate({
              description:
                "Custom headers sent with every webhook request. Each entry is a single 'Header-Name: value' pair.",
            }),
          ),
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sentry_app_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
