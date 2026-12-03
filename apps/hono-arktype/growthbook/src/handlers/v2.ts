import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TargetingRuleSchema,
  ExperimentRuleSchema,
  SafeRolloutRuleSchema,
  ExplorationPopulationSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/features',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ id: type('string').describe('The id of the requested resource') })),
    sValidator(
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
    sValidator('param', type({ id: type('string').describe('The id of the requested resource') })),
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ id: type('string').describe('The id of the requested resource') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/features/:id/toggle',
    sValidator('param', type({ id: type('string').describe('The id of the requested resource') })),
    sValidator(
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
    sValidator('param', type({ id: type('string').describe('The id of the requested resource') })),
    sValidator(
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
    sValidator('query', type({ 'projectId?': type('string').describe('Filter by project id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/stale-features',
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ id: type('string').describe('The id of the requested resource') })),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'overrideDraftLimit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
          ),
      }),
    ),
    sValidator(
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
    sValidator('param', type({ id: 'string' })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      type({
        id: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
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
    sValidator(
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
