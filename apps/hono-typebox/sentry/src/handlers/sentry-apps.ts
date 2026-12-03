import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sentryAppsHandler = new Hono()
  .get(
    '/sentry-apps/:sentry_app_id_or_slug/',
    tbValidator('param', Type.Object({ sentry_app_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentry-apps/:sentry_app_id_or_slug/',
    tbValidator('param', Type.Object({ sentry_app_id_or_slug: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sentry-apps/:sentry_app_id_or_slug/',
    tbValidator('param', Type.Object({ sentry_app_id_or_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
