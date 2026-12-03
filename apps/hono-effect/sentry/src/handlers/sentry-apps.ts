import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const sentryAppsHandler = new Hono()
  .get(
    '/sentry-apps/:sentry_app_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sentry_app_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentry-apps/:sentry_app_id_or_slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sentry_app_id_or_slug: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sentry_app_id_or_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
