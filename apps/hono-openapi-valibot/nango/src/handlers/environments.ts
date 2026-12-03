import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StdErrorSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
  ServerErrorResponse,
} from '../components'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    describeRoute({
      summary: 'List environments',
      description:
        'List environments in the authenticated account. Optionally filter by an exact environment name.',
      responses: {
        '200': {
          description: 'Successfully listed environments',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.array(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Numeric environment ID.'),
                        v.metadata({ examples: [123] }),
                      ),
                      uuid: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description(
                          'Environment UUID. Use this in account-level API calls for this environment.',
                        ),
                        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('The environment name.'),
                        v.metadata({ examples: ['staging'] }),
                      ),
                      is_production: v.pipe(
                        v.boolean(),
                        v.description('Whether the environment is production.'),
                      ),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({ name: v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments',
    describeRoute({
      summary: 'Create an environment',
      description: 'Create a new environment',
      responses: {
        '200': {
          description: 'Successfully created an environment',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
                    uuid: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['staging'] })),
                    is_production: v.boolean(),
                    callback_url: v.pipe(v.string(), v.url()),
                    slack_notifications: v.boolean(),
                    otlp_endpoint: v.nullable(v.string()),
                    otlp_headers: v.array(v.object({ name: v.string(), value: v.string() })),
                    webhooks: v.object({
                      primary_url: v.nullable(v.string()),
                      secondary_url: v.nullable(v.string()),
                      on_sync_completion_always: v.optional(v.boolean(), true),
                      on_auth_creation: v.optional(v.boolean(), true),
                      on_auth_refresh_error: v.optional(v.boolean(), true),
                      on_sync_error: v.optional(v.boolean(), true),
                      on_async_action_completion: v.optional(v.boolean(), true),
                      on_connection_deletion: v.optional(v.boolean(), true),
                      signing_key: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': {
          description: 'An environment with this name already exists.',
          content: { 'application/json': { schema: resolver(StdErrorSchema) } },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Get an environment',
      description: "Retrieve an environment's configuration.",
      responses: {
        '200': {
          description: 'Successfully retrieved an environment',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
                    uuid: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['staging'] })),
                    is_production: v.boolean(),
                    callback_url: v.pipe(v.string(), v.url()),
                    slack_notifications: v.boolean(),
                    otlp_endpoint: v.nullable(v.string()),
                    otlp_headers: v.optional(
                      v.pipe(
                        v.array(v.object({ name: v.string(), value: v.string() })),
                        v.description('Only included when with_secrets=true.'),
                      ),
                    ),
                    webhooks: v.object({
                      primary_url: v.nullable(v.string()),
                      secondary_url: v.nullable(v.string()),
                      on_sync_completion_always: v.boolean(),
                      on_auth_creation: v.boolean(),
                      on_auth_refresh_error: v.boolean(),
                      on_sync_error: v.boolean(),
                      on_async_action_completion: v.boolean(),
                      on_connection_deletion: v.boolean(),
                      signing_key: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Current webhook signing key. Only included when with_secrets=true.',
                          ),
                          v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
                        ),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Delete an environment',
      description: 'Delete an environment',
      responses: {
        '204': { description: 'Successfully deleted the environment' },
        '400': {
          description: 'Cannot delete the reserved `prod` environment.',
          content: { 'application/json': { schema: resolver(StdErrorSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'updateEnvironment',
      summary: 'Update an environment',
      description: 'Update an environment',
      responses: {
        '200': {
          description: 'Successfully updated the environment.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ success: v.pipe(v.literal(true), v.metadata({ examples: [true] })) }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'An environment with this name already exists.',
          content: { 'application/json': { schema: resolver(StdErrorSchema) } },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'List environment API keys',
      description: 'Returns a list of Environment API keys in an environment.',
      responses: {
        '200': {
          description: 'Successfully listed Environment API keys',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.array(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Numeric API-key ID.'),
                        v.metadata({ examples: [456] }),
                      ),
                      uuid: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description('API-key UUID.'),
                        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
                      ),
                      display_name: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['provisioned-ci'] }),
                      ),
                      scopes: v.array(v.string()),
                      last_used_at: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      created_at: v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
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
    validator(
      'query',
      v.partial(
        v.object({ display_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentUuid/api-keys',
    describeRoute({
      summary: 'Create an environment API key',
      description: 'Create a new environment API key',
      responses: {
        '200': {
          description: 'Successfully created an Environment API key',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Numeric key ID.'),
                      v.metadata({ examples: [456] }),
                    ),
                    uuid: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('API key UUID. Use this to delete the key later.'),
                      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
                    ),
                    display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
                    scopes: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Scopes granted to the key. `environment:*` when no scopes were specified.',
                      ),
                      v.metadata({ examples: [['environment:deploy']] }),
                    ),
                    secret: v.pipe(
                      v.string(),
                      v.description('The API key secret. Store it now; it is not returned again.'),
                    ),
                    created_at: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'A key with this display name already exists in the environment.',
          content: { 'application/json': { schema: resolver(StdErrorSchema) } },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      summary: 'Get an environment API key',
      description: 'Retrieve an Environment API key, including its secret.',
      responses: {
        '200': {
          description: 'Successfully retrieved the Environment API key',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [456] })),
                    uuid: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
                    ),
                    display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
                    scopes: v.array(v.string()),
                    secret: v.pipe(v.string(), v.description('The Environment API-key secret.')),
                    last_used_at: v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    created_at: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Delete an environment API key',
      description: 'Delete an environment API key',
      responses: {
        '200': {
          description: 'Successfully deleted the Environment API key',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Update an environment API key',
      description:
        'Change the display name and/or scopes of an Environment API key. Requires an Account API key with the `account:environments:api_keys:update` scope.',
      responses: {
        '200': {
          description: 'Successfully updated the Environment API key',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [456] })),
                    uuid: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
                    ),
                    display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
                    scopes: v.pipe(
                      v.array(v.string()),
                      v.metadata({ examples: [['environment:deploy']] }),
                    ),
                    last_used_at: v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    created_at: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  }),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description: 'A key with this display name already exists in the environment.',
          content: { 'application/json': { schema: resolver(StdErrorSchema) } },
        },
        '500': ServerErrorResponse,
      },
    }),
    validator(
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
    validator(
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
