import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
                toStandardSchemaV1(
                  Type.Object({
                    allowedOrigins: Type.Array(Type.String(), {
                      description: 'Allowed origins for CORS',
                    }),
                    avatars: Type.Array(
                      Type.Object({
                        avatarType: Type.String({
                          description: 'Avatar type: `default` or `upload`',
                        }),
                        avatarUuid: Type.String({
                          description:
                            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                        }),
                        avatarUrl: Type.String({
                          format: 'uri',
                          description: 'Absolute URL of the avatar image',
                        }),
                        color: Type.Boolean({
                          description:
                            'Whether this is the color logo (`true`) or the simple icon (`false`)',
                        }),
                        photoType: Type.String({
                          description:
                            'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                        }),
                      }),
                      { description: 'Avatars of the custom integration' },
                    ),
                    events: Type.Array(Type.String(), {
                      description:
                        "Resources the integration's webhooks are subscribed to, such as issue",
                    }),
                    webhookEvents: Type.Array(Type.String(), {
                      description:
                        'Webhook events the integration is subscribed to, such as issue.resolved',
                    }),
                    featureData: Type.Array(Type.String(), {
                      description:
                        'Features the integration supports. Empty for internal integrations',
                    }),
                    isAlertable: Type.Boolean({
                      description: 'Whether the integration can be used in alert rules',
                    }),
                    metadata: Type.String({ description: 'Metadata of the integration' }),
                    name: Type.String({ description: 'Name of the custom integration' }),
                    schema: Type.String({
                      description:
                        "UI components schema used to render the integration's UI elements",
                    }),
                    scopes: Type.Array(Type.String(), {
                      description: 'Permission scopes for API access',
                    }),
                    slug: Type.String({ description: 'Slug of the custom integration' }),
                    status: Type.Union(
                      [
                        Type.Literal('unpublished'),
                        Type.Literal('published'),
                        Type.Literal('internal'),
                        Type.Literal('publish_request_inprogress'),
                        Type.Literal('deletion_in_progress'),
                      ],
                      { description: 'Status of the integration' },
                    ),
                    uuid: Type.String({
                      format: 'uuid',
                      description: 'UUID of the custom integration',
                    }),
                    verifyInstall: Type.Boolean({
                      description: 'Whether installations of the integration must be verified',
                    }),
                    webhookHeaders: Type.Array(Type.String(), {
                      description:
                        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                    }),
                    isDisabled: Type.Optional(
                      Type.Boolean({ description: 'Whether the integration is disabled' }),
                    ),
                    author: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Author of the integration' }),
                        Type.Null(),
                      ]),
                    ),
                    overview: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Description of the integration' }),
                        Type.Null(),
                      ]),
                    ),
                    popularity: Type.Optional(
                      Type.Union([
                        Type.Integer({ description: 'Popularity score of the integration' }),
                        Type.Null(),
                      ]),
                    ),
                    redirectUrl: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'URL to redirect to after installation' }),
                        Type.Null(),
                      ]),
                    ),
                    webhookUrl: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Webhook destination URL' }),
                        Type.Null(),
                      ]),
                    ),
                    clientSecret: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    datePublished: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'When the integration was published (ISO 8601). Only set for published integrations',
                      }),
                    ),
                    clientId: Type.Optional(
                      Type.String({
                        description:
                          'OAuth client ID. Only included for members of the owner organization',
                      }),
                    ),
                    owner: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Integer({
                            description: 'ID of the organization that owns the integration',
                          }),
                          slug: Type.String({
                            description: 'Slug of the organization that owns the integration',
                          }),
                        },
                        {
                          description:
                            'Organization that owns the integration. Only included for members of the owner organization',
                        },
                      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ sentry_app_id_or_slug: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    allowedOrigins: Type.Array(Type.String(), {
                      description: 'Allowed origins for CORS',
                    }),
                    avatars: Type.Array(
                      Type.Object({
                        avatarType: Type.String({
                          description: 'Avatar type: `default` or `upload`',
                        }),
                        avatarUuid: Type.String({
                          description:
                            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
                        }),
                        avatarUrl: Type.String({
                          format: 'uri',
                          description: 'Absolute URL of the avatar image',
                        }),
                        color: Type.Boolean({
                          description:
                            'Whether this is the color logo (`true`) or the simple icon (`false`)',
                        }),
                        photoType: Type.String({
                          description:
                            'Kind of image: `logo` for the color logo or `icon` for the simple icon',
                        }),
                      }),
                      { description: 'Avatars of the custom integration' },
                    ),
                    events: Type.Array(Type.String(), {
                      description:
                        "Resources the integration's webhooks are subscribed to, such as issue",
                    }),
                    webhookEvents: Type.Array(Type.String(), {
                      description:
                        'Webhook events the integration is subscribed to, such as issue.resolved',
                    }),
                    featureData: Type.Array(Type.String(), {
                      description:
                        'Features the integration supports. Empty for internal integrations',
                    }),
                    isAlertable: Type.Boolean({
                      description: 'Whether the integration can be used in alert rules',
                    }),
                    metadata: Type.String({ description: 'Metadata of the integration' }),
                    name: Type.String({ description: 'Name of the custom integration' }),
                    schema: Type.String({
                      description:
                        "UI components schema used to render the integration's UI elements",
                    }),
                    scopes: Type.Array(Type.String(), {
                      description: 'Permission scopes for API access',
                    }),
                    slug: Type.String({ description: 'Slug of the custom integration' }),
                    status: Type.Union(
                      [
                        Type.Literal('unpublished'),
                        Type.Literal('published'),
                        Type.Literal('internal'),
                        Type.Literal('publish_request_inprogress'),
                        Type.Literal('deletion_in_progress'),
                      ],
                      { description: 'Status of the integration' },
                    ),
                    uuid: Type.String({
                      format: 'uuid',
                      description: 'UUID of the custom integration',
                    }),
                    verifyInstall: Type.Boolean({
                      description: 'Whether installations of the integration must be verified',
                    }),
                    webhookHeaders: Type.Array(Type.String(), {
                      description:
                        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
                    }),
                    isDisabled: Type.Optional(
                      Type.Boolean({ description: 'Whether the integration is disabled' }),
                    ),
                    author: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Author of the integration' }),
                        Type.Null(),
                      ]),
                    ),
                    overview: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Description of the integration' }),
                        Type.Null(),
                      ]),
                    ),
                    popularity: Type.Optional(
                      Type.Union([
                        Type.Integer({ description: 'Popularity score of the integration' }),
                        Type.Null(),
                      ]),
                    ),
                    redirectUrl: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'URL to redirect to after installation' }),
                        Type.Null(),
                      ]),
                    ),
                    webhookUrl: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Webhook destination URL' }),
                        Type.Null(),
                      ]),
                    ),
                    clientSecret: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    datePublished: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'When the integration was published (ISO 8601). Only set for published integrations',
                      }),
                    ),
                    clientId: Type.Optional(
                      Type.String({
                        description:
                          'OAuth client ID. Only included for members of the owner organization',
                      }),
                    ),
                    owner: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Integer({
                            description: 'ID of the organization that owns the integration',
                          }),
                          slug: Type.String({
                            description: 'Slug of the organization that owns the integration',
                          }),
                        },
                        {
                          description:
                            'Organization that owns the integration. Only included for members of the owner organization',
                        },
                      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ sentry_app_id_or_slug: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ description: 'The name of the custom integration.' }),
          scopes: Type.Union([
            Type.Array(Type.String(), {
              description: "The custom integration's permission scopes for API access.",
            }),
            Type.Null(),
          ]),
          author: Type.Optional(
            Type.Union([
              Type.String({ description: "The custom integration's author." }),
              Type.Null(),
            ]),
          ),
          events: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), {
                description: 'Webhook events the custom integration is subscribed to.',
              }),
              Type.Null(),
            ]),
          ),
          features: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Union(
                  [
                    Type.Literal(0),
                    Type.Literal(1),
                    Type.Literal(2),
                    Type.Literal(3),
                    Type.Literal(4),
                    Type.Literal(5),
                    Type.Literal(6),
                    Type.Literal(7),
                    Type.Literal(8),
                    Type.Literal(9),
                    Type.Literal(11),
                    Type.Literal(12),
                    Type.Literal(''),
                    Type.Null(),
                  ],
                  {
                    description:
                      '* `0` - integrations-api\n* `1` - integrations-issue-link\n* `2` - integrations-stacktrace-link\n* `3` - integrations-event-hooks\n* `4` - integrations-project-management\n* `5` - integrations-incident-management\n* `6` - integrations-feature-flag\n* `7` - integrations-alert-rule\n* `8` - integrations-release-management\n* `9` - integrations-visualization\n* `11` - integrations-chat\n* `12` - integrations-session-replay',
                  },
                ),
                { description: 'The list of features that the custom integration supports.' },
              ),
              Type.Null(),
            ]),
          ),
          schema: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.Any(), {
                description:
                  "The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
              }),
              Type.Null(),
            ]),
          ),
          webhookUrl: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uri',
                maxLength: 512,
                description: 'The webhook destination URL.',
              }),
              Type.Null(),
            ]),
          ),
          redirectUrl: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uri',
                maxLength: 200,
                description: 'The post-installation redirect URL.',
              }),
              Type.Null(),
            ]),
          ),
          isInternal: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not the integration is internal only. False means the integration is public.',
              default: false,
            }),
          ),
          isAlertable: Type.Optional(
            Type.Boolean({
              description:
                'Marks whether or not the custom integration can be used in an alert rule.',
              default: false,
            }),
          ),
          overview: Type.Optional(
            Type.Union([
              Type.String({ description: "The custom integration's description." }),
              Type.Null(),
            ]),
          ),
          verifyInstall: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not an installation of the custom integration should be verified.',
              default: true,
            }),
          ),
          allowedOrigins: Type.Optional(
            Type.Array(Type.String({ maxLength: 255 }), {
              description: 'The list of allowed origins for CORS.',
            }),
          ),
          webhookHeaders: Type.Optional(
            Type.Array(Type.String({ maxLength: 1024 }), {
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
    validator('param', toStandardSchemaV1(Type.Object({ sentry_app_id_or_slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
