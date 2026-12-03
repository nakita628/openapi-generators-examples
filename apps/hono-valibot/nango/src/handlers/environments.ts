import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    sValidator(
      'query',
      v.partial(
        v.object({ name: v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments',
    sValidator(
      'json',
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)),
          v.description(
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
          ),
          v.metadata({ examples: ['staging'] }),
        ),
        is_production: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
            ),
          ),
        ),
        callback_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Custom OAuth callback URL for this environment.'),
          ),
        ),
        hmac_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        hmac_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        slack_notifications: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether Slack notifications are enabled for this environment.'),
          ),
        ),
        otlp_endpoint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
            ),
          ),
        ),
        otlp_headers: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                }),
              ),
              v.maxLength(100),
            ),
            v.description(
              'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
            ),
          ),
        ),
        webhooks: v.optional(
          v.pipe(
            v.strictObject({
              primary_url: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'First webhook destination. Use an empty string for no destination.',
                  ),
                ),
              ),
              secondary_url: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
                  ),
                ),
              ),
              on_sync_completion_always: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Send sync completion webhooks even when no records were added, updated, or deleted.',
                ),
              ),
              on_auth_creation: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Send webhooks when connections are created.'),
              ),
              on_auth_refresh_error: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Send webhooks when refreshing connection credentials fails.'),
              ),
              on_sync_error: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Send webhooks when sync functions fail.'),
              ),
              on_async_action_completion: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Send webhooks when deprecated asynchronous action functions complete.',
                ),
              ),
              on_connection_deletion: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Send webhooks when connections are deleted.'),
              ),
              signing_key: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description(
                    'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
                  ),
                  v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
                ),
              ),
            }),
            v.description(
              'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid',
    sValidator(
      'param',
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        with_secrets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid',
    sValidator(
      'param',
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid',
    sValidator(
      'param',
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)),
            v.description(
              'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
            ),
            v.metadata({ examples: ['staging'] }),
          ),
          is_production: v.pipe(
            v.boolean(),
            v.description(
              'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
            ),
          ),
          callback_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Custom OAuth callback URL for this environment.'),
          ),
          slack_notifications: v.pipe(
            v.boolean(),
            v.description('Whether Slack notifications are enabled for this environment.'),
          ),
          otlp_endpoint: v.pipe(
            v.string(),
            v.description(
              'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
            ),
          ),
          otlp_headers: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                }),
              ),
              v.maxLength(100),
            ),
            v.description(
              'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
            ),
          ),
          webhooks: v.pipe(
            v.partial(
              v.strictObject({
                primary_url: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
                  ),
                ),
                secondary_url: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
                  ),
                ),
                on_sync_completion_always: v.pipe(
                  v.boolean(),
                  v.description(
                    'Send sync completion webhooks even when no records were added, updated, or deleted.',
                  ),
                ),
                on_auth_creation: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when connections are created.'),
                ),
                on_auth_refresh_error: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when refreshing connection credentials fails.'),
                ),
                on_sync_error: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when sync functions fail.'),
                ),
                on_async_action_completion: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when asynchronous action functions complete.'),
                ),
                on_connection_deletion: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when connections are deleted.'),
                ),
              }),
            ),
            v.description('Partial webhook settings. Omitted fields retain their existing values.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys',
    sValidator(
      'param',
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ display_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentUuid/api-keys',
    sValidator(
      'param',
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.strictObject({
        display_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Display name for the key. Must be unique within the environment.'),
          v.metadata({ examples: ['provisioned-ci'] }),
        ),
        scopes: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1)),
            v.description(
              'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
            ),
            v.metadata({ examples: [['environment:deploy']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator(
      'param',
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator(
      'param',
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentUuid/api-keys/:keyUuid',
    sValidator(
      'param',
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.strictObject({
            display_name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description('New display name for the key. Must be unique within the environment.'),
              v.metadata({ examples: ['provisioned-ci'] }),
            ),
            scopes: v.pipe(
              v.pipe(v.array(v.string()), v.minLength(1)),
              v.description(
                "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
              ),
              v.metadata({ examples: [['environment:deploy']] }),
            ),
          }),
        ),
        v.check((input) => Object.keys(input).length >= 1),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
