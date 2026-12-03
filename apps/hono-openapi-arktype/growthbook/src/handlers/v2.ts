import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationFieldsSchema,
  FeatureV2Schema,
  FeatureWithRevisionsV2Schema,
  FeatureRevisionV2Schema,
  TargetingRuleSchema,
  ExperimentRuleSchema,
  SafeRolloutRuleSchema,
  DashboardSchema,
  ExplorationPopulationSchema,
  ApiErrorUnscopedRuleDetailsSchema,
  BypassedGatesSchema,
  ConflictsSchema,
  LogSchema,
  ConfirmationHeldResponse,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/features',
    describeRoute({
      operationId: 'listFeaturesV2',
      summary: 'Get all features',
      description:
        'Returns features with pagination. Rules are returned as a unified top-level array with per-rule environment scope.\n',
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ features: type(FeatureV2Schema).array(), '+': 'reject' })).and(
                  PaginationFieldsSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('The number of items to return'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe('How many items to skip (use in conjunction with limit for pagination)'),
        'projectId?': type('string').describe('Filter by project id'),
        'clientKey?': type('string').describe("Filter by a SDK connection's client key"),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
          ),
        'skipPagination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features',
    describeRoute({
      operationId: 'postFeatureV2',
      summary: 'Create a single feature',
      description:
        'Creates a new Feature Flag. The caller needs Create access in its Project, plus Publish access for any environment the Feature Flag starts enabled in — one that starts disabled everywhere needs Create alone. Rules are supplied as a top-level `rules` array; each rule includes `allEnvironments` / `environments` scope fields.\n\n### Naming for human review\n\nThe `id` is the Feature Flag\'s permanent name in the UI and code. Keep it short (`checkout-express-pay`) and put context in `description`. To create it disabled, list every environment in `environments` with `enabled: false`.\n\n### Config-backed features (Config mode)\n\nA JSON feature can be backed by a shared **config** — the config supplies the base JSON value and schema, and the feature\'s *rule* values become override *patches* merged on top (nested objects deep-merge; arrays and scalars replace). The default value is exactly a config with no overrides (see below). Config backing is set exclusively through dedicated fields — never a raw `$extends: ["@config:…"]` inside a value string (that is rejected). `@const:` references inside values still work.\n\n- **Top-level (`baseConfig`):** set `valueType: "json"` and `baseConfig: "<configKey>"` to put the Feature Flag in Config mode. The config must be live. This is the family root and the base the default value patches.\n- **Default value:** unlike rules, the default is exactly a config with no overrides of its own — send `defaultValue: "{}"` to use `baseConfig`. To resolve the default to a *descendant* of `baseConfig` instead, set `defaultValueConfig` to that descendant\'s key (it must be within `baseConfig`\'s family); omit/null to use `baseConfig` directly.\n- **Rules & experiment variations:** each carries its own `config` field naming the family config that value patches (omit/null to patch the base). `value` is the override patch.\n\nExample:\n\n```json\n{\n  "id": "checkout-config",\n  "valueType": "json",\n  "baseConfig": "purchase-flow",\n  "defaultValue": "{}",\n  "rules": [\n    { "type": "force", "config": "purchase-flow-vip", "value": "{\\"maxItems\\": 20}", "allEnvironments": true }\n  ]\n}\n```',
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ feature: FeatureV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
        '422': {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  message: 'string',
                  code: "'unscoped_rule'",
                  details: ApiErrorUnscopedRuleDetailsSchema,
                }).describe(
                  "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'skipSchemaValidation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
        'ignoreWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `ignoreWarnings` in the request body instead.'),
      }),
    ),
    validator(
      'json',
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9_.:\|\-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "Unique, permanent key, shown as the Feature Flag's name in the UI and used in code. Keep it short. If `featureRegexValidator` in `GET /api/v1/settings` is set, follow it (`featureKeyExample` shows the format); otherwise use kebab-case (e.g. `checkout-express-pay`). Put context in `description`.",
          ),
        'archived?': 'boolean',
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
          ),
        'owner?': type('string').describe(
          "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. When omitted, it defaults to the requesting member: a personal access token's owner, or the member an organization API key assumes. An organization API key acting as itself must send it, or the request fails with a 400.",
        ),
        'project?': type('string').describe('An associated project ID'),
        'targetingAllProjects?': type('boolean').describe(
          'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
        ),
        'targetingProjects?': type('string[]').describe(
          'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
        ),
        valueType: type("'boolean' | 'string' | 'number' | 'json'").describe(
          'The data type of the feature payload. Boolean by default.',
        ),
        defaultValue: type('string').describe(
          'Default value when feature is enabled. Type must match `valueType`. In Config mode (`baseConfig` set) the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
        ),
        'baseConfig?': type('string | null').describe(
          'Key of the config backing this flag ("Config mode"). Requires `valueType: "json"` and a live config. The config supplies the base JSON and schema; `defaultValue` and rule values are override patches on top. null or omitted for a plain flag.',
        ),
        'defaultValueConfig?': type('string | null').describe(
          "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
        ),
        'tags?': type('string[]').describe(
          'Tags for filtering and grouping. Use these instead of encoding groups in names.',
        ),
        'rules?': type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                    )
                    .describe('Short note on why the rule exists (e.g. `Beta testers only`).'),
                  'condition?': 'string',
                  'savedGroups?': type(
                    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                  ).array(),
                  'savedGroupTargeting?': type(
                    type({
                      matchType: "'all' | 'any' | 'none'",
                      savedGroups: 'string[]',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    ),
                  'pendingRamp?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'rampScheduleId?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'scheduleType?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'prerequisites?': type(
                    type({
                      id: type('string').describe('Feature ID'),
                      condition: 'string',
                      '+': 'reject',
                    }),
                  ).array(),
                  'scheduleRules?': type(
                    type({
                      timestamp: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                      enabled: 'boolean',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    ),
                  'id?': 'string',
                  'enabled?': 'boolean',
                  type: "'force'",
                  value: 'string',
                  'config?': type('string | null').describe(
                    'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                  ),
                  'sparse?': type('boolean').describe(
                    "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                  ),
                  'allEnvironments?': type('boolean').describe(
                    'When true the rule applies to all environments (default).',
                  ),
                  'environments?': type('string[]').describe(
                    'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  ),
                  'allProjects?': type('boolean').describe(
                    'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  ),
                  'projects?': type('string[]').describe(
                    "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  ),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                    )
                    .describe('Short note on why the rule exists (e.g. `Beta testers only`).'),
                  'condition?': 'string',
                  'savedGroups?': type(
                    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                  ).array(),
                  'savedGroupTargeting?': type(
                    type({
                      matchType: "'all' | 'any' | 'none'",
                      savedGroups: 'string[]',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    ),
                  'pendingRamp?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'rampScheduleId?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'scheduleType?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'prerequisites?': type(
                    type({
                      id: type('string').describe('Feature ID'),
                      condition: 'string',
                      '+': 'reject',
                    }),
                  ).array(),
                  'scheduleRules?': type(
                    type({
                      timestamp: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                      enabled: 'boolean',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    ),
                  'id?': 'string',
                  'enabled?': 'boolean',
                  type: "'rollout'",
                  value: 'string',
                  'config?': type('string | null').describe(
                    'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                  ),
                  'sparse?': type('boolean').describe(
                    "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                  ),
                  coverage: 'number',
                  hashAttribute: 'string',
                  'fallbackAttribute?': type('string').describe(
                    'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
                  ),
                  'seed?': type('string').describe(
                    'Optional seed for the hash function; defaults to the rule id',
                  ),
                  'hashVersion?': '1 | 2',
                  'allEnvironments?': type('boolean').describe(
                    'When true the rule applies to all environments (default).',
                  ),
                  'environments?': type('string[]').describe(
                    'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  ),
                  'allProjects?': type('boolean').describe(
                    'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  ),
                  'projects?': type('string[]').describe(
                    "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                  )
                  .describe('Short note on why the rule exists (e.g. `Beta testers only`).'),
                'id?': 'string',
                'enabled?': 'boolean',
                type: "'experiment-ref'",
                'condition?': 'string',
                'savedGroups?': type(
                  type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                ).array(),
                'savedGroupTargeting?': type(
                  type({
                    matchType: "'all' | 'any' | 'none'",
                    savedGroups: 'string[]',
                    '+': 'reject',
                  }),
                )
                  .array()
                  .describe(
                    'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                  ),
                'pendingRamp?': type('unknown').describe(
                  'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                ),
                'rampScheduleId?': type('unknown').describe(
                  'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                ),
                'scheduleType?': type('unknown').describe(
                  'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                ),
                'prerequisites?': type(
                  type({
                    id: type('string').describe('Feature ID'),
                    condition: 'string',
                    '+': 'reject',
                  }),
                ).array(),
                'scheduleRules?': type(
                  type({
                    timestamp: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                    enabled: 'boolean',
                    '+': 'reject',
                  }),
                )
                  .array()
                  .describe(
                    'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                  ),
                variations: type(
                  type({
                    value: 'string',
                    variationId: 'string',
                    'config?': type('string | null').describe(
                      'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                    ),
                    '+': 'reject',
                  }),
                ).array(),
                experimentId: 'string',
                'sparse?': type('boolean').describe(
                  "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                ),
                'allEnvironments?': type('boolean').describe(
                  'When true the rule applies to all environments (default).',
                ),
                'environments?': type('string[]').describe(
                  'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                ),
                'allProjects?': type('boolean').describe(
                  'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                ),
                'projects?': type('string[]').describe(
                  "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                ),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) =>
                    [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                )
                .describe('Short note on why the rule exists (e.g. `Beta testers only`).'),
              'id?': 'string',
              'enabled?': 'boolean',
              type: "'safe-rollout'",
              'condition?': 'string',
              'savedGroups?': type(
                type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
              ).array(),
              'savedGroupTargeting?': type(
                type({
                  matchType: "'all' | 'any' | 'none'",
                  savedGroups: 'string[]',
                  '+': 'reject',
                }),
              )
                .array()
                .describe(
                  'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                ),
              'pendingRamp?': type('unknown').describe(
                'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
              ),
              'rampScheduleId?': type('unknown').describe(
                'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
              ),
              'scheduleType?': type('unknown').describe(
                'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
              ),
              'prerequisites?': type(
                type({
                  id: type('string').describe('Feature ID'),
                  condition: 'string',
                  '+': 'reject',
                }),
              ).array(),
              'scheduleRules?': type(
                type({
                  timestamp: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                  enabled: 'boolean',
                  '+': 'reject',
                }),
              )
                .array()
                .describe(
                  'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                ),
              controlValue: 'string',
              variationValue: 'string',
              hashAttribute: 'string',
              'trackingKey?': 'string',
              'seed?': 'string',
              safeRolloutId: type('string').describe(
                'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
              ),
              'status?': "'running' | 'released' | 'rolled-back' | 'stopped'",
              'allEnvironments?': type('boolean').describe(
                'When true the rule applies to all environments (default).',
              ),
              'environments?': type('string[]').describe(
                'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
              ),
              'allProjects?': type('boolean').describe(
                'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
              ),
              'projects?': type('string[]').describe(
                "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
              ),
              '+': 'reject',
            }),
          ),
        )
          .array()
          .describe(
            'Feature rules. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
          ),
        'environments?': type({
          '[string]': type({
            'enabled?': type('boolean').describe(
              'Whether the Feature Flag is enabled in this environment.',
            ),
            '+': 'reject',
          }),
        }).describe(
          'Per-environment enabled state, keyed by environment ID. An environment you leave out uses its "Default state for new features" setting, which may be enabled. To create the Feature Flag disabled, list every environment with `enabled: false`. Rules go on the top-level `rules` field.',
        ),
        'prerequisites?': type('string[]').describe(
          'Feature IDs. Each feature must evaluate to `true`',
        ),
        'jsonSchema?': type('string').describe(
          'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
        ),
        'customFields?': type({ '[string]': 'string' }),
        'comment?': type('string').describe(
          "Comment to record on the feature's initial revision. Defaults to an empty comment.",
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'allowUnscopedRules?': type('boolean').describe(
          'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id',
    describeRoute({
      operationId: 'getFeatureV2',
      summary: 'Get a single feature',
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(type({ feature: FeatureWithRevisionsV2Schema, '+': 'reject' })),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').describe('The id of the requested resource') })),
    validator(
      'query',
      type({
        'withRevisions?': type("'all' | 'drafts' | 'published' | 'none'").describe(
          'Also return feature revisions (all, draft, or published statuses)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id',
    describeRoute({
      operationId: 'updateFeatureV2',
      summary: 'Partially update a feature',
      description:
        "Updates the Feature Flag and immediately publishes a new revision. The caller needs Edit access in the Feature Flag's Project and Publish access for every affected environment. When approval is required, use the revision endpoints instead, unless the caller can bypass draft approvals.\n\nOther top-level fields are patch-merged: omit a field to leave it unchanged. The `rules` field, when supplied, replaces the entire `rules` array in one operation. To preserve existing rules, fetch the Feature Flag, update the returned `rules` array, and send the complete array back. Safe-rollout rules round-trip through `safeRolloutId`; use `POST /v2/features/:id/revisions/:version/rules` to create new ones.",
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  feature: FeatureV2Schema,
                  'bypassedGates?': type(BypassedGatesSchema)
                    .array()
                    .describe(
                      "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
        '422': {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  message: 'string',
                  code: "'unscoped_rule'",
                  details: ApiErrorUnscopedRuleDetailsSchema,
                }).describe(
                  "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').describe('The id of the requested resource') })),
    validator(
      'query',
      type({
        'skipSchemaValidation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
        'ignoreWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `ignoreWarnings` in the request body instead.'),
      }),
    ),
    validator(
      'json',
      type({
        'description?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
          ),
        'archived?': 'boolean',
        'project?': type('string').describe('An associated project ID'),
        'targetingAllProjects?': type('boolean').describe(
          'Make this feature discoverable in — and served to — every project, beyond its primary `project`. Requires the `targetFeatures` permission (FlagsTarget policy) unscoped to any project. Governance stays with `project`.',
        ),
        'targetingProjects?': type('string[]').describe(
          'Secondary project IDs this feature is targeted in and served to, beyond its primary `project`. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project. Governance stays with `project`.',
        ),
        'owner?': type('string').describe(
          'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
        ),
        'defaultValue?': 'string',
        'baseConfig?': type('string | null').describe(
          'The config backing this flag, fixed at creation. Cannot be changed by an update — resend the current value or omit it; a different value is rejected.',
        ),
        'defaultValueConfig?': type('string | null').describe(
          "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
        ),
        'tags?': type('string[]').describe(
          'Tags for filtering and grouping. Use these instead of encoding groups in names. Replaces the existing tags completely.',
        ),
        'rules?': type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                    )
                    .describe('Short note on why the rule exists (e.g. `Beta testers only`).'),
                  'condition?': 'string',
                  'savedGroups?': type(
                    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                  ).array(),
                  'savedGroupTargeting?': type(
                    type({
                      matchType: "'all' | 'any' | 'none'",
                      savedGroups: 'string[]',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    ),
                  'pendingRamp?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'rampScheduleId?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'scheduleType?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'prerequisites?': type(
                    type({
                      id: type('string').describe('Feature ID'),
                      condition: 'string',
                      '+': 'reject',
                    }),
                  ).array(),
                  'scheduleRules?': type(
                    type({
                      timestamp: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                      enabled: 'boolean',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    ),
                  'id?': 'string',
                  'enabled?': 'boolean',
                  type: "'force'",
                  value: 'string',
                  'config?': type('string | null').describe(
                    'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                  ),
                  'sparse?': type('boolean').describe(
                    "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                  ),
                  'allEnvironments?': type('boolean').describe(
                    'When true the rule applies to all environments (default).',
                  ),
                  'environments?': type('string[]').describe(
                    'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  ),
                  'allProjects?': type('boolean').describe(
                    'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  ),
                  'projects?': type('string[]').describe(
                    "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  ),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                    )
                    .describe('Short note on why the rule exists (e.g. `Beta testers only`).'),
                  'condition?': 'string',
                  'savedGroups?': type(
                    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                  ).array(),
                  'savedGroupTargeting?': type(
                    type({
                      matchType: "'all' | 'any' | 'none'",
                      savedGroups: 'string[]',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                    ),
                  'pendingRamp?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'rampScheduleId?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'scheduleType?': type('unknown').describe(
                    'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                  ),
                  'prerequisites?': type(
                    type({
                      id: type('string').describe('Feature ID'),
                      condition: 'string',
                      '+': 'reject',
                    }),
                  ).array(),
                  'scheduleRules?': type(
                    type({
                      timestamp: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                      enabled: 'boolean',
                      '+': 'reject',
                    }),
                  )
                    .array()
                    .describe(
                      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                    ),
                  'id?': 'string',
                  'enabled?': 'boolean',
                  type: "'rollout'",
                  value: 'string',
                  'config?': type('string | null').describe(
                    'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                  ),
                  'sparse?': type('boolean').describe(
                    "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                  ),
                  coverage: 'number',
                  hashAttribute: 'string',
                  'fallbackAttribute?': type('string').describe(
                    'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
                  ),
                  'seed?': type('string').describe(
                    'Optional seed for the hash function; defaults to the rule id',
                  ),
                  'hashVersion?': '1 | 2',
                  'allEnvironments?': type('boolean').describe(
                    'When true the rule applies to all environments (default).',
                  ),
                  'environments?': type('string[]').describe(
                    'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                  ),
                  'allProjects?': type('boolean').describe(
                    'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                  ),
                  'projects?': type('string[]').describe(
                    "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                  ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                  )
                  .describe('Short note on why the rule exists (e.g. `Beta testers only`).'),
                'id?': 'string',
                'enabled?': 'boolean',
                type: "'experiment-ref'",
                'condition?': 'string',
                'savedGroups?': type(
                  type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                ).array(),
                'savedGroupTargeting?': type(
                  type({
                    matchType: "'all' | 'any' | 'none'",
                    savedGroups: 'string[]',
                    '+': 'reject',
                  }),
                )
                  .array()
                  .describe(
                    'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                  ),
                'pendingRamp?': type('unknown').describe(
                  'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                ),
                'rampScheduleId?': type('unknown').describe(
                  'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                ),
                'scheduleType?': type('unknown').describe(
                  'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
                ),
                'prerequisites?': type(
                  type({
                    id: type('string').describe('Feature ID'),
                    condition: 'string',
                    '+': 'reject',
                  }),
                ).array(),
                'scheduleRules?': type(
                  type({
                    timestamp: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                    enabled: 'boolean',
                    '+': 'reject',
                  }),
                )
                  .array()
                  .describe(
                    'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                  ),
                variations: type(
                  type({
                    value: 'string',
                    variationId: 'string',
                    'config?': type('string | null').describe(
                      'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
                    ),
                    '+': 'reject',
                  }),
                ).array(),
                experimentId: 'string',
                'sparse?': type('boolean').describe(
                  "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
                ),
                'allEnvironments?': type('boolean').describe(
                  'When true the rule applies to all environments (default).',
                ),
                'environments?': type('string[]').describe(
                  'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
                ),
                'allProjects?': type('boolean').describe(
                  'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
                ),
                'projects?': type('string[]').describe(
                  "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
                ),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) =>
                    [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                )
                .describe('Short note on why the rule exists (e.g. `Beta testers only`).'),
              'id?': 'string',
              'enabled?': 'boolean',
              type: "'safe-rollout'",
              'condition?': 'string',
              'savedGroups?': type(
                type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
              ).array(),
              'savedGroupTargeting?': type(
                type({
                  matchType: "'all' | 'any' | 'none'",
                  savedGroups: 'string[]',
                  '+': 'reject',
                }),
              )
                .array()
                .describe(
                  'Deprecated — use `savedGroups`. Accepted so a GET response can be posted back unchanged; `savedGroups` takes precedence if both are sent.',
                ),
              'pendingRamp?': type('unknown').describe(
                'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
              ),
              'rampScheduleId?': type('unknown').describe(
                'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
              ),
              'scheduleType?': type('unknown').describe(
                'Read-only; ignored on write. Accepted so a GET response can be posted back unchanged.',
              ),
              'prerequisites?': type(
                type({
                  id: type('string').describe('Feature ID'),
                  condition: 'string',
                  '+': 'reject',
                }),
              ).array(),
              'scheduleRules?': type(
                type({
                  timestamp: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z".'),
                  enabled: 'boolean',
                  '+': 'reject',
                }),
              )
                .array()
                .describe(
                  'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
                ),
              controlValue: 'string',
              variationValue: 'string',
              hashAttribute: 'string',
              'trackingKey?': 'string',
              'seed?': 'string',
              safeRolloutId: type('string').describe(
                'ID of an existing SafeRollout on this feature. Bulk POST/PUT cannot create new safe-rollouts; use POST /v2/features/:id/revisions/:version/rules to create one.',
              ),
              'status?': "'running' | 'released' | 'rolled-back' | 'stopped'",
              'allEnvironments?': type('boolean').describe(
                'When true the rule applies to all environments (default).',
              ),
              'environments?': type('string[]').describe(
                'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
              ),
              'allProjects?': type('boolean').describe(
                'When true (the default) the rule applies to every project the feature is delivered to. Set false and supply `projects` to scope the rule.',
              ),
              'projects?': type('string[]').describe(
                "Specific project IDs this rule applies to. Used when allProjects is false. An empty array scopes the rule to no project. When the organization requires registered attributes with project scoping, the rule's attributes are validated against these projects rather than the whole feature's.",
              ),
              '+': 'reject',
            }),
          ),
        )
          .array()
          .describe(
            'Replaces all feature rules atomically. Behavior differs from v1: v1 PUT applies per-environment patches, v2 PUT swaps the entire `rules` array in one revision. To preserve existing rules during a partial edit, GET the feature first, mutate the returned `rules` array, and PUT the full array back. Safe-rollout rules round-trip via their `safeRolloutId` (creation requires `POST /v2/features/:id/revisions/:version/rules`).',
          ),
        'environments?': type({
          '[string]': type({
            'enabled?': type('boolean').describe(
              'Whether the Feature Flag is enabled in this environment.',
            ),
            '+': 'reject',
          }),
        }).describe(
          'Per-environment enabled state. V2 rules are specified on the top-level `rules` field.',
        ),
        'prerequisites?': type('string[]').describe(
          'Feature IDs. Each feature must evaluate to `true`',
        ),
        'jsonSchema?': type('string').describe(
          'Use JSON schema to validate the payload of a JSON-type feature value (enterprise only).',
        ),
        'customFields?': type({ '[string]': 'string' }),
        'holdout?': type(
          type({
            id: type('string').describe('Holdout ID'),
            value: type('string').describe(
              'The feature value assigned to users in the holdout treatment group',
            ),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            'Holdout to assign this feature to. Pass `null` to remove the feature from its current holdout. Omit the field entirely to leave the holdout unchanged.\n',
          ),
        'comment?': type('string').describe(
          'Comment to record on the revision this update publishes, when it publishes one. Defaults to "Created via REST API".',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'allowUnscopedRules?': type('boolean').describe(
          'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/features/:id',
    describeRoute({
      operationId: 'deleteFeatureV2',
      summary: 'Deletes a single feature',
      description:
        'Permanently deletes a Feature Flag and all of its revisions. The caller needs Archive & delete access. Deleting a live Feature Flag also requires Publish access for every environment where it is enabled and the organization setting "REST API always bypasses approval requirements". Otherwise, archive the Feature Flag before deleting it.',
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Resource deleted',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  deletedId: type('string').describe('The ID of the deleted feature'),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator('param', type({ id: type('string').describe('The id of the requested resource') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/toggle',
    describeRoute({
      operationId: 'toggleFeatureV2',
      summary: 'Toggle a feature in one or more environments',
      description:
        'Enables or disables a Feature Flag in one or more environments and immediately publishes the change. The caller needs Publish access for every environment in the request. When approval is required, use a draft revision instead, unless the caller can bypass draft approvals.',
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  feature: FeatureV2Schema,
                  'bypassedGates?': type(BypassedGatesSchema)
                    .array()
                    .describe(
                      "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator('param', type({ id: type('string').describe('The id of the requested resource') })),
    validator(
      'json',
      type({
        'reason?': 'string',
        'comment?': type('string').describe(
          'Comment to record on the revision this toggle publishes, when it changes any environment. Defaults to "Created via REST API". (`reason` is recorded in the audit log only.)',
        ),
        environments: type({
          '[string]': "true | false | 'true' | 'false' | '1' | '0' | 1 | 0 | ''",
        }),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revert',
    describeRoute({
      operationId: 'revertFeatureV2',
      summary: 'Revert a feature to a specific revision',
      description:
        'Restores a previously published revision and immediately publishes the result as a new revision. The caller needs Revert access for every affected environment. When approval is required, the request is allowed only if the caller holds the `FlagsBypassApprovals` policy, or the organization enables either "REST API always bypasses approval requirements" or "Allow reverts without approval".\n\nIf the restored values no longer match the Feature Flag\'s current value type or JSON schema, or restoring an archived state would archive a flag that live flags or experiments still depend on, the API returns 422 with `warnings`. Send `"ignoreWarnings": true` to acknowledge those warnings and continue.',
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  feature: FeatureV2Schema,
                  'bypassedGates?': type(BypassedGatesSchema)
                    .array()
                    .describe(
                      "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator('param', type({ id: type('string').describe('The id of the requested resource') })),
    validator(
      'json',
      type({
        revision: 'number',
        'comment?': 'string',
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/feature-keys',
    describeRoute({
      operationId: 'getFeatureKeysV2',
      summary: 'Get list of feature keys',
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('query', type({ 'projectId?': type('string').describe('Filter by project id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stale-features',
    describeRoute({
      operationId: 'getFeatureStaleV2',
      summary: 'Get stale status for one or more features',
      tags: ['features-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  features: type({
                    '[string]': type({
                      featureId: 'string',
                      isStale: 'boolean',
                      staleReason: type.enumerated(
                        'never-stale',
                        'recently-updated',
                        'active-draft',
                        'has-dependents',
                        'no-rules',
                        'rules-one-sided',
                        'abandoned-draft',
                        'toggled-off',
                        'active-experiment',
                        'temp-rollout',
                        'old-temp-rollout',
                        'has-rules',
                        null,
                      ),
                      neverStale: 'boolean',
                      'staleByEnv?': type({
                        '[string]': type({
                          isStale: 'boolean',
                          reason:
                            "'no-rules' | 'rules-one-sided' | 'abandoned-draft' | 'toggled-off' | 'active-experiment' | 'temp-rollout' | 'old-temp-rollout' | 'has-rules' | 'recently-updated' | 'active-draft' | 'has-dependents' | null",
                          'evaluatesTo?': 'string',
                          'tempRollout?': "'temp-rollout' | 'old-temp-rollout'",
                          '+': 'reject',
                        }),
                      }),
                      '+': 'reject',
                    }),
                  }).describe(
                    'Map of feature ID to stale status. Only requested features that were found and readable are included.',
                  ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        ids: type('string').describe(
          'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/feature-revisions',
    describeRoute({
      operationId: 'listRevisionsV2',
      summary: 'List revisions across all features',
      description:
        'Returns a paginated list of feature revisions across all features in the organization. Use the `featureId` query parameter to filter to a single feature. Revision `rules` is a flat array with per-rule scope.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  revisions: type(FeatureRevisionV2Schema).array(),
                  limit: 'number.integer',
                  offset: 'number.integer',
                  count: 'number.integer',
                  total: 'number.integer',
                  hasMore: 'boolean',
                  nextOffset: 'number.integer | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('The number of items to return'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe('How many items to skip (use in conjunction with limit for pagination)'),
        'skipPagination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          ),
        'featureId?': 'string',
        'status?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
          ),
        'author?': 'string',
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, return only revisions authored by or contributed to by the calling user.',
          ),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to include revisions for archived features. Defaults to `false` (non-archived features only). Pass `true` to include revisions for archived features alongside non-archived ones.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions',
    describeRoute({
      operationId: 'getFeatureRevisionsV2',
      summary: 'List revisions for a feature',
      description:
        'Returns a paginated list of revisions for this feature, sorted newest-first. Revision `rules` is a flat array with per-rule scope.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  revisions: type(FeatureRevisionV2Schema).array(),
                  limit: 'number.integer',
                  offset: 'number.integer',
                  count: 'number.integer',
                  total: 'number.integer',
                  hasMore: 'boolean',
                  nextOffset: 'number.integer | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').describe('The id of the requested resource') })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('The number of items to return'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe('How many items to skip (use in conjunction with limit for pagination)'),
        'skipPagination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
          ),
        'status?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
          ),
        'author?': 'string',
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions',
    describeRoute({
      operationId: 'postFeatureRevisionV2',
      summary: 'Create a draft revision',
      description: 'Creates a new draft revision branched from the current live revision.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'overrideDraftLimit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          ),
      }),
    ),
    validator(
      'json',
      type({
        'comment?': type('string').describe('Markdown. What changed and why, for reviewers.'),
        'title?': type('string').describe('Short draft title (e.g. `Enable for beta testers`).'),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/latest',
    describeRoute({
      operationId: 'getFeatureRevisionLatestV2',
      summary: 'Get the most recent active draft revision',
      description:
        "Returns the most recently updated active draft revision for the feature. Returns 404 if no matching draft exists. Filter by status, author, or use `mine=true` to scope to the calling user's own drafts.",
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, return only the most recent active draft authored by or contributed to by the calling user.',
          ),
        'status?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
          ),
        'author?': type('string').describe('Filter to drafts created by this user (userId).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/:version',
    describeRoute({
      operationId: 'getFeatureRevisionV2',
      summary: 'Get a single feature revision',
      description:
        'Returns the revision at the specified version for this feature. Revision `rules` is a flat array with per-rule environment scope.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/:version/diff',
    describeRoute({
      operationId: 'getFeatureRevisionDiffV2',
      summary: 'Diff a revision against another revision',
      description:
        "Returns a schema-keyed JSON diff between this revision and a baseline. The same shapes the in-app review surface produces under `Copy as → Minimal JSON` / `Full JSON`: `minimal` lists only what changed (with id-keyed arrays bucketed into added/removed/modified items and reorder detection), while `full` returns the complete before/after content of the revision. Lifecycle fields (version, status, comment, date, createdBy, publishedBy) are excluded from the diff body and echoed via `from` / `to` instead. Defaults to diffing against the revision's own `baseVersion`; pass `?base=live` to diff against the current live revision, or `?base=<version>` for an arbitrary historical one.",
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    diff: type({
                      name: type('string').describe('The feature key.'),
                      type: "'feature'",
                      from: type('number.integer').describe(
                        'Version number this revision was diffed against (the before).',
                      ),
                      to: type('number.integer').describe(
                        'Version number being diffed (the after).',
                      ),
                      changes: type(
                        type({
                          field: 'string',
                          change: "'added' | 'removed' | 'modified'",
                        }).narrow((data) =>
                          Object.entries(data).every(
                            ([key, value]) =>
                              ['field', 'change'].includes(key) || type('unknown').allows(value),
                          ),
                        ),
                      ).array(),
                      'supplemental?': type(
                        type({
                          name: 'string',
                          type: 'string',
                          change: "'added' | 'removed' | 'modified'",
                        }).narrow((data) =>
                          Object.entries(data).every(
                            ([key, value]) =>
                              ['name', 'type', 'change'].includes(key) ||
                              type('unknown').allows(value),
                          ),
                        ),
                      ).array(),
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    diff: type({
                      name: type('string').describe('The feature key.'),
                      type: "'feature'",
                      from: type('number.integer').describe(
                        'Version number this revision was diffed against (the before).',
                      ),
                      to: type('number.integer').describe(
                        'Version number being diffed (the after).',
                      ),
                      before: type({ '[string]': 'unknown' }),
                      after: type({ '[string]': 'unknown' }),
                      'supplemental?': type(
                        type({
                          name: 'string',
                          type: 'string',
                          'before?': 'unknown | null',
                          'after?': 'unknown | null',
                          '+': 'reject',
                        }),
                      ).array(),
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'format?': type("'minimal' | 'full'").describe(
          '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
        ),
        'base?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'baseVersion'"),
              type("'live'"),
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/metadata',
    describeRoute({
      operationId: 'putFeatureRevisionMetadataV2',
      summary: 'Update revision metadata',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource updated',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'comment?': type('string').describe('Markdown. What changed and why, for reviewers.'),
        'title?': type('string').describe('Short draft title (e.g. `Enable for beta testers`).'),
        'description?': type('string').describe(
          'Markdown. What the Feature Flag gates and why, rollout plan, and links. Put context here, not in the key.',
        ),
        'owner?': type('string').describe(
          'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
        ),
        'project?': 'string',
        'targetingAllProjects?': type('boolean').describe(
          'Stage delivering this feature to every project. Requires the `targetFeatures` permission unscoped to any project.',
        ),
        'targetingProjects?': type('string[]').describe(
          'Stage the secondary project IDs this feature is delivered to. Adding a project requires the `targetFeatures` permission (FlagsTarget policy) in that project.',
        ),
        'tags?': 'string[]',
        'neverStale?': 'boolean',
        'customFields?': type({ '[string]': 'unknown' }),
        'jsonSchema?': type({
          schemaType: "'schema' | 'simple'",
          schema: 'string',
          simple: type({
            type: "'object' | 'object[]' | 'primitive' | 'primitive[]'",
            fields: type(
              type({
                key: type('string').narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                ),
                type: "'integer' | 'float' | 'string' | 'boolean'",
                required: 'boolean',
                default: type('string').narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
                description: type('string').narrow(
                  (data, ctx) =>
                    [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                ),
                enum: type(
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                    ),
                  ).array(),
                ).and(type('unknown[] <= 256')),
                'min?': 'number',
                'max?': 'number',
                'nullable?': 'boolean',
                'jsonSchema?': 'string',
                '+': 'reject',
              }),
            ).array(),
            'additionalProperties?': 'boolean',
            'invariants?': type(
              type({
                name: type('string').narrow(
                  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                ),
                rule: 'string',
                message: type('string').narrow(
                  (data, ctx) =>
                    [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                ),
                '+': 'reject',
              }),
            ).array(),
            '+': 'reject',
          }),
          enabled: 'boolean',
          '+': 'reject',
        }).describe(
          "Validation schema to stage on the draft. The server sets `date`, so don't send it.",
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/default-value',
    describeRoute({
      operationId: 'putFeatureRevisionDefaultValueV2',
      summary: 'Set the default value in a draft revision',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource updated',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'skipSchemaValidation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
        'ignoreWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `ignoreWarnings` in the request body instead.'),
      }),
    ),
    validator(
      'json',
      type({
        defaultValue: type('string').describe(
          'New default value. In Config mode (feature has `baseConfig`), the default must be exactly a config with no overrides: send `"{}"` to use `baseConfig`, or set `defaultValueConfig` to point at a descendant.',
        ),
        'defaultValueConfig?': type('string | null').describe(
          "Key of a config within the feature's `baseConfig` family that the default value resolves to (the base itself or a descendant). The default is exactly that config with no overrides; pass `null` to use `baseConfig`. Do not embed `@config:` in `defaultValue` — use this field.",
        ),
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/prerequisites',
    describeRoute({
      operationId: 'putFeatureRevisionPrerequisitesV2',
      summary: 'Set feature-level prerequisites in a draft revision',
      description:
        "Sets the feature-level prerequisites for this revision. Each prerequisite must be a boolean feature flag; the gate is always 'prerequisite flag is on'. The condition is applied automatically — only the flag ID is required.",
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource updated',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'json',
      type({
        prerequisites: type(
          type({ id: type('string').describe('ID of a boolean feature flag'), '+': 'reject' }),
        )
          .array()
          .describe(
            'List of prerequisite boolean flags. When any prerequisite flag is off for a user, this flag returns its defaultValue for that user.',
          ),
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/holdout',
    describeRoute({
      operationId: 'putFeatureRevisionHoldoutV2',
      summary: 'Set holdout in a draft revision',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource updated',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'json',
      type({
        holdout: type(type({ id: 'string', value: 'string', '+': 'reject' })).or('null'),
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/archive',
    describeRoute({
      operationId: 'putFeatureRevisionArchiveV2',
      summary: 'Set archived state in a draft revision',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource updated',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'json',
      type({
        archived: 'boolean',
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/toggle',
    describeRoute({
      operationId: 'postFeatureRevisionToggleV2',
      summary: 'Toggle an environment on/off in a draft revision',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'json',
      type({
        environment: 'string',
        enabled: 'boolean',
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/rules',
    describeRoute({
      operationId: 'postFeatureRevisionRuleAddV2',
      summary: 'Add a rule to a draft revision',
      description:
        'Appends a new rule to the revision\'s rule list. Supply `allEnvironments: true` on the rule to target all environments, or `environments: [...]` to scope to specific ones.\n\n**Scheduling:** For `force` and `rollout` rules, attach a schedule via `rampSchedule` (multi-step ramp) or `schedule` (simple start/end window) — these create standalone ramp actions and set `pendingRamp: "create"` on the rule. For `experiment-ref` and `safe-rollout` rules, only `schedule` is supported and is stored as legacy schedule fields on the rule itself (`rampSchedule` is not available for these rule types).',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
        '422': {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  message: 'string',
                  code: "'unscoped_rule'",
                  details: ApiErrorUnscopedRuleDetailsSchema,
                }).describe(
                  "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'skipSchemaValidation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
        'ignoreWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `ignoreWarnings` in the request body instead.'),
      }),
    ),
    validator(
      'json',
      type({
        rule: type(type(TargetingRuleSchema).or(ExperimentRuleSchema)).or(SafeRolloutRuleSchema),
        'rampSchedule?': type({
          'name?': 'string',
          'templateId?': 'string',
          'startActions?': type(
            type({
              'targetType?': "'feature-rule'",
              'targetId?': 'string',
              patch: type({
                'ruleId?': 'string',
                'coverage?': type('number >= 0 & number <= 1 | null').describe(
                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                ),
                'condition?': 'string | null',
                'savedGroups?': type(
                  type(
                    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                  ).array(),
                ).or('null'),
                'prerequisites?': type(
                  type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
                ).or('null'),
                'allEnvironments?': 'boolean | null',
                'environments?': 'string[] | null',
                'force?': type('unknown').describe(
                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                ),
                'enabled?': 'boolean | null',
                'hashAttribute?': type('string | null').describe(
                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                ),
                'seed?': type('string | null').describe(
                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                ),
                'hashVersion?': type('1 | 2 | null').describe(
                  'Hash algorithm version for a promoted force rule. Defaults to 2.',
                ),
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          'steps?': type(
            type({
              interval: 'number > 0 | null',
              'actions?': type(
                type({
                  'targetType?': "'feature-rule'",
                  'targetId?': 'string',
                  patch: type({
                    'ruleId?': 'string',
                    'coverage?': type('number >= 0 & number <= 1 | null').describe(
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                    ),
                    'condition?': 'string | null',
                    'savedGroups?': type(
                      type(
                        type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                      ).array(),
                    ).or('null'),
                    'prerequisites?': type(
                      type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
                    ).or('null'),
                    'allEnvironments?': 'boolean | null',
                    'environments?': 'string[] | null',
                    'force?': type('unknown').describe(
                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                    ),
                    'enabled?': 'boolean | null',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ).array(),
              'approvalNotes?': 'string | null',
              'monitored?': 'boolean',
              'holdConditions?': type({
                'minSampleSize?': 'number.integer > 0',
                'requiresApproval?': 'boolean',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          'endActions?': type(
            type({
              'targetType?': "'feature-rule'",
              'targetId?': 'string',
              patch: type({
                'ruleId?': 'string',
                'coverage?': type('number >= 0 & number <= 1 | null').describe(
                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                ),
                'condition?': 'string | null',
                'savedGroups?': type(
                  type(
                    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                  ).array(),
                ).or('null'),
                'prerequisites?': type(
                  type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
                ).or('null'),
                'allEnvironments?': 'boolean | null',
                'environments?': 'string[] | null',
                'force?': type('unknown').describe(
                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                ),
                'enabled?': 'boolean | null',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          'startDate?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
            ),
          'cutoffDate?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
            ),
          'monitoringConfig?': type({
            datasourceId: 'string',
            guardrailMetricIds: type('string[]').and(type('unknown[] >= 1')),
            'signalMetricIds?': 'string[]',
            'updateScheduleMinutes?': 'number >= 10 | null',
            'monitoringMode?': "'auto' | 'manual'",
            'autoUpdate?': 'boolean',
            'srmAction?': "'rollback' | 'hold' | 'warn'",
            'noTrafficAction?': "'rollback' | 'hold' | 'warn'",
            'noTrafficGracePeriodHours?': type('number > 0 | null').describe(
              'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
            ),
            'multipleExposureAction?': "'rollback' | 'hold' | 'warn'",
            'exposureQuery?': type({
              id: type('string').describe("The ID of one of the data source's assignment queries."),
              'identifierType?': type('string | null').describe(
                "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
              ),
              '+': 'reject',
            }).describe(
              'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
            ),
            'exposureQueryId?': type('string').describe(
              'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
            ),
            '+': 'reject',
          }),
          'lockdownConfig?': type({ mode: "'none' | 'locked'", '+': 'reject' }),
          'requiresStartApproval?': 'boolean | null',
          '+': 'reject',
        }).describe(
          'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
        ),
        'schedule?': type({
          'startDate?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
            ),
          'endDate?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
            ),
          '+': 'reject',
        }).describe(
          'Simple start/end date window. For force/rollout rules this creates a standalone ramp action; for experiment-ref/safe-rollout rules this sets legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
        ),
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'allowUnscopedRules?': type('boolean').describe(
          'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/rules/:ruleId',
    describeRoute({
      operationId: 'putFeatureRevisionRuleV2',
      summary: 'Update a rule in a draft revision',
      description:
        'Patches fields on an existing rule (identified by `ruleId`). The rule `type` cannot be changed. Scope can be updated via `allEnvironments` / `environments` patch fields.\n\n**Scheduling:** For `force` and `rollout` rules, update the schedule via `rampSchedule` (multi-step ramp) or `schedule` (simple start/end window) — these manage standalone ramp actions and set `pendingRamp: "create"` on the rule. For `experiment-ref` and `safe-rollout` rules, only `schedule` is supported and updates legacy schedule fields on the rule itself (`rampSchedule` is not available for these rule types).',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource updated',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
        '422': {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  message: 'string',
                  code: "'unscoped_rule'",
                  details: ApiErrorUnscopedRuleDetailsSchema,
                }).describe(
                  "A rule applies to All Environments and All Projects, which the organization doesn't allow without `allowUnscopedRules`",
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        ruleId: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'skipSchemaValidation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
        'ignoreWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `ignoreWarnings` in the request body instead.'),
      }),
    ),
    validator(
      'json',
      type({
        rule: type({
          'description?': type('string').describe(
            'Short note on why the rule exists (e.g. `Beta testers only`).',
          ),
          'enabled?': 'boolean',
          'condition?': 'string',
          'savedGroups?': type(
            type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
          ).array(),
          'prerequisites?': type(
            type({ id: 'string', condition: 'string', '+': 'reject' }),
          ).array(),
          'type?': "'force' | 'rollout' | 'experiment-ref' | 'safe-rollout'",
          'value?': 'string',
          'config?': type('string | null').describe(
            'Force/rollout rules only. Key of a config to back the value (or null to detach). When set, `value` is a JSON override patch merged on top of the config. Omit to leave the existing config backing unchanged.',
          ),
          'sparse?': 'boolean',
          'coverage?': 'number >= 0 & number <= 1',
          'hashAttribute?': 'string',
          'fallbackAttribute?': 'string',
          'seed?': 'string',
          'hashVersion?': '1 | 2',
          'experimentId?': 'string',
          'variations?': type(
            type({
              variationId: 'string',
              value: 'string',
              'config?': type('string | null').describe(
                'Key of a config to back this variation value (or null to detach). When set, `value` is a JSON override patch merged on top of the config.',
              ),
              '+': 'reject',
            }),
          ).array(),
          'controlValue?': 'string',
          'variationValue?': 'string',
          'allEnvironments?': type('boolean').describe(
            'Omit both scope fields to keep the current scope.',
          ),
          'environments?': type('string[]').describe(
            'Environment IDs the rule applies to. Ignored when allEnvironments is true.',
          ),
          '+': 'reject',
        }),
        'rampSchedule?': type({
          'name?': 'string',
          'templateId?': 'string',
          'startActions?': type(
            type({
              'targetType?': "'feature-rule'",
              'targetId?': 'string',
              patch: type({
                'ruleId?': 'string',
                'coverage?': type('number >= 0 & number <= 1 | null').describe(
                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                ),
                'condition?': 'string | null',
                'savedGroups?': type(
                  type(
                    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                  ).array(),
                ).or('null'),
                'prerequisites?': type(
                  type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
                ).or('null'),
                'allEnvironments?': 'boolean | null',
                'environments?': 'string[] | null',
                'force?': type('unknown').describe(
                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                ),
                'enabled?': 'boolean | null',
                'hashAttribute?': type('string | null').describe(
                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                ),
                'seed?': type('string | null').describe(
                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                ),
                'hashVersion?': type('1 | 2 | null').describe(
                  'Hash algorithm version for a promoted force rule. Defaults to 2.',
                ),
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          'steps?': type(
            type({
              interval: 'number > 0 | null',
              'actions?': type(
                type({
                  'targetType?': "'feature-rule'",
                  'targetId?': 'string',
                  patch: type({
                    'ruleId?': 'string',
                    'coverage?': type('number >= 0 & number <= 1 | null').describe(
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                    ),
                    'condition?': 'string | null',
                    'savedGroups?': type(
                      type(
                        type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                      ).array(),
                    ).or('null'),
                    'prerequisites?': type(
                      type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
                    ).or('null'),
                    'allEnvironments?': 'boolean | null',
                    'environments?': 'string[] | null',
                    'force?': type('unknown').describe(
                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                    ),
                    'enabled?': 'boolean | null',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ).array(),
              'approvalNotes?': 'string | null',
              'monitored?': 'boolean',
              'holdConditions?': type({
                'minSampleSize?': 'number.integer > 0',
                'requiresApproval?': 'boolean',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          'endActions?': type(
            type({
              'targetType?': "'feature-rule'",
              'targetId?': 'string',
              patch: type({
                'ruleId?': 'string',
                'coverage?': type('number >= 0 & number <= 1 | null').describe(
                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                ),
                'condition?': 'string | null',
                'savedGroups?': type(
                  type(
                    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                  ).array(),
                ).or('null'),
                'prerequisites?': type(
                  type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
                ).or('null'),
                'allEnvironments?': 'boolean | null',
                'environments?': 'string[] | null',
                'force?': type('unknown').describe(
                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                ),
                'enabled?': 'boolean | null',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          'startDate?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
            ),
          'cutoffDate?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
            ),
          'monitoringConfig?': type({
            datasourceId: 'string',
            guardrailMetricIds: type('string[]').and(type('unknown[] >= 1')),
            'signalMetricIds?': 'string[]',
            'updateScheduleMinutes?': 'number >= 10 | null',
            'monitoringMode?': "'auto' | 'manual'",
            'autoUpdate?': 'boolean',
            'srmAction?': "'rollback' | 'hold' | 'warn'",
            'noTrafficAction?': "'rollback' | 'hold' | 'warn'",
            'noTrafficGracePeriodHours?': type('number > 0 | null').describe(
              'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
            ),
            'multipleExposureAction?': "'rollback' | 'hold' | 'warn'",
            'exposureQuery?': type({
              id: type('string').describe("The ID of one of the data source's assignment queries."),
              'identifierType?': type('string | null').describe(
                "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
              ),
              '+': 'reject',
            }).describe(
              'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
            ),
            'exposureQueryId?': type('string').describe(
              'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
            ),
            '+': 'reject',
          }),
          'lockdownConfig?': type({ mode: "'none' | 'locked'", '+': 'reject' }),
          'requiresStartApproval?': 'boolean | null',
          '+': 'reject',
        }).describe(
          'Multi-step ramp schedule for force/rollout rules. Not supported for experiment-ref or safe-rollout rules. Mutually exclusive with `schedule`.',
        ),
        'schedule?': type({
          'startDate?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Rule is enabled at this time.',
            ),
          'endDate?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". Rule is disabled at this time.',
            ),
          '+': 'reject',
        }).describe(
          'Simple start/end date window. For force/rollout rules this manages a standalone ramp action; for experiment-ref/safe-rollout rules this updates legacy schedule fields on the rule. Mutually exclusive with `rampSchedule`.',
        ),
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'allowUnscopedRules?': type('boolean').describe(
          'When the organization requires rules to target specific environments or Projects, set to true to save a rule that applies to All Environments and All Projects. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/features/:id/revisions/:version/rules/:ruleId',
    describeRoute({
      operationId: 'deleteFeatureRevisionRuleV2',
      summary: 'Delete a rule from a draft revision',
      description:
        'Removes the rule from the revision. Any pending ramp actions for this rule are also cleared.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource deleted',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        ruleId: 'string',
      }),
    ),
    validator(
      'json',
      type({
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/rules/reorder',
    describeRoute({
      operationId: 'postFeatureRevisionRulesReorderV2',
      summary: 'Reorder rules in the revision',
      description:
        'Replaces the flat global rule order. `ruleIds` must contain **exactly** the set of all existing rule IDs in the revision — no additions, omissions, or duplicates.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    validator(
      'json',
      type({
        ruleIds: 'string[]',
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    describeRoute({
      operationId: 'putFeatureRevisionRuleRampScheduleV2',
      summary: 'Set ramp schedule for a rule',
      description:
        'Queues a revision-controlled ramp action for this rule. If the rule already has a live ramp schedule, this stores an `update` action applied on publish; otherwise it stores a `create` action. No live schedule config changes are applied immediately by this endpoint.\n\nYou can build the ramp from a template (`templateId`) and set the rollback anchor (`startState`) in the same request — e.g. pull in a template and pass `startState: { "coverage": 0 }` so a rollback returns the rule to 0%.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource updated',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  revision: FeatureRevisionV2Schema,
                  'warnings?': type('string[]').describe(
                    'Non-fatal advisories about how the request was interpreted.',
                  ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        ruleId: 'string',
      }),
    ),
    validator(
      'json',
      type({
        'name?': 'string',
        'templateId?': 'string',
        'startActions?': type(
          type({
            'targetType?': "'feature-rule'",
            'targetId?': 'string',
            patch: type({
              'ruleId?': 'string',
              'coverage?': type('number >= 0 & number <= 1 | null').describe(
                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
              ),
              'condition?': 'string | null',
              'savedGroups?': type(
                type(
                  type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                ).array(),
              ).or('null'),
              'prerequisites?': type(
                type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
              ).or('null'),
              'allEnvironments?': 'boolean | null',
              'environments?': 'string[] | null',
              'force?': type('unknown').describe(
                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
              ),
              'enabled?': 'boolean | null',
              'hashAttribute?': type('string | null').describe(
                'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
              ),
              'seed?': type('string | null').describe(
                'Hash seed for a promoted force rule. Defaults to the rule id.',
              ),
              'hashVersion?': type('1 | 2 | null').describe(
                'Hash algorithm version for a promoted force rule. Defaults to 2.',
              ),
              '+': 'reject',
            }),
            '+': 'reject',
          }),
        ).array(),
        'steps?': type(
          type({
            interval: 'number > 0 | null',
            'actions?': type(
              type({
                'targetType?': "'feature-rule'",
                'targetId?': 'string',
                patch: type({
                  'ruleId?': 'string',
                  'coverage?': type('number >= 0 & number <= 1 | null').describe(
                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  ),
                  'condition?': 'string | null',
                  'savedGroups?': type(
                    type(
                      type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                    ).array(),
                  ).or('null'),
                  'prerequisites?': type(
                    type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
                  ).or('null'),
                  'allEnvironments?': 'boolean | null',
                  'environments?': 'string[] | null',
                  'force?': type('unknown').describe(
                    'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                  ),
                  'enabled?': 'boolean | null',
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
            ).array(),
            'approvalNotes?': 'string | null',
            'monitored?': 'boolean',
            'holdConditions?': type({
              'minSampleSize?': 'number.integer > 0',
              'requiresApproval?': 'boolean',
              '+': 'reject',
            }),
            '+': 'reject',
          }),
        ).array(),
        'endActions?': type(
          type({
            'targetType?': "'feature-rule'",
            'targetId?': 'string',
            patch: type({
              'ruleId?': 'string',
              'coverage?': type('number >= 0 & number <= 1 | null').describe(
                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
              ),
              'condition?': 'string | null',
              'savedGroups?': type(
                type(
                  type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                ).array(),
              ).or('null'),
              'prerequisites?': type(
                type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
              ).or('null'),
              'allEnvironments?': 'boolean | null',
              'environments?': 'string[] | null',
              'force?': type('unknown').describe(
                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
              ),
              'enabled?': 'boolean | null',
              '+': 'reject',
            }),
            '+': 'reject',
          }),
        ).array(),
        'startDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
          ),
        'cutoffDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.'),
        'monitoringConfig?': type({
          datasourceId: 'string',
          guardrailMetricIds: type('string[]').and(type('unknown[] >= 1')),
          'signalMetricIds?': 'string[]',
          'updateScheduleMinutes?': 'number >= 10 | null',
          'monitoringMode?': "'auto' | 'manual'",
          'autoUpdate?': 'boolean',
          'srmAction?': "'rollback' | 'hold' | 'warn'",
          'noTrafficAction?': "'rollback' | 'hold' | 'warn'",
          'noTrafficGracePeriodHours?': type('number > 0 | null').describe(
            'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
          ),
          'multipleExposureAction?': "'rollback' | 'hold' | 'warn'",
          'exposureQuery?': type({
            id: type('string').describe("The ID of one of the data source's assignment queries."),
            'identifierType?': type('string | null').describe(
              "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
            ),
            '+': 'reject',
          }).describe(
            'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
          ),
          'exposureQueryId?': type('string').describe(
            'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
          ),
          '+': 'reject',
        }),
        'lockdownConfig?': type({ mode: "'none' | 'locked'", '+': 'reject' }),
        'requiresStartApproval?': 'boolean | null',
        'environment?': 'string',
        'startState?': type({
          'coverage?': type('number >= 0 & number <= 1 | null').describe(
            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
          ),
          'condition?': 'string | null',
          'savedGroups?': type(
            type(type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' })).array(),
          ).or('null'),
          'prerequisites?': type(
            type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
          ).or('null'),
          'allEnvironments?': 'boolean | null',
          'environments?': 'string[] | null',
          'force?': type('unknown').describe(
            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
          ),
          'enabled?': 'boolean | null',
          'hashAttribute?': type('string | null').describe(
            'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
          ),
          'seed?': type('string | null').describe(
            'Hash seed for a promoted force rule. Defaults to the rule id.',
          ),
          'hashVersion?': type('1 | 2 | null').describe(
            'Hash algorithm version for a promoted force rule. Defaults to 2.',
          ),
          '+': 'reject',
        }).describe(
          "The rule state to roll back to (the rollback/jump-to-start anchor). Merged onto the rule's current state, so `{ \"coverage\": 0 }` keeps existing targeting but rolls back to 0%. Steps accumulate on it, and it is the only place a plan sets `hashAttribute` (plus optional `seed` and `hashVersion`), which a partial-coverage step on a force rule requires unless the rule has one. On create, omitting it infers the anchor from the rule's current coverage (and returns a warning if that isn't 0%); on update of a live schedule, omitting it leaves the existing anchor unchanged.",
        ),
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/features/:id/revisions/:version/rules/:ruleId/ramp-schedule',
    describeRoute({
      operationId: 'deleteFeatureRevisionRuleRampScheduleV2',
      summary: 'Remove ramp schedule from a rule',
      description:
        'Clears any pending ramp action for this rule. If a live ramp schedule exists, queues a detach that removes it on publish — the rule will show `pendingRamp: "detach"`. If only a pending create exists, it is removed and `pendingRamp` is cleared.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource deleted',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type("'new'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        ruleId: 'string',
      }),
    ),
    validator(
      'json',
      type({
        'revisionTitle?': type('string').describe(
          'Short draft title (e.g. `Enable for beta testers`). Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'revisionComment?': type('string').describe(
          'Markdown. What changed and why, for reviewers. Only used when `version` is "new"; ignored for existing drafts.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/request-review',
    describeRoute({
      operationId: 'postFeatureRevisionRequestReviewV2',
      summary: 'Request review for a draft revision',
      description:
        "Moves the draft into the `pending-review` state and notifies reviewers.\n\nSet `autoPublishOnApproval` to `true` to publish the revision automatically the moment it is approved (GitHub auto-merge model). This requires the org to have auto-publish-on-approval enabled for the feature and the caller to have publish permission; the auto-publish then executes with the caller's authority.\n\nSet `scheduledPublishAt` to a future ISO date-time to defer the auto-publish until that date (it still also requires approval when review is required). Use `scheduledPublishLockEdits` to freeze edits to this draft while the schedule is pending, and `scheduledPublishLockOthers` to block publishing other drafts of this feature in the meantime.\n\nNeither can be set on a draft whose rules would take a draft experiment live, since an automatic publish doesn't start the experiment. Schedule the experiment's start instead; starting it publishes the draft.",
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'comment?': type('string').describe(
          "Markdown. What changed and why, for reviewers. Replaces the draft's comment; leaving it out clears it.",
        ),
        'autoPublishOnApproval?': 'boolean',
        'scheduledPublishAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'scheduledPublishLockEdits?': 'boolean',
        'scheduledPublishLockOthers?': 'boolean',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/schedule-publish',
    describeRoute({
      operationId: 'postFeatureRevisionSchedulePublishV2',
      summary: 'Schedule (or cancel) a deferred publish for a draft revision',
      description:
        "Schedules the draft to publish on or after `scheduledPublishAt`. When approval is required, publishing waits until the draft is also approved. Send `scheduledPublishAt: null` to cancel the schedule.\n\nSet `lockEdits` to prevent content changes while the schedule is pending; rebasing remains allowed. Set `lockOthers` to prevent other drafts of this Feature Flag from being published until this schedule runs or is canceled. The caller needs Publish access, and that access is checked again when the schedule runs. A caller with Bypass draft approvals access can schedule an unapproved draft by sending `bypassApproval: true`. That schedule must be canceled and recreated before it can be changed, and a later edit that would reset an approval also drops the bypass.\n\nA draft whose rules would take a draft experiment live can't be scheduled, since a scheduled publish doesn't start the experiment. Schedule the experiment's start instead; starting it publishes the draft.",
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        scheduledPublishAt: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'When to publish, as an RFC3339 timestamp (e.g. `2026-01-31T09:00:00Z` or `2026-01-31T02:00:00-07:00`), or `null` to cancel a pending schedule.',
          ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'lockEdits?': 'boolean',
        'lockOthers?': 'boolean',
        'bypassApproval?': 'boolean',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/submit-review',
    describeRoute({
      operationId: 'postFeatureRevisionSubmitReviewV2',
      summary: 'Submit a review on a draft revision',
      description:
        'Submits an `approve`, `request-changes`, or `comment` review on the draft. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. Contributors cannot approve their own drafts when `blockSelfApproval` is enabled.\n\nWhen `action` is `approve` and the revision has `autoPublishOnApproval` enabled, the revision is automatically published after approval. The response includes `autoPublished: true` when this happens. Pass `skipAutoPublish: true` to approve without triggering auto-publish.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  revision: FeatureRevisionV2Schema,
                  'autoPublished?': 'boolean',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'comment?': type('string').describe(
          'Markdown. Why you approved, requested changes or commented.',
        ),
        'action?': type("'approve' | 'request-changes' | 'comment'").describe(
          "`approve`, `request-changes` or `comment`. Defaults to `comment`, which doesn't change whether the draft is approved.",
        ),
        'skipAutoPublish?': 'boolean',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/recall-review',
    describeRoute({
      operationId: 'postFeatureRevisionRecallReviewV2',
      summary: 'Recall a review request (revert to draft)',
      description:
        'Retracts the review request, returning the revision from `pending-review`, `changes-requested`, or `approved` back to `draft`. Allowed for any user with draft-management permission on the feature (the same permission required to request review), not only the original requester. Existing review log entries are preserved as audit history but any in-flight reviewer verdicts (Approved / Requested Changes) submitted during this review cycle no longer count — submitting a fresh `request-review` starts a new cycle.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/undo-review',
    describeRoute({
      operationId: 'postFeatureRevisionUndoReviewV2',
      summary: "Undo a reviewer's own review verdict",
      description:
        'Reviewer retracts their own verdict. The verdict belongs to whoever the request acts as; see [Naming who asked](/api/introduction#naming-who-asked). No one can rule on a draft they created. The revision status rewinds to the state implied by the remaining active verdicts from other reviewers: any outstanding `Requested Changes` → `changes-requested`, else any outstanding `Approved` → `approved`, else `pending-review`. Existing review comments are preserved. If the retraction resolves the revision to `approved` and auto-publish-on-approval is armed, the revision is published.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/:version/log',
    describeRoute({
      operationId: 'getFeatureRevisionLogV2',
      summary: 'List the activity log for a revision',
      description:
        'Returns every log entry for the revision — content edits (rules, default value, rebases), review lifecycle events (review requested, approved, changes requested, recalled, undone), comments, and other audit events — sorted oldest-first.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(type({ log: type(LogSchema).array(), '+': 'reject' })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/features/:id/revisions/:version/log/:logId',
    describeRoute({
      operationId: 'putFeatureRevisionLogCommentV2',
      summary: 'Edit the comment text of an owned log entry',
      description:
        "Author of a `Comment`, `Approved`, or `Requested Changes` log entry can rewrite its comment text. The entry's action and other audit-trail metadata remain immutable; this only mutates `value.comment`. Other audit events (e.g. `Review Requested`, system events) are not editable.",
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource updated',
          content: {
            'application/json': { schema: resolver(type({ status: '200', '+': 'reject' })) },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        logId: 'string',
      }),
    ),
    validator(
      'json',
      type({
        comment: type('string').describe('New comment text. Replaces existing comment text.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/features/:id/revisions/:version/log/:logId',
    describeRoute({
      operationId: 'deleteFeatureRevisionLogEntryV2',
      summary: 'Delete an owned revision Comment entry',
      description:
        'Author of a `Comment` log entry can delete it. Verdict entries (Approved, Requested Changes, Review Requested) and other audit-trail events are immutable. To retract a verdict use `/undo-review`; to retract a review request use `/recall-review`.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource deleted',
          content: {
            'application/json': { schema: resolver(type({ status: '200', '+': 'reject' })) },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        logId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/features/:id/revisions/:version/merge-status',
    describeRoute({
      operationId: 'getFeatureRevisionMergeStatusV2',
      summary: 'Get merge status for a draft revision',
      description:
        'Runs the three-way merge between the draft and the current live version without applying it. Conflicts are granular: each conflicting field gets its own key, and rules conflict individually (`rules.<ruleId>`, plus `rules.order` for competing reorders). Pass the returned `liveVersion` as `expectedLiveVersion` when rebasing. Also reports `rebaseRequired` so callers can detect ahead of time whether the publish endpoint will block until the draft is rebased.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  success: 'boolean',
                  liveVersion: type('number').describe(
                    'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
                  ),
                  draftDateUpdated: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
                  ),
                  conflicts: type(ConflictsSchema).array(),
                  'result?': type({
                    'defaultValue?': 'string',
                    'rules?': 'unknown[]',
                    'environmentsEnabled?': type({ '[string]': 'boolean' }),
                    'prerequisites?': type(
                      type({ id: 'string', condition: 'string', '+': 'reject' }),
                    ).array(),
                    'archived?': 'boolean',
                    'metadata?': type({ 'releaseType?': 'string', 'riskLevel?': 'string' }).narrow(
                      (data) =>
                        Object.entries(data).every(
                          ([key, value]) =>
                            ['releaseType', 'riskLevel'].includes(key) ||
                            type('unknown').allows(value),
                        ),
                    ),
                    'holdout?': type(type({ id: 'string', value: 'string', '+': 'reject' })).or(
                      'null',
                    ),
                    '+': 'reject',
                  }),
                  rebaseRequired: type('boolean').describe(
                    'Whether the draft must be rebased before it can be published. This is true when the merge has conflicts, or when the organization requires rebasing and the draft or its approval is out of date. If there are no conflicts, a caller with Bypass draft approvals access can send `ignoreWarnings: true` to force-publish instead.',
                  ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/rebase/preview',
    describeRoute({
      operationId: 'postFeatureRevisionRebasePreviewV2',
      summary: 'Preview a rebase without applying it',
      description:
        'Dry-run of the rebase: runs the same three-way merge with the supplied `conflictResolutions` and returns every conflict (resolved and unresolved) plus the merged result once all are resolved — without modifying the draft. Use it to iterate on resolutions before committing them via the rebase endpoint.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  success: 'boolean',
                  liveVersion: type('number').describe(
                    'The current live version the merge was computed against. Echo this back as `expectedLiveVersion` when rebasing.',
                  ),
                  draftDateUpdated: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    "The draft's last-modified timestamp at merge time. Echo this back as `expectedDraftDateUpdated` when rebasing to guard against concurrent draft edits.",
                  ),
                  conflicts: type(ConflictsSchema).array(),
                  'result?': type({
                    'defaultValue?': 'string',
                    'rules?': 'unknown[]',
                    'environmentsEnabled?': type({ '[string]': 'boolean' }),
                    'prerequisites?': type(
                      type({ id: 'string', condition: 'string', '+': 'reject' }),
                    ).array(),
                    'archived?': 'boolean',
                    'metadata?': type({ 'releaseType?': 'string', 'riskLevel?': 'string' }).narrow(
                      (data) =>
                        Object.entries(data).every(
                          ([key, value]) =>
                            ['releaseType', 'riskLevel'].includes(key) ||
                            type('unknown').allows(value),
                        ),
                    ),
                    'holdout?': type(type({ id: 'string', value: 'string', '+': 'reject' })).or(
                      'null',
                    ),
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'conflictResolutions?': type({ '[string]': "'overwrite' | 'discard'" }).describe(
          "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
        ),
        'expectedLiveVersion?': type('number.integer').describe(
          'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
        ),
        'expectedDraftDateUpdated?': type('string').describe(
          "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/rebase',
    describeRoute({
      operationId: 'postFeatureRevisionRebaseV2',
      summary: 'Rebase a draft revision onto the current live version',
      description:
        "Updates the draft's base revision to match the currently-live revision, applying the draft's changes on top. Supply `conflictResolutions` to resolve conflicting items individually — including per-rule (`rules.<ruleId>`) and rule-order (`rules.order`) conflicts. Supply `expectedLiveVersion` and/or `expectedDraftDateUpdated` (both returned by merge-status and rebase preview) to fail fast with `409` if either side changes between conflict review and submission. Unresolved conflicts also respond with `409`.",
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'conflictResolutions?': type({ '[string]': "'overwrite' | 'discard'" }).describe(
          "Map of conflict key → resolution. Keys come from the returned conflicts: `defaultValue`, `prerequisites`, `archived`, `holdout`, `environmentsEnabled.<env>`, `metadata.<field>`, `rules.<ruleId>`, and `rules.order`. `overwrite` keeps the draft's version of that item; `discard` keeps live's. The blanket `rules` key applies one strategy to all rule-level conflicts.",
        ),
        'expectedLiveVersion?': type('number.integer').describe(
          'Optimistic-concurrency guard: the live version the resolutions were authored against (as returned by merge-status or rebase preview). If live has since moved, the request fails with `409` instead of applying resolutions to different conflicts.',
        ),
        'expectedDraftDateUpdated?': type('string').describe(
          "Optimistic-concurrency guard for the draft side: the draft's `draftDateUpdated` timestamp as returned by merge-status or rebase preview. If the draft has been modified since (e.g. by a co-author), the request fails with `409` instead of applying resolutions against changed draft content.",
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/publish',
    describeRoute({
      operationId: 'postFeatureRevisionPublishV2',
      summary: 'Publish a draft revision',
      description:
        'Publishes the draft and makes its changes live. The caller needs Publish access for every affected environment. When approval is required, the draft must be approved unless the caller has Bypass draft approvals access. If the organization requires rebasing, an out-of-date draft must be rebased first; an authorized caller can instead send `ignoreWarnings: true` to force-publish it. Any pending ramp actions in `pendingRamp` are applied as part of the same operation. A 422 response lists every blocking gate and the available resolution.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  revision: FeatureRevisionV2Schema,
                  'bypassedGates?': type(BypassedGatesSchema)
                    .array()
                    .describe(
                      "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'skipSchemaValidation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
        'ignoreWarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Deprecated — pass `ignoreWarnings` in the request body instead.'),
      }),
    ),
    validator(
      'json',
      type({
        'comment?': type('string').describe(
          "Note recorded in the audit log for this publish. Also becomes the draft's comment if the draft has none; otherwise the existing draft comment is kept.",
        ),
        'bypassApproval?': type('boolean').describe(
          'Deprecated and ignored. Approval is bypassed automatically when the caller has Bypass draft approvals access for this resource or when the organization enables the REST API approval bypass. Otherwise, the revision must be approved before it can be published.',
        ),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/discard',
    describeRoute({
      operationId: 'postFeatureRevisionDiscardV2',
      summary: 'Discard a draft revision',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/reopen',
    describeRoute({
      operationId: 'postFeatureRevisionReopenV2',
      summary: 'Reopen a discarded revision as a draft',
      description:
        'Returns a `discarded` revision to `draft` status so it can be edited, reviewed, and published. Prior review state is not restored — the draft must go back through review if approvals are required.',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ revision: FeatureRevisionV2Schema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/revisions/:version/revert',
    describeRoute({
      operationId: 'postFeatureRevisionRevertV2',
      summary: 'Revert the feature to a prior revision',
      tags: ['feature-revisions-v2'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  revision: FeatureRevisionV2Schema,
                  'bypassedGates?': type(BypassedGatesSchema)
                    .array()
                    .describe(
                      "Gates that would have blocked this publish but were bypassed by the caller's authority. Present only when at least one gate was bypassed.",
                    ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'strategy?': "'draft' | 'publish'",
        'comment?': type('string').describe('Markdown. What changed and why, for reviewers.'),
        'title?': type('string').describe('Short draft title (e.g. `Enable for beta testers`).'),
        'ignoreWarnings?': type('boolean').describe(
          'Set to true to acknowledge the warnings listed in a blocked response and continue. This covers experiment guards, locked dependents, and references affected by an archive. When the organization treats schema failures as warnings, it also covers schema and invariant warnings. It never bypasses a rejected Custom Hook. On revision publish endpoints, it can also force-publish an out-of-date draft when the caller has Bypass draft approvals access. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipSchemaValidation?': type('boolean').describe(
          'Set to true to publish despite schema validation errors, failed invariants, or schema changes that invalidate dependent resources. This does not bypass a rejected Custom Hook; use `skipHooks` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        'skipHooks?': type('boolean').describe(
          'Set to true to publish despite a Custom Hook rejection. This does not bypass schema validation; use `skipSchemaValidation` for that. The caller must have Bypass draft approvals access for Feature Flags, Configs, and Constants in every Project. Otherwise, this field is ignored. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dashboards',
    describeRoute({
      operationId: 'createDashboardV2',
      summary: 'Create a single dashboard',
      tags: ['Dashboards'],
      responses: {
        '200': {
          description: 'Resource created',
          content: {
            'application/json': {
              schema: resolver(type({ dashboard: DashboardSchema, '+': 'reject' })),
            },
          },
        },
        '202': ConfirmationHeldResponse,
      },
    }),
    validator(
      'json',
      type({
        title: type('string').describe('The display name of the Dashboard'),
        editLevel: type("'published' | 'private'").describe(
          'Dashboards that are "published" are editable by organization members with appropriate permissions',
        ),
        shareLevel: type("'published' | 'private'").describe(
          'General Dashboards only. Dashboards that are "published" are viewable by organization members with appropriate permissions',
        ),
        enableAutoUpdates: type('boolean').describe(
          'If enabled for a General Dashboard, also requires an updateSchedule',
        ),
        'updateSchedule?': type(type({ type: "'stale'", hours: 'number', '+': 'reject' }))
          .or(type({ type: "'cron'", cron: 'string', '+': 'reject' }))
          .describe(
            'General Dashboards only. Experiment Dashboards update based on the parent experiment instead',
          ),
        'experimentId?': type('string').describe(
          'The parent experiment for an Experiment Dashboard, or undefined for a general dashboard',
        ),
        'projects?': type('string[]').describe(
          "General Dashboards only, Experiment Dashboards use the experiment's projects",
        ),
        'globalControls?': type({
          'dateRange?': type({
            predefined:
              "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
            'lookbackValue?': 'number | null',
            'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
            'startDate?': 'string | null',
            'endDate?': 'string | null',
            '+': 'reject',
          }),
          'dateGranularity?': "'auto' | 'hour' | 'day' | 'week' | 'month' | 'year'",
          'projects?': 'string[]',
          'experimentSearchString?': 'string',
          '+': 'reject',
        }),
        'comparison?': type({
          enabled: 'boolean',
          'mode?':
            "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
          'previousTimeFrame?': type({
            predefined:
              "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
            'lookbackValue?': 'number | null',
            'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
            'startDate?': 'string | null',
            'endDate?': 'string | null',
            '+': 'reject',
          }),
          '+': 'reject',
        }).describe(
          'Dashboard-wide compare-to-previous-period. Takes precedence over any per-block comparison.',
        ),
        blocks: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            type: "'markdown'",
                                            title: 'string',
                                            description: 'string',
                                            'snapshotId?': 'string',
                                            'layout?': type({
                                              x: 'number.integer >= 0 & number.integer <= 23',
                                              y: 'number.integer >= 0',
                                              w: 'number.integer >= 1 & number.integer <= 24',
                                              h: 'number.integer >= 1',
                                              'static?': 'boolean',
                                              '+': 'reject',
                                            }),
                                            content: 'string',
                                            '+': 'reject',
                                          }),
                                        ).or(
                                          type({
                                            type: "'experiment-metadata'",
                                            title: 'string',
                                            description: 'string',
                                            'snapshotId?': 'string',
                                            'layout?': type({
                                              x: 'number.integer >= 0 & number.integer <= 23',
                                              y: 'number.integer >= 0',
                                              w: 'number.integer >= 1 & number.integer <= 24',
                                              h: 'number.integer >= 1',
                                              'static?': 'boolean',
                                              '+': 'reject',
                                            }),
                                            experimentId: 'string',
                                            showDescription: 'boolean',
                                            showHypothesis: 'boolean',
                                            showVariationImages: 'boolean',
                                            'variationIds?': 'string[]',
                                            '+': 'reject',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          type: "'experiment-metric'",
                                          title: 'string',
                                          description: 'string',
                                          snapshotId: 'string',
                                          'layout?': type({
                                            x: 'number.integer >= 0 & number.integer <= 23',
                                            y: 'number.integer >= 0',
                                            w: 'number.integer >= 1 & number.integer <= 24',
                                            h: 'number.integer >= 1',
                                            'static?': 'boolean',
                                            '+': 'reject',
                                          }),
                                          experimentId: 'string',
                                          metricIds: 'string[]',
                                          variationIds: 'string[]',
                                          baselineRow: 'number',
                                          differenceType: "'absolute' | 'relative' | 'scaled'",
                                          columnsFilter: type(
                                            "'Metric & Variation Names' | 'Baseline Average' | 'Variation Averages' | 'Chance to Win' | 'CI Graph' | 'Lift'",
                                          ).array(),
                                          sliceTagsFilter: 'string[]',
                                          metricTagFilter: 'string[]',
                                          sortBy:
                                            "'metrics' | 'metricTags' | 'significance' | 'change' | null",
                                          sortDirection: "'asc' | 'desc' | null",
                                          '+': 'reject',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        type: "'metric-experiments'",
                                        title: 'string',
                                        description: 'string',
                                        'snapshotId?': 'string',
                                        'layout?': type({
                                          x: 'number.integer >= 0 & number.integer <= 23',
                                          y: 'number.integer >= 0',
                                          w: 'number.integer >= 1 & number.integer <= 24',
                                          h: 'number.integer >= 1',
                                          'static?': 'boolean',
                                          '+': 'reject',
                                        }),
                                        metricId: 'string',
                                        projects: 'string[]',
                                        experimentSearchString: 'string',
                                        differenceType: "'absolute' | 'relative' | 'scaled'",
                                        bandits: 'boolean',
                                        'startDateRange?': type({
                                          predefined:
                                            "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                          'lookbackValue?': 'number | null',
                                          'lookbackUnit?':
                                            "'hour' | 'day' | 'week' | 'month' | null",
                                          'startDate?': 'string | null',
                                          'endDate?': 'string | null',
                                          '+': 'reject',
                                        }),
                                        'endDateRange?': type({
                                          predefined:
                                            "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                          'lookbackValue?': 'number | null',
                                          'lookbackUnit?':
                                            "'hour' | 'day' | 'week' | 'month' | null",
                                          'startDate?': 'string | null',
                                          'endDate?': 'string | null',
                                          '+': 'reject',
                                        }),
                                        'columns?': type(
                                          type({ id: 'string', visible: 'boolean', '+': 'reject' }),
                                        ).array(),
                                        'globalControlSettings?': type({
                                          'dateRange?': 'boolean',
                                          'projects?': 'boolean',
                                          'experimentSearchString?': 'boolean',
                                          '+': 'reject',
                                        }),
                                        '+': 'reject',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      type: "'experiments-scaled-impact'",
                                      title: 'string',
                                      description: 'string',
                                      'snapshotId?': 'string',
                                      'layout?': type({
                                        x: 'number.integer >= 0 & number.integer <= 23',
                                        y: 'number.integer >= 0',
                                        w: 'number.integer >= 1 & number.integer <= 24',
                                        h: 'number.integer >= 1',
                                        'static?': 'boolean',
                                        '+': 'reject',
                                      }),
                                      dateRange: type({
                                        predefined:
                                          "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                        'lookbackValue?': 'number | null',
                                        'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                                        'startDate?': 'string | null',
                                        'endDate?': 'string | null',
                                        '+': 'reject',
                                      }),
                                      projects: 'string[]',
                                      'experimentSearchString?': 'string',
                                      'comparison?': type({
                                        enabled: 'boolean',
                                        'mode?':
                                          "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                                        'previousTimeFrame?': type({
                                          predefined:
                                            "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                          'lookbackValue?': 'number | null',
                                          'lookbackUnit?':
                                            "'hour' | 'day' | 'week' | 'month' | null",
                                          'startDate?': 'string | null',
                                          'endDate?': 'string | null',
                                          '+': 'reject',
                                        }),
                                        '+': 'reject',
                                      }),
                                      'globalControlSettings?': type({
                                        'dateRange?': 'boolean',
                                        'projects?': 'boolean',
                                        'experimentSearchString?': 'boolean',
                                        '+': 'reject',
                                      }),
                                      metricId: 'string',
                                      '+': 'reject',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    type: "'experiments-win-rate'",
                                    title: 'string',
                                    description: 'string',
                                    'snapshotId?': 'string',
                                    'layout?': type({
                                      x: 'number.integer >= 0 & number.integer <= 23',
                                      y: 'number.integer >= 0',
                                      w: 'number.integer >= 1 & number.integer <= 24',
                                      h: 'number.integer >= 1',
                                      'static?': 'boolean',
                                      '+': 'reject',
                                    }),
                                    dateRange: type({
                                      predefined:
                                        "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                      'lookbackValue?': 'number | null',
                                      'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                                      'startDate?': 'string | null',
                                      'endDate?': 'string | null',
                                      '+': 'reject',
                                    }),
                                    projects: 'string[]',
                                    'experimentSearchString?': 'string',
                                    'comparison?': type({
                                      enabled: 'boolean',
                                      'mode?':
                                        "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                                      'previousTimeFrame?': type({
                                        predefined:
                                          "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                        'lookbackValue?': 'number | null',
                                        'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                                        'startDate?': 'string | null',
                                        'endDate?': 'string | null',
                                        '+': 'reject',
                                      }),
                                      '+': 'reject',
                                    }),
                                    'globalControlSettings?': type({
                                      'dateRange?': 'boolean',
                                      'projects?': 'boolean',
                                      'experimentSearchString?': 'boolean',
                                      '+': 'reject',
                                    }),
                                    showProjectBreakdown: 'boolean',
                                    '+': 'reject',
                                  }),
                                ),
                              ).or(
                                type({
                                  type: "'experiments-status'",
                                  title: 'string',
                                  description: 'string',
                                  'snapshotId?': 'string',
                                  'layout?': type({
                                    x: 'number.integer >= 0 & number.integer <= 23',
                                    y: 'number.integer >= 0',
                                    w: 'number.integer >= 1 & number.integer <= 24',
                                    h: 'number.integer >= 1',
                                    'static?': 'boolean',
                                    '+': 'reject',
                                  }),
                                  dateRange: type({
                                    predefined:
                                      "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                    'lookbackValue?': 'number | null',
                                    'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                                    'startDate?': 'string | null',
                                    'endDate?': 'string | null',
                                    '+': 'reject',
                                  }),
                                  projects: 'string[]',
                                  'experimentSearchString?': 'string',
                                  'comparison?': type({
                                    enabled: 'boolean',
                                    'mode?':
                                      "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                                    'previousTimeFrame?': type({
                                      predefined:
                                        "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                      'lookbackValue?': 'number | null',
                                      'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                                      'startDate?': 'string | null',
                                      'endDate?': 'string | null',
                                      '+': 'reject',
                                    }),
                                    '+': 'reject',
                                  }),
                                  'globalControlSettings?': type({
                                    'dateRange?': 'boolean',
                                    'projects?': 'boolean',
                                    'experimentSearchString?': 'boolean',
                                    '+': 'reject',
                                  }),
                                  'dateGranularity?':
                                    "'auto' | 'hour' | 'day' | 'week' | 'month' | 'year'",
                                  '+': 'reject',
                                }),
                              ),
                            ).or(
                              type({
                                type: "'experiment-dimension'",
                                title: 'string',
                                description: 'string',
                                snapshotId: 'string',
                                'layout?': type({
                                  x: 'number.integer >= 0 & number.integer <= 23',
                                  y: 'number.integer >= 0',
                                  w: 'number.integer >= 1 & number.integer <= 24',
                                  h: 'number.integer >= 1',
                                  'static?': 'boolean',
                                  '+': 'reject',
                                }),
                                experimentId: 'string',
                                dimensionId: 'string',
                                dimensionValues: 'string[]',
                                metricIds: 'string[]',
                                variationIds: 'string[]',
                                baselineRow: 'number',
                                differenceType: "'absolute' | 'relative' | 'scaled'",
                                columnsFilter: type(
                                  "'Metric & Variation Names' | 'Baseline Average' | 'Variation Averages' | 'Chance to Win' | 'CI Graph' | 'Lift'",
                                ).array(),
                                metricTagFilter: 'string[]',
                                sortBy:
                                  "'metrics' | 'metricTags' | 'significance' | 'change' | null",
                                sortDirection: "'asc' | 'desc' | null",
                                '+': 'reject',
                              }),
                            ),
                          ).or(
                            type({
                              type: "'experiment-time-series'",
                              title: 'string',
                              description: 'string',
                              snapshotId: 'string',
                              'layout?': type({
                                x: 'number.integer >= 0 & number.integer <= 23',
                                y: 'number.integer >= 0',
                                w: 'number.integer >= 1 & number.integer <= 24',
                                h: 'number.integer >= 1',
                                'static?': 'boolean',
                                '+': 'reject',
                              }),
                              experimentId: 'string',
                              'metricId?': 'string',
                              metricIds: 'string[]',
                              variationIds: 'string[]',
                              differenceType: "'absolute' | 'relative' | 'scaled'",
                              sliceTagsFilter: 'string[]',
                              metricTagFilter: 'string[]',
                              sortBy: "'metrics' | 'metricTags' | 'significance' | 'change' | null",
                              sortDirection: "'asc' | 'desc' | null",
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            type: "'experiment-traffic'",
                            title: 'string',
                            description: 'string',
                            'snapshotId?': 'string',
                            'layout?': type({
                              x: 'number.integer >= 0 & number.integer <= 23',
                              y: 'number.integer >= 0',
                              w: 'number.integer >= 1 & number.integer <= 24',
                              h: 'number.integer >= 1',
                              'static?': 'boolean',
                              '+': 'reject',
                            }),
                            experimentId: 'string',
                            showTable: 'boolean',
                            showTimeseries: 'boolean',
                            '+': 'reject',
                          }),
                        ),
                      ).or(
                        type({
                          type: "'sql-explorer'",
                          title: 'string',
                          description: 'string',
                          'snapshotId?': 'string',
                          'layout?': type({
                            x: 'number.integer >= 0 & number.integer <= 23',
                            y: 'number.integer >= 0',
                            w: 'number.integer >= 1 & number.integer <= 24',
                            h: 'number.integer >= 1',
                            'static?': 'boolean',
                            '+': 'reject',
                          }),
                          savedQueryId: 'string',
                          'dataVizConfigIndex?': 'number',
                          blockConfig: 'string[]',
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        type: "'metric-explorer'",
                        title: 'string',
                        description: 'string',
                        'snapshotId?': 'string',
                        'layout?': type({
                          x: 'number.integer >= 0 & number.integer <= 23',
                          y: 'number.integer >= 0',
                          w: 'number.integer >= 1 & number.integer <= 24',
                          h: 'number.integer >= 1',
                          'static?': 'boolean',
                          '+': 'reject',
                        }),
                        factMetricId: 'string',
                        visualizationType: "'histogram' | 'bigNumber' | 'timeseries'",
                        valueType: "'avg' | 'sum'",
                        metricAnalysisId: 'string',
                        'comparison?': type({
                          enabled: 'boolean',
                          'mode?':
                            "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                          'previousTimeFrame?': type({
                            predefined:
                              "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                            'lookbackValue?': 'number | null',
                            'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                            'startDate?': 'string | null',
                            'endDate?': 'string | null',
                            '+': 'reject',
                          }),
                          '+': 'reject',
                        }),
                        'comparisonMetricAnalysisId?': 'string',
                        analysisSettings: type({
                          userIdType: 'string',
                          lookbackDays: 'number',
                          populationType:
                            "'metric' | 'factTable' | 'exposureQuery' | 'population' | 'segment'",
                          populationId: 'string | null',
                          'additionalNumeratorFilters?': 'string[]',
                          'additionalDenominatorFilters?': 'string[]',
                          startDate: 'string',
                          endDate: 'string',
                          '+': 'reject',
                        }),
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      type: "'metric-exploration'",
                      title: 'string',
                      description: 'string',
                      'snapshotId?': 'string',
                      'layout?': type({
                        x: 'number.integer >= 0 & number.integer <= 23',
                        y: 'number.integer >= 0',
                        w: 'number.integer >= 1 & number.integer <= 24',
                        h: 'number.integer >= 1',
                        'static?': 'boolean',
                        '+': 'reject',
                      }),
                      'comparison?': type({
                        enabled: 'boolean',
                        'mode?':
                          "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                        'previousTimeFrame?': type({
                          predefined:
                            "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                          'lookbackValue?': 'number | null',
                          'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                          'startDate?': 'string | null',
                          'endDate?': 'string | null',
                          '+': 'reject',
                        }),
                        '+': 'reject',
                      }),
                      'comparisonExplorerAnalysisId?': 'string',
                      'globalControlSettings?': type({ 'dateRange?': 'boolean', '+': 'reject' }),
                      config: type({
                        datasource: type('string').describe('ID of the datasource to query'),
                        dimensions: type(
                          type(
                            type(
                              type(
                                type({
                                  dimensionType: "'date'",
                                  column: 'string | null',
                                  dateGranularity:
                                    "'auto' | 'hour' | 'day' | 'week' | 'month' | 'year'",
                                  '+': 'reject',
                                }),
                              ).or(
                                type({
                                  dimensionType: "'dynamic'",
                                  column: 'string | null',
                                  maxValues: 'number',
                                  '+': 'reject',
                                }),
                              ),
                            ).or(
                              type({
                                dimensionType: "'static'",
                                column: 'string',
                                values: 'string[]',
                                '+': 'reject',
                              }),
                            ),
                          ).or(
                            type({
                              dimensionType: "'slice'",
                              slices: type(
                                type({
                                  name: 'string',
                                  filters: type(
                                    type({
                                      operator: type.enumerated(
                                        '=',
                                        '!=',
                                        '<',
                                        '<=',
                                        '>',
                                        '>=',
                                        'between',
                                        'not_between',
                                        'in',
                                        'not_in',
                                        'contains',
                                        'not_contains',
                                        'matches_pattern',
                                        'not_matches_pattern',
                                        'starts_with',
                                        'ends_with',
                                        'is_null',
                                        'not_null',
                                        'is_true',
                                        'is_false',
                                        'sql_expr',
                                        'saved_filter',
                                      ),
                                      'column?': 'string',
                                      'values?': 'string[]',
                                      '+': 'reject',
                                    }),
                                  ).array(),
                                  '+': 'reject',
                                }),
                              ).array(),
                              '+': 'reject',
                            }),
                          ),
                        ).array(),
                        chartType:
                          "'line' | 'area' | 'timeseries-table' | 'table' | 'bar' | 'stackedBar' | 'horizontalBar' | 'stackedHorizontalBar' | 'bigNumber' | 'rawTable'",
                        dateRange: type({
                          predefined:
                            "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                          'lookbackValue?': 'number | null',
                          'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                          'startDate?': 'string | null',
                          'endDate?': 'string | null',
                          '+': 'reject',
                        }),
                        'showAs?': type(
                          "'total' | 'per_unit' | 'percent_of_population' | 'per_population_member'",
                        ).describe('Deprecated: use `showAs` on each metric value.'),
                        'chartSettings?': type({
                          'categoryAxisLabel?': 'string',
                          'valueAxisLabel?': 'string',
                          'anchorYAxisToZero?': type('boolean').describe(
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                          ),
                          'separateValueCharts?': type('boolean').describe(
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                          ),
                          '+': 'reject',
                        }),
                        type: "'metric'",
                        dataset: type({
                          type: "'metric'",
                          values: type(
                            type({
                              name: 'string',
                              rowFilters: type(
                                type({
                                  operator: type.enumerated(
                                    '=',
                                    '!=',
                                    '<',
                                    '<=',
                                    '>',
                                    '>=',
                                    'between',
                                    'not_between',
                                    'in',
                                    'not_in',
                                    'contains',
                                    'not_contains',
                                    'matches_pattern',
                                    'not_matches_pattern',
                                    'starts_with',
                                    'ends_with',
                                    'is_null',
                                    'not_null',
                                    'is_true',
                                    'is_false',
                                    'sql_expr',
                                    'saved_filter',
                                  ),
                                  'column?': 'string',
                                  'values?': 'string[]',
                                  '+': 'reject',
                                }),
                              ).array(),
                              type: "'metric'",
                              metricId: 'string',
                              unit: 'string | null',
                              denominatorUnit: 'string | null',
                              'showAs?': type(
                                "'total' | 'per_unit' | 'percent_of_population' | 'per_population_member'",
                              ).describe(
                                "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                              ),
                              '+': 'reject',
                            }),
                          ).array(),
                          'population?': ExplorationPopulationSchema.describe(
                            "**Beta** — this field is new and may change in backwards-incompatible ways. A saved Population applied to every metric in the request. Only proportion and mean metrics on the Population's Fact Table are supported, and mean metrics can't use percentile capping; the request is rejected if any metric is incompatible.",
                          ),
                          '+': 'reject',
                        }),
                        '+': 'reject',
                      }),
                      'explorerAnalysisId?': type('string').describe(
                        'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                      ),
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    type: "'fact-table-exploration'",
                    title: 'string',
                    description: 'string',
                    'snapshotId?': 'string',
                    'layout?': type({
                      x: 'number.integer >= 0 & number.integer <= 23',
                      y: 'number.integer >= 0',
                      w: 'number.integer >= 1 & number.integer <= 24',
                      h: 'number.integer >= 1',
                      'static?': 'boolean',
                      '+': 'reject',
                    }),
                    'comparison?': type({
                      enabled: 'boolean',
                      'mode?':
                        "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                      'previousTimeFrame?': type({
                        predefined:
                          "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                        'lookbackValue?': 'number | null',
                        'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                        'startDate?': 'string | null',
                        'endDate?': 'string | null',
                        '+': 'reject',
                      }),
                      '+': 'reject',
                    }),
                    'comparisonExplorerAnalysisId?': 'string',
                    'globalControlSettings?': type({ 'dateRange?': 'boolean', '+': 'reject' }),
                    config: type({
                      datasource: type('string').describe('ID of the datasource to query'),
                      dimensions: type(
                        type(
                          type(
                            type(
                              type({
                                dimensionType: "'date'",
                                column: 'string | null',
                                dateGranularity:
                                  "'auto' | 'hour' | 'day' | 'week' | 'month' | 'year'",
                                '+': 'reject',
                              }),
                            ).or(
                              type({
                                dimensionType: "'dynamic'",
                                column: 'string | null',
                                maxValues: 'number',
                                '+': 'reject',
                              }),
                            ),
                          ).or(
                            type({
                              dimensionType: "'static'",
                              column: 'string',
                              values: 'string[]',
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            dimensionType: "'slice'",
                            slices: type(
                              type({
                                name: 'string',
                                filters: type(
                                  type({
                                    operator: type.enumerated(
                                      '=',
                                      '!=',
                                      '<',
                                      '<=',
                                      '>',
                                      '>=',
                                      'between',
                                      'not_between',
                                      'in',
                                      'not_in',
                                      'contains',
                                      'not_contains',
                                      'matches_pattern',
                                      'not_matches_pattern',
                                      'starts_with',
                                      'ends_with',
                                      'is_null',
                                      'not_null',
                                      'is_true',
                                      'is_false',
                                      'sql_expr',
                                      'saved_filter',
                                    ),
                                    'column?': 'string',
                                    'values?': 'string[]',
                                    '+': 'reject',
                                  }),
                                ).array(),
                                '+': 'reject',
                              }),
                            ).array(),
                            '+': 'reject',
                          }),
                        ),
                      ).array(),
                      chartType:
                        "'line' | 'area' | 'timeseries-table' | 'table' | 'bar' | 'stackedBar' | 'horizontalBar' | 'stackedHorizontalBar' | 'bigNumber' | 'rawTable'",
                      dateRange: type({
                        predefined:
                          "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                        'lookbackValue?': 'number | null',
                        'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                        'startDate?': 'string | null',
                        'endDate?': 'string | null',
                        '+': 'reject',
                      }),
                      'showAs?': type(
                        "'total' | 'per_unit' | 'percent_of_population' | 'per_population_member'",
                      ).describe('Deprecated: use `showAs` on each metric value.'),
                      'chartSettings?': type({
                        'categoryAxisLabel?': 'string',
                        'valueAxisLabel?': 'string',
                        'anchorYAxisToZero?': type('boolean').describe(
                          'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        ),
                        'separateValueCharts?': type('boolean').describe(
                          'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        ),
                        '+': 'reject',
                      }),
                      type: "'fact_table'",
                      dataset: type({
                        type: "'fact_table'",
                        factTableId: 'string | null',
                        values: type(
                          type({
                            name: 'string',
                            rowFilters: type(
                              type({
                                operator: type.enumerated(
                                  '=',
                                  '!=',
                                  '<',
                                  '<=',
                                  '>',
                                  '>=',
                                  'between',
                                  'not_between',
                                  'in',
                                  'not_in',
                                  'contains',
                                  'not_contains',
                                  'matches_pattern',
                                  'not_matches_pattern',
                                  'starts_with',
                                  'ends_with',
                                  'is_null',
                                  'not_null',
                                  'is_true',
                                  'is_false',
                                  'sql_expr',
                                  'saved_filter',
                                ),
                                'column?': 'string',
                                'values?': 'string[]',
                                '+': 'reject',
                              }),
                            ).array(),
                            type: "'fact_table'",
                            valueType: "'unit_count' | 'count' | 'sum'",
                            valueColumn: 'string | null',
                            unit: 'string | null',
                            '+': 'reject',
                          }),
                        ).array(),
                        '+': 'reject',
                      }),
                      '+': 'reject',
                    }),
                    'explorerAnalysisId?': type('string').describe(
                      'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                    ),
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  type: "'data-source-exploration'",
                  title: 'string',
                  description: 'string',
                  'snapshotId?': 'string',
                  'layout?': type({
                    x: 'number.integer >= 0 & number.integer <= 23',
                    y: 'number.integer >= 0',
                    w: 'number.integer >= 1 & number.integer <= 24',
                    h: 'number.integer >= 1',
                    'static?': 'boolean',
                    '+': 'reject',
                  }),
                  'comparison?': type({
                    enabled: 'boolean',
                    'mode?':
                      "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                    'previousTimeFrame?': type({
                      predefined:
                        "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                      'lookbackValue?': 'number | null',
                      'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                      'startDate?': 'string | null',
                      'endDate?': 'string | null',
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                  'comparisonExplorerAnalysisId?': 'string',
                  'globalControlSettings?': type({ 'dateRange?': 'boolean', '+': 'reject' }),
                  config: type({
                    datasource: type('string').describe('ID of the datasource to query'),
                    dimensions: type(
                      type(
                        type(
                          type(
                            type({
                              dimensionType: "'date'",
                              column: 'string | null',
                              dateGranularity:
                                "'auto' | 'hour' | 'day' | 'week' | 'month' | 'year'",
                              '+': 'reject',
                            }),
                          ).or(
                            type({
                              dimensionType: "'dynamic'",
                              column: 'string | null',
                              maxValues: 'number',
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            dimensionType: "'static'",
                            column: 'string',
                            values: 'string[]',
                            '+': 'reject',
                          }),
                        ),
                      ).or(
                        type({
                          dimensionType: "'slice'",
                          slices: type(
                            type({
                              name: 'string',
                              filters: type(
                                type({
                                  operator: type.enumerated(
                                    '=',
                                    '!=',
                                    '<',
                                    '<=',
                                    '>',
                                    '>=',
                                    'between',
                                    'not_between',
                                    'in',
                                    'not_in',
                                    'contains',
                                    'not_contains',
                                    'matches_pattern',
                                    'not_matches_pattern',
                                    'starts_with',
                                    'ends_with',
                                    'is_null',
                                    'not_null',
                                    'is_true',
                                    'is_false',
                                    'sql_expr',
                                    'saved_filter',
                                  ),
                                  'column?': 'string',
                                  'values?': 'string[]',
                                  '+': 'reject',
                                }),
                              ).array(),
                              '+': 'reject',
                            }),
                          ).array(),
                          '+': 'reject',
                        }),
                      ),
                    ).array(),
                    chartType:
                      "'line' | 'area' | 'timeseries-table' | 'table' | 'bar' | 'stackedBar' | 'horizontalBar' | 'stackedHorizontalBar' | 'bigNumber' | 'rawTable'",
                    dateRange: type({
                      predefined:
                        "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                      'lookbackValue?': 'number | null',
                      'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                      'startDate?': 'string | null',
                      'endDate?': 'string | null',
                      '+': 'reject',
                    }),
                    'showAs?': type(
                      "'total' | 'per_unit' | 'percent_of_population' | 'per_population_member'",
                    ).describe('Deprecated: use `showAs` on each metric value.'),
                    'chartSettings?': type({
                      'categoryAxisLabel?': 'string',
                      'valueAxisLabel?': 'string',
                      'anchorYAxisToZero?': type('boolean').describe(
                        'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                      ),
                      'separateValueCharts?': type('boolean').describe(
                        'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                      ),
                      '+': 'reject',
                    }),
                    type: "'data_source'",
                    dataset: type({
                      type: "'data_source'",
                      table: 'string',
                      path: 'string',
                      timestampColumn: 'string',
                      columnTypes: type({
                        '[string]': "'string' | 'number' | 'date' | 'boolean' | 'other'",
                      }),
                      values: type(
                        type({
                          name: 'string',
                          rowFilters: type(
                            type({
                              operator: type.enumerated(
                                '=',
                                '!=',
                                '<',
                                '<=',
                                '>',
                                '>=',
                                'between',
                                'not_between',
                                'in',
                                'not_in',
                                'contains',
                                'not_contains',
                                'matches_pattern',
                                'not_matches_pattern',
                                'starts_with',
                                'ends_with',
                                'is_null',
                                'not_null',
                                'is_true',
                                'is_false',
                                'sql_expr',
                                'saved_filter',
                              ),
                              'column?': 'string',
                              'values?': 'string[]',
                              '+': 'reject',
                            }),
                          ).array(),
                          type: "'data_source'",
                          valueType: "'unit_count' | 'count' | 'sum'",
                          valueColumn: 'string | null',
                          unit: 'string | null',
                          '+': 'reject',
                        }),
                      ).array(),
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                  'explorerAnalysisId?': type('string').describe(
                    'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                  ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                type: "'funnel-exploration'",
                title: 'string',
                description: 'string',
                'snapshotId?': 'string',
                'layout?': type({
                  x: 'number.integer >= 0 & number.integer <= 23',
                  y: 'number.integer >= 0',
                  w: 'number.integer >= 1 & number.integer <= 24',
                  h: 'number.integer >= 1',
                  'static?': 'boolean',
                  '+': 'reject',
                }),
                'comparison?': type({
                  enabled: 'boolean',
                  'mode?':
                    "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                  'previousTimeFrame?': type({
                    predefined:
                      "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                    'lookbackValue?': 'number | null',
                    'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                    'startDate?': 'string | null',
                    'endDate?': 'string | null',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
                'comparisonExplorerAnalysisId?': 'string',
                'globalControlSettings?': type({ 'dateRange?': 'boolean', '+': 'reject' }),
                config: type({
                  datasource: type('string').describe('ID of the datasource to query'),
                  dimensions: type(
                    type(
                      type(
                        type(
                          type({
                            dimensionType: "'date'",
                            column: 'string | null',
                            dateGranularity: "'auto' | 'hour' | 'day' | 'week' | 'month' | 'year'",
                            '+': 'reject',
                          }),
                        ).or(
                          type({
                            dimensionType: "'dynamic'",
                            column: 'string | null',
                            maxValues: 'number',
                            '+': 'reject',
                          }),
                        ),
                      ).or(
                        type({
                          dimensionType: "'static'",
                          column: 'string',
                          values: 'string[]',
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        dimensionType: "'slice'",
                        slices: type(
                          type({
                            name: 'string',
                            filters: type(
                              type({
                                operator: type.enumerated(
                                  '=',
                                  '!=',
                                  '<',
                                  '<=',
                                  '>',
                                  '>=',
                                  'between',
                                  'not_between',
                                  'in',
                                  'not_in',
                                  'contains',
                                  'not_contains',
                                  'matches_pattern',
                                  'not_matches_pattern',
                                  'starts_with',
                                  'ends_with',
                                  'is_null',
                                  'not_null',
                                  'is_true',
                                  'is_false',
                                  'sql_expr',
                                  'saved_filter',
                                ),
                                'column?': 'string',
                                'values?': 'string[]',
                                '+': 'reject',
                              }),
                            ).array(),
                            '+': 'reject',
                          }),
                        ).array(),
                        '+': 'reject',
                      }),
                    ),
                  ).array(),
                  chartType:
                    "'line' | 'area' | 'timeseries-table' | 'table' | 'bar' | 'stackedBar' | 'horizontalBar' | 'stackedHorizontalBar' | 'bigNumber' | 'rawTable'",
                  dateRange: type({
                    predefined:
                      "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                    'lookbackValue?': 'number | null',
                    'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                    'startDate?': 'string | null',
                    'endDate?': 'string | null',
                    '+': 'reject',
                  }),
                  'showAs?': type(
                    "'total' | 'per_unit' | 'percent_of_population' | 'per_population_member'",
                  ).describe('Deprecated: use `showAs` on each metric value.'),
                  'chartSettings?': type({
                    'categoryAxisLabel?': 'string',
                    'valueAxisLabel?': 'string',
                    'anchorYAxisToZero?': type('boolean').describe(
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                    ),
                    'separateValueCharts?': type('boolean').describe(
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                    ),
                    '+': 'reject',
                  }),
                  type: "'funnel'",
                  dataset: type({
                    type: "'funnel'",
                    unit: 'string | null',
                    steps: type(
                      type(
                        type({
                          name: 'string',
                          factTableId: 'string',
                          rowFilters: type(
                            type({
                              operator: type.enumerated(
                                '=',
                                '!=',
                                '<',
                                '<=',
                                '>',
                                '>=',
                                'between',
                                'not_between',
                                'in',
                                'not_in',
                                'contains',
                                'not_contains',
                                'matches_pattern',
                                'not_matches_pattern',
                                'starts_with',
                                'ends_with',
                                'is_null',
                                'not_null',
                                'is_true',
                                'is_false',
                                'sql_expr',
                                'saved_filter',
                              ),
                              'column?': 'string',
                              'values?': 'string[]',
                              '+': 'reject',
                            }),
                          ).array(),
                          optional: 'boolean',
                          'conversionWindow?': type(
                            type({
                              unit: "'weeks' | 'days' | 'hours' | 'minutes'",
                              value: 'number > 0',
                              '+': 'reject',
                            }),
                          ).or('null'),
                          '+': 'reject',
                        }),
                      ).array(),
                    ).and(type('unknown[] <= 20')),
                    'concurrencyWindowSeconds?': 'number.integer >= 0',
                    'yAxisScale?': "'count' | 'percent'",
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
                'linkedFunnelMetricId?': 'string | null',
                'explorerAnalysisId?': type('string').describe(
                  'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
                ),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              type: "'sql-exploration'",
              title: 'string',
              description: 'string',
              'snapshotId?': 'string',
              'layout?': type({
                x: 'number.integer >= 0 & number.integer <= 23',
                y: 'number.integer >= 0',
                w: 'number.integer >= 1 & number.integer <= 24',
                h: 'number.integer >= 1',
                'static?': 'boolean',
                '+': 'reject',
              }),
              'comparison?': type({
                enabled: 'boolean',
                'mode?':
                  "'previousPeriod' | 'previousPeriodMatchDayOfWeek' | 'previousYear' | 'previousYearMatchDayOfWeek' | 'custom'",
                'previousTimeFrame?': type({
                  predefined:
                    "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                  'lookbackValue?': 'number | null',
                  'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                  'startDate?': 'string | null',
                  'endDate?': 'string | null',
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
              'comparisonExplorerAnalysisId?': 'string',
              'globalControlSettings?': type({ 'dateRange?': 'boolean', '+': 'reject' }),
              config: type({
                datasource: type('string').describe('ID of the datasource to query'),
                dimensions: type(
                  type(
                    type(
                      type(
                        type({
                          dimensionType: "'date'",
                          column: 'string | null',
                          dateGranularity: "'auto' | 'hour' | 'day' | 'week' | 'month' | 'year'",
                          '+': 'reject',
                        }),
                      ).or(
                        type({
                          dimensionType: "'dynamic'",
                          column: 'string | null',
                          maxValues: 'number',
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        dimensionType: "'static'",
                        column: 'string',
                        values: 'string[]',
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      dimensionType: "'slice'",
                      slices: type(
                        type({
                          name: 'string',
                          filters: type(
                            type({
                              operator: type.enumerated(
                                '=',
                                '!=',
                                '<',
                                '<=',
                                '>',
                                '>=',
                                'between',
                                'not_between',
                                'in',
                                'not_in',
                                'contains',
                                'not_contains',
                                'matches_pattern',
                                'not_matches_pattern',
                                'starts_with',
                                'ends_with',
                                'is_null',
                                'not_null',
                                'is_true',
                                'is_false',
                                'sql_expr',
                                'saved_filter',
                              ),
                              'column?': 'string',
                              'values?': 'string[]',
                              '+': 'reject',
                            }),
                          ).array(),
                          '+': 'reject',
                        }),
                      ).array(),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
                chartType:
                  "'line' | 'area' | 'timeseries-table' | 'table' | 'bar' | 'stackedBar' | 'horizontalBar' | 'stackedHorizontalBar' | 'bigNumber' | 'rawTable'",
                dateRange: type({
                  predefined:
                    "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                  'lookbackValue?': 'number | null',
                  'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                  'startDate?': 'string | null',
                  'endDate?': 'string | null',
                  '+': 'reject',
                }),
                'showAs?': type(
                  "'total' | 'per_unit' | 'percent_of_population' | 'per_population_member'",
                ).describe('Deprecated: use `showAs` on each metric value.'),
                'chartSettings?': type({
                  'categoryAxisLabel?': 'string',
                  'valueAxisLabel?': 'string',
                  'anchorYAxisToZero?': type('boolean').describe(
                    'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  ),
                  'separateValueCharts?': type('boolean').describe(
                    'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  ),
                  '+': 'reject',
                }),
                type: "'sql'",
                dataset: type({
                  type: "'sql'",
                  sql: 'string',
                  timestampColumn: 'string | null',
                  columnTypes: type({
                    '[string]': "'string' | 'number' | 'date' | 'boolean' | 'other'",
                  }),
                  values: type(
                    type({
                      name: 'string',
                      rowFilters: type(
                        type({
                          operator: type.enumerated(
                            '=',
                            '!=',
                            '<',
                            '<=',
                            '>',
                            '>=',
                            'between',
                            'not_between',
                            'in',
                            'not_in',
                            'contains',
                            'not_contains',
                            'matches_pattern',
                            'not_matches_pattern',
                            'starts_with',
                            'ends_with',
                            'is_null',
                            'not_null',
                            'is_true',
                            'is_false',
                            'sql_expr',
                            'saved_filter',
                          ),
                          'column?': 'string',
                          'values?': 'string[]',
                          '+': 'reject',
                        }),
                      ).array(),
                      type: "'sql'",
                      valueType: "'unit_count' | 'count' | 'sum'",
                      valueColumn: 'string | null',
                      unit: 'string | null',
                      '+': 'reject',
                    }),
                  ).array(),
                  'hiddenColumns?': 'string[]',
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
              'explorerAnalysisId?': type('string').describe(
                'The exploration run this block renders. Omit it to send `config` alone and have the query run when the dashboard is written.',
              ),
              '+': 'reject',
            }),
          ),
        ).array(),
        'owner?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization. Optional when authenticating with a Personal Access Token (PAT): when omitted, the owner defaults to the PAT's user. Required when authenticating with an organization secret API key (which has no associated user): omitting it fails with a 400. A private dashboard created with an organization secret API key can only be retrieved or updated using its owner's Personal Access Token (PAT).",
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
