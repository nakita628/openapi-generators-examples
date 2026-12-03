import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sentryAppsHandler = new Hono()
  .get(
    '/sentry-apps/:sentry_app_id_or_slug/',
    sValidator('param', z.object({ sentry_app_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentry-apps/:sentry_app_id_or_slug/',
    sValidator('param', z.object({ sentry_app_id_or_slug: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ sentry_app_id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
