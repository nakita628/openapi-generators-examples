import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sentryAppsHandler = new Hono()
  .get(
    '/sentry-apps/:sentry_app_id_or_slug/',
    sValidator('param', v.object({ sentry_app_id_or_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentry-apps/:sentry_app_id_or_slug/',
    sValidator('param', v.object({ sentry_app_id_or_slug: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ sentry_app_id_or_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
