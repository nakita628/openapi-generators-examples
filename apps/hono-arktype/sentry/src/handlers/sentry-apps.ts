import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sentryAppsHandler = new Hono()
  .get(
    '/sentry-apps/:sentry_app_id_or_slug/',
    sValidator('param', type({ sentry_app_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sentry-apps/:sentry_app_id_or_slug/',
    sValidator('param', type({ sentry_app_id_or_slug: 'string' })),
    sValidator(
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
    sValidator('param', type({ sentry_app_id_or_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
