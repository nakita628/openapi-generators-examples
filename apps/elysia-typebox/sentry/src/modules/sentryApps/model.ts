import { t, type UnwrapSchema } from 'elysia'

export const SentryAppsModel = {
  getSentryAppParams: t.Object({ sentry_app_id_or_slug: t.String() }),
  getSentryAppResponse200: t.Object({
    allowedOrigins: t.Array(t.String(), { description: 'Allowed origins for CORS' }),
    avatars: t.Array(
      t.Object({
        avatarType: t.String({ description: 'Avatar type: `default` or `upload`' }),
        avatarUuid: t.String({
          description:
            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
        }),
        avatarUrl: t.String({ format: 'uri', description: 'Absolute URL of the avatar image' }),
        color: t.Boolean({
          description: 'Whether this is the color logo (`true`) or the simple icon (`false`)',
        }),
        photoType: t.String({
          description: 'Kind of image: `logo` for the color logo or `icon` for the simple icon',
        }),
      }),
      { description: 'Avatars of the custom integration' },
    ),
    events: t.Array(t.String(), {
      description: "Resources the integration's webhooks are subscribed to, such as issue",
    }),
    webhookEvents: t.Array(t.String(), {
      description: 'Webhook events the integration is subscribed to, such as issue.resolved',
    }),
    featureData: t.Array(t.String(), {
      description: 'Features the integration supports. Empty for internal integrations',
    }),
    isAlertable: t.Boolean({ description: 'Whether the integration can be used in alert rules' }),
    metadata: t.String({ description: 'Metadata of the integration' }),
    name: t.String({ description: 'Name of the custom integration' }),
    schema: t.String({
      description: "UI components schema used to render the integration's UI elements",
    }),
    scopes: t.Array(t.String(), { description: 'Permission scopes for API access' }),
    slug: t.String({ description: 'Slug of the custom integration' }),
    status: t.UnionEnum(
      [
        'unpublished',
        'published',
        'internal',
        'publish_request_inprogress',
        'deletion_in_progress',
      ],
      { description: 'Status of the integration', default: undefined },
    ),
    uuid: t.String({ format: 'uuid', description: 'UUID of the custom integration' }),
    verifyInstall: t.Boolean({
      description: 'Whether installations of the integration must be verified',
    }),
    webhookHeaders: t.Array(t.String(), {
      description:
        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
    }),
    isDisabled: t.Optional(t.Boolean({ description: 'Whether the integration is disabled' })),
    author: t.Optional(t.Union([t.String({ description: 'Author of the integration' }), t.Null()])),
    overview: t.Optional(
      t.Union([t.String({ description: 'Description of the integration' }), t.Null()]),
    ),
    popularity: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Popularity score of the integration',
        }),
        t.Null(),
      ]),
    ),
    redirectUrl: t.Optional(
      t.Union([t.String({ description: 'URL to redirect to after installation' }), t.Null()]),
    ),
    webhookUrl: t.Optional(
      t.Union([t.String({ description: 'Webhook destination URL' }), t.Null()]),
    ),
    clientSecret: t.Optional(
      t.Union([
        t.String({
          description:
            'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
        }),
        t.Null(),
      ]),
    ),
    datePublished: t.Optional(
      t.Date({
        description:
          'When the integration was published (ISO 8601). Only set for published integrations',
      }),
    ),
    clientId: t.Optional(
      t.String({
        description: 'OAuth client ID. Only included for members of the owner organization',
      }),
    ),
    owner: t.Optional(
      t.Object(
        {
          id: t.Integer({
            maximum: 9007199254740991,
            description: 'ID of the organization that owns the integration',
          }),
          slug: t.String({ description: 'Slug of the organization that owns the integration' }),
        },
        {
          description:
            'Organization that owns the integration. Only included for members of the owner organization',
        },
      ),
    ),
  }),
  updateSentryAppParams: t.Object({ sentry_app_id_or_slug: t.String() }),
  updateSentryAppBody: t.Object({
    name: t.String({ description: 'The name of the custom integration.' }),
    scopes: t.Union([
      t.Array(t.String(), {
        description: "The custom integration's permission scopes for API access.",
      }),
      t.Null(),
    ]),
    author: t.Optional(
      t.Union([t.String({ description: "The custom integration's author." }), t.Null()]),
    ),
    events: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Webhook events the custom integration is subscribed to.',
        }),
        t.Null(),
      ]),
    ),
    features: t.Optional(
      t.Union([
        t.Array(
          t.Union(
            [
              t.Literal(0),
              t.Literal(1),
              t.Literal(2),
              t.Literal(3),
              t.Literal(4),
              t.Literal(5),
              t.Literal(6),
              t.Literal(7),
              t.Literal(8),
              t.Literal(9),
              t.Literal(11),
              t.Literal(12),
              t.Literal(''),
              t.Null(),
            ],
            {
              description:
                '* `0` - integrations-api\n* `1` - integrations-issue-link\n* `2` - integrations-stacktrace-link\n* `3` - integrations-event-hooks\n* `4` - integrations-project-management\n* `5` - integrations-incident-management\n* `6` - integrations-feature-flag\n* `7` - integrations-alert-rule\n* `8` - integrations-release-management\n* `9` - integrations-visualization\n* `11` - integrations-chat\n* `12` - integrations-session-replay',
            },
          ),
          { description: 'The list of features that the custom integration supports.' },
        ),
        t.Null(),
      ]),
    ),
    schema: t.Optional(
      t.Union([
        t.Record(t.String(), t.Unknown(), {
          description:
            "The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information.",
        }),
        t.Null(),
      ]),
    ),
    webhookUrl: t.Optional(
      t.Union([
        t.String({ format: 'uri', maxLength: 512, description: 'The webhook destination URL.' }),
        t.Null(),
      ]),
    ),
    redirectUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          maxLength: 200,
          description: 'The post-installation redirect URL.',
        }),
        t.Null(),
      ]),
    ),
    isInternal: t.Optional(
      t.Boolean({
        description:
          'Whether or not the integration is internal only. False means the integration is public.',
        default: false,
      }),
    ),
    isAlertable: t.Optional(
      t.Boolean({
        description: 'Marks whether or not the custom integration can be used in an alert rule.',
        default: false,
      }),
    ),
    overview: t.Optional(
      t.Union([t.String({ description: "The custom integration's description." }), t.Null()]),
    ),
    verifyInstall: t.Optional(
      t.Boolean({
        description: 'Whether or not an installation of the custom integration should be verified.',
        default: true,
      }),
    ),
    allowedOrigins: t.Optional(
      t.Array(t.String({ maxLength: 255 }), {
        description: 'The list of allowed origins for CORS.',
      }),
    ),
    webhookHeaders: t.Optional(
      t.Array(t.String({ maxLength: 1024 }), {
        description:
          "Custom headers sent with every webhook request. Each entry is a single 'Header-Name: value' pair.",
      }),
    ),
  }),
  updateSentryAppResponse200: t.Object({
    allowedOrigins: t.Array(t.String(), { description: 'Allowed origins for CORS' }),
    avatars: t.Array(
      t.Object({
        avatarType: t.String({ description: 'Avatar type: `default` or `upload`' }),
        avatarUuid: t.String({
          description:
            'Unique identifier of the uploaded avatar file, or an empty string if none is set',
        }),
        avatarUrl: t.String({ format: 'uri', description: 'Absolute URL of the avatar image' }),
        color: t.Boolean({
          description: 'Whether this is the color logo (`true`) or the simple icon (`false`)',
        }),
        photoType: t.String({
          description: 'Kind of image: `logo` for the color logo or `icon` for the simple icon',
        }),
      }),
      { description: 'Avatars of the custom integration' },
    ),
    events: t.Array(t.String(), {
      description: "Resources the integration's webhooks are subscribed to, such as issue",
    }),
    webhookEvents: t.Array(t.String(), {
      description: 'Webhook events the integration is subscribed to, such as issue.resolved',
    }),
    featureData: t.Array(t.String(), {
      description: 'Features the integration supports. Empty for internal integrations',
    }),
    isAlertable: t.Boolean({ description: 'Whether the integration can be used in alert rules' }),
    metadata: t.String({ description: 'Metadata of the integration' }),
    name: t.String({ description: 'Name of the custom integration' }),
    schema: t.String({
      description: "UI components schema used to render the integration's UI elements",
    }),
    scopes: t.Array(t.String(), { description: 'Permission scopes for API access' }),
    slug: t.String({ description: 'Slug of the custom integration' }),
    status: t.UnionEnum(
      [
        'unpublished',
        'published',
        'internal',
        'publish_request_inprogress',
        'deletion_in_progress',
      ],
      { description: 'Status of the integration', default: undefined },
    ),
    uuid: t.String({ format: 'uuid', description: 'UUID of the custom integration' }),
    verifyInstall: t.Boolean({
      description: 'Whether installations of the integration must be verified',
    }),
    webhookHeaders: t.Array(t.String(), {
      description:
        'Custom headers sent with every webhook request, as Header-Name: value pairs. Values are masked',
    }),
    isDisabled: t.Optional(t.Boolean({ description: 'Whether the integration is disabled' })),
    author: t.Optional(t.Union([t.String({ description: 'Author of the integration' }), t.Null()])),
    overview: t.Optional(
      t.Union([t.String({ description: 'Description of the integration' }), t.Null()]),
    ),
    popularity: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Popularity score of the integration',
        }),
        t.Null(),
      ]),
    ),
    redirectUrl: t.Optional(
      t.Union([t.String({ description: 'URL to redirect to after installation' }), t.Null()]),
    ),
    webhookUrl: t.Optional(
      t.Union([t.String({ description: 'Webhook destination URL' }), t.Null()]),
    ),
    clientSecret: t.Optional(
      t.Union([
        t.String({
          description:
            'OAuth client secret. Only shown to authorized users within 5 minutes of creation, and masked otherwise',
        }),
        t.Null(),
      ]),
    ),
    datePublished: t.Optional(
      t.Date({
        description:
          'When the integration was published (ISO 8601). Only set for published integrations',
      }),
    ),
    clientId: t.Optional(
      t.String({
        description: 'OAuth client ID. Only included for members of the owner organization',
      }),
    ),
    owner: t.Optional(
      t.Object(
        {
          id: t.Integer({
            maximum: 9007199254740991,
            description: 'ID of the organization that owns the integration',
          }),
          slug: t.String({ description: 'Slug of the organization that owns the integration' }),
        },
        {
          description:
            'Organization that owns the integration. Only included for members of the owner organization',
        },
      ),
    ),
  }),
  deleteSentryAppParams: t.Object({ sentry_app_id_or_slug: t.String() }),
} as const

export type SentryAppsModel = {
  [k in keyof typeof SentryAppsModel]: UnwrapSchema<(typeof SentryAppsModel)[k]>
}
