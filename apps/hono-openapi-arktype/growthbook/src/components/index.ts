import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ScheduleRuleSchema = type({
  enabled: type('boolean').describe(
    'Whether the rule should be enabled or disabled at the specified timestamp.',
  ),
  timestamp: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO timestamp when the rule should activate.'),
  '+': 'reject',
}).configure({ ref: 'ScheduleRule' })

export type ScheduleRule = typeof ScheduleRuleSchema.infer

export const FeatureForceRuleSchema = type(
  type({
    description: type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    'condition?': 'string',
    id: 'string',
    enabled: 'boolean',
    'scheduleRules?': type(ScheduleRuleSchema)
      .array()
      .describe(
        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
      ),
    'scheduleType?': type("'none' | 'schedule' | 'ramp'").describe(
      'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
    ),
    'rampScheduleId?': type('string').describe(
      'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
    ),
    'savedGroupTargeting?': type(
      type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
    ).array(),
    'prerequisites?': type(
      type({
        id: type('string').describe('Feature ID of the prerequisite'),
        condition: 'string',
        '+': 'reject',
      }),
    ).array(),
    'allProjects?': type('boolean').describe(
      'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
    ),
    'projects?': type('string[]').describe(
      'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
    ),
    '+': 'reject',
  }).describe(
    'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
  ),
)
  .and(
    type({
      type: "'force'",
      value: 'string',
      'sparse?': type('boolean').describe(
        "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
      ),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'FeatureForceRule' })

export type FeatureForceRule = typeof FeatureForceRuleSchema.infer

export const FeatureRolloutRuleSchema = type(
  type({
    description: type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    'condition?': 'string',
    id: 'string',
    enabled: 'boolean',
    'scheduleRules?': type(ScheduleRuleSchema)
      .array()
      .describe(
        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
      ),
    'scheduleType?': type("'none' | 'schedule' | 'ramp'").describe(
      'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
    ),
    'rampScheduleId?': type('string').describe(
      'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
    ),
    'savedGroupTargeting?': type(
      type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
    ).array(),
    'prerequisites?': type(
      type({
        id: type('string').describe('Feature ID of the prerequisite'),
        condition: 'string',
        '+': 'reject',
      }),
    ).array(),
    'allProjects?': type('boolean').describe(
      'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
    ),
    'projects?': type('string[]').describe(
      'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
    ),
    '+': 'reject',
  }).describe(
    'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
  ),
)
  .and(
    type({
      type: "'rollout'",
      value: 'string',
      'sparse?': type('boolean').describe(
        "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
      ),
      coverage: 'number >= 0 & number <= 1',
      hashAttribute: 'string',
      'fallbackAttribute?': type('string').describe(
        'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
      ),
      'seed?': type('string').describe(
        'Optional seed for the hash function; defaults to the rule id',
      ),
      'hashVersion?': type('1 | 2').describe(
        'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
      ),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'FeatureRolloutRule' })

export type FeatureRolloutRule = typeof FeatureRolloutRuleSchema.infer

export const FeatureExperimentRuleSchema = type(
  type({
    description: type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    'condition?': 'string',
    id: 'string',
    enabled: 'boolean',
    'scheduleRules?': type(ScheduleRuleSchema)
      .array()
      .describe(
        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
      ),
    'scheduleType?': type("'none' | 'schedule' | 'ramp'").describe(
      'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
    ),
    'rampScheduleId?': type('string').describe(
      'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
    ),
    'savedGroupTargeting?': type(
      type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
    ).array(),
    'prerequisites?': type(
      type({
        id: type('string').describe('Feature ID of the prerequisite'),
        condition: 'string',
        '+': 'reject',
      }),
    ).array(),
    'allProjects?': type('boolean').describe(
      'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
    ),
    'projects?': type('string[]').describe(
      'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
    ),
    '+': 'reject',
  }).describe(
    'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
  ),
)
  .and(
    type({
      type: "'experiment'",
      'trackingKey?': 'string',
      'hashAttribute?': 'string',
      'fallbackAttribute?': 'string',
      'disableStickyBucketing?': 'boolean',
      'bucketVersion?': 'number',
      'minBucketVersion?': 'number',
      'namespace?': type({
        enabled: 'boolean',
        name: 'string',
        range: type('number[]').and(type('unknown[] == 2')),
        '+': 'reject',
      }),
      'coverage?': 'number >= 0 & number <= 1',
      'value?': type(type({ value: 'string', weight: 'number', 'name?': 'string', '+': 'reject' }))
        .array()
        .describe('Variation values with weights'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'FeatureExperimentRule' })

export type FeatureExperimentRule = typeof FeatureExperimentRuleSchema.infer

export const FeatureExperimentRefRuleSchema = type(
  type({
    description: type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    'condition?': 'string',
    id: 'string',
    enabled: 'boolean',
    'scheduleRules?': type(ScheduleRuleSchema)
      .array()
      .describe(
        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
      ),
    'scheduleType?': type("'none' | 'schedule' | 'ramp'").describe(
      'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
    ),
    'rampScheduleId?': type('string').describe(
      'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
    ),
    'savedGroupTargeting?': type(
      type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
    ).array(),
    'prerequisites?': type(
      type({
        id: type('string').describe('Feature ID of the prerequisite'),
        condition: 'string',
        '+': 'reject',
      }),
    ).array(),
    'allProjects?': type('boolean').describe(
      'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
    ),
    'projects?': type('string[]').describe(
      'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
    ),
    '+': 'reject',
  }).describe(
    'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
  ),
)
  .and(
    type({
      type: "'experiment-ref'",
      variations: type(type({ value: 'string', variationId: 'string', '+': 'reject' })).array(),
      experimentId: 'string',
      'sparse?': type('boolean').describe(
        "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
      ),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'FeatureExperimentRefRule' })

export type FeatureExperimentRefRule = typeof FeatureExperimentRefRuleSchema.infer

export const FeatureContextualBanditRefRuleSchema = type(
  type({
    description: type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    'condition?': 'string',
    id: 'string',
    enabled: 'boolean',
    'scheduleRules?': type(ScheduleRuleSchema)
      .array()
      .describe(
        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
      ),
    'scheduleType?': type("'none' | 'schedule' | 'ramp'").describe(
      'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
    ),
    'rampScheduleId?': type('string').describe(
      'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
    ),
    'savedGroupTargeting?': type(
      type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
    ).array(),
    'prerequisites?': type(
      type({
        id: type('string').describe('Feature ID of the prerequisite'),
        condition: 'string',
        '+': 'reject',
      }),
    ).array(),
    'allProjects?': type('boolean').describe(
      'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
    ),
    'projects?': type('string[]').describe(
      'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
    ),
    '+': 'reject',
  }).describe(
    'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
  ),
)
  .and(
    type({
      type: "'contextual-bandit-ref'",
      variations: type(type({ value: 'string', variationId: 'string', '+': 'reject' })).array(),
      contextualBanditId: 'string',
      '+': 'reject',
    }),
  )
  .configure({ ref: 'FeatureContextualBanditRefRule' })

export type FeatureContextualBanditRefRule = typeof FeatureContextualBanditRefRuleSchema.infer

export const FeatureSafeRolloutRuleSchema = type(
  type({
    description: type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    'condition?': 'string',
    id: 'string',
    enabled: 'boolean',
    'scheduleRules?': type(ScheduleRuleSchema)
      .array()
      .describe(
        'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
      ),
    'scheduleType?': type("'none' | 'schedule' | 'ramp'").describe(
      'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
    ),
    'rampScheduleId?': type('string').describe(
      'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
    ),
    'savedGroupTargeting?': type(
      type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
    ).array(),
    'prerequisites?': type(
      type({
        id: type('string').describe('Feature ID of the prerequisite'),
        condition: 'string',
        '+': 'reject',
      }),
    ).array(),
    'allProjects?': type('boolean').describe(
      'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
    ),
    'projects?': type('string[]').describe(
      'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
    ),
    '+': 'reject',
  }).describe(
    'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
  ),
)
  .and(
    type({
      type: "'safe-rollout'",
      controlValue: 'string',
      variationValue: 'string',
      'seed?': 'string',
      'hashAttribute?': 'string',
      'trackingKey?': 'string',
      'safeRolloutId?': 'string',
      'status?': "'running' | 'released' | 'rolled-back' | 'stopped'",
      '+': 'reject',
    }),
  )
  .configure({ ref: 'FeatureSafeRolloutRule' })

export type FeatureSafeRolloutRule = typeof FeatureSafeRolloutRuleSchema.infer

export const FeatureRuleV1Schema = type(
  type(
    type(
      type(type(FeatureForceRuleSchema).or(FeatureRolloutRuleSchema)).or(
        FeatureExperimentRuleSchema,
      ),
    ).or(FeatureExperimentRefRuleSchema),
  ).or(FeatureContextualBanditRefRuleSchema),
)
  .or(FeatureSafeRolloutRuleSchema)
  .configure({ ref: 'FeatureRuleV1' })

export type FeatureRuleV1 = typeof FeatureRuleV1Schema.infer

export const FeatureEnvironmentV1Schema = type({
  enabled: 'boolean',
  defaultValue: 'string',
  rules: type(FeatureRuleV1Schema).array(),
  'definition?': type('string').describe(
    'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
  ),
  'draft?': type({
    enabled: 'boolean',
    defaultValue: 'string',
    rules: type(FeatureRuleV1Schema).array(),
    'definition?': type('string').describe(
      'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'FeatureEnvironmentV1' })

export type FeatureEnvironmentV1 = typeof FeatureEnvironmentV1Schema.infer

export const FeatureV1Schema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  archived: 'boolean',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  project: 'string',
  'targetingAllProjects?': 'boolean',
  'targetingProjects?': 'string[]',
  valueType: "'boolean' | 'string' | 'number' | 'json'",
  defaultValue: 'string',
  'baseConfig?': type('string | null').describe(
    'Key of the config backing this flag ("Config mode"), or null. The config supplies the base JSON and schema. The internal `@config:` directive is scrubbed from values; `@const:` references are preserved. (v2 additionally exposes per-rule config fields.)',
  ),
  'defaultValueConfig?': type('string | null').describe(
    "Config within `baseConfig`'s family that the default value resolves to (a descendant), or null when the default uses `baseConfig` directly.",
  ),
  tags: 'string[]',
  environments: type({ '[string]': FeatureEnvironmentV1Schema }),
  'prerequisites?': type('string[]').describe('Feature IDs. Each feature must evaluate to `true`'),
  revision: type({
    'id?': type('string').describe("Stable id of the feature's live revision."),
    version: 'number.integer',
    comment: 'string',
    date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    createdBy: 'string',
    publishedBy: 'string',
    '+': 'reject',
  }),
  'customFields?': type({ '[string]': 'unknown' }),
  'holdout?': type(
    type({
      id: type('string').describe('Holdout ID'),
      value: type('string').describe(
        'The feature value assigned to users in the holdout treatment group',
      ),
      '+': 'reject',
    }),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'FeatureV1' })

export type FeatureV1 = typeof FeatureV1Schema.infer

export const PaginationFieldsSchema = type({
  limit: 'number.integer',
  offset: 'number.integer',
  count: 'number.integer',
  total: 'number.integer',
  hasMore: 'boolean',
  nextOffset: 'number.integer | null',
  '+': 'reject',
}).configure({ ref: 'PaginationFields' })

export type PaginationFields = typeof PaginationFieldsSchema.infer

export const FeatureRevisionV1Schema = type({
  id: type('string').describe(
    'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
  ),
  featureId: type('string').describe('The feature this revision belongs to'),
  baseVersion: 'number.integer',
  version: 'number.integer',
  comment: 'string',
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  status: 'string',
  'createdBy?': 'string',
  'publishedBy?': 'string',
  'defaultValue?': type('string').describe(
    'The default value at the time this revision was created',
  ),
  rules: type({ '[string]': type(FeatureRuleV1Schema).array() }),
  'definitions?': type({
    '[string]': type('string').describe(
      'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
    ),
  }),
  'environmentsEnabled?': type({ '[string]': 'boolean' }).describe(
    'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
  ),
  'envPrerequisites?': type({
    '[string]': type(
      type({ id: type('string').describe('Feature ID'), condition: 'string', '+': 'reject' }),
    ).array(),
  }).describe(
    'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
  ),
  'prerequisites?': type(
    type({ id: type('string').describe('Feature ID'), condition: 'string', '+': 'reject' }),
  )
    .array()
    .describe(
      'Feature-level prerequisites captured in this revision (only present when prerequisite gating is enabled)',
    ),
  'metadata?': type({
    'description?': type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    'owner?': type('string').describe(
      'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    ),
    'project?': 'string',
    'tags?': 'string[]',
    'neverStale?': 'boolean',
    'valueType?': 'string',
    'jsonSchema?': type({
      'schemaType?': "'schema' | 'simple'",
      'schema?': 'string',
      'simple?': type({ '[string]': 'unknown' }),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'enabled?': 'boolean',
      '+': 'reject',
    }),
    'customFields?': type({ '[string]': 'unknown' }),
    'baseConfig?': 'string | null',
    '+': 'reject',
  }).describe(
    'Metadata fields captured in this revision (only present when metadata gating is enabled)',
  ),
  'rampActions?': type(
    type(
      type(
        type({
          mode: "'create'",
          'name?': 'string',
          'environment?': 'string | null',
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
          ruleId: 'string',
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
            exposureQuery: type({
              id: type('string').describe("The ID of one of the data source's assignment queries."),
              identifierType: type('string | null').describe(
                'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
              ),
              '+': 'reject',
            }).describe(
              'The assignment query, grouping its ID with the identifier type analyzed on.',
            ),
            exposureQueryId: type('string').describe('Deprecated: use `exposureQuery`.'),
            '+': 'reject',
          }),
          'lockdownConfig?': type({ mode: "'none' | 'locked'", '+': 'reject' }),
          'requiresStartApproval?': 'boolean | null',
          '+': 'reject',
        }),
      ).or(
        type({
          'name?': 'string',
          'environment?': 'string | null',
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
          ruleId: 'string',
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
            exposureQuery: type({
              id: type('string').describe("The ID of one of the data source's assignment queries."),
              identifierType: type('string | null').describe(
                'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
              ),
              '+': 'reject',
            }).describe(
              'The assignment query, grouping its ID with the identifier type analyzed on.',
            ),
            exposureQueryId: type('string').describe('Deprecated: use `exposureQuery`.'),
            '+': 'reject',
          }),
          'lockdownConfig?': type({ mode: "'none' | 'locked'", '+': 'reject' }),
          'requiresStartApproval?': 'boolean | null',
          mode: "'update'",
          rampScheduleId: 'string',
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        mode: "'detach'",
        rampScheduleId: 'string',
        ruleId: 'string',
        'deleteScheduleWhenEmpty?': 'boolean',
        '+': 'reject',
      }),
    ),
  )
    .array()
    .describe('Pending ramp schedule actions that will be applied when this draft is published'),
  '+': 'reject',
}).configure({ ref: 'FeatureRevisionV1' })

export type FeatureRevisionV1 = typeof FeatureRevisionV1Schema.infer

export const FeatureWithRevisionsV1Schema = type(FeatureV1Schema)
  .and(type({ 'revisions?': type(FeatureRevisionV1Schema).array(), '+': 'reject' }))
  .configure({ ref: 'FeatureWithRevisionsV1' })

export type FeatureWithRevisionsV1 = typeof FeatureWithRevisionsV1Schema.infer

export const FeatureBaseRuleSchema = type({
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  'condition?': 'string',
  id: 'string',
  enabled: 'boolean',
  'scheduleRules?': type(ScheduleRuleSchema)
    .array()
    .describe(
      'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
    ),
  'scheduleType?': type("'none' | 'schedule' | 'ramp'").describe(
    'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
  ),
  'rampScheduleId?': type('string').describe(
    'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
  ),
  'savedGroupTargeting?': type(
    type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
  ).array(),
  'prerequisites?': type(
    type({
      id: type('string').describe('Feature ID of the prerequisite'),
      condition: 'string',
      '+': 'reject',
    }),
  ).array(),
  'allProjects?': type('boolean').describe(
    'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
  ),
  'projects?': type('string[]').describe(
    'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
  ),
  '+': 'reject',
}).configure({ ref: 'FeatureBaseRule' })

export type FeatureBaseRule = typeof FeatureBaseRuleSchema.infer

export const FeatureRuleV2Schema = type(
  type(
    type(
      type(
        type(
          type(
            type(FeatureForceRuleSchema).and(
              type({
                'config?': type('string | null').describe(
                  'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                ),
                '+': 'reject',
              }),
            ),
          ).or(
            type(FeatureRolloutRuleSchema).and(
              type({
                'config?': type('string | null').describe(
                  'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                ),
                '+': 'reject',
              }),
            ),
          ),
        ).or(FeatureExperimentRuleSchema),
      ).or(
        type(FeatureBaseRuleSchema).and(
          type({
            type: "'experiment-ref'",
            variations: type(
              type({
                value: 'string',
                variationId: 'string',
                'config?': type('string | null').describe(
                  'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                ),
                '+': 'reject',
              }),
            ).array(),
            experimentId: 'string',
            'sparse?': type('boolean').describe(
              "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
            ),
            '+': 'reject',
          }),
        ),
      ),
    ).or(
      type(FeatureBaseRuleSchema).and(
        type({
          type: "'contextual-bandit-ref'",
          variations: type(
            type({
              value: 'string',
              variationId: 'string',
              'config?': type('string | null').describe(
                'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
              ),
              '+': 'reject',
            }),
          ).array(),
          contextualBanditId: 'string',
          '+': 'reject',
        }),
      ),
    ),
  ).or(FeatureSafeRolloutRuleSchema),
)
  .and(
    type({
      allEnvironments: type('boolean').describe(
        'When true the rule applies to all environments. When false only the environments listed in `environments` receive the rule.',
      ),
      'environments?': type('string[]').describe(
        'The environment IDs this rule is active in. Populated when `allEnvironments` is false.',
      ),
      'pendingRamp?': type("'create' | 'detach'").describe(
        'Present on draft revisions only. "create" means a ramp schedule will be created for this rule on publish. "detach" means an existing live ramp schedule will be removed on publish. Use PUT/DELETE .../rules/{ruleId}/ramp-schedule to modify.',
      ),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'FeatureRuleV2' })

export type FeatureRuleV2 = typeof FeatureRuleV2Schema.infer

export const FeatureEnvironmentV2Schema = type({
  enabled: 'boolean',
  defaultValue: 'string',
  'definition?': type('string').describe(
    'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
  ),
  '+': 'reject',
}).configure({ ref: 'FeatureEnvironmentV2' })

export type FeatureEnvironmentV2 = typeof FeatureEnvironmentV2Schema.infer

export const EventUserSchema = type({
  type: type("'dashboard' | 'api_key' | 'system'").describe(
    '`dashboard` (signed-in member), `api_key` (API key or personal access token) or `system`',
  ),
  'id?': type('string').describe("The member's user ID. Absent for an organization API key"),
  'apiKey?': type('string').describe("The API key's ID, when the action came through one"),
  'name?': type('string').describe("The member's name, or the organization API key's name"),
  'email?': type('string').describe("The member's email. Absent for an organization API key"),
  'requestedBy?': type({ id: 'string', name: 'string', email: 'string', '+': 'reject' }).describe(
    'The member named with `X-GrowthBook-Requested-By`',
  ),
  'assumedRole?': type('boolean').describe("Whether the key assumed the named member's role"),
  '+': 'reject',
})
  .describe('Who performed an action')
  .configure({ ref: 'EventUser' })

export type EventUser = typeof EventUserSchema.infer

export const FeatureRevisionSummarySchema = type({
  'id?': type('string').describe("Stable id of the feature's live revision."),
  version: 'number.integer',
  comment: 'string',
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdBy?': EventUserSchema,
  'publishedBy?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'FeatureRevisionSummary' })

export type FeatureRevisionSummary = typeof FeatureRevisionSummarySchema.infer

export const FeatureV2Schema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  archived: 'boolean',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  owner: type('string').describe(
    'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
  ),
  project: 'string',
  'targetingAllProjects?': 'boolean',
  'targetingProjects?': 'string[]',
  valueType: "'boolean' | 'string' | 'number' | 'json'",
  defaultValue: 'string',
  'baseConfig?': type('string | null').describe(
    'Key of the config backing this flag ("Config mode"). Requires `valueType: "json"` and a live config. The config supplies the base JSON and schema; `defaultValue` and rule values are override patches on top. null or omitted for a plain flag.',
  ),
  'defaultValueConfig?': type('string | null').describe(
    "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
  ),
  tags: 'string[]',
  rules: type(FeatureRuleV2Schema)
    .array()
    .describe(
      'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
    ),
  environments: type({ '[string]': FeatureEnvironmentV2Schema }).describe(
    'Per-environment enabled state and SDK payload. Rules are on the top-level `rules` field.',
  ),
  'prerequisites?': type('string[]').describe('Feature IDs. Each feature must evaluate to `true`'),
  revision: FeatureRevisionSummarySchema,
  'customFields?': type({ '[string]': 'unknown' }),
  'holdout?': type(
    type({
      id: type('string').describe('Holdout ID'),
      value: type('string').describe(
        'The feature value assigned to users in the holdout treatment group',
      ),
      '+': 'reject',
    }),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'FeatureV2' })

export type FeatureV2 = typeof FeatureV2Schema.infer

export const FeatureRevisionV2Schema = type({
  id: type('string').describe(
    'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
  ),
  featureId: type('string').describe('The feature this revision belongs to'),
  baseVersion: 'number.integer',
  version: 'number.integer',
  comment: 'string',
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  status: 'string',
  'createdBy?': EventUserSchema,
  'publishedBy?': EventUserSchema,
  'defaultValue?': type('string').describe(
    'The default value at the time this revision was created. When the feature is in Config mode, this is the JSON override patch merged on top of the config (its own keys win); otherwise it is the full value.',
  ),
  'defaultValueConfig?': type('string | null').describe(
    "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
  ),
  rules: type(FeatureRuleV2Schema)
    .array()
    .describe(
      'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
    ),
  'definitions?': type({
    '[string]': type('string').describe(
      'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
    ),
  }),
  'environmentsEnabled?': type({ '[string]': 'boolean' }).describe(
    'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
  ),
  'envPrerequisites?': type({
    '[string]': type(
      type({
        id: type('string').describe('Feature ID of the prerequisite boolean flag'),
        '+': 'reject',
      }),
    ).array(),
  }).describe(
    'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
  ),
  'prerequisites?': type(
    type({
      id: type('string').describe('Feature ID of the prerequisite boolean flag'),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Feature-level prerequisites captured in this revision. Each entry is a boolean flag ID that must evaluate to true for this flag to be active for a given user.',
    ),
  'metadata?': type({
    'description?': type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    'owner?': type('string').describe(
      'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    ),
    'project?': 'string',
    'tags?': 'string[]',
    'neverStale?': 'boolean',
    'valueType?': 'string',
    'jsonSchema?': type({
      'schemaType?': "'schema' | 'simple'",
      'schema?': 'string',
      'simple?': type({ '[string]': 'unknown' }),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'enabled?': 'boolean',
      '+': 'reject',
    }),
    'customFields?': type({ '[string]': 'unknown' }),
    'baseConfig?': 'string | null',
    '+': 'reject',
  }).describe(
    'Metadata fields captured in this revision (only present when metadata gating is enabled)',
  ),
  'rampActions?': type(
    type(
      type(
        type({
          mode: "'create'",
          'name?': 'string',
          'environment?': 'string | null',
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
          ruleId: 'string',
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
            exposureQuery: type({
              id: type('string').describe("The ID of one of the data source's assignment queries."),
              identifierType: type('string | null').describe(
                'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
              ),
              '+': 'reject',
            }).describe(
              'The assignment query, grouping its ID with the identifier type analyzed on.',
            ),
            exposureQueryId: type('string').describe('Deprecated: use `exposureQuery`.'),
            '+': 'reject',
          }),
          'lockdownConfig?': type({ mode: "'none' | 'locked'", '+': 'reject' }),
          'requiresStartApproval?': 'boolean | null',
          '+': 'reject',
        }),
      ).or(
        type({
          'name?': 'string',
          'environment?': 'string | null',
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
          ruleId: 'string',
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
            exposureQuery: type({
              id: type('string').describe("The ID of one of the data source's assignment queries."),
              identifierType: type('string | null').describe(
                'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
              ),
              '+': 'reject',
            }).describe(
              'The assignment query, grouping its ID with the identifier type analyzed on.',
            ),
            exposureQueryId: type('string').describe('Deprecated: use `exposureQuery`.'),
            '+': 'reject',
          }),
          'lockdownConfig?': type({ mode: "'none' | 'locked'", '+': 'reject' }),
          'requiresStartApproval?': 'boolean | null',
          mode: "'update'",
          rampScheduleId: 'string',
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        mode: "'detach'",
        rampScheduleId: 'string',
        ruleId: 'string',
        'deleteScheduleWhenEmpty?': 'boolean',
        '+': 'reject',
      }),
    ),
  )
    .array()
    .describe('Pending ramp schedule actions that will be applied when this draft is published'),
  'autoPublishOnApproval?': type('boolean').describe(
    'When true, the revision is armed to publish automatically once governance allows (immediately on approval, or on `scheduledPublishAt` if set).',
  ),
  'scheduledPublishAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Target date for a deferred (scheduled) publish. Null/absent means publish as soon as approved.',
    ),
  'scheduledPublishLockEdits?': type('boolean').describe(
    'When true, content edits to this draft are frozen while the schedule is pending (rebasing is still allowed).',
  ),
  'scheduledPublishLockOthers?': type('boolean').describe(
    'When true, publishing other drafts of this feature is blocked while the schedule is pending.',
  ),
  'scheduledPublishBypassApproval?': type('boolean').describe(
    'Whether the schedule was created for an unapproved draft by a caller with Bypass draft approvals access. This kind of schedule cannot be edited; cancel it and create a new schedule instead. Anyone with Publish access can cancel it.',
  ),
  'scheduledPublishLastError?': type('string').describe(
    'Set when a due scheduled publish keeps failing (e.g. still awaiting approval, merge conflict). Indicates the schedule is stuck and retrying.',
  ),
  'autoPublishEnabledBy?': type('string').describe(
    "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
  ),
  'autoPublishEnabledByUser?': EventUserSchema.describe(
    "Who armed the deferred publish, with an API key's name",
  ),
  'scheduledPublishAttempts?': type('number.integer').describe(
    'How many times the poller has tried to publish this revision. Read with `scheduledPublishGaveUpAt` to tell a schedule that is still retrying from one that has been parked.',
  ),
  'scheduledPublishGaveUpAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
  ),
  'reviews?': type(
    type({
      userId: type('string').describe(
        "Who reviewed: a member's user ID, or an API key's ID when it reviewed as itself",
      ),
      'user?': EventUserSchema,
      status: "'approved' | 'changes-requested' | 'approved-stale' | 'changes-requested-stale'",
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Reviewer verdicts for the current review cycle (one entry per reviewer). Verdicts flip to their -stale variants when draft content changes after submission; the list is cleared when a new review cycle starts. Absent on revisions that predate this field.',
    ),
  '+': 'reject',
}).configure({ ref: 'FeatureRevisionV2' })

export type FeatureRevisionV2 = typeof FeatureRevisionV2Schema.infer

export const FeatureWithRevisionsV2Schema = type(FeatureV2Schema)
  .and(type({ 'revisions?': type(FeatureRevisionV2Schema).array(), '+': 'reject' }))
  .configure({ ref: 'FeatureWithRevisionsV2' })

export type FeatureWithRevisionsV2 = typeof FeatureWithRevisionsV2Schema.infer

export const TargetingRuleSchema = type({
  'description?': type('string').describe(
    'Short note on why the rule exists (e.g. `Beta testers only`).',
  ),
  'enabled?': 'boolean',
  'condition?': 'string',
  'savedGroups?': type(
    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
  ).array(),
  'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
  'allEnvironments?': type('boolean').describe(
    'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
  ),
  'environments?': type('string[]').describe(
    'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
  ),
  'type?': type("'force' | 'rollout'").describe(
    'Use "force" for a standard targeting rule, or "rollout" for a percentage rollout (coverage < 1). Defaults to "force". Both are functionally equivalent; a force rule with coverage < 1 behaves as a rollout.',
  ),
  value: type('string').describe('The value to serve when this rule matches.'),
  'config?': type('string | null').describe(
    'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
  ),
  'sparse?': type('boolean').describe(
    "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
  ),
  'coverage?': type('number >= 0 & number <= 1').describe(
    'Percentage of users to include (0–1). Defaults to 1. When less than 1, hashAttribute is required.',
  ),
  'hashAttribute?': type('string').describe(
    'Attribute to hash on for consistent assignment. Required when coverage < 1.',
  ),
  'fallbackAttribute?': type('string').describe(
    'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
  ),
  'seed?': 'string',
  'hashVersion?': type('1 | 2').describe(
    'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
  ),
  '+': 'reject',
})
  .describe(
    'A targeting rule that serves a specific value to users matching the conditions. Set coverage < 1 for a percentage rollout.',
  )
  .configure({ ref: 'Targeting Rule' })

export type TargetingRule = typeof TargetingRuleSchema.infer

export const ExperimentRuleSchema = type({
  'description?': type('string').describe(
    'Short note on why the rule exists (e.g. `Beta testers only`).',
  ),
  'enabled?': 'boolean',
  'condition?': 'string',
  'savedGroups?': type(
    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
  ).array(),
  'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
  'allEnvironments?': type('boolean').describe(
    'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
  ),
  'environments?': type('string[]').describe(
    'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
  ),
  type: type("'experiment-ref'").describe('Must be "experiment-ref" for an experiment rule.'),
  experimentId: type('string').describe('ID of the linked experiment.'),
  variations: type(
    type({
      'variationId?': 'string',
      value: 'string',
      'config?': type('string | null').describe(
        'Key of a config to back this variation value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
      ),
      '+': 'reject',
    }),
  ).array(),
  'sparse?': type('boolean').describe(
    "JSON features only. When true, each variation value is a partial object merged onto the feature's default value instead of replacing it.",
  ),
  '+': 'reject',
})
  .describe('An experiment rule that links a feature value to an existing experiment.')
  .configure({ ref: 'Experiment Rule' })

export type ExperimentRule = typeof ExperimentRuleSchema.infer

export const SafeRolloutRuleSchema = type({
  'description?': type('string').describe(
    'Short note on why the rule exists (e.g. `Beta testers only`).',
  ),
  'enabled?': 'boolean',
  'condition?': 'string',
  'savedGroups?': type(
    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
  ).array(),
  'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
  'allEnvironments?': type('boolean').describe(
    'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
  ),
  'environments?': type('string[]').describe(
    'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
  ),
  type: type("'safe-rollout'").describe('Must be "safe-rollout" for a safe rollout rule.'),
  controlValue: 'string',
  variationValue: 'string',
  hashAttribute: 'string',
  'trackingKey?': 'string',
  'seed?': 'string',
  safeRolloutFields: type({
    datasourceId: 'string',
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
    guardrailMetricIds: type('string[]').and(type('unknown[] >= 1')),
    maxDuration: type({
      amount: 'number > 0',
      unit: "'weeks' | 'days' | 'hours' | 'minutes'",
      '+': 'reject',
    }),
    'autoRollback?': 'boolean',
    'rampUpSchedule?': type({
      enabled: 'boolean',
      'steps?': type(
        type(type({ percent: 'number >= 0 & number <= 1', '+': 'reject' })).array(),
      ).and(type('unknown[] >= 1')),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})
  .describe('A safe rollout rule with automated guardrail monitoring and optional auto-rollback.')
  .configure({ ref: 'Safe Rollout Rule' })

export type SafeRolloutRule = typeof SafeRolloutRuleSchema.infer

export const ArchetypeSchema = type({
  id: 'string',
  dateCreated: 'string',
  dateUpdated: 'string',
  name: 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  isPublic: 'boolean',
  attributes: type({ '[string]': 'unknown' }).describe(
    'The attributes to set when using this Archetype',
  ),
  'projects?': 'string[]',
  'environments?': type('string[]').describe(
    'Limit this Archetype to specific environments. Omit or leave empty to apply to all environments.',
  ),
  '+': 'reject',
}).configure({ ref: 'Archetype' })

export type Archetype = typeof ArchetypeSchema.infer

export const LookbackOverrideSchema = type({
  type: "'date' | 'window'",
  value: type(
    type('number').describe(
      'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
    ),
  )
    .or(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
      ),
    )
    .describe(
      'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
    ),
  'valueUnit?': type("'minutes' | 'hours' | 'days' | 'weeks'").describe(
    'Used when type is "window". Defaults to "days".',
  ),
  '+': 'reject',
})
  .describe(
    'Controls the lookback override for the experiment. For type "window", value must be a non-negative number and valueUnit is required.',
  )
  .configure({ ref: 'LookbackOverride' })

export type LookbackOverride = typeof LookbackOverrideSchema.infer

export const ExperimentDecisionFrameworkSettingsSchema = type({
  'decisionCriteriaId?': 'string',
  'decisionFrameworkMetricOverrides?': type(
    type({
      id: type('string').describe('ID of the metric to override settings for.'),
      'targetMDE?': type('number > 0').describe(
        'The target relative MDE to use for the metric, expressed as proportions (e.g. use 0.1 for 10%). Must be greater than 0.',
      ),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})
  .describe(
    'Controls the decision framework and metric overrides for the experiment. Replaces the entire stored object on update (does not patch individual fields).',
  )
  .configure({ ref: 'ExperimentDecisionFrameworkSettings' })

export type ExperimentDecisionFrameworkSettings =
  typeof ExperimentDecisionFrameworkSettingsSchema.infer

export const ExperimentMetricOverrideEntrySchema = type({
  id: type('string').describe('ID of the metric to override settings for.'),
  'windowType?': "'conversion' | 'lookback' | ''",
  'windowHours?': 'number',
  'delayHours?': 'number',
  'properPriorOverride?': type('boolean').describe(
    'Must be true for the override to take effect. If true, the other proper prior settings in this object will be used if present.',
  ),
  'properPriorEnabled?': 'boolean',
  'properPriorMean?': 'number',
  'properPriorStdDev?': 'number',
  'regressionAdjustmentOverride?': type('boolean').describe(
    'Must be true for the override to take effect. If true, the other regression adjustment settings in this object will be used if present.',
  ),
  'regressionAdjustmentEnabled?': 'boolean',
  'regressionAdjustmentDays?': 'number',
  '+': 'reject',
})
  .describe(
    'Per-metric analysis overrides stored on the experiment (matches internal metricOverrides).',
  )
  .configure({ ref: 'ExperimentMetricOverrideEntry' })

export type ExperimentMetricOverrideEntry = typeof ExperimentMetricOverrideEntrySchema.infer

export const ExperimentMetricSchema = type({
  metricId: 'string',
  overrides: type({
    'delayHours?': 'number',
    'windowHours?': 'number',
    'window?': "'conversion' | 'lookback' | ''",
    'properPriorOverride?': 'boolean',
    'properPriorEnabled?': 'boolean',
    'properPriorMean?': 'number',
    'properPriorStdDev?': 'number',
    'regressionAdjustmentOverride?': 'boolean',
    'regressionAdjustmentEnabled?': 'boolean',
    'regressionAdjustmentDays?': 'number',
    'winRiskThreshold?': type('number').describe('No longer used. Never returned.'),
    'loseRiskThreshold?': type('number').describe('No longer used. Never returned.'),
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'ExperimentMetric' })

export type ExperimentMetric = typeof ExperimentMetricSchema.infer

export const ExperimentAnalysisSettingsSchema = type({
  datasourceId: 'string',
  assignmentQuery: type({
    id: type('string').describe("The ID of one of the data source's assignment queries."),
    identifierType: type('string | null').describe(
      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
    ),
    '+': 'reject',
  }).describe('The assignment query, grouping its ID with the identifier type analyzed on.'),
  assignmentQueryId: type('string').describe('Deprecated: use `assignmentQuery`.'),
  'isClusterExperiment?': type('boolean').describe(
    "Whether this is a cluster-randomized experiment (randomized on the assignment query's identifier type, analyzed on clusterSubUnitIdentifier).",
  ),
  'clusterSubUnitIdentifier?': type('string').describe(
    'For cluster experiments, the nested sub-unit identifier type analyzed within each cluster (e.g. user_id).',
  ),
  experimentId: 'string',
  segmentId: 'string',
  queryFilter: 'string',
  inProgressConversions: "'include' | 'exclude'",
  attributionModel: type("'firstExposure' | 'experimentDuration' | 'lookbackOverride'").describe(
    'Setting attribution model to `"experimentDuration"` is the same as selecting "Ignore Conversion Windows" for the Conversion Window Override. Setting it to `"lookbackOverride"` requires a `lookbackOverride` object to be provided.',
  ),
  'lookbackOverride?': LookbackOverrideSchema,
  statsEngine: "'bayesian' | 'frequentist'",
  'regressionAdjustmentEnabled?': 'boolean',
  'sequentialTestingEnabled?': 'boolean',
  'sequentialTestingTuningParameter?': 'number',
  'postStratificationEnabled?': type(
    type('boolean').describe('When null, the organization default is used.'),
  )
    .or(type('null').describe('When null, the organization default is used.'))
    .describe('When null, the organization default is used.'),
  'decisionFrameworkSettings?': ExperimentDecisionFrameworkSettingsSchema.describe(
    'Controls the decision framework and metric overrides for the experiment. Replaces the entire stored object on update (does not patch individual fields).',
  ),
  'metricOverrides?': type(ExperimentMetricOverrideEntrySchema)
    .array()
    .describe(
      'Per-metric analysis overrides; also reflected in goals/secondaryMetrics/guardrails overrides when applicable. On create/update, this replaces the entire stored array (it does not patch individual entries).',
    ),
  goals: type(ExperimentMetricSchema).array(),
  secondaryMetrics: type(ExperimentMetricSchema).array(),
  guardrails: type(ExperimentMetricSchema).array(),
  'activationMetric?': ExperimentMetricSchema,
  '+': 'reject',
}).configure({ ref: 'ExperimentAnalysisSettings' })

export type ExperimentAnalysisSettings = typeof ExperimentAnalysisSettingsSchema.infer

export const ScheduledStopPlanSchema = type({
  mode: "'notify' | 'auto-ship' | 'force-ship' | 'stop'",
  'tiebreakerMetricId?': 'string',
  'fallback?': type("'notify' | 'force-ship'").describe(
    'What to do at the scheduled end when there is no clear winner. Required when `mode` is `"auto-ship"`; ignored for other modes.',
  ),
  'fallbackVariationId?': 'string',
  '+': 'reject',
})
  .describe(
    'What happens at the scheduled end date. `notify` keeps the experiment running and just notifies (soft). `auto-ship` (requires the Decision Framework) ships the winning variation and stops; multi-winner ties break on `tiebreakerMetricId` (higher lift); with no clear winner, `fallback` either keeps running (`notify`) or ships `fallbackVariationId`. `force-ship` stops and rolls out `fallbackVariationId`. `stop` is a hard deadline that stops with no rollout. For `force-ship` and `stop`, the Decision Framework verdict (won/lost/inconclusive) is recorded as metadata when available.',
  )
  .configure({ ref: 'ScheduledStopPlan' })

export type ScheduledStopPlan = typeof ScheduledStopPlanSchema.infer

export const ExperimentSchema = type({
  id: 'string',
  trackingKey: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  type: "'standard' | 'multi-armed-bandit' | 'holdout'",
  project: 'string',
  hypothesis: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  tags: 'string[]',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  archived: 'boolean',
  status: 'string',
  autoRefresh: 'boolean',
  hashAttribute: 'string',
  'fallbackAttribute?': 'string',
  hashVersion: '1 | 2',
  'disableStickyBucketing?': 'boolean',
  'bucketVersion?': 'number',
  'minBucketVersion?': 'number',
  variations: type(
    type({
      variationId: 'string',
      key: 'string',
      name: 'string',
      description: type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      screenshots: 'string[]',
      '+': 'reject',
    }),
  ).array(),
  phases: type(
    type({
      name: 'string',
      dateStarted: 'string',
      dateEnded: 'string',
      reasonForStopping: 'string',
      seed: 'string',
      coverage: 'number',
      trafficSplit: type(type({ variationId: 'string', weight: 'number', '+': 'reject' })).array(),
      'namespace?': type({
        namespaceId: 'string',
        'enabled?': 'boolean',
        'range?': type('number[]').and(type('unknown[] == 2')),
        'ranges?': type(type(['number', 'number'])).array(),
        '+': 'reject',
      }),
      targetingCondition: 'string',
      'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
      'savedGroupTargeting?': type(
        type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  settings: ExperimentAnalysisSettingsSchema,
  'resultSummary?': type({
    status: 'string',
    winner: 'string',
    conclusions: 'string',
    releasedVariationId: 'string',
    excludeFromPayload: 'boolean',
    '+': 'reject',
  }),
  'shareLevel?': "'public' | 'organization'",
  'publicUrl?': 'string',
  'banditScheduleValue?': 'number',
  'banditScheduleUnit?': "'days' | 'hours'",
  'banditBurnInValue?': 'number',
  'banditBurnInUnit?': "'days' | 'hours'",
  'banditConversionWindowValue?': 'number',
  'banditConversionWindowUnit?': "'days' | 'hours'",
  'linkedFeatures?': 'string[]',
  'attributeScopeAllProjects?': 'boolean',
  'hasVisualChangesets?': 'boolean',
  'hasURLRedirects?': 'boolean',
  'customFields?': type({ '[string]': 'unknown' }),
  'customMetricSlices?': type(
    type({
      slices: type(type({ column: 'string', levels: 'string[]', '+': 'reject' })).array(),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Custom slices that apply to ALL applicable metrics in the experiment'),
  'precomputedUnitDimensionIds?': type('string[]').and(type('unknown[] <= 3')),
  'defaultDashboardId?': type('string').describe(
    'ID of the default dashboard for this experiment.',
  ),
  'templateId?': 'string',
  'statusUpdateSchedule?': type(
    type({
      'startAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
      ),
      'stopAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
      ),
      'stopAfter?': type({
        value: 'number.integer > 0',
        unit: "'hours' | 'days'",
        '+': 'reject',
      }).describe(
        "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
      ),
      'scheduledStopPlan?': ScheduledStopPlanSchema.describe(
        'End-of-experiment automation applied at the scheduled end. Required whenever a `stopAt` or `stopAfter` is set (any mode, including `notify`).',
      ),
      '+': 'reject',
    }).describe(
      'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
    ),
  ).or('null'),
  'nextScheduledStatusUpdate?': type(
    type({
      type: "'start' | 'stop'",
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'Experiment' })

export type Experiment = typeof ExperimentSchema.infer

export const ExperimentResultsSchema = type({
  id: 'string',
  dateUpdated: 'string',
  experimentId: 'string',
  phase: 'string',
  dateStart: 'string',
  dateEnd: 'string',
  dimension: type({
    type: 'string',
    'id?': 'string',
    'dimensions?': type(type({ type: 'string', 'id?': 'string', '+': 'reject' })).array(),
    '+': 'reject',
  }),
  settings: ExperimentAnalysisSettingsSchema,
  queryIds: 'string[]',
  'health?': type({
    srm: type(
      type({
        pValue: type('number').describe('Sample ratio mismatch p-value.'),
        status: type("'healthy' | 'unhealthy' | 'not-enough-traffic'").describe(
          "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
        ),
        threshold: type('number').describe(
          "The organization's SRM p-value threshold. The check is `unhealthy` when `pValue` is below it.",
        ),
        totalUnits: type('number | null').describe(
          'Units the p-value was computed on: clusters for cluster experiments, otherwise the randomization unit.',
        ),
        variationUnits: type('number[] | null').describe(
          "Units per variation, in the experiment's variation order.",
        ),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe(
        'Sample ratio mismatch check for the experiment as a whole. It comes from the traffic query, or from the overall result when that query did not run or failed. null when neither is available, for example on some dimension breakdowns.',
      ),
    multipleExposures: type(
      type({
        count: type('number').describe(
          'Units exposed to more than one variation. They are excluded from the analysis.',
        ),
        totalUnits: type('number').describe('Units `percent` is measured against.'),
        percent: type('number').describe(
          '`count` divided by `totalUnits`, as a fraction from 0 to 1.',
        ),
        status: type("'healthy' | 'unhealthy' | 'not-enough-traffic'").describe(
          "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
        ),
        threshold: type('number').describe(
          "The organization's threshold, as a fraction from 0 to 1. The check is `unhealthy` when `percent` reaches or exceeds it.",
        ),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe(
        'Multiple exposures check. For cluster experiments it counts sub-units. null when the snapshot has no unit total to measure against, for example on dimension breakdowns whose traffic query did not run or failed.',
      ),
    unknownVariations: type('string[]').describe(
      "Variation IDs found in the exposure data that match none of the experiment's variations. A non-empty list usually means the tracked variation IDs are misconfigured.",
    ),
    power: type(
      type({
        isLowPowered: type('boolean').describe(
          'Whether the experiment is unlikely to detect its target effect by the end of its planned run.',
        ),
        additionalDaysNeeded: type('number | null').describe(
          'Estimated extra days needed to reach the target power. null when the experiment is not expected to reach it at the current traffic.',
        ),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe(
        'Mid-experiment power estimate. null when the snapshot did not compute one or the calculation failed.',
      ),
    covariateImbalance: type(
      type({
        isImbalanced: type('boolean').describe(
          "Whether variations already differed on the experiment's metrics before exposure (pre-exposure bias).",
        ),
        numGoalMetricsImbalanced: 'number',
        numGuardrailMetricsImbalanced: 'number',
        numSecondaryMetricsImbalanced: 'number',
        '+': 'reject',
      }),
    )
      .or('null')
      .describe('Pre-exposure bias check. null when the snapshot did not compute one.'),
    'cluster?': type({
      mixedAssignment: type(
        type({
          totalClusters: 'number',
          mixedClusters: type('number').describe(
            'Clusters whose sub-units saw more than one variation.',
          ),
          percent: 'number',
          status: type("'healthy' | 'unhealthy' | 'not-enough-traffic'").describe(
            "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
          ),
          '+': 'reject',
        }),
      ).or('null'),
      unitsInMultipleClusters: type(
        type({
          totalUnits: 'number',
          multiClusterUnits: type('number').describe(
            'Sub-units that appear in more than one cluster.',
          ),
          percent: 'number',
          status: type("'healthy' | 'unhealthy' | 'not-enough-traffic'").describe(
            "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
          ),
          '+': 'reject',
        }),
      ).or('null'),
      reliability: type(
        type({
          status: "'healthy' | 'unhealthy'",
          minClustersPerVariation: type('number').describe(
            'Recommended minimum number of clusters per variation.',
          ),
          maxClusterShare: type('number').describe(
            'Share of sub-units, as a fraction from 0 to 1, that no single cluster should reach.',
          ),
          tooFewClusters: type(
            type({
              variationIndex: 'number',
              variationKey: 'string',
              'variationId?': 'string',
              clusters: 'number',
              '+': 'reject',
            }),
          )
            .or('null')
            .describe(
              'The variation with the fewest clusters, when it has fewer than `minClustersPerVariation`. `variationIndex` and `variationKey` come from the snapshot; `variationId` is the current variation with that key, omitted when none matches.',
            ),
          oversizedCluster: type(
            type({
              id: 'string',
              percent: type('number').describe(
                "The cluster's share of sub-units, as a fraction from 0 to 1.",
              ),
              '+': 'reject',
            }),
          )
            .or('null')
            .describe('The largest cluster, when its share reaches `maxClusterShare`.'),
          '+': 'reject',
        }),
      )
        .or('null')
        .describe(
          'Whether there are enough clusters, evenly sized enough, to trust the results. `unhealthy` when either `tooFewClusters` or `oversizedCluster` is set. The app shows it as a warning on the results; it is not part of `enhancedStatus.decision`. null when the snapshot has no cluster counts.',
        ),
      '+': 'reject',
    }).describe('Cluster experiment checks. Omitted for other experiments.'),
    '+': 'reject',
  }).describe(
    'Health checks for the snapshot as a whole, with the same verdicts the app shows. They are not broken down by dimension value.',
  ),
  results: type(
    type({
      dimension: 'string',
      totalUsers: 'number',
      checks: type({
        srm: type('number').describe(
          "Sample ratio mismatch p-value for this row's units. `health.srm` is the experiment-wide check with a verdict; the two can differ slightly as this comes from the metric query and the other comes from the traffic query. If they disagree, rely on the `health.srm` value.",
        ),
        '+': 'reject',
      }),
      metrics: type(
        type({
          metricId: 'string',
          'metricName?': 'string',
          variations: type(
            type({
              variationId: 'string',
              'variationName?': 'string',
              'users?': 'number',
              analyses: type(
                type({
                  engine: "'bayesian' | 'frequentist'",
                  numerator: 'number',
                  denominator: 'number',
                  mean: 'number',
                  stddev: 'number',
                  percentChange: 'number',
                  effectStandardError: type('number').describe(
                    'Standard error of the estimated effect (`percentChange`).',
                  ),
                  ciLow: 'number',
                  ciHigh: 'number',
                  'pValue?': 'number',
                  'risk?': 'number',
                  'chanceToBeatControl?': 'number',
                  'errorMessage?': 'string',
                  '+': 'reject',
                }),
              ).array(),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ExperimentResults' })

export type ExperimentResults = typeof ExperimentResultsSchema.infer

export const ExperimentWithEnhancedStatusSchema = type({
  id: 'string',
  trackingKey: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  type: "'standard' | 'multi-armed-bandit' | 'holdout'",
  project: 'string',
  hypothesis: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  tags: 'string[]',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  archived: 'boolean',
  status: 'string',
  autoRefresh: 'boolean',
  hashAttribute: 'string',
  'fallbackAttribute?': 'string',
  hashVersion: '1 | 2',
  'disableStickyBucketing?': 'boolean',
  'bucketVersion?': 'number',
  'minBucketVersion?': 'number',
  variations: type(
    type({
      variationId: 'string',
      key: 'string',
      name: 'string',
      description: type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      screenshots: 'string[]',
      '+': 'reject',
    }),
  ).array(),
  phases: type(
    type({
      name: 'string',
      dateStarted: 'string',
      dateEnded: 'string',
      reasonForStopping: 'string',
      seed: 'string',
      coverage: 'number',
      trafficSplit: type(type({ variationId: 'string', weight: 'number', '+': 'reject' })).array(),
      'namespace?': type({
        namespaceId: 'string',
        'enabled?': 'boolean',
        'range?': type('number[]').and(type('unknown[] == 2')),
        'ranges?': type(type(['number', 'number'])).array(),
        '+': 'reject',
      }),
      targetingCondition: 'string',
      'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
      'savedGroupTargeting?': type(
        type({ matchType: "'all' | 'any' | 'none'", savedGroups: 'string[]', '+': 'reject' }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  settings: ExperimentAnalysisSettingsSchema,
  'resultSummary?': type({
    status: 'string',
    winner: 'string',
    conclusions: 'string',
    releasedVariationId: 'string',
    excludeFromPayload: 'boolean',
    '+': 'reject',
  }),
  'shareLevel?': "'public' | 'organization'",
  'publicUrl?': 'string',
  'banditScheduleValue?': 'number',
  'banditScheduleUnit?': "'days' | 'hours'",
  'banditBurnInValue?': 'number',
  'banditBurnInUnit?': "'days' | 'hours'",
  'banditConversionWindowValue?': 'number',
  'banditConversionWindowUnit?': "'days' | 'hours'",
  'linkedFeatures?': 'string[]',
  'attributeScopeAllProjects?': 'boolean',
  'hasVisualChangesets?': 'boolean',
  'hasURLRedirects?': 'boolean',
  'customFields?': type({ '[string]': 'unknown' }),
  'customMetricSlices?': type(
    type({
      slices: type(type({ column: 'string', levels: 'string[]', '+': 'reject' })).array(),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Custom slices that apply to ALL applicable metrics in the experiment'),
  'precomputedUnitDimensionIds?': type('string[]').and(type('unknown[] <= 3')),
  'defaultDashboardId?': type('string').describe(
    'ID of the default dashboard for this experiment.',
  ),
  'templateId?': 'string',
  'statusUpdateSchedule?': type(
    type({
      'startAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
      ),
      'stopAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
      ),
      'stopAfter?': type({
        value: 'number.integer > 0',
        unit: "'hours' | 'days'",
        '+': 'reject',
      }).describe(
        "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
      ),
      'scheduledStopPlan?': ScheduledStopPlanSchema.describe(
        'End-of-experiment automation applied at the scheduled end. Required whenever a `stopAt` or `stopAfter` is set (any mode, including `notify`).',
      ),
      '+': 'reject',
    }).describe(
      'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
    ),
  ).or('null'),
  'nextScheduledStatusUpdate?': type(
    type({
      type: "'start' | 'stop'",
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }),
  ).or('null'),
  'enhancedStatus?': type({
    status: "'Running' | 'Stopped' | 'Draft' | 'Scheduled' | 'Archived'",
    'detailedStatus?': 'string',
    'needsAttention?': type('boolean').describe(
      'Whether the app flags this experiment as needing attention.',
    ),
    'decision?': type({
      category: type("'ready-for-action' | 'has-issue' | 'collecting-data'").describe(
        'What `status` asks of you. `ready-for-action`: the results are ready to act on (`ship-now`, `rollback-now`, `ready-for-review`, `scheduled-end-review`). `has-issue`: something needs fixing before the results can be trusted (`unhealthy`, `data-incomplete`, `no-data`). `collecting-data`: keep the experiment running (`days-left`, `before-min-duration`).',
      ),
      status: type(
        "'ship-now' | 'rollback-now' | 'ready-for-review' | 'scheduled-end-review' | 'days-left' | 'before-min-duration' | 'no-data' | 'unhealthy' | 'data-incomplete'",
      ).describe(
        '`ship-now`, `rollback-now` and `ready-for-review` are recommendations from the Experiment Decision Framework and are only rendered if the Decision Framework is enabled for your organization. `unhealthy` means a health check is failing (see `healthIssues`). `data-incomplete` means some metrics could not be computed (see `erroredMetricIds`). `days-left` and `before-min-duration` mean the experiment should keep running. `scheduled-end-review` means the scheduled end date passed without a recommendation.',
      ),
      'reason?': type('string').describe('Explanation of the status, as shown in the app.'),
      'daysLeft?': type('number | null').describe(
        'Days until the scheduled end date or, without one, until the experiment is expected to reach its target power. Set when `status` is `days-left`. null when the experiment is not expected to reach its target power at the current traffic.',
      ),
      'variations?': type(
        type({
          variationId: 'string',
          action: type("'ship' | 'rollback' | 'review' | null").describe(
            'Action the decision criteria reached for this variation. null when no rule applied.',
          ),
          '+': 'reject',
        }),
      )
        .array()
        .describe(
          'Variations the recommendation applies to. Set for `ship-now`, `rollback-now` and `ready-for-review`.',
        ),
      'healthIssues?': type(
        "'sample-ratio-mismatch' | 'multiple-exposures' | 'low-power' | 'covariate-imbalance' | 'mixed-cluster-assignment' | 'units-in-multiple-clusters'",
      )
        .array()
        .describe(
          'What is wrong with the experiment. Set when `status` is `unhealthy`. The results endpoint has the numbers behind each one under `result.health`: `sample-ratio-mismatch` in `srm`, `multiple-exposures` in `multipleExposures`, `low-power` in `power`, `covariate-imbalance` in `covariateImbalance`, `mixed-cluster-assignment` in `cluster.mixedAssignment` and `units-in-multiple-clusters` in `cluster.unitsInMultipleClusters`.',
        ),
      'erroredMetricIds?': type('string[]').describe(
        'Metrics that could not be computed. Set when `status` is `data-incomplete`.',
      ),
      '+': 'reject',
    }).describe(
      'The decision behind `detailedStatus` for a running experiment, based on the latest successful standard snapshot of the latest phase. Omitted when there is nothing to report yet.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'ExperimentWithEnhancedStatus' })

export type ExperimentWithEnhancedStatus = typeof ExperimentWithEnhancedStatusSchema.infer

export const VisualChangesetSchema = type({
  'id?': 'string',
  urlPatterns: type(
    type({ 'include?': 'boolean', type: "'simple' | 'regex'", pattern: 'string', '+': 'reject' }),
  ).array(),
  editorUrl: 'string',
  'experiment?': 'string',
  'contextualBandit?': 'string',
  visualChanges: type(
    type({
      'id?': 'string',
      'description?': 'string',
      'css?': 'string',
      'js?': 'string',
      variation: 'string',
      domMutations: type(
        type({
          selector: 'string',
          action: "'append' | 'set' | 'remove'",
          attribute: 'string',
          'value?': 'string',
          'parentSelector?': 'string',
          'insertBeforeSelector?': 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'VisualChangeset' })

export type VisualChangeset = typeof VisualChangesetSchema.infer

export const MetricSchema = type({
  id: 'string',
  managedBy: type("'' | 'api' | 'config' | 'admin'").describe(
    'Where this metric must be managed from. If not set (empty string), it can be managed from anywhere.',
  ),
  dateCreated: 'string',
  dateUpdated: 'string',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  datasourceId: 'string',
  name: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  type: "'binomial' | 'count' | 'duration' | 'revenue'",
  tags: 'string[]',
  projects: 'string[]',
  archived: 'boolean',
  behavior: type({
    goal: "'increase' | 'decrease'",
    'cappingSettings?': type({
      type: "'none' | 'absolute' | 'percentile'",
      'value?': type('number').describe(
        'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
      ),
      'ignoreZeros?': type('boolean').describe(
        'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
      ),
      '+': 'reject',
    }).describe('Controls how outliers are handled'),
    'cap?': 'number',
    'capping?': "'absolute' | 'percentile' | null",
    'capValue?': 'number',
    windowSettings: type({
      type: "'none' | 'conversion' | 'lookback'",
      'delayValue?': type('number').describe(
        'Wait this long after experiment exposure before counting conversions',
      ),
      'delayUnit?': "'minutes' | 'hours' | 'days' | 'weeks'",
      'windowValue?': 'number',
      'windowUnit?': "'minutes' | 'hours' | 'days' | 'weeks'",
      '+': 'reject',
    }).describe('Controls the conversion window for the metric'),
    'priorSettings?': type({
      override: type('boolean').describe(
        'If false, the organization default settings will be used instead of the other settings in this object',
      ),
      proper: type('boolean').describe(
        'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
      ),
      mean: type('number').describe(
        'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
      ),
      stddev: type('number > 0').describe(
        'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
      ),
      '+': 'reject',
    }).describe('Controls the bayesian prior for the metric.'),
    'conversionWindowStart?': 'number',
    'conversionWindowEnd?': 'number',
    riskThresholdSuccess: type('number').describe('No longer used. Always the default value.'),
    riskThresholdDanger: type('number').describe('No longer used. Always the default value.'),
    minPercentChange: 'number',
    maxPercentChange: 'number',
    minSampleSize: 'number',
    targetMDE: 'number',
    '+': 'reject',
  }),
  'sql?': type({
    identifierTypes: 'string[]',
    conversionSQL: 'string',
    userAggregationSQL: 'string',
    denominatorMetricId: 'string',
    '+': 'reject',
  }),
  'sqlBuilder?': type({
    identifierTypeColumns: type(
      type({ identifierType: 'string', columnName: 'string', '+': 'reject' }),
    ).array(),
    tableName: 'string',
    valueColumnName: 'string',
    timestampColumnName: 'string',
    conditions: type(
      type({ column: 'string', operator: 'string', value: 'string', '+': 'reject' }),
    ).array(),
    '+': 'reject',
  }),
  'mixpanel?': type({
    eventName: 'string',
    eventValue: 'string',
    userAggregation: 'string',
    conditions: type(
      type({ property: 'string', operator: 'string', value: 'string', '+': 'reject' }),
    ).array(),
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'Metric' })

export type Metric = typeof MetricSchema.infer

export const MetricUsageSchema = type({
  metricId: type('string').describe('The metric ID'),
  'error?': type('string').describe(
    'Set when the metric does not exist or the caller has no permission to read it.',
  ),
  'experiments?': type(
    type({
      experimentId: type('string').describe('The experiment ID'),
      experimentStatus: type("'draft' | 'running' | 'stopped'").describe(
        'The current status of the experiment',
      ),
      lastSnapshotAttempt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The last time a snapshot was attempted for this experiment'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('List of experiments using this metric'),
  'lastSnapshotAttempt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The most recent snapshot attempt across all experiments using this metric'),
  '+': 'reject',
}).configure({ ref: 'MetricUsage' })

export type MetricUsage = typeof MetricUsageSchema.infer

export const SegmentSchema = type({
  id: 'string',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  datasourceId: 'string',
  identifierType: 'string',
  name: 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  'query?': 'string',
  dateCreated: 'string',
  dateUpdated: 'string',
  'managedBy?': type("'' | 'api' | 'config'").describe(
    'Where this segment must be managed from. If not set (empty string), it can be managed from anywhere.',
  ),
  'type?': "'SQL' | 'FACT'",
  'factTableId?': 'string',
  'filters?': 'string[]',
  'projects?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'Segment' })

export type Segment = typeof SegmentSchema.infer

export const DimensionSchema = type({
  id: 'string',
  dateCreated: 'string',
  dateUpdated: 'string',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  datasourceId: 'string',
  identifierType: 'string',
  name: 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  query: 'string',
  'timing?': type("'none' | 'rowTimestamp' | 'validityRange'").describe(
    "What the query returns and how the value at a unit's first exposure is resolved. `none` (default): one value per unit, resolved with MAX(value). `rowTimestamp`: timestamped rows; the query also returns a `timestamp` column and the latest row at or before first exposure is used. `validityRange`: validity ranges; the query also returns `start_timestamp` and `end_timestamp` (NULL = still valid) columns and the row valid at first exposure is used. Only supported for SQL Data Sources.",
  ),
  'nullLabel?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'Label used in experiment results for units with no dimension value. Leave empty to use the default null label.',
    ),
  'managedBy?': type("'' | 'api' | 'config'").describe(
    'Where this dimension must be managed from. If not set (empty string), it can be managed from anywhere.',
  ),
  '+': 'reject',
}).configure({ ref: 'Dimension' })

export type Dimension = typeof DimensionSchema.infer

export const ProjectSchema = type({
  id: 'string',
  name: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  'publicId?': type('string').describe(
    'URL-safe slug used in SDK payload metadata. Auto-generated from name if not provided.',
  ),
  'restrictAccess?': type('boolean').describe(
    'When true, only members with an explicit role on this Project (directly or via a team) can access it. Members with the manageTeam permission retain access.',
  ),
  'allowTargeting?': type('boolean').describe(
    'Whether Feature Flags owned by other Projects may add this Project to their Targeting Projects. Defaults to true. Turning it off blocks new targeting (and All Projects); existing targeting is kept.',
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  'settings?': type({
    'statsEngine?': 'string',
    'confidenceLevel?': 'number',
    'pValueThreshold?': 'number',
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const EnvironmentSchema = type({
  id: 'string',
  description: 'string',
  toggleOnList: 'boolean',
  defaultState: 'boolean',
  projects: 'string[]',
  'parent?': 'string',
  isProduction: 'boolean',
  '+': 'reject',
}).configure({ ref: 'Environment' })

export type Environment = typeof EnvironmentSchema.infer

export const AttributeSchema = type({
  property: 'string',
  datatype:
    "'boolean' | 'string' | 'number' | 'secureString' | 'enum' | 'string[]' | 'number[]' | 'secureString[]'",
  'description?': 'string',
  'hashAttribute?': 'boolean',
  'archived?': 'boolean',
  'enum?': type('string').describe(
    "Comma-separated list of allowed values. Required for the 'enum' datatype. For array datatypes (string[], number[], secureString[]) it optionally restricts the list to these values. Ignored for all other datatypes.",
  ),
  'format?': "'' | 'version' | 'date' | 'isoCountryCode'",
  'projects?': 'string[]',
  'tags?': 'string[]',
  'customFields?': type({ '[string]': 'string' }),
  '+': 'reject',
}).configure({ ref: 'Attribute' })

export type Attribute = typeof AttributeSchema.infer

export const SdkConnectionSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  organization: 'string',
  languages: 'string[]',
  'sdkVersion?': 'string',
  environment: 'string',
  project: type('string').describe(
    "Use 'projects' instead. This is only for backwards compatibility and contains the first project only.",
  ),
  'projects?': 'string[]',
  encryptPayload: 'boolean',
  encryptionKey: 'string',
  'includeVisualExperiments?': 'boolean',
  'includeDraftExperiments?': 'boolean',
  'includeDraftExperimentRefs?': type('boolean').describe(
    'When true, experiment-ref rules linked to draft experiments are included in feature definitions. Off by default.',
  ),
  'includeExperimentNames?': 'boolean',
  'includeRedirectExperiments?': 'boolean',
  'allowCustomJs?': 'boolean',
  'allowCrossOriginRedirects?': 'boolean',
  'includeRuleIds?': 'boolean',
  'includeProjectIdInMetadata?': 'boolean',
  'includeCustomFieldsInMetadata?': 'boolean',
  'allowedCustomFieldsInMetadata?': 'string[]',
  'includeTagsInMetadata?': 'boolean',
  'includeExperimentScheduleInMetadata?': 'boolean',
  'tracesEnabled?': type('boolean').describe(
    'Send SDK evaluation traces to GrowthBook. Only available to organizations with tracing enabled.',
  ),
  key: 'string',
  proxyEnabled: 'boolean',
  proxyHost: 'string',
  proxySigningKey: 'string',
  'sseEnabled?': 'boolean',
  'hashSecureAttributes?': 'boolean',
  'remoteEvalEnabled?': 'boolean',
  'savedGroupReferencesEnabled?': type('boolean').describe('Deprecated. Use `savedGroupFormat`.'),
  'savedGroupFormat?': type("'inline' | 'referencesV1' | 'referencesV2'").describe(
    "How Saved Groups are written into this connection's payload. `referencesV2` needs an SDK version that supports it; the payload steps down to `referencesV1` if not.",
  ),
  'includeReferencedPrerequisites?': 'boolean',
  'archived?': type('boolean').describe(
    'An archived connection serves no payload. A connection must be archived before it can be deleted.',
  ),
  '+': 'reject',
}).configure({ ref: 'SdkConnection' })

export type SdkConnection = typeof SdkConnectionSchema.infer

export const SdkConnectionRevisionReviewSchema = type({
  id: 'string',
  userId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  decision: "'approve' | 'request-changes' | 'comment'",
  'comment?': 'string',
  'stale?': type('boolean').describe(
    'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'SdkConnectionRevisionReview' })

export type SdkConnectionRevisionReview = typeof SdkConnectionRevisionReviewSchema.infer

export const SdkConnectionRevisionActivityLogEntrySchema = type({
  id: 'string',
  userId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  action:
    "'created' | 'updated' | 'reviewed' | 'approved' | 'requested-changes' | 'commented' | 'review-requested' | 'review-retracted' | 'merged' | 'discarded' | 'reopened' | 'recalled' | 'scheduled-publish' | 'scheduled-publish-updated' | 'scheduled-publish-canceled' | 'merge-recovered'",
  'description?': 'string | null',
  'proposedChangesSnapshot?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                op: "'add'",
                path: type('string').and(/^\/[^\/]+$/),
                value: 'unknown',
                '+': 'reject',
              }),
            ).or(type({ op: "'remove'", path: type('string').and(/^\/[^\/]+$/), '+': 'reject' })),
          ).or(
            type({
              op: "'replace'",
              path: type('string').and(/^\/[^\/]+$/),
              value: 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            op: "'move'",
            from: type('string').and(/^\/[^\/]+$/),
            path: type('string').and(/^\/[^\/]+$/),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          op: "'copy'",
          from: type('string').and(/^\/[^\/]+$/),
          path: type('string').and(/^\/[^\/]+$/),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        op: "'test'",
        path: type('string').and(/^\/[^\/]+$/),
        value: 'unknown',
        '+': 'reject',
      }),
    ),
  ).array(),
  'targetSnapshot?': 'unknown',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'SdkConnectionRevisionActivityLogEntry' })

export type SdkConnectionRevisionActivityLogEntry =
  typeof SdkConnectionRevisionActivityLogEntrySchema.infer

export const SdkConnectionRevisionSettingsSchema = type({
  id: 'string',
  name: 'string',
  'eventTracker?': 'string',
  languages: 'string[]',
  'sdkVersion?': 'string',
  environment: 'string',
  projects: 'string[]',
  encryptPayload: 'boolean',
  'hashSecureAttributes?': 'boolean',
  'includeVisualExperiments?': 'boolean',
  'includeDraftExperiments?': 'boolean',
  'includeDraftExperimentRefs?': 'boolean',
  'includeExperimentNames?': 'boolean',
  'includeRedirectExperiments?': 'boolean',
  'allowCustomJs?': 'boolean',
  'allowCrossOriginRedirects?': 'boolean',
  'includeRuleIds?': 'boolean',
  'includeProjectIdInMetadata?': 'boolean',
  'includeCustomFieldsInMetadata?': 'boolean',
  'allowedCustomFieldsInMetadata?': 'string[]',
  'includeTagsInMetadata?': 'boolean',
  'includeExperimentScheduleInMetadata?': 'boolean',
  'remoteEvalEnabled?': 'boolean',
  'tracesEnabled?': 'boolean',
  'savedGroupReferencesEnabled?': 'boolean',
  'savedGroupFormat?': "'inline' | 'referencesV1' | 'referencesV2'",
  'includeReferencedPrerequisites?': 'boolean',
  'proxyEnabled?': 'boolean',
  'proxyHost?': 'string',
  'archived?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'SdkConnectionRevisionSettings' })

export type SdkConnectionRevisionSettings = typeof SdkConnectionRevisionSettingsSchema.infer

export const SdkConnectionRevisionWebhookSchema = type({
  id: 'string',
  name: 'string',
  endpoint: 'string',
  httpMethod: "'GET' | 'PUT' | 'POST' | 'DELETE' | 'PURGE' | 'PATCH'",
  'headers?': type('string').describe(
    'JSON-encoded object of extra headers. Only returned by the read endpoints, to callers who can edit the webhook.',
  ),
  'payloadFormat?':
    "'standard' | 'standard-no-payload' | 'sdkPayload' | 'edgeConfig' | 'edgeConfigUnescaped' | 'vercelNativeIntegration' | 'none'",
  'payloadKey?': 'string',
  'timeoutSeconds?': 'number.integer >= 1 | null',
  '+': 'reject',
}).configure({ ref: 'SdkConnectionRevisionWebhook' })

export type SdkConnectionRevisionWebhook = typeof SdkConnectionRevisionWebhookSchema.infer

export const SdkConnectionRevisionSchema = type({
  id: 'string',
  'version?': 'number.integer',
  'title?': 'string',
  status: "'draft' | 'pending-review' | 'approved' | 'changes-requested' | 'merged' | 'discarded'",
  authorId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  'author?': EventUserSchema.describe("Who created the revision, with an API key's name"),
  'contributors?': 'string[]',
  'revertedFrom?': 'string',
  reviews: type(SdkConnectionRevisionReviewSchema).array(),
  activityLog: type(SdkConnectionRevisionActivityLogEntrySchema).array(),
  'autoPublishOnApproval?': type('boolean').describe(
    'Publish automatically the moment this revision is approved.',
  ),
  'autoPublishEnabledBy?': type('string').describe(
    "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
  ),
  'autoPublishEnabledByUser?': EventUserSchema.describe(
    "Who armed the deferred publish, with an API key's name",
  ),
  'scheduledPublishAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
  ),
  'scheduledPublishLockEdits?': type('boolean').describe(
    'Content edits to this revision are frozen until it fires.',
  ),
  'scheduledPublishLockOthers?': type('boolean').describe(
    'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
  ),
  'scheduledPublishBypassApproval?': type('boolean').describe(
    'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
  ),
  'scheduledPublishAttempts?': type('number.integer').describe(
    'How many times the poller has tried to publish this revision.',
  ),
  'scheduledPublishLastError?': type('string').describe(
    'Why the most recent deferred-publish attempt failed.',
  ),
  'scheduledPublishGaveUpAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
  ),
  'resolution?': type({
    action: "'merged' | 'discarded'",
    userId: type('string').describe(
      "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    ),
    'user?': EventUserSchema,
    dateCreated: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  baseSdkConnection: SdkConnectionRevisionSettingsSchema.describe(
    'The settings when the revision was created',
  ),
  proposedSdkConnection: SdkConnectionRevisionSettingsSchema.describe(
    "The settings with this revision's changes applied",
  ),
  baseSdkWebhooks: type(SdkConnectionRevisionWebhookSchema)
    .array()
    .describe('The webhooks when the revision was created'),
  proposedSdkWebhooks: type(SdkConnectionRevisionWebhookSchema)
    .array()
    .describe("The webhooks with this revision's changes applied"),
  proposedChanges: type(
    type(
      type(
        type(
          type(
            type(
              type({
                op: "'add'",
                path: type('string').and(/^\/[^\/]+$/),
                value: 'unknown',
                '+': 'reject',
              }),
            ).or(type({ op: "'remove'", path: type('string').and(/^\/[^\/]+$/), '+': 'reject' })),
          ).or(
            type({
              op: "'replace'",
              path: type('string').and(/^\/[^\/]+$/),
              value: 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            op: "'move'",
            from: type('string').and(/^\/[^\/]+$/),
            path: type('string').and(/^\/[^\/]+$/),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          op: "'copy'",
          from: type('string').and(/^\/[^\/]+$/),
          path: type('string').and(/^\/[^\/]+$/),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        op: "'test'",
        path: type('string').and(/^\/[^\/]+$/),
        value: 'unknown',
        '+': 'reject',
      }),
    ),
  )
    .array()
    .describe('The raw JSON Patch ops. Most callers can read the `proposed*` fields instead.'),
  '+': 'reject',
}).configure({ ref: 'SdkConnectionRevision' })

export type SdkConnectionRevision = typeof SdkConnectionRevisionSchema.infer

export const DataSourceSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  type: 'string',
  name: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  projectIds: 'string[]',
  eventTracker: 'string',
  identifierTypes: type(
    type({
      id: 'string',
      description: type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      '+': 'reject',
    }),
  ).array(),
  assignmentQueries: type(
    type({
      id: 'string',
      name: 'string',
      description: type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      identifierTypes: 'string[]',
      identifierType: 'string',
      sql: 'string',
      includesNameColumns: 'boolean',
      dimensionColumns: 'string[]',
      projects: 'string[]',
      'columnMapping?': type({
        'experimentIdColumn?': 'string',
        'variationIdColumn?': 'string',
        'timestampColumn?': 'string',
        'userIdColumns?': type({ '[string]': 'string' }).describe(
          'Column for each identifier type, keyed by type',
        ),
        'experimentNameColumn?': 'string',
        'variationNameColumn?': 'string',
        '+': 'reject',
      }).describe(
        "The column `sql` returns for each role, where it isn't the canonical name (`experiment_id`, `variation_id`, `timestamp`, `experiment_name`, `variation_name`, or the identifier type's own name). Roles not listed use the canonical name.",
      ),
      'error?': type('string').describe('Why the last validation of this query failed'),
      '+': 'reject',
    }),
  ).array(),
  identifierJoinQueries: type(
    type({ identifierTypes: 'string[]', sql: 'string', '+': 'reject' }),
  ).array(),
  'mixpanelSettings?': type({
    viewedExperimentEventName: 'string',
    experimentIdProperty: 'string',
    variationIdProperty: 'string',
    extraUserIdProperty: 'string',
    '+': 'reject',
  }),
  'pipelineSettings?': type({
    allowWriting: type('boolean').describe(
      'Let GrowthBook write temporary tables to speed up analysis',
    ),
    mode: "'ephemeral' | 'incremental'",
    'writeDatabase?': 'string',
    writeDataset: type('string').describe('Schema (or dataset) to write tables to'),
    unitsTableRetentionHours: 'number > 0',
    'unitsTableDeletion?': 'boolean',
    'includedExperimentIds?': 'string[]',
    'excludedExperimentIds?': 'string[]',
    'incrementalOptInExperimentIds?': 'string[]',
    '+': 'reject',
  }),
  'maxConcurrentQueries?': 'number.integer >= 0',
  'queryCacheTTLMins?': 'number.integer >= 0',
  '+': 'reject',
}).configure({ ref: 'DataSource' })

export type DataSource = typeof DataSourceSchema.infer

export const PostgresConnectionSchema = type({
  type: "'postgres'",
  host: 'string',
  port: 'number.integer',
  database: 'string',
  user: 'string',
  password: 'string',
  'defaultSchema?': 'string',
  'ssl?': 'boolean',
  'caCert?': 'string',
  'clientCert?': 'string',
  'clientKey?': 'string',
  '+': 'reject',
}).configure({ ref: 'PostgresConnection' })

export type PostgresConnection = typeof PostgresConnectionSchema.infer

export const RedshiftConnectionSchema = type({
  type: "'redshift'",
  host: 'string',
  port: 'number.integer',
  database: 'string',
  user: 'string',
  password: 'string',
  'defaultSchema?': 'string',
  'ssl?': 'boolean',
  'caCert?': 'string',
  'clientCert?': 'string',
  'clientKey?': 'string',
  '+': 'reject',
}).configure({ ref: 'RedshiftConnection' })

export type RedshiftConnection = typeof RedshiftConnectionSchema.infer

export const VerticaConnectionSchema = type({
  type: "'vertica'",
  host: 'string',
  port: 'number.integer',
  database: 'string',
  user: 'string',
  password: 'string',
  'defaultSchema?': 'string',
  'ssl?': 'boolean',
  'caCert?': 'string',
  'clientCert?': 'string',
  'clientKey?': 'string',
  '+': 'reject',
}).configure({ ref: 'VerticaConnection' })

export type VerticaConnection = typeof VerticaConnectionSchema.infer

export const MysqlConnectionSchema = type({
  type: "'mysql'",
  host: 'string',
  port: 'number.integer',
  database: 'string',
  user: 'string',
  password: 'string',
  'ssl?': 'boolean',
  'caCert?': 'string',
  'clientCert?': 'string',
  'clientKey?': 'string',
  '+': 'reject',
}).configure({ ref: 'MysqlConnection' })

export type MysqlConnection = typeof MysqlConnectionSchema.infer

export const MssqlConnectionSchema = type({
  type: "'mssql'",
  server: 'string',
  port: 'number.integer',
  database: 'string',
  user: 'string',
  password: 'string',
  'defaultSchema?': 'string',
  'requestTimeout?': 'number.integer',
  'options?': type({ 'encrypt?': 'boolean', 'trustServerCertificate?': 'boolean', '+': 'reject' }),
  '+': 'reject',
}).configure({ ref: 'MssqlConnection' })

export type MssqlConnection = typeof MssqlConnectionSchema.infer

export const SnowflakeConnectionSchema = type({
  type: "'snowflake'",
  account: 'string',
  'accessUrl?': 'string',
  username: 'string',
  'password?': type('string').describe('For `password` auth'),
  database: 'string',
  schema: 'string',
  'role?': 'string',
  'warehouse?': 'string',
  'authMethod?': "'password' | 'key-pair' | 'workload-identity'",
  'privateKey?': 'string',
  'privateKeyPassword?': 'string',
  'workloadIdentityProvider?': "'AWS' | 'AZURE' | 'GCP'",
  '+': 'reject',
}).configure({ ref: 'SnowflakeConnection' })

export type SnowflakeConnection = typeof SnowflakeConnectionSchema.infer

export const BigQueryConnectionSchema = type({
  type: "'bigquery'",
  'authType?': type("'auto' | 'json'").describe(
    "`auto` uses the server's own credentials: self-hosted only",
  ),
  'projectId?': 'string',
  'clientEmail?': 'string',
  'privateKey?': 'string',
  'apiEndpoint?': 'string',
  'reservation?': 'string',
  defaultProject: 'string',
  defaultDataset: 'string',
  '+': 'reject',
}).configure({ ref: 'BigQueryConnection' })

export type BigQueryConnection = typeof BigQueryConnectionSchema.infer

export const AthenaConnectionSchema = type({
  type: "'athena'",
  'authType?': type("'auto' | 'accessKey' | 'assumeRole'").describe(
    "`auto` uses the server's own credentials: self-hosted only",
  ),
  'accessKeyId?': 'string',
  'secretAccessKey?': 'string',
  'assumeRoleARN?': 'string',
  'roleSessionName?': 'string',
  'durationSeconds?': 'number.integer',
  'externalId?': 'string',
  region: 'string',
  'database?': 'string',
  bucketUri: 'string',
  'workGroup?': 'string',
  'catalog?': 'string',
  'resultReuseMaxAgeInMinutes?': 'string',
  '+': 'reject',
}).configure({ ref: 'AthenaConnection' })

export type AthenaConnection = typeof AthenaConnectionSchema.infer

export const PrestoConnectionSchema = type({
  type: "'presto'",
  engine: "'presto' | 'trino'",
  'authType?': "'basicAuth' | 'none' | 'customAuth' | 'kerberos'",
  host: 'string',
  port: 'number.integer',
  'user?': type('string').describe('Presto only'),
  'trinoUser?': type('string').describe('Trino only'),
  'username?': type('string').describe('For basicAuth'),
  'password?': type('string').describe('For basicAuth'),
  'customAuth?': 'string',
  'kerberosServicePrincipal?': 'string',
  'kerberosClientPrincipal?': 'string',
  'kerberosUser?': 'string',
  'source?': 'string',
  catalog: 'string',
  schema: 'string',
  'requestTimeout?': 'number.integer',
  'ssl?': 'boolean',
  'caCert?': 'string',
  'clientCert?': 'string',
  'clientKey?': 'string',
  '+': 'reject',
}).configure({ ref: 'PrestoConnection' })

export type PrestoConnection = typeof PrestoConnectionSchema.infer

export const DatabricksConnectionSchema = type({
  type: "'databricks'",
  authType: "'pat' | 'oauth-m2m'",
  'token?': type('string').describe('For pat'),
  'oauthClientId?': type('string').describe('For oauth-m2m'),
  'oauthClientSecret?': type('string').describe('For oauth-m2m'),
  host: 'string',
  port: 'number.integer',
  path: 'string',
  catalog: 'string',
  '+': 'reject',
}).configure({ ref: 'DatabricksConnection' })

export type DatabricksConnection = typeof DatabricksConnectionSchema.infer

export const ClickHouseConnectionSchema = type({
  type: "'clickhouse'",
  url: 'string',
  port: 'number.integer',
  'username?': 'string',
  password: 'string',
  database: 'string',
  'maxExecutionTime?': 'number.integer',
  'ssl?': 'boolean',
  'caCert?': 'string',
  'clientCert?': 'string',
  'clientKey?': 'string',
  'caCertPath?': 'string',
  'clientCertPath?': 'string',
  'clientKeyPath?': 'string',
  'clientCertChainPath?': type('string').describe(
    'The `*Path` fields read PEM files on the GrowthBook server: self-hosted with a single organization only',
  ),
  '+': 'reject',
}).configure({ ref: 'ClickHouseConnection' })

export type ClickHouseConnection = typeof ClickHouseConnectionSchema.infer

export const MixpanelConnectionSchema = type({
  type: "'mixpanel'",
  username: 'string',
  secret: 'string',
  projectId: 'string',
  'server?': "'standard' | 'eu'",
  '+': 'reject',
}).configure({ ref: 'MixpanelConnection' })

export type MixpanelConnection = typeof MixpanelConnectionSchema.infer

export const AdobeExperiencePlatformQueryServiceConnectionSchema = type({
  type: "'adobe_experience_platform_query_service'",
  host: 'string',
  port: 'number.integer',
  database: 'string',
  username: 'string',
  technicalAccountId: 'string',
  credential: 'string',
  '+': 'reject',
}).configure({ ref: 'AdobeExperiencePlatformQueryServiceConnection' })

export type AdobeExperiencePlatformQueryServiceConnection =
  typeof AdobeExperiencePlatformQueryServiceConnectionSchema.infer

export const InformationSchemaSchema = type({
  id: 'string',
  datasourceId: 'string',
  status: "'PENDING' | 'COMPLETE'",
  'error?': type({
    errorType: "'generic' | 'not_supported' | 'missing_params'",
    message: 'string',
    '+': 'reject',
  }),
  databases: type(
    type({
      databaseName: 'string',
      'path?': 'string',
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      schemas: type(
        type({
          schemaName: 'string',
          'path?': 'string',
          dateCreated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          dateUpdated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          tables: type(
            type({
              tableName: 'string',
              'path?': 'string',
              id: 'string',
              numOfColumns: 'number',
              dateCreated: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              dateUpdated: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'InformationSchema' })

export type InformationSchema = typeof InformationSchemaSchema.infer

export const VisualEditorCbExperimentStubSchema = type({
  id: 'string',
  trackingKey: 'string',
  name: 'string',
  status: 'string',
  project: 'string',
  hashAttribute: 'string',
  hashVersion: '2',
  type: "'contextual-bandit'",
  variations: type(
    type({
      variationId: 'string',
      key: 'string',
      name: 'string',
      description: 'string',
      'status?': "'active' | 'pending' | 'deactivated'",
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'VisualEditorCbExperimentStub' })

export type VisualEditorCbExperimentStub = typeof VisualEditorCbExperimentStubSchema.infer

export const SavedGroupSchema = type({
  id: 'string',
  type: "'condition' | 'list' | 'remote'",
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  'owner?': type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  'condition?': type('string').describe(
    "When type = 'condition', this is the JSON-encoded condition for the group",
  ),
  'attributeKey?': type('string').describe(
    "When type = 'list' or 'remote', this is the attribute key the group is based on",
  ),
  'values?': type('string[]').describe(
    "When type = 'list', this is the list of values for the attribute key",
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  'projects?': 'string[]',
  'archived?': 'boolean',
  'useEmptyListGroup?': 'boolean',
  'currentUploadVersion?': type('number.integer').describe(
    "When type = 'remote', the version of the upload the group uses. Absent when it uses none.",
  ),
  'currentUpload?': type(
    type({
      version: 'number.integer',
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      numeric: type('boolean').describe(
        "Whether the group's attribute is a number. Loaders store number IDs in their shortest form, String(Number(id)).",
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      "When type = 'remote', the upload whose IDs the group uses, or null if it has none. Loaders load this version.",
    ),
  '+': 'reject',
}).configure({ ref: 'SavedGroup' })

export type SavedGroup = typeof SavedGroupSchema.infer

export const SavedGroupRevisionReviewSchema = type({
  id: 'string',
  userId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  decision: "'approve' | 'request-changes' | 'comment'",
  'comment?': 'string',
  'stale?': type('boolean').describe(
    'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'SavedGroupRevisionReview' })

export type SavedGroupRevisionReview = typeof SavedGroupRevisionReviewSchema.infer

export const SavedGroupRevisionActivityLogEntrySchema = type({
  id: 'string',
  userId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  action:
    "'created' | 'updated' | 'reviewed' | 'approved' | 'requested-changes' | 'commented' | 'review-requested' | 'review-retracted' | 'merged' | 'discarded' | 'reopened' | 'recalled' | 'scheduled-publish' | 'scheduled-publish-updated' | 'scheduled-publish-canceled' | 'merge-recovered'",
  'description?': 'string | null',
  'proposedChangesSnapshot?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                op: "'add'",
                path: type('string').and(/^\/[^\/]+$/),
                value: 'unknown',
                '+': 'reject',
              }),
            ).or(type({ op: "'remove'", path: type('string').and(/^\/[^\/]+$/), '+': 'reject' })),
          ).or(
            type({
              op: "'replace'",
              path: type('string').and(/^\/[^\/]+$/),
              value: 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            op: "'move'",
            from: type('string').and(/^\/[^\/]+$/),
            path: type('string').and(/^\/[^\/]+$/),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          op: "'copy'",
          from: type('string').and(/^\/[^\/]+$/),
          path: type('string').and(/^\/[^\/]+$/),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        op: "'test'",
        path: type('string').and(/^\/[^\/]+$/),
        value: 'unknown',
        '+': 'reject',
      }),
    ),
  ).array(),
  'targetSnapshot?': 'unknown',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'SavedGroupRevisionActivityLogEntry' })

export type SavedGroupRevisionActivityLogEntry =
  typeof SavedGroupRevisionActivityLogEntrySchema.infer

export const SavedGroupRevisionSchema = type({
  id: 'string',
  'version?': 'number.integer',
  'title?': 'string',
  status: "'draft' | 'pending-review' | 'approved' | 'changes-requested' | 'merged' | 'discarded'",
  authorId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  'author?': EventUserSchema.describe("Who created the revision, with an API key's name"),
  'authorEmail?': 'string',
  'contributors?': 'string[]',
  'revertedFrom?': 'string',
  reviews: type(SavedGroupRevisionReviewSchema).array(),
  activityLog: type(SavedGroupRevisionActivityLogEntrySchema).array(),
  'autoPublishOnApproval?': type('boolean').describe(
    'Publish automatically the moment this revision is approved.',
  ),
  'autoPublishEnabledBy?': type('string').describe(
    "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
  ),
  'autoPublishEnabledByUser?': EventUserSchema.describe(
    "Who armed the deferred publish, with an API key's name",
  ),
  'scheduledPublishAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
  ),
  'scheduledPublishLockEdits?': type('boolean').describe(
    'Content edits to this revision are frozen until it fires.',
  ),
  'scheduledPublishLockOthers?': type('boolean').describe(
    'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
  ),
  'scheduledPublishBypassApproval?': type('boolean').describe(
    'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
  ),
  'scheduledPublishAttempts?': type('number.integer').describe(
    'How many times the poller has tried to publish this revision.',
  ),
  'scheduledPublishLastError?': type('string').describe(
    'Why the most recent deferred-publish attempt failed.',
  ),
  'scheduledPublishGaveUpAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
  ),
  'resolution?': type({
    action: "'merged' | 'discarded'",
    userId: type('string').describe(
      "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    ),
    'user?': EventUserSchema,
    dateCreated: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  baseSavedGroup: SavedGroupSchema,
  proposedSavedGroup: SavedGroupSchema,
  proposedChanges: type(
    type(
      type(
        type(
          type(
            type(
              type({
                op: "'add'",
                path: type('string').and(/^\/[^\/]+$/),
                value: 'unknown',
                '+': 'reject',
              }),
            ).or(type({ op: "'remove'", path: type('string').and(/^\/[^\/]+$/), '+': 'reject' })),
          ).or(
            type({
              op: "'replace'",
              path: type('string').and(/^\/[^\/]+$/),
              value: 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            op: "'move'",
            from: type('string').and(/^\/[^\/]+$/),
            path: type('string').and(/^\/[^\/]+$/),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          op: "'copy'",
          from: type('string').and(/^\/[^\/]+$/),
          path: type('string').and(/^\/[^\/]+$/),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        op: "'test'",
        path: type('string').and(/^\/[^\/]+$/),
        value: 'unknown',
        '+': 'reject',
      }),
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'SavedGroupRevision' })

export type SavedGroupRevision = typeof SavedGroupRevisionSchema.infer

export const SavedGroupReferenceResourceSchema = type({
  id: 'string',
  'name?': 'string',
  'project?': 'string',
  '+': 'reject',
}).configure({ ref: 'SavedGroupReferenceResource' })

export type SavedGroupReferenceResource = typeof SavedGroupReferenceResourceSchema.infer

export const SavedGroupReferencesSchema = type({
  features: type(SavedGroupReferenceResourceSchema).array(),
  experiments: type(
    type({
      id: 'string',
      'name?': 'string',
      'project?': 'string',
      'projects?': 'string[]',
      '+': 'reject',
    }),
  ).array(),
  contextualBandits: type(SavedGroupReferenceResourceSchema).array(),
  interleavings: type(SavedGroupReferenceResourceSchema).array(),
  savedGroups: type(
    type({ id: 'string', 'groupName?': 'string', 'projects?': 'string[]', '+': 'reject' }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'SavedGroupReferences' })

export type SavedGroupReferences = typeof SavedGroupReferencesSchema.infer

export const SavedGroupUploadSchema = type({
  savedGroupId: 'string',
  version: 'number.integer',
  fileName: type('string | null').describe("The uploaded file's original name, if it was given"),
  size: type('number.integer').describe('File size in bytes'),
  sha256: type('string | null').describe(
    "Hex SHA-256 of the file, set once it's validated. Null if it isn't validated yet, or wasn't read in full.",
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: type('string').describe(
    'Who uploaded it: a user ID, or an API key ID (`key_…`) for a key acting as itself',
  ),
  status: type(
    type(type({ type: "'pending'", '+': 'reject' })).or(
      type({
        type: "'valid'",
        idCount: type('number.integer >= 0').describe(
          'IDs in the file, before removing duplicates',
        ),
        '+': 'reject',
      }),
    ),
  )
    .or(
      type({
        type: "'invalid'",
        invalidLineCount: 'number.integer >= 0',
        errors: type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('The first problems found in the file'),
        '+': 'reject',
      }),
    )
    .describe(
      '`pending` until GrowthBook has checked the whole file. Loaders only see `valid` uploads.',
    ),
  loads: type(
    type({
      storeId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          "The data store's ID, such as `redis-us-east`, set in the loader's config. Loaders sharing a store (such as one Redis) use the same ID. Shown in the UI.",
        ),
      status: type(
        type(
          type(type({ type: "'loading'", '+': 'reject' })).or(
            type({
              type: "'loaded'",
              rowCount: type('number.integer >= 0').describe('Unique IDs loaded'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            type: "'invalid'",
            invalidLineCount: 'number.integer >= 0',
            errors: type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                ),
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .describe('The first problems found in the file'),
            '+': 'reject',
          }).describe('The file has problems, so the store kept serving the previous upload'),
        ),
      )
        .or(
          type({
            type: "'failed'",
            error: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              )
              .describe('A problem in the data store, not the file'),
            '+': 'reject',
          }),
        )
        .describe(
          'Loaders validate the file while loading it, so each store reports its own result.',
        ),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe("Each data store's latest report on loading this upload"),
  '+': 'reject',
}).configure({ ref: 'SavedGroupUpload' })

export type SavedGroupUpload = typeof SavedGroupUploadSchema.infer

export const ConstantSchema = type({
  id: 'string',
  key: type('string').describe('Stable reference handle; used as `@const:key` in values'),
  name: 'string',
  type: "'string' | 'json'",
  'owner?': type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  'value?': type('string').describe(
    'The default value (raw string for `string` constants, JSON-encoded for `json` constants)',
  ),
  'environmentValues?': type({ '[string]': 'string' }).describe(
    'Per-environment value overrides (environment id → value). Falls back to `value` when an environment is absent.',
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  'project?': type('string').describe(
    'The project this constant belongs to (empty = all projects)',
  ),
  'archived?': 'boolean',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'Constant' })

export type Constant = typeof ConstantSchema.infer

export const ConstantRevisionReviewSchema = type({
  id: 'string',
  userId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  decision: "'approve' | 'request-changes' | 'comment'",
  'comment?': 'string',
  'stale?': type('boolean').describe(
    'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'ConstantRevisionReview' })

export type ConstantRevisionReview = typeof ConstantRevisionReviewSchema.infer

export const ConstantRevisionActivityLogEntrySchema = type({
  id: 'string',
  userId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  action:
    "'created' | 'updated' | 'reviewed' | 'approved' | 'requested-changes' | 'commented' | 'review-requested' | 'review-retracted' | 'merged' | 'discarded' | 'reopened' | 'recalled' | 'scheduled-publish' | 'scheduled-publish-updated' | 'scheduled-publish-canceled' | 'merge-recovered'",
  'description?': 'string | null',
  'proposedChangesSnapshot?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                op: "'add'",
                path: type('string').and(/^\/[^\/]+$/),
                value: 'unknown',
                '+': 'reject',
              }),
            ).or(type({ op: "'remove'", path: type('string').and(/^\/[^\/]+$/), '+': 'reject' })),
          ).or(
            type({
              op: "'replace'",
              path: type('string').and(/^\/[^\/]+$/),
              value: 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            op: "'move'",
            from: type('string').and(/^\/[^\/]+$/),
            path: type('string').and(/^\/[^\/]+$/),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          op: "'copy'",
          from: type('string').and(/^\/[^\/]+$/),
          path: type('string').and(/^\/[^\/]+$/),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        op: "'test'",
        path: type('string').and(/^\/[^\/]+$/),
        value: 'unknown',
        '+': 'reject',
      }),
    ),
  ).array(),
  'targetSnapshot?': 'unknown',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'ConstantRevisionActivityLogEntry' })

export type ConstantRevisionActivityLogEntry = typeof ConstantRevisionActivityLogEntrySchema.infer

export const ConstantRevisionSchema = type({
  id: 'string',
  'version?': 'number.integer',
  'title?': 'string',
  status: "'draft' | 'pending-review' | 'approved' | 'changes-requested' | 'merged' | 'discarded'",
  authorId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  'author?': EventUserSchema.describe("Who created the revision, with an API key's name"),
  'authorEmail?': 'string',
  'contributors?': 'string[]',
  'revertedFrom?': 'string',
  reviews: type(ConstantRevisionReviewSchema).array(),
  activityLog: type(ConstantRevisionActivityLogEntrySchema).array(),
  'autoPublishOnApproval?': type('boolean').describe(
    'Publish automatically the moment this revision is approved.',
  ),
  'autoPublishEnabledBy?': type('string').describe(
    "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
  ),
  'autoPublishEnabledByUser?': EventUserSchema.describe(
    "Who armed the deferred publish, with an API key's name",
  ),
  'scheduledPublishAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
  ),
  'scheduledPublishLockEdits?': type('boolean').describe(
    'Content edits to this revision are frozen until it fires.',
  ),
  'scheduledPublishLockOthers?': type('boolean').describe(
    'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
  ),
  'scheduledPublishBypassApproval?': type('boolean').describe(
    'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
  ),
  'scheduledPublishAttempts?': type('number.integer').describe(
    'How many times the poller has tried to publish this revision.',
  ),
  'scheduledPublishLastError?': type('string').describe(
    'Why the most recent deferred-publish attempt failed.',
  ),
  'scheduledPublishGaveUpAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
  ),
  'resolution?': type({
    action: "'merged' | 'discarded'",
    userId: type('string').describe(
      "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    ),
    'user?': EventUserSchema,
    dateCreated: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  baseConstant: ConstantSchema,
  proposedConstant: ConstantSchema,
  proposedChanges: type(
    type(
      type(
        type(
          type(
            type(
              type({
                op: "'add'",
                path: type('string').and(/^\/[^\/]+$/),
                value: 'unknown',
                '+': 'reject',
              }),
            ).or(type({ op: "'remove'", path: type('string').and(/^\/[^\/]+$/), '+': 'reject' })),
          ).or(
            type({
              op: "'replace'",
              path: type('string').and(/^\/[^\/]+$/),
              value: 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            op: "'move'",
            from: type('string').and(/^\/[^\/]+$/),
            path: type('string').and(/^\/[^\/]+$/),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          op: "'copy'",
          from: type('string').and(/^\/[^\/]+$/),
          path: type('string').and(/^\/[^\/]+$/),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        op: "'test'",
        path: type('string').and(/^\/[^\/]+$/),
        value: 'unknown',
        '+': 'reject',
      }),
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ConstantRevision' })

export type ConstantRevision = typeof ConstantRevisionSchema.infer

export const ConstantReferencesSchema = type({
  features: type(
    type({ id: 'string', 'name?': 'string', 'project?': 'string', '+': 'reject' }),
  ).array(),
  constants: type(
    type({ id: 'string', key: 'string', name: 'string', 'project?': 'string', '+': 'reject' }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ConstantReferences' })

export type ConstantReferences = typeof ConstantReferencesSchema.infer

export const ConfigSchema = type({
  id: 'string',
  key: type('string').describe('Stable reference handle; used as `@config:key` in values'),
  name: 'string',
  'owner?': type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  'parent?': type('string').describe(
    'The `key` of the config this one inherits from (lineage parent — the primary spine). Synthesized into `$extends` at resolution time and never stored in `value`.',
  ),
  'extends?': type('string[]').describe(
    "Additional composition bases (config `key`s) layered on top of `parent`, in precedence order (later overrides earlier; all override `parent`; this config's own keys win last). Like `parent`, set via this field — never via a `@config:` entry in `value`.",
  ),
  'value?': type({ '[string]': 'unknown' }).describe(
    "This config's own base value as a JSON object (its declared fields only — inherited fields are layered in at resolution time, not stored here). Per-environment/project variants are expressed via `scopedOverrides`, not here.",
  ),
  'scopedOverrides?': type(
    type({
      config: type('string').describe(
        'The `key` of the flavor config (a child config) whose value patches this config when the scope matches.',
      ),
      'environments?': type('string[]').describe(
        'Environment ids this entry applies to. Empty/omitted = any environment.',
      ),
      'projects?': type('string[]').describe(
        'Project ids this entry applies to. Empty/omitted = any project.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      "Ordered, first-match-wins environment/project-scoped variant selection. Each entry points at a flavor config (a child config, by `key`) whose value is deep-merged onto this config's resolved value when the (environment, project) scope matches — resolved at build time, per layer. This is how you create an environment-scoped override (as opposed to a plain child config): make a child config for the override value, then add it here with its scope. Send the complete list to replace it; an empty array clears all overrides. Entries must reference existing configs, may not reference this config itself, and may not be unreachable (fully subsumed by an earlier entry).",
    ),
  'scopedConfig?': type({
    parent: type('string').describe('The base config this one is a scoped override of.'),
    'environments?': type('string[]').describe(
      'Environments this override applies to (empty/absent = every environment).',
    ),
    'projects?': type('string[]').describe(
      'Projects this override applies to (empty/absent = every project).',
    ),
    '+': 'reject',
  }).describe(
    'Present ONLY when this config is an environment/project-scoped override (a "flavor") of another config. Its value is a patch that applies solely within the listed environments/projects, layered onto `parent` at resolution — it is NOT a standalone config. A plain config (including an ordinary child that just inherits from a `parent`) omits this field entirely. Read-only: create/change the relationship via the parent config\'s `scopedOverrides`, never by setting this directly.',
  ),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  'project?': type('string').describe('The project this config belongs to (empty = all projects)'),
  'archived?': 'boolean',
  'schema?': type({
    type: "'json-schema'",
    value: type({ '[string]': 'unknown' }).describe('A JSON Schema document (an object).'),
    '+': 'reject',
  }).describe(
    "This config's own field definitions as a JSON Schema document (its contribution to the family's effective schema). Inherited fields are owned by ancestors and are not repeated here.",
  ),
  'extensible?': type('boolean').describe(
    "Whether this config family permits extra keys beyond the declared fields (child configs, feature rules, ad-hoc overrides). Only the root config's flag applies. Absent = inherit the org default.",
  ),
  'invariants?': type(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Unique name for the rule.'),
      rule: type({ '[string]': 'unknown' }).describe(
        "A mongo condition (mongrule) boolean expression over the config's fields.",
      ),
      message: type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('Human-readable error shown when the rule is violated.'),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      "Cross-field validation rules (relational checks JSON Schema can't express, e.g. implications or comparing two fields), evaluated against the resolved value at publish.",
    ),
  'locked?': type('boolean').describe(
    'Whether this Config is locked to a published revision. Drafts can still be created and edited while locked, but no change can be published until a user with Bypass draft approvals access unlocks it.',
  ),
  'experimentGuard?': type('boolean').describe(
    'Whether the experiment guard is enabled. When enabled, publishing a value used by a running experiment returns a warning that must be acknowledged with `ignoreWarnings: true`. Disabling the guard requires Bypass draft approvals access.',
  ),
  'lockedRevision?': type({ id: 'string', version: 'number', '+': 'reject' }).describe(
    'The pinned published revision (present only when `locked`). Fetch it via `GET /configs-revisions/:key/:version` for a value guaranteed not to disappear or mutate — use it to pin reproducible builds.',
  ),
  'lockedBy?': type('string').describe(
    "Who locked the config: a member's user ID, or an API key's ID when it acted as itself",
  ),
  'dateLocked?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the config was locked (when `locked`).'),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'Config' })

export type Config = typeof ConfigSchema.infer

export const ConfigSchemaSourceSchema = type(
  type(
    type(
      type(
        type(
          type({
            type: "'json-schema'",
            value: type({ '[string]': 'unknown' }).describe('A JSON Schema document (an object).'),
            '+': 'reject',
          }),
        ).or(
          type({
            type: "'typescript'",
            value: type('string').describe('TypeScript source — an interface or object type.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          type: "'protobuf'",
          value: type('string').describe('Protobuf (proto3) source — a `message` definition.'),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        type: "'python'",
        value: type('string').describe('Python source — a Pydantic `BaseModel` class.'),
        '+': 'reject',
      }),
    ),
  ).or(
    type({
      type: "'go'",
      value: type('string').describe('Go source — a `struct` definition.'),
      '+': 'reject',
    }),
  ),
)
  .or(
    type({
      type: "'rust'",
      value: type('string').describe('Rust source — a serde `struct` definition.'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'ConfigSchemaSource' })

export type ConfigSchemaSource = typeof ConfigSchemaSourceSchema.infer

export const ConfigSchemaWarningSchema = type({
  code: "'dropped-declaration' | 'non-object-root' | 'unresolved-type' | 'unsupported-member' | 'redundant-declaration' | 'undeclared-rule-field' | 'inferred-field'",
  message: 'string',
  'path?': 'string',
  '+': 'reject',
}).configure({ ref: 'ConfigSchemaWarning' })

export type ConfigSchemaWarning = typeof ConfigSchemaWarningSchema.infer

export const ConfigRevisionReviewSchema = type({
  id: 'string',
  userId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  decision: "'approve' | 'request-changes' | 'comment'",
  'comment?': 'string',
  'stale?': type('boolean').describe(
    'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'ConfigRevisionReview' })

export type ConfigRevisionReview = typeof ConfigRevisionReviewSchema.infer

export const ConfigRevisionActivityLogEntrySchema = type({
  id: 'string',
  userId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  action:
    "'created' | 'updated' | 'reviewed' | 'approved' | 'requested-changes' | 'commented' | 'review-requested' | 'review-retracted' | 'merged' | 'discarded' | 'reopened' | 'recalled' | 'scheduled-publish' | 'scheduled-publish-updated' | 'scheduled-publish-canceled' | 'merge-recovered'",
  'description?': 'string | null',
  'proposedChangesSnapshot?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                op: "'add'",
                path: type('string').and(/^\/[^\/]+$/),
                value: 'unknown',
                '+': 'reject',
              }),
            ).or(type({ op: "'remove'", path: type('string').and(/^\/[^\/]+$/), '+': 'reject' })),
          ).or(
            type({
              op: "'replace'",
              path: type('string').and(/^\/[^\/]+$/),
              value: 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            op: "'move'",
            from: type('string').and(/^\/[^\/]+$/),
            path: type('string').and(/^\/[^\/]+$/),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          op: "'copy'",
          from: type('string').and(/^\/[^\/]+$/),
          path: type('string').and(/^\/[^\/]+$/),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        op: "'test'",
        path: type('string').and(/^\/[^\/]+$/),
        value: 'unknown',
        '+': 'reject',
      }),
    ),
  ).array(),
  'targetSnapshot?': 'unknown',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': EventUserSchema,
  '+': 'reject',
}).configure({ ref: 'ConfigRevisionActivityLogEntry' })

export type ConfigRevisionActivityLogEntry = typeof ConfigRevisionActivityLogEntrySchema.infer

export const ConfigRevisionSchema = type({
  id: 'string',
  'version?': 'number.integer',
  'title?': 'string',
  status: "'draft' | 'pending-review' | 'approved' | 'changes-requested' | 'merged' | 'discarded'",
  authorId: type('string').describe(
    "Who acted: a member's user ID, or an API key's ID when it acted as itself",
  ),
  'author?': EventUserSchema.describe("Who created the revision, with an API key's name"),
  'authorEmail?': 'string',
  'contributors?': 'string[]',
  'revertedFrom?': 'string',
  reviews: type(ConfigRevisionReviewSchema).array(),
  activityLog: type(ConfigRevisionActivityLogEntrySchema).array(),
  'autoPublishOnApproval?': type('boolean').describe(
    'Publish automatically the moment this revision is approved.',
  ),
  'autoPublishEnabledBy?': type('string').describe(
    "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
  ),
  'autoPublishEnabledByUser?': EventUserSchema.describe(
    "Who armed the deferred publish, with an API key's name",
  ),
  'scheduledPublishAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
  ),
  'scheduledPublishLockEdits?': type('boolean').describe(
    'Content edits to this revision are frozen until it fires.',
  ),
  'scheduledPublishLockOthers?': type('boolean').describe(
    'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
  ),
  'scheduledPublishBypassApproval?': type('boolean').describe(
    'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
  ),
  'scheduledPublishAttempts?': type('number.integer').describe(
    'How many times the poller has tried to publish this revision.',
  ),
  'scheduledPublishLastError?': type('string').describe(
    'Why the most recent deferred-publish attempt failed.',
  ),
  'scheduledPublishGaveUpAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
  ),
  'resolution?': type({
    action: "'merged' | 'discarded'",
    userId: type('string').describe(
      "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    ),
    'user?': EventUserSchema,
    dateCreated: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  baseConfig: ConfigSchema,
  proposedConfig: ConfigSchema,
  proposedChanges: type(
    type(
      type(
        type(
          type(
            type(
              type({
                op: "'add'",
                path: type('string').and(/^\/[^\/]+$/),
                value: 'unknown',
                '+': 'reject',
              }),
            ).or(type({ op: "'remove'", path: type('string').and(/^\/[^\/]+$/), '+': 'reject' })),
          ).or(
            type({
              op: "'replace'",
              path: type('string').and(/^\/[^\/]+$/),
              value: 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            op: "'move'",
            from: type('string').and(/^\/[^\/]+$/),
            path: type('string').and(/^\/[^\/]+$/),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          op: "'copy'",
          from: type('string').and(/^\/[^\/]+$/),
          path: type('string').and(/^\/[^\/]+$/),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        op: "'test'",
        path: type('string').and(/^\/[^\/]+$/),
        value: 'unknown',
        '+': 'reject',
      }),
    ),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ConfigRevision' })

export type ConfigRevision = typeof ConfigRevisionSchema.infer

export const ConfigReferencesSchema = type({
  features: type(
    type({ id: 'string', 'name?': 'string', 'project?': 'string', '+': 'reject' }),
  ).array(),
  constants: type(
    type({
      id: 'string',
      key: 'string',
      name: 'string',
      'project?': 'string',
      'isConfig?': 'boolean',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ConfigReferences' })

export type ConfigReferences = typeof ConfigReferencesSchema.infer

export const ConfigKeyUsageSchema = type({
  familyKeys: 'string[]',
  implementations: type(
    type({
      featureId: 'string',
      'project?': 'string',
      location: "'defaultValue' | 'rule'",
      'ruleType?': 'string',
      'ruleId?': 'string',
      'experimentId?': 'string',
      'experimentName?': 'string',
      'experimentStatus?': 'string',
      'variationId?': 'string',
      configKey: 'string',
      'relation?': "'self' | 'ancestor' | 'descendant' | 'other'",
      keys: 'string[]',
      state: "'live' | 'draft'",
      'revisionVersion?': 'number',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ConfigKeyUsage' })

export type ConfigKeyUsage = typeof ConfigKeyUsageSchema.infer

export const ConfigLineageSchema = type({
  root: type('string').describe('The key of the family root (the topmost ancestor).'),
  target: type('string').describe("The requested config's key."),
  ancestors: type('string[]').describe(
    "The target's ancestor keys, root-first, ending at its immediate parent.",
  ),
  descendants: type('string[]').describe('Keys of every config that descends from the target.'),
  nodes: type(
    type({
      key: 'string',
      name: 'string',
      parent: type('string | null').describe(
        "The lineage parent's key (tree spine), or null for the family root.",
      ),
      'extends?': type('string[]').describe(
        'Additional composition bases (mixin config keys) layered on top of `parent`. The tree shape follows `parent`/`depth`; these express composition beyond the parent/child spine.',
      ),
      'project?': 'string',
      archived: 'boolean',
      depth: type('number.integer').describe(
        'Distance from the family root along the `parent` spine (root is 0).',
      ),
      isTarget: type('boolean').describe('True for the requested config.'),
      'incompatibleFields?': type('string[]').describe(
        'Own value keys whose value no longer conforms to the effective (inherited) field type and must be fixed. Empty when all conform.',
      ),
      'orphanedFields?': type('string[]').describe(
        "Own value keys the schema doesn't declare, for example because an ancestor removed the field. They're still served, but nothing checks them, and validation rules see them as null. When the base Config doesn't allow extra fields, publishing this Config fails until they're removed or added to a schema.",
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Every config in the family (root plus all descendants), breadth-first.'),
  '+': 'reject',
}).configure({ ref: 'ConfigLineage' })

export type ConfigLineage = typeof ConfigLineageSchema.infer

export const ConfigSchemaVerifySchema = type({
  inSync: type('boolean').describe(
    "True when the supplied schema is canonically identical to the config's stored schema.",
  ),
  fingerprint: type('string').describe("Canonical fingerprint of the config's stored schema."),
  incomingFingerprint: type('string').describe('Canonical fingerprint of the supplied schema.'),
  'drift?': type({
    contract: type(
      type({ key: 'string', change: "'added' | 'removed' | 'changed'", '+': 'reject' }),
    )
      .array()
      .describe(
        'Changes that alter what validates (type/enum/required/nullable/bounds/structure, or an added/removed field).',
      ),
    docs: type(type({ key: 'string', change: "'added' | 'removed' | 'changed'", '+': 'reject' }))
      .array()
      .describe('Description-only changes (no effect on validation).'),
    '+': 'reject',
  }).describe('Present only when `inSync` is false.'),
  'ancestorOwnedFields?': type(
    type({
      key: 'string',
      ownedBy: type('string').describe('Key of the ancestor config that owns the field.'),
      identical: type('boolean').describe(
        "True when the supplied definition matches the ancestor's contract — a save would strip it harmlessly (with a warning). False means a save would be rejected.",
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Supplied fields an ancestor config already owns ("base wins"). Subtract these from `drift.contract` adds when round-tripping a full effective schema.',
    ),
  'warnings?': type(ConfigSchemaWarningSchema).array(),
  '+': 'reject',
}).configure({ ref: 'ConfigSchemaVerify' })

export type ConfigSchemaVerify = typeof ConfigSchemaVerifySchema.infer

export const ConfigSchemaExportSchema = type({
  schema: ConfigSchemaSourceSchema.describe(
    'The config\'s schema in the requested format: a JSON Schema document (`{ type: "json-schema", value }`) or rendered TypeScript source (`{ type: "typescript", value }`).',
  ),
  effective: type('boolean').describe(
    "True when the schema includes inherited fields accumulated across the lineage; false when it is only this config's own fields.",
  ),
  additionalProperties: type('boolean').describe('Whether the config family permits extra keys.'),
  '+': 'reject',
}).configure({ ref: 'ConfigSchemaExport' })

export type ConfigSchemaExport = typeof ConfigSchemaExportSchema.infer

export const FeatureRevisionRefSchema = type({
  entityType: "'feature'",
  id: type('string').describe('Feature Flag id.'),
  version: type('number.integer').describe('Revision version to publish.'),
  '+': 'reject',
}).configure({ ref: 'FeatureRevisionRef' })

export type FeatureRevisionRef = typeof FeatureRevisionRefSchema.infer

export const SavedGroupRevisionRefSchema = type({
  entityType: "'saved-group'",
  id: type('string').describe('Saved Group id.'),
  version: type('number.integer').describe('Revision version to publish.'),
  '+': 'reject',
}).configure({ ref: 'SavedGroupRevisionRef' })

export type SavedGroupRevisionRef = typeof SavedGroupRevisionRefSchema.infer

export const ConfigRevisionRefSchema = type({
  entityType: "'config'",
  key: type('string').describe('Config key.'),
  version: type('number.integer').describe('Revision version to publish.'),
  '+': 'reject',
}).configure({ ref: 'ConfigRevisionRef' })

export type ConfigRevisionRef = typeof ConfigRevisionRefSchema.infer

export const ConstantRevisionRefSchema = type({
  entityType: "'constant'",
  key: type('string').describe('Constant key.'),
  version: type('number.integer').describe('Revision version to publish.'),
  '+': 'reject',
}).configure({ ref: 'ConstantRevisionRef' })

export type ConstantRevisionRef = typeof ConstantRevisionRefSchema.infer

export const SdkConnectionRevisionRefSchema = type({
  entityType: "'sdk-connection'",
  id: type('string').describe('SDK Connection id.'),
  version: type('number.integer').describe('Revision version to publish.'),
  '+': 'reject',
}).configure({ ref: 'SdkConnectionRevisionRef' })

export type SdkConnectionRevisionRef = typeof SdkConnectionRevisionRefSchema.infer

export const RevisionIdRefSchema = type({
  entityType: "'feature' | 'saved-group' | 'config' | 'constant' | 'sdk-connection'",
  revisionId: type('string').describe(
    'A revision id from this API or the revision webhooks (`rev_…` / `frev_…`). Alternative to identifier + version.',
  ),
  '+': 'reject',
}).configure({ ref: 'RevisionIdRef' })

export type RevisionIdRef = typeof RevisionIdRefSchema.infer

export const CustomHookSchema = type({
  id: 'string',
  name: 'string',
  hook: type(
    "'validateFeature' | 'validateFeatureRevision' | 'validateConfig' | 'validateConfigRevision' | 'validateExperiment' | 'validateSdkConnection' | 'validateSdkConnectionRevision'",
  ).describe('Which save/publish event runs the hook (and which entity type it validates)'),
  code: type('string').describe(
    'JavaScript function body executed in the sandbox. Throw an Error to block the save; call `addWarning(msg)` for a soft warning.',
  ),
  enabled: 'boolean',
  projects: type('string[]').describe(
    'Project ids the hook applies to (empty = all projects). Always empty for entity-scoped hooks.',
  ),
  'entityType?': type("'feature' | 'config' | 'experiment' | 'sdkConnection'").describe(
    'Set (with entityId) to scope the hook to a single resource.',
  ),
  'entityId?': type('string').describe(
    'The scoped resource: a feature id, an experiment id, an SDK Connection id, or a config key. A config-scoped hook always runs for that config and every config that inherits from it (via parent/extends, transitively).',
  ),
  'incrementalChangesOnly?': type('boolean').describe(
    'When true, errors/warnings that already existed before the change being validated are suppressed',
  ),
  'lastSuccess?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastFailure?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'CustomHook' })

export type CustomHook = typeof CustomHookSchema.infer

export const OrganizationSchema = type({
  'id?': type('string').describe('The Growthbook unique identifier for the organization'),
  'externalId?': type('string').describe(
    'An optional identifier that you use within your company for the organization',
  ),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the organization was created'),
  'name?': type('string').describe('The name of the organization'),
  'ownerEmail?': type('string').describe('The email address of the organization owner'),
  '+': 'reject',
}).configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const FactTableColumnSchema = type({
  column: type('string').describe('The actual column name in the database/SQL query'),
  datatype: type(
    "'number' | 'string' | 'date' | 'boolean' | 'json' | 'binary' | 'other' | ''",
  ).describe(
    "The column's data type (can be an override of the warehouse-reported datatype, for JSON string columns for example).",
  ),
  'dataTypeFromWarehouse?': type(
    "'number' | 'string' | 'date' | 'boolean' | 'json' | 'binary' | 'other' | ''",
  ).describe('The warehouse-reported datatype.'),
  'numberFormat?':
    "'' | 'currency' | 'time:seconds' | 'time:milliseconds' | 'memory:bytes' | 'memory:kilobytes'",
  'jsonFields?': type({
    '[string]': type({
      'datatype?': "'number' | 'string' | 'date' | 'boolean' | 'json' | 'binary' | 'other' | ''",
      '+': 'reject',
    }),
  }).describe('For JSON columns, defines the structure of nested fields'),
  'name?': type('string').describe(
    'Display name for the column (can be different from the actual column name)',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('What the column contains.'),
  'alwaysInlineFilter?': type('boolean').describe(
    'Whether this column should always be included as an inline filter in queries',
  ),
  'conditionalInlineFilters?': type({ '[string]': 'string' }).describe(
    'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
  ),
  'deleted?': 'boolean',
  'isAutoSliceColumn?': type('boolean').describe(
    'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
  ),
  'autoSlices?': type('string[]').describe(
    'Specific slices to automatically analyze for this column.',
  ),
  'lockedAutoSlices?': type('string[]').describe(
    "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
  ),
  'isVirtual?': type('boolean').describe(
    "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
  ),
  'sql?': type('string').describe(
    'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
  ),
  'topValues?': type('string[]').describe(
    'The most common values for this column, sampled from the warehouse to populate filter pickers and auto slices. Read-only.',
  ),
  'topValuesDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When topValues was last refreshed for this column.'),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'FactTableColumn' })

export type FactTableColumn = typeof FactTableColumnSchema.infer

export const FactTableSchema = type({
  id: 'string',
  name: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  projects: 'string[]',
  tags: 'string[]',
  datasource: 'string',
  userIdTypes: 'string[]',
  'userIdColumns?': type({ '[string]': 'string' }).describe(
    'Maps an identifier type to the column holding it, for SQL that does not alias its columns to the identifier type names, e.g. `{"user_id": "userId"}`. May also be a single-level field path into a JSON column (`properties.userId`). Unmapped types use the identifier type name as the column name.',
  ),
  'aggregatedFactTableSettings?': type({
    idTypes: 'string[]',
    updateTime: type({ time: 'string', timezone: 'string', '+': 'reject' }),
    lookbackWindow: 'number.integer > 0',
    'restateChunkDays?': 'number.integer >= 1 & number.integer <= 7',
    '+': 'reject',
  }).describe(
    'Settings for maintaining shared daily aggregated tables (a subset of userIdTypes plus the daily update time and restate lookback window) used to speed up CUPED. Requires the data pipeline (pipeline-mode) feature.',
  ),
  sql: 'string',
  'timestampColumn?': type('string').describe(
    'The column holding the event timestamp. Must be a date column on this fact table. Defaults to "timestamp" when unset.',
  ),
  'eventName?': type('string').describe('The event name used in SQL template variables'),
  'columns?': type(FactTableColumnSchema)
    .array()
    .describe('Array of column definitions for this fact table'),
  'columnsError?': type('string | null').describe(
    'Error message if there was an issue parsing the SQL schema',
  ),
  'columnRefreshPending?': type('boolean').describe(
    "True while the fact table's column schema is being detected in the background. While true, `columns` may be empty or incomplete and metrics referencing not-yet-detected columns cannot be created.",
  ),
  'archived?': 'boolean',
  'autoSliceUpdatesEnabled?': type('boolean').describe(
    "Whether Auto Slice values for this fact table's columns are refreshed automatically in the background.",
  ),
  managedBy: type("'' | 'api' | 'admin' | 'dbt'").describe(
    'Where this fact table must be managed from. If not set (empty string), it can be managed from anywhere.',
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'FactTable' })

export type FactTable = typeof FactTableSchema.infer

export const FactTableColumnInputSchema = type({
  column: type('string').describe('The actual column name in the database/SQL query'),
  'datatype?': type(
    "'number' | 'string' | 'date' | 'boolean' | 'json' | 'binary' | 'other' | ''",
  ).describe('The column\'s data type. Omit (or send "") to have it auto-detected from the SQL.'),
  'numberFormat?':
    "'' | 'currency' | 'time:seconds' | 'time:milliseconds' | 'memory:bytes' | 'memory:kilobytes'",
  'jsonFields?': type({
    '[string]': type({
      'datatype?': "'number' | 'string' | 'date' | 'boolean' | 'json' | 'binary' | 'other' | ''",
      '+': 'reject',
    }),
  }).describe('For JSON columns, defines the structure of nested fields'),
  'name?': type('string').describe(
    'Display name for the column (can be different from the actual column name)',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe('What the column contains.'),
  'alwaysInlineFilter?': type('boolean').describe(
    'Whether this column should always be included as an inline filter in queries',
  ),
  'conditionalInlineFilters?': type({ '[string]': 'string' }).describe(
    'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
  ),
  'deleted?': 'boolean',
  'isAutoSliceColumn?': type('boolean').describe(
    'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
  ),
  'autoSlices?': type('string[]').describe(
    'Specific slices to automatically analyze for this column.',
  ),
  'lockedAutoSlices?': type('string[]').describe(
    "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
  ),
  'isVirtual?': type('boolean').describe(
    "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
  ),
  'sql?': type('string').describe(
    'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
  ),
  '+': 'reject',
}).configure({ ref: 'FactTableColumnInput' })

export type FactTableColumnInput = typeof FactTableColumnInputSchema.infer

export const FactTableFilterSchema = type({
  id: 'string',
  name: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  value: 'string',
  managedBy: type("'' | 'api'").describe(
    'Where this fact table filter must be managed from. If not set (empty string), it can be managed from anywhere.',
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'FactTableFilter' })

export type FactTableFilter = typeof FactTableFilterSchema.infer

export const AggregatedFactTableSchema = type({
  idType: type('string').describe('The id type this aggregated table is keyed by'),
  status: type("'running' | 'error' | 'pending' | 'active'").describe(
    'Materialization status: `pending` (not yet built), `running` (a refresh is in progress), `active` (materialized and queryable), or `error` (the last run failed).',
  ),
  tableFullName: type('string | null').describe(
    'Fully-qualified warehouse table name, or null if it has not been created yet',
  ),
  firstEventDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Earliest event date covered by the materialized data'),
  lastEventDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Latest event date covered by the materialized data'),
  lastMaxTimestamp: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Event-time high-water mark; the next incremental refresh appends events after this timestamp',
    ),
  lastError: type('string | null').describe('Error message from the last failed run, if any'),
  dateUpdated: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the aggregation metadata was last updated'),
  pendingRestate: type('boolean').describe(
    'Whether the next run will be forced to drop and rebuild the table instead of appending incrementally',
  ),
  pendingRestateReason: type("'incomplete-write' | 'schema-drift' | null").describe(
    'Why a restate is pending, if `pendingRestate` is true',
  ),
  '+': 'reject',
}).configure({ ref: 'AggregatedFactTable' })

export type AggregatedFactTable = typeof AggregatedFactTableSchema.infer

export const AggregatedTableRefreshTriggerSchema = type({
  idType: type('string').describe('The id type this refresh targets'),
  runId: type('string | null').describe(
    'The id of the run, set when status is started or failed and null when skipped.',
  ),
  status: type("'started' | 'failed' | 'skipped'").describe(
    'Whether a refresh was started, failed to be created, or was skipped',
  ),
  reason: type(
    "'already-in-progress' | 'datasource-not-found' | 'pipeline-not-configured' | 'unsupported-datasource' | 'no-eligible-metrics' | null",
  ).describe('Why the refresh was skipped, when status is skipped.'),
  error: type('string | null').describe('The error message when status is failed; null otherwise.'),
  '+': 'reject',
}).configure({ ref: 'AggregatedTableRefreshTrigger' })

export type AggregatedTableRefreshTrigger = typeof AggregatedTableRefreshTriggerSchema.infer

export const AggregatedTableRunSummarySchema = type({
  id: type('string').describe('The run id (e.g. aftr_...)'),
  idType: type('string').describe('The id type this run materialized'),
  mode: type("'incremental' | 'restate'").describe(
    'Whether this run appended new data or rebuilt the table',
  ),
  status: type("'queued' | 'running' | 'failed' | 'partially-succeeded' | 'succeeded'").describe(
    'Overall run status derived from its warehouse queries',
  ),
  runStarted: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When query execution began'),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run record was created'),
  finishedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run finished, or null if still in progress'),
  error: type('string | null').describe('Error message when the run failed'),
  queryIds: type('string[]').describe(
    'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
  ),
  '+': 'reject',
}).configure({ ref: 'AggregatedTableRunSummary' })

export type AggregatedTableRunSummary = typeof AggregatedTableRunSummarySchema.infer

export const AggregatedTableRunSchema = type({
  id: type('string').describe('The run id (e.g. aftr_...)'),
  idType: type('string').describe('The id type this run materialized'),
  mode: type("'incremental' | 'restate'").describe(
    'Whether this run appended new data or rebuilt the table',
  ),
  status: type("'queued' | 'running' | 'failed' | 'partially-succeeded' | 'succeeded'").describe(
    'Overall run status derived from its warehouse queries',
  ),
  runStarted: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When query execution began'),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run record was created'),
  finishedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run finished, or null if still in progress'),
  error: type('string | null').describe('Error message when the run failed'),
  queryIds: type('string[]').describe(
    'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
  ),
  factTableId: 'string',
  datasourceId: 'string',
  result: type(
    type({
      lastMaxTimestamp: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      firstEventDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      lastEventDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('Coverage written on success, or null while running/failed'),
  '+': 'reject',
}).configure({ ref: 'AggregatedTableRun' })

export type AggregatedTableRun = typeof AggregatedTableRunSchema.infer

export const FactMetricSchema = type({
  id: 'string',
  name: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  projects: 'string[]',
  tags: 'string[]',
  datasource: 'string',
  metricType:
    "'proportion' | 'retention' | 'mean' | 'quantile' | 'ratio' | 'dailyParticipation' | 'funnel' | 'compound'",
  'numerator?': type({
    factTableId: 'string',
    column: 'string',
    'aggregation?': "'sum' | 'max' | 'count distinct' | 'hll merge' | 'kll merge'",
    'filters?': type('string[]').describe(
      'Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.',
    ),
    'inlineFilters?': type({ '[string]': 'string[]' }).describe(
      'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
    ),
    'rowFilters?': type(
      type({
        operator: type.enumerated(
          '=',
          '!=',
          '>',
          '<',
          '>=',
          '<=',
          'between',
          'not_between',
          'in',
          'not_in',
          'is_null',
          'not_null',
          'is_true',
          'is_false',
          'contains',
          'not_contains',
          'matches_pattern',
          'not_matches_pattern',
          'starts_with',
          'ends_with',
          'sql_expr',
          'saved_filter',
        ),
        'values?': type('string[]').describe(
          'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
        ),
        'column?': type('string').describe(
          'Required for all operators except sql_expr and saved_filter.',
        ),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Filters to apply to the rows of the fact table before aggregation.'),
    'aggregateFilterColumn?': type('string').describe(
      "Column to use to filter users after aggregation. Either '$$count' of rows or the name of a numeric column that will be summed by user. Must specify `aggregateFilter` if using this. Only can be used with 'retention' and 'proportion' metrics.",
    ),
    'aggregateFilter?': type('string').describe(
      "Simple comparison operator and value to apply after aggregation (e.g. '= 10' or '>= 1'). Requires `aggregateFilterColumn`.",
    ),
    '+': 'reject',
  }),
  'denominator?': type({
    factTableId: 'string',
    column: 'string',
    'filters?': type('string[]').describe(
      'Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.',
    ),
    'inlineFilters?': type({ '[string]': 'string[]' }).describe(
      'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
    ),
    'rowFilters?': type(
      type({
        operator: type.enumerated(
          '=',
          '!=',
          '>',
          '<',
          '>=',
          '<=',
          'between',
          'not_between',
          'in',
          'not_in',
          'is_null',
          'not_null',
          'is_true',
          'is_false',
          'contains',
          'not_contains',
          'matches_pattern',
          'not_matches_pattern',
          'starts_with',
          'ends_with',
          'sql_expr',
          'saved_filter',
        ),
        'values?': type('string[]').describe(
          'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
        ),
        'column?': type('string').describe(
          'Required for all operators except sql_expr and saved_filter.',
        ),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Filters to apply to the rows of the fact table before aggregation.'),
    '+': 'reject',
  }),
  inverse: type('boolean').describe(
    'Set to true for things like Bounce Rate, where you want the metric to decrease',
  ),
  'quantileSettings?': type({
    type: type("'event' | 'unit'").describe(
      'Whether the quantile is over unit aggregations or raw event values',
    ),
    ignoreZeros: type('boolean').describe(
      'If true, zero values will be ignored when calculating the quantile',
    ),
    quantile: type('number >= 0.001 & number <= 0.999 & number % 0.001').describe(
      'The quantile value (from 0.001 to 0.999)',
    ),
    'quantileEventCountColumn?': type('string').describe(
      "Optional override for the source-column name used to recover per-row event counts when numerator.aggregation is 'kll merge'. Defaults to '<numerator.column>_n_events'. Only valid for event-quantile metrics with a 'kll merge' numerator.",
    ),
    '+': 'reject',
  }).describe('Controls the settings for quantile metrics (mandatory if metricType is "quantile")'),
  'funnelSettings?': type({
    steps: type(
      type(
        type({
          name: type('string').describe('Display name for the funnel step'),
          factTableId: type('string').describe('The fact table this step draws events from'),
          rowFilters: type(
            type({
              operator: type.enumerated(
                '=',
                '!=',
                '>',
                '<',
                '>=',
                '<=',
                'between',
                'not_between',
                'in',
                'not_in',
                'is_null',
                'not_null',
                'is_true',
                'is_false',
                'contains',
                'not_contains',
                'matches_pattern',
                'not_matches_pattern',
                'starts_with',
                'ends_with',
                'sql_expr',
                'saved_filter',
              ),
              'values?': type('string[]').describe(
                'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
              ),
              'column?': type('string').describe(
                'Required for all operators except sql_expr and saved_filter.',
              ),
              '+': 'reject',
            }),
          )
            .array()
            .describe('Filters that decide whether an event row counts as this step'),
          optional: type('boolean').describe(
            'When true, this step still counts for its own conversion but does not anchor later steps. Later steps window off the nearest prior required step (or exposure, for experiment funnel metrics, when every prior step is optional).',
          ),
          'conversionWindow?': type(
            type({
              unit: "'weeks' | 'days' | 'hours' | 'minutes'",
              value: 'number > 0',
              '+': 'reject',
            }).describe(
              "Bounds how long after the nearest prior required step (or exposure, for the first step / after only-optional priors of an experiment funnel metric) this step's event can occur.",
            ),
          ).or('null'),
          '+': 'reject',
        }),
      ).array(),
    )
      .and(type('2 <= unknown[] <= 20'))
      .describe('Ordered list of funnel steps. Minimum 2 steps required.'),
    'ordering?': type("'sequential' | 'strict' | 'unordered'").describe(
      "Step ordering mode. Only 'sequential' is supported in v1.",
    ),
    'concurrencyWindowSeconds?': type('number.integer >= 0').describe(
      'Out-of-order tolerance between adjacent steps in seconds. Defaults to 0.',
    ),
    '+': 'reject',
  }).describe('Funnel metric settings (required when metricType is "funnel")'),
  'compoundSettings?': type({
    components: type(
      type(
        type({
          factTableId: type('string').describe('The fact table this component draws events from'),
          rowFilters: type(
            type({
              operator: type.enumerated(
                '=',
                '!=',
                '>',
                '<',
                '>=',
                '<=',
                'between',
                'not_between',
                'in',
                'not_in',
                'is_null',
                'not_null',
                'is_true',
                'is_false',
                'contains',
                'not_contains',
                'matches_pattern',
                'not_matches_pattern',
                'starts_with',
                'ends_with',
                'sql_expr',
                'saved_filter',
              ),
              'values?': type('string[]').describe(
                'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
              ),
              'column?': type('string').describe(
                'Required for all operators except sql_expr and saved_filter.',
              ),
              '+': 'reject',
            }),
          )
            .array()
            .describe('Filters that decide whether an event row counts for this component'),
          '+': 'reject',
        }),
      ).array(),
    )
      .and(type('2 <= unknown[] <= 20'))
      .describe(
        'A unit passes when it has at least one matching event for every component, in any order. Minimum 2 components required.',
      ),
    '+': 'reject',
  }).describe('Compound metric settings (required when metricType is "compound")'),
  cappingSettings: type({
    type: "'none' | 'absolute' | 'percentile'",
    'value?': type('number').describe(
      'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
    ),
    'ignoreZeros?': type('boolean').describe(
      'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
    ),
    '+': 'reject',
  }).describe('Controls how outliers are handled'),
  'lowerCappingSettings?': type(
    type({
      type: "'none' | 'absolute' | 'percentile'",
      'value?': type('number').describe(
        'When type is absolute, this is the lower bound. When type is percentile, this is the lower percentile (from 0.0 to 1.0).',
      ),
      'ignoreZeros?': type('boolean').describe(
        'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
      ),
      '+': 'reject',
    }).describe(
      'Independent lower-tail capping settings. Configured separately from the upper tail, so the type can differ.',
    ),
  ).or('null'),
  windowSettings: type({
    type: "'none' | 'conversion' | 'lookback'",
    'delayValue?': type('number').describe(
      'Wait this long after experiment exposure before counting conversions.',
    ),
    'delayUnit?': "'minutes' | 'hours' | 'days' | 'weeks'",
    'windowValue?': 'number',
    'windowUnit?': "'minutes' | 'hours' | 'days' | 'weeks'",
    '+': 'reject',
  }).describe('Controls the conversion window for the metric'),
  priorSettings: type({
    override: type('boolean').describe(
      'If false, the organization default settings will be used instead of the other settings in this object',
    ),
    proper: type('boolean').describe(
      'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
    ),
    mean: type('number').describe(
      'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
    ),
    stddev: type('number').describe(
      'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
    ),
    '+': 'reject',
  }).describe('Controls the bayesian prior for the metric'),
  regressionAdjustmentSettings: type({
    override: type('boolean').describe('If false, the organization default settings will be used'),
    'enabled?': type('boolean').describe(
      'Controls whether or not regression adjustment is applied to the metric',
    ),
    'days?': type('number').describe(
      'Number of pre-exposure days to use for the regression adjustment',
    ),
    '+': 'reject',
  }).describe('Controls the regression adjustment (CUPED) settings for the metric'),
  riskThresholdSuccess: type('number').describe('No longer used. Always the default value.'),
  riskThresholdDanger: type('number').describe('No longer used. Always the default value.'),
  'displayAsPercentage?': type('boolean').describe(
    'If true and the metric is a ratio metric, variation means will be displayed as a percentage',
  ),
  minPercentChange: 'number',
  maxPercentChange: 'number',
  minSampleSize: 'number',
  targetMDE: 'number',
  managedBy: type("'' | 'api' | 'admin' | 'dbt'").describe(
    'Where this fact metric must be managed from. If not set (empty string), it can be managed from anywhere.',
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'archived?': 'boolean',
  'metricAutoSlices?': type('string[]').describe(
    'Array of slice column names that will be automatically included in metric analysis. This is an enterprise feature.',
  ),
  'replaces?': type('string[]').describe(
    'Ids of older metrics (legacy or fact) that this metric supersedes, for example the legacy metric it was migrated from. Informational only - GrowthBook uses it to link the old and new definitions in the UI and to keep showing results from a snapshot that was created before an experiment switched to this metric.',
  ),
  '+': 'reject',
}).configure({ ref: 'FactMetric' })

export type FactMetric = typeof FactMetricSchema.infer

export const MetricAnalysisSchema = type({
  id: type('string').describe('The ID of the created metric analysis'),
  status: type('string').describe(
    'The status of the analysis (e.g., "running", "completed", "error")',
  ),
  'settings?': type({ '[string]': 'unknown' }),
  '+': 'reject',
}).configure({ ref: 'MetricAnalysis' })

export type MetricAnalysis = typeof MetricAnalysisSchema.infer

export const BulkImportErrorSchema = type({
  resourceType: "'factTable' | 'factTableFilter' | 'factMetric'",
  id: 'string',
  message: 'string',
  '+': 'reject',
}).configure({ ref: 'BulkImportError' })

export type BulkImportError = typeof BulkImportErrorSchema.infer

export const CodeRefSchema = type({
  organization: type('string').describe('The organization name'),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the code references were last updated'),
  feature: type('string').describe('Feature identifier'),
  repo: type('string').describe('Repository name'),
  branch: type('string').describe('Branch name'),
  'platform?': type("'github' | 'gitlab' | 'bitbucket'").describe('Source control platform'),
  refs: type(
    type({
      filePath: type('string').describe('Path to the file containing the reference'),
      startingLineNumber: type('number.integer').describe('Line number where the reference starts'),
      lines: type('string').describe('The code lines containing the reference'),
      flagKey: type('string').describe('The feature flag key referenced'),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'CodeRef' })

export type CodeRef = typeof CodeRefSchema.infer

export const MemberSchema = type({
  id: 'string',
  'name?': 'string',
  email: 'string',
  globalRole: 'string',
  'environments?': 'string[]',
  'limitAccessByEnvironment?': 'boolean',
  'additionalRoles?': type(
    type({
      role: 'string',
      environments: 'string[]',
      'limitAccessByEnvironment?': 'boolean',
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
    ),
  'managedByIdp?': type('boolean').describe(
    'Whether the member is provisioned and managed by an identity provider (SCIM).',
  ),
  'managedbyIdp?': type('boolean').describe('Deprecated: use `managedByIdp`.'),
  'teams?': 'string[]',
  'projectRoles?': type(
    type({
      project: 'string',
      role: 'string',
      limitAccessByEnvironment: 'boolean',
      environments: 'string[]',
      'additionalRoles?': type(
        type({
          role: 'string',
          environments: 'string[]',
          'limitAccessByEnvironment?': 'boolean',
          '+': 'reject',
        }),
      )
        .array()
        .describe(
          'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
        ),
      '+': 'reject',
    }),
  ).array(),
  'lastLoginDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const QuerySchema = type({
  id: 'string',
  organization: 'string',
  datasource: 'string',
  language: 'string',
  query: 'string',
  queryType: 'string',
  createdAt: 'string',
  startedAt: 'string',
  finishedAt: 'string | null',
  status: "'running' | 'queued' | 'failed' | 'partially-succeeded' | 'succeeded'",
  error: type('string | null').describe('Why the query failed'),
  externalId: 'string',
  dependencies: 'string[]',
  runAtEnd: 'boolean',
  '+': 'reject',
}).configure({ ref: 'Query' })

export type Query = typeof QuerySchema.infer

export const RequireReviewRuleSchema = type({
  'requireReviewOn?': 'boolean',
  'projects?': 'string[]',
  'resetReviewOnChange?': 'boolean',
  'environments?': 'string[]',
  'featureRequireEnvironmentReview?': 'boolean',
  'featureRequireMetadataReview?': 'boolean',
  'blockSelfApproval?': 'boolean',
  'autopublishOnApproval?': 'boolean',
  'requiredApproverTeams?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'RequireReviewRule' })

export type RequireReviewRule = typeof RequireReviewRuleSchema.infer

export const SavedGroupApprovalRuleSchema = type({
  required: 'boolean',
  'projects?': 'string[]',
  'resetReviewOnChange?': 'boolean',
  'requireMetadataReview?': 'boolean',
  'blockSelfApproval?': 'boolean',
  'autopublishOnApproval?': 'boolean',
  'requiredApproverTeams?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'SavedGroupApprovalRule' })

export type SavedGroupApprovalRule = typeof SavedGroupApprovalRuleSchema.infer

export const SdkConnectionApprovalRuleSchema = type({
  required: 'boolean',
  'projects?': 'string[]',
  'resetReviewOnChange?': 'boolean',
  'requireMetadataReview?': 'boolean',
  'blockSelfApproval?': 'boolean',
  'autopublishOnApproval?': 'boolean',
  'requiredApproverTeams?': 'string[]',
  'environments?': type('string[]').describe(
    'Environment IDs this rule applies to. Omitted or empty means every environment. Unlike the other fields, a Project rule does not inherit this from the all-Projects rule.',
  ),
  '+': 'reject',
}).configure({ ref: 'SdkConnectionApprovalRule' })

export type SdkConnectionApprovalRule = typeof SdkConnectionApprovalRuleSchema.infer

export const TargetingReviewRuleSchema = type({
  projects: type('string[]').describe(
    'Targeting Project IDs this rule applies to. An empty list is the organization-wide default.',
  ),
  mode: type("'strict' | 'loose'").describe(
    "`strict`: a Feature Flag delivered into these Targeting Projects must also satisfy their approval requirements, and a Targeting Project with a rule of its own must be approved by one of its reviewers. `loose`: only the flag's primary project governs approvals.",
  ),
  '+': 'reject',
}).configure({ ref: 'TargetingReviewRule' })

export type TargetingReviewRule = typeof TargetingReviewRuleSchema.infer

export const SettingsSchema = type({
  confidenceLevel: 'number',
  northStar: type(type({ 'title?': 'string', 'metricIds?': 'string[]', '+': 'reject' })).or('null'),
  metricDefaults: type({
    'priorSettings?': type({
      override: 'boolean',
      proper: 'boolean',
      mean: 'number',
      stddev: 'number',
      '+': 'reject',
    }),
    'minimumSampleSize?': 'number',
    'maxPercentageChange?': 'number',
    'minPercentageChange?': 'number',
    'targetMDE?': 'number',
    '+': 'reject',
  }),
  pastExperimentsMinLength: 'number',
  metricAnalysisDays: 'number',
  updateSchedule: type(
    type({
      'type?': "'cron' | 'never' | 'stale'",
      'cron?': 'string | null',
      'hours?': 'number | null',
      'analysisEndDateMode?': "'runTime' | 'lag' | 'fixedTime'",
      'analysisEndDateLagHours?': 'number | null',
      'analysisEndDateTime?': type(type('string').and(/^([01]\d|2[0-3]):[0-5]\d$/)).or('null'),
      '+': 'reject',
    }),
  ).or('null'),
  multipleExposureMinPercent: 'number',
  defaultRole: type({
    'role?': 'string',
    'limitAccessByEnvironment?': 'boolean',
    'environments?': 'string[]',
    '+': 'reject',
  }),
  statsEngine: 'string',
  pValueThreshold: 'number',
  regressionAdjustmentEnabled: 'boolean',
  regressionAdjustmentDays: 'number',
  sequentialTestingEnabled: 'boolean',
  sequentialTestingTuningParameter: 'number',
  attributionModel: "'firstExposure' | 'experimentDuration' | 'lookbackOverride'",
  targetMDE: 'number',
  delayHours: 'number',
  windowType: 'string',
  windowHours: 'number',
  winRisk: type('number').describe('No longer used. Always the default value.'),
  loseRisk: type('number').describe('No longer used. Always the default value.'),
  secureAttributeSalt: 'string',
  killswitchConfirmation: 'boolean',
  requireReviews: type(RequireReviewRuleSchema).array(),
  approvalFlows: type({
    savedGroups: type(SavedGroupApprovalRuleSchema).array(),
    sdkConnections: type(SdkConnectionApprovalRuleSchema).array(),
    '+': 'reject',
  }),
  'targetingReviewMode?': type(TargetingReviewRuleSchema).array(),
  'restApiBypassesReviews?': 'boolean',
  'requireRebaseBeforePublish?': 'boolean',
  'revertsBypassApproval?': 'boolean',
  'maxConcurrentDrafts?': 'number',
  featureKeyExample: 'string',
  featureRegexValidator: 'string',
  'sparseJSONRulesByDefault?': 'boolean',
  banditScheduleValue: 'number',
  banditScheduleUnit: "'hours' | 'days'",
  banditBurnInValue: 'number',
  banditBurnInUnit: "'hours' | 'days'",
  'banditPeriodWeighting?': 'boolean',
  experimentMinLengthDays: 'number',
  'experimentMaxLengthDays?': 'number | null',
  'preferredEnvironment?': 'string | null',
  'maxMetricSliceLevels?': 'number',
  'topValuesLookbackValue?': 'number',
  'topValuesLookbackUnit?': "'days'",
  '+': 'reject',
}).configure({ ref: 'Settings' })

export type Settings = typeof SettingsSchema.infer

export const RequireReviewRuleInputSchema = type({
  requireReviewOn: 'boolean',
  'projects?': 'string[]',
  'resetReviewOnChange?': 'boolean',
  'environments?': 'string[]',
  'featureRequireEnvironmentReview?': 'boolean',
  'featureRequireMetadataReview?': 'boolean',
  'blockSelfApproval?': 'boolean',
  'autopublishOnApproval?': 'boolean',
  'requiredApproverTeams?': 'string[]',
  '+': 'reject',
}).configure({ ref: 'RequireReviewRuleInput' })

export type RequireReviewRuleInput = typeof RequireReviewRuleInputSchema.infer

export const ConfirmationSchema = type({
  id: 'string',
  status: "'pending' | 'running' | 'completed' | 'rejected' | 'expired'",
  actions: type(
    type({
      action: type.enumerated(
        'feature.create',
        'feature.draft',
        'feature.review',
        'feature.publish',
        'feature.archive',
        'feature.delete',
        'feature.other',
        'experiment.create',
        'experiment.draft',
        'experiment.start',
        'experiment.stop',
        'experiment.targeting',
        'experiment.traffic',
        'experiment.phases',
        'experiment.visualEditor',
        'experiment.checklist',
        'experiment.other',
        'savedGroup.create',
        'savedGroup.draft',
        'savedGroup.review',
        'savedGroup.publish',
        'savedGroup.archive',
        'savedGroup.delete',
        'savedGroup.other',
        'constant.create',
        'constant.draft',
        'constant.review',
        'constant.publish',
        'constant.archive',
        'constant.delete',
        'constant.other',
        'config.create',
        'config.draft',
        'config.review',
        'config.publish',
        'config.archive',
        'config.delete',
        'config.other',
        'rampSchedule.create',
        'rampSchedule.start',
        'rampSchedule.pause',
        'rampSchedule.progression',
        'rampSchedule.approve',
        'rampSchedule.edit',
        'rampSchedule.delete',
        'rampSchedule.other',
        'settings.approvals',
        'settings.dataSources',
        'settings.webhooks',
        'settings.other',
        'access.members',
        'access.teams',
        'customHook.create',
        'customHook.edit',
        'customHook.delete',
        'environment.create',
        'environment.edit',
        'environment.delete',
        'project.create',
        'project.edit',
        'project.delete',
        'attribute.create',
        'attribute.edit',
        'attribute.delete',
        'customField.create',
        'customField.edit',
        'customField.delete',
        'sdkConnection.create',
        'sdkConnection.draft',
        'sdkConnection.review',
        'sdkConnection.edit',
        'sdkConnection.delete',
        'metric.create',
        'metric.edit',
        'metric.delete',
        'factTable.create',
        'factTable.edit',
        'factTable.delete',
        'segment.create',
        'segment.edit',
        'segment.delete',
        'dimension.create',
        'dimension.edit',
        'dimension.delete',
        'override.ignoreWarnings',
        'override.skipSchemaValidation',
        'override.skipHooks',
        'override.bypassApproval',
        'override.restBypassesReviews',
        'override.draftLimit',
        'override.skipChecklist',
        'override.bypassDuplicateKeyCheck',
        'override.unscopedRules',
        'other.write',
      ),
      environments: 'string[]',
      '+': 'reject',
    }),
  ).array(),
  summary: 'string',
  url: 'string',
  expiresAt: 'string',
  response: type(type({ status: 'number', 'body?': 'unknown', '+': 'reject' })).or('null'),
  note: 'string | null',
  '+': 'reject',
}).configure({ ref: 'Confirmation' })

export type Confirmation = typeof ConfirmationSchema.infer

export const InformationSchemaTableSchema = type({
  id: 'string',
  datasourceId: 'string',
  informationSchemaId: 'string',
  tableName: 'string',
  tableSchema: 'string',
  databaseName: 'string',
  columns: type(type({ columnName: 'string', dataType: 'string', '+': 'reject' })).array(),
  refreshMS: 'number',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'InformationSchemaTable' })

export type InformationSchemaTable = typeof InformationSchemaTableSchema.infer

export const RampScheduleSchema = type({
  id: type('string').describe('Unique identifier (rs_ prefix)'),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  entityType: "'feature'",
  entityId: 'string',
  targets: type(
    type({
      id: 'string',
      entityType: "'feature'",
      entityId: 'string',
      'ruleId?': 'string | null',
      'environment?': type('string | null').describe(
        'Legacy disambiguator used alongside `ruleId` for pre-v2 ramps. May be null on newer targets.',
      ),
      status: "'pending-join' | 'active'",
      'activatingRevisionVersion?': type('number.integer | null').describe(
        'Feature revision version that activates this ramp; cleared once published',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Controlled entity references'),
  'startActions?': type(
    type({
      targetType: "'feature-rule'",
      targetId: 'string',
      patch: type({
        ruleId: 'string',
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
      }),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Actions that restore controlled rules to their pre-ramp state. Applied when rolling back or jumping to start, and the base every step accumulates on; the only place a plan can set hashAttribute, seed or hashVersion.',
    ),
  steps: type(
    type({
      interval: type('number > 0 | null').describe(
        "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
      ),
      'approvalNotes?': 'string | null',
      'monitored?': type('boolean').describe(
        'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
      ),
      'holdConditions?': type({
        'minSampleSize?': 'number.integer > 0',
        'requiresApproval?': 'boolean',
        '+': 'reject',
      }),
      actions: type(
        type({
          targetType: "'feature-rule'",
          targetId: 'string',
          patch: type({
            ruleId: 'string',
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
      '+': 'reject',
    }),
  )
    .array()
    .describe('Ordered ramp steps'),
  'endActions?': type(
    type({
      targetType: "'feature-rule'",
      targetId: 'string',
      patch: type({
        ruleId: 'string',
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
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Actions applied on top of all step patches when the ramp completes. Represents the final desired rule state.',
    ),
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the ramp fires. Absent/null means immediately on publish; set to a future datetime to delay start and keep the rule disabled until that time.',
    ),
  'cutoffDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Rule-level kill date. When reached, the ramp is completed and the rule is disabled (enabled=false). Use for time-boxed rules that must stop serving on a fixed date regardless of ramp progress. Set to null to clear.',
    ),
  'requiresStartApproval?': type('boolean').describe(
    "When true, the ramp holds at step -1 with its rule disabled (zero traffic) until a human approves the start via /actions/approve-step. Composes with startDate ('hold until approved, then arm for that date').",
  ),
  'startApprovedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "When the current launch's start was approved. Cleared on every return to step -1 (publish, rollback), re-arming the approval gate.",
    ),
  status: "'pending' | 'ready' | 'running' | 'paused' | 'completed' | 'rolled-back'",
  currentStepIndex: type('number.integer >= -1').describe(
    'Index of current step; -1 = not yet started',
  ),
  'startedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'phaseStartedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Anchor for cumulative interval timing; resets after each approval gate is satisfied',
    ),
  'pausedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  nextStepAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "When the current step's time gate elapses; null for steps with no interval (pure approval gates) and terminal states",
    ),
  'nextProcessAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'elapsedMs?': type('number.integer | null').describe(
    'Milliseconds since startedAt (computed at response time, not stored)',
  ),
  'lockdownConfig?': type({ mode: "'none' | 'locked'", '+': 'reject' }),
  'monitoringConfig?': type(
    type({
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
      exposureQuery: type({
        id: type('string').describe("The ID of one of the data source's assignment queries."),
        identifierType: type('string | null').describe(
          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
        ),
        '+': 'reject',
      }).describe('The assignment query, grouping its ID with the identifier type analyzed on.'),
      exposureQueryId: type('string').describe('Deprecated: use `exposureQuery`.'),
      '+': 'reject',
    }),
  ).or('null'),
  'experimentHealthAction?': "'rollback' | 'hold' | 'warn'",
  'currentStepEnteredAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'stepApproval?': type(
    type({
      stepIndex: type('number.integer').describe('Index of the step that was approved.'),
      approvedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the approval was granted.'),
      approvedBy: type('string').describe(
        "Who approved: the approver's user ID, or the API key's ID when a key approved as itself.",
      ),
      'approvedByUser?': EventUserSchema.describe("The approver, with an API key's name."),
      context: type("'ui' | 'api'").describe('Surface through which the approval was granted.'),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'Approval record for the current step. Valid only while `stepApproval.stepIndex === currentStepIndex`.',
    ),
  awaitingApproval: type('boolean').describe(
    "Computed at read time: whether a human approval is the gate blocking the schedule right now — either the start-approval gate (`requiresStartApproval` before step 0) or the current step's `holdConditions.requiresApproval` once its time hold (if any) has elapsed. Paused schedules report `false` (the pause is the blocking gate). For monitored steps the approve-step endpoint may still reject an approval until analysis-based gates clear.",
  ),
  'monitoringStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the monitored section most recently started (first monitored step entered). Used for no-traffic grace period gating.',
    ),
  'lastRollbackAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastRollbackReason?': 'string | null',
  'stepFailure?': type(
    type({
      attempts: type('number.integer').describe('Failed attempts since the last clean pass.'),
      lastError: type('string').describe("The most recent attempt's error."),
      retryAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the scheduler makes the next attempt.'),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'Set while the scheduler is retrying a failed step. The schedule holds at its current step and pauses once the retries run out. Use `/actions/retry` to make the next attempt now.',
    ),
  'monitoringStatus?': type(
    type({
      'safeRolloutId?': 'string | null',
      monitoringMode: type("'auto' | 'manual'").describe(
        'User-selected monitoring mode. `auto` schedules snapshots automatically; `manual` requires clicking Update.',
      ),
      autoUpdate: type('boolean').describe(
        'Legacy alias for auto-update behavior. Prefer `monitoringMode` (`auto` means true, `manual` means false).',
      ),
      effectiveAutoUpdate: type('boolean').describe(
        'Computed runtime flag. True only when monitoring mode is auto and schedule state allows automatic snapshot scheduling.',
      ),
      'blockedReason?': type('string | null').describe(
        'When `effectiveAutoUpdate` is false, this describes the computed reason auto-updates are currently blocked.',
      ),
      'nextSnapshotAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the next automatic snapshot query will run'),
      currentStepMonitored: type('boolean').describe(
        'Whether the step at currentStepIndex has monitoring enabled',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('Read-only monitoring status. Present when monitoringConfig is set.'),
  '+': 'reject',
}).configure({ ref: 'RampSchedule' })

export type RampSchedule = typeof RampScheduleSchema.infer

export const MatchedRampScheduleSchema = type({
  id: 'string',
  featureId: 'string',
  result: "'applied' | 'skipped'",
  'message?': 'string',
  '+': 'reject',
}).configure({ ref: 'MatchedRampSchedule' })

export type MatchedRampSchedule = typeof MatchedRampScheduleSchema.infer

export const ReportSchema = type({
  id: 'string',
  dateCreated: 'string',
  dateUpdated: 'string',
  title: 'string',
  description: 'string',
  type: type("'experiment-snapshot' | 'experiment'").describe(
    'Report type. `experiment-snapshot` is the current shape and is what `POST /reports` always creates. `experiment` is a deprecated legacy shape that is read-only through this API; it cannot be created or refreshed and is preserved only for backward compatibility when reading reports created before the new shape existed.',
  ),
  'status?': type("'published' | 'private'").describe(
    'UI lifecycle marker. Note: this does NOT control public shareability — see `shareLevel` for visibility controls.',
  ),
  'shareLevel?': type("'public' | 'organization' | 'private'").describe(
    "Visibility of the report. `private` (default) restricts access to the report's owner. `organization` makes it visible to all members of the organization in the GrowthBook UI. `public` additionally exposes it via a shareable URL (returned as `shareUrl`); anyone with the URL can view it without authentication.",
  ),
  'shareUrl?': type('string').describe(
    'Public URL for viewing the report. Only present when `shareLevel` is `public`.',
  ),
  'experimentId?': 'string',
  'owner?': type('string').describe(
    'The userId of the report owner. Absent for reports created before owner attribution existed.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  'snapshotId?': type('string').describe('Snapshot ID (experiment-snapshot type only)'),
  'snapshotStatus?': type("'queued' | 'running' | 'success' | 'error'").describe(
    'Status of the latest snapshot (poll this after refresh)',
  ),
  'snapshotError?': type('string').describe('Error message if snapshot failed'),
  'analysisSettings?': type({
    'statsEngine?': "'bayesian' | 'frequentist'",
    'goalMetrics?': 'string[]',
    'secondaryMetrics?': 'string[]',
    'guardrailMetrics?': 'string[]',
    'activationMetric?': 'string',
    'metricOverrides?': type(
      type({
        id: 'string',
        'windowType?': "'conversion' | 'lookback' | ''",
        'windowHours?': 'number',
        'delayHours?': 'number',
        'properPriorOverride?': 'boolean',
        'properPriorEnabled?': 'boolean',
        'properPriorMean?': 'number',
        'properPriorStdDev?': 'number > 0',
        'regressionAdjustmentOverride?': 'boolean',
        'regressionAdjustmentEnabled?': 'boolean',
        'regressionAdjustmentDays?': 'number',
        'winRisk?': type('number').describe('No longer used. Accepted and ignored.'),
        'loseRisk?': type('number').describe('No longer used. Accepted and ignored.'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Per-metric window, prior, and regression-adjustment overrides'),
    'customMetricSlices?': type(
      type({
        slices: type(type({ column: 'string', levels: 'string[]', '+': 'reject' })).array(),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Custom metric slice definitions'),
    'dimension?': 'string',
    'differenceType?': type("'relative' | 'absolute' | 'scaled'").describe(
      'How lifts are expressed in results: `relative` (% change), `absolute` (raw difference), or `scaled` (scaled impact)',
    ),
    'dateStarted?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateEnded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'regressionAdjustmentEnabled?': 'boolean',
    'sequentialTestingEnabled?': 'boolean',
    'sequentialTestingTuningParameter?': type('number').describe(
      'Tuning parameter for sequential testing (frequentist only)',
    ),
    'attributionModel?': type(
      "'firstExposure' | 'experimentDuration' | 'lookbackOverride'",
    ).describe(
      'Metric conversion window attribution model: `firstExposure`, `experimentDuration`, or `lookbackOverride`',
    ),
    'lookbackOverride?': type(type({ type: "'date'", value: 'unknown', '+': 'reject' }))
      .or(
        type({
          type: "'window'",
          value: 'number >= 0',
          valueUnit: "'minutes' | 'hours' | 'days' | 'weeks'",
          '+': 'reject',
        }),
      )
      .describe('Lookback window used when `attributionModel` is `lookbackOverride`'),
    'trackingKey?': type('string').describe('Tracking key used to identify experiment exposures'),
    'exposureQuery?': type({
      id: type('string').describe("The ID of one of the data source's assignment queries."),
      identifierType: type('string | null').describe(
        'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
      ),
      '+': 'reject',
    }).describe('The assignment query, grouping its ID with the identifier type analyzed on.'),
    'exposureQueryId?': type('string').describe('Deprecated: use `exposureQuery`.'),
    'segment?': type('string').describe('Segment ID to filter users by'),
    'queryFilter?': type('string').describe('Raw SQL WHERE clause added to the exposure query'),
    'skipPartialData?': type('boolean').describe(
      'When true, exclude users who have not completed the full conversion window',
    ),
    '+': 'reject',
  }),
  'experimentMetadata?': type({
    'type?': type("'standard' | 'multi-armed-bandit' | 'holdout'").describe('Experiment type'),
    'variations?': type(
      type({
        id: 'string',
        name: 'string',
        key: 'string',
        weight: type('number').describe('Traffic weight (0–1)'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Variation metadata with current traffic weights — use to label result columns'),
    'phases?': type(
      type({
        'name?': 'string',
        'dateStarted?': 'string',
        'dateEnded?': 'string',
        'coverage?': type('number').describe('Traffic coverage (0–1)'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Experiment phases'),
    '+': 'reject',
  }),
  'results?': ExperimentResultsSchema,
  '+': 'reject',
}).configure({ ref: 'Report' })

export type Report = typeof ReportSchema.infer

export const NamespaceSchema = type({
  id: type('string').describe(
    "The unique internal identifier for the namespace (e.g. 'ns-abc123').",
  ),
  displayName: type('string').describe('Human-readable display name.'),
  description: 'string',
  status: "'active' | 'inactive'",
  format: type("'legacy' | 'multiRange'").describe(
    "Namespace format. 'multiRange' supports multiple ranges per experiment and a configurable hash attribute.",
  ),
  'hashAttribute?': type('string').describe(
    'The user attribute used to assign bucket membership. Only present on multiRange namespaces.',
  ),
  'seed?': type('string').describe(
    'The seed used for bucket hashing. Changing this re-randomizes which traffic is eligible for which experiment. Use the rotateSeed endpoint to change it.',
  ),
  '+': 'reject',
}).configure({ ref: 'Namespace' })

export type Namespace = typeof NamespaceSchema.infer

export const NamespaceExperimentMemberSchema = type({
  id: type('string').describe('The internal experiment ID.'),
  name: type('string').describe('Display name of the experiment.'),
  trackingKey: type('string').describe('The experiment tracking key used by the SDK.'),
  status: type("'draft' | 'running' | 'stopped'").describe('The current status of the experiment.'),
  ranges: type(type(['number', 'number']))
    .array()
    .describe('The ranges claimed within this namespace, as [start, end] pairs between 0 and 1.'),
  '+': 'reject',
}).configure({ ref: 'NamespaceExperimentMember' })

export type NamespaceExperimentMember = typeof NamespaceExperimentMemberSchema.infer

export const EventWebhookSchema = type({
  id: 'string',
  name: 'string',
  url: 'string',
  enabled: 'boolean',
  events: type('string[]').describe(
    'Event names or wildcards such as "feature.*", or "*" for every event. A `datadog` webhook sends only the events it supports.',
  ),
  projects: 'string[]',
  tags: 'string[]',
  environments: 'string[]',
  payloadType: "'raw' | 'json' | 'slack' | 'discord' | 'datadog'",
  method: "'POST' | 'PUT' | 'PATCH'",
  'headers?': type({ '[string]': 'string' }).describe('Only returned by GET'),
  timeoutSeconds: type('number.integer >= 1 | null').describe(
    'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
  ),
  'datadog?': type({
    'service?': type('string').describe(
      "The Datadog service the changes are sent to. The webhook's Projects, tags and environments choose which changes those are.",
    ),
    '+': 'reject',
  }).describe('Settings for the `datadog` payload type.'),
  'signingKey?': type('string').describe(
    'Used to verify the signature header on each request. Only returned by GET.',
  ),
  lastRunAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  lastState: "'none' | 'success' | 'error'",
  lastResponseBody: 'string | null',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'EventWebhook' })

export type EventWebhook = typeof EventWebhookSchema.infer

export const EventWebhookLogSchema = type({
  id: 'string',
  'event?': 'string',
  'url?': 'string',
  'method?': "'POST' | 'PUT' | 'PATCH'",
  result: "'success' | 'error'",
  responseCode: 'number | null',
  responseBody: 'string | null',
  payload: type({ '[string]': 'unknown' }),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'EventWebhookLog' })

export type EventWebhookLog = typeof EventWebhookLogSchema.infer

export const AuditSchema = type({
  id: 'string',
  event: type('string').describe('e.g. "feature.update"'),
  entity: type({ object: 'string', id: 'string', 'name?': 'string', '+': 'reject' }),
  'parent?': type({ object: 'string', id: 'string', '+': 'reject' }),
  user: type({
    'id?': 'string',
    'email?': 'string',
    'name?': 'string',
    'apiKey?': type('string').describe('Id of the API key that made the change'),
    'requestedBy?': type({ id: 'string', name: 'string', email: 'string', '+': 'reject' }).describe(
      'The member named with `X-GrowthBook-Requested-By`',
    ),
    'assumedRole?': type('boolean').describe("Whether the key assumed the named member's role"),
    'system?': 'boolean',
    '+': 'reject',
  }).describe('Who made the change: a member, an API key, or the system'),
  'reason?': 'string',
  'details?': type('string').describe('JSON-encoded, usually `pre`, `post` and `context`'),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'Audit' })

export type Audit = typeof AuditSchema.infer

export const EventSchema = type({
  id: 'string',
  event: type('string').describe('e.g. "feature.updated"'),
  'version?': type('number').describe('Absent on legacy events'),
  data: type({ '[string]': 'unknown' }).describe('The same payload event webhooks receive'),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const ExplorationPopulationSchema = type({
  populationId: type('string').describe('ID of the saved Population'),
  unit: type('string').describe(
    "Identifier type that defines population membership. Every metric's unit must match it, and the Population must support it.",
  ),
  '+': 'reject',
}).configure({ ref: 'ExplorationPopulation' })

export type ExplorationPopulation = typeof ExplorationPopulationSchema.infer

export const DashboardSchema = type({
  id: 'string',
  uid: 'string',
  organization: 'string',
  'experimentId?': 'string',
  isDefault: 'boolean',
  isDeleted: 'boolean',
  userId: 'string',
  editLevel: "'published' | 'private'",
  shareLevel: "'published' | 'private'",
  enableAutoUpdates: 'boolean',
  'updateSchedule?': type(type({ type: "'stale'", hours: 'number', '+': 'reject' })).or(
    type({ type: "'cron'", cron: 'string', '+': 'reject' }),
  ),
  title: 'string',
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
  }),
  'grid?': type({
    cols: 'number.integer >= 1 & number.integer <= 24',
    rowHeight: 'number.integer >= 8',
    '+': 'reject',
  }),
  'projects?': 'string[]',
  'nextUpdate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
                                      organization: 'string',
                                      id: 'string',
                                      uid: 'string',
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
                                          'lookbackUnit?':
                                            "'hour' | 'day' | 'week' | 'month' | null",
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
                                  ).or(
                                    type({
                                      organization: 'string',
                                      id: 'string',
                                      uid: 'string',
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
                                  ),
                                ).or(
                                  type({
                                    organization: 'string',
                                    id: 'string',
                                    uid: 'string',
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
                                  organization: 'string',
                                  id: 'string',
                                  uid: 'string',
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
                                organization: 'string',
                                id: 'string',
                                uid: 'string',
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
                                  'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
                                  'startDate?': 'string | null',
                                  'endDate?': 'string | null',
                                  '+': 'reject',
                                }),
                                'endDateRange?': type({
                                  predefined:
                                    "'today' | 'yesterday' | 'last7Days' | 'last30Days' | 'last90Days' | 'last12Months' | 'lastCalendarYear' | 'customLookback' | 'customDateRange'",
                                  'lookbackValue?': 'number | null',
                                  'lookbackUnit?': "'hour' | 'day' | 'week' | 'month' | null",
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
                              organization: 'string',
                              id: 'string',
                              uid: 'string',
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
                              metricId: 'string',
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            organization: 'string',
                            id: 'string',
                            uid: 'string',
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
                          organization: 'string',
                          id: 'string',
                          uid: 'string',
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
                          'dateGranularity?': "'auto' | 'hour' | 'day' | 'week' | 'month' | 'year'",
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        organization: 'string',
                        id: 'string',
                        uid: 'string',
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
                        sortBy: "'metrics' | 'metricTags' | 'significance' | 'change' | null",
                        sortDirection: "'asc' | 'desc' | null",
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      organization: 'string',
                      id: 'string',
                      uid: 'string',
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
                    organization: 'string',
                    id: 'string',
                    uid: 'string',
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
                  organization: 'string',
                  id: 'string',
                  uid: 'string',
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
                organization: 'string',
                id: 'string',
                uid: 'string',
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
                explorerAnalysisId: 'string',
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
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              organization: 'string',
              id: 'string',
              uid: 'string',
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
              explorerAnalysisId: 'string',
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
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            organization: 'string',
            id: 'string',
            uid: 'string',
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
            explorerAnalysisId: 'string',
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
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          organization: 'string',
          id: 'string',
          uid: 'string',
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
          explorerAnalysisId: 'string',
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
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        organization: 'string',
        id: 'string',
        uid: 'string',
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
        explorerAnalysisId: 'string',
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
        '+': 'reject',
      }),
    ),
  ).array(),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  '+': 'reject',
}).configure({ ref: 'Dashboard' })

export type Dashboard = typeof DashboardSchema.infer

export const ContextualBanditSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  'description?': 'string',
  'project?': 'string',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  tags: 'string[]',
  archived: 'boolean',
  status: "'draft' | 'running' | 'stopped'",
  'dateStarted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateStopped?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  trackingKey: 'string',
  hashAttribute: 'string',
  variations: type(
    type({
      id: 'string',
      key: 'string',
      name: 'string',
      'description?': 'string',
      'status?': "'active' | 'pending'",
      '+': 'reject',
    }),
  ).array(),
  datasource: 'string',
  contextualBanditQueryId: 'string',
  'coverage?': 'number >= 0 & number <= 1',
  'condition?': 'string',
  'savedGroups?': type(
    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
  ).array(),
  'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
  seed: 'string',
  'variationWeights?': type(
    type({ variationId: 'string', weight: 'number', '+': 'reject' }),
  ).array(),
  currentLeafWeights: type(
    type({
      leafId: 'number.integer',
      condition: type({ '[string]': 'unknown' }),
      weights: type(type({ variationId: 'string', weight: 'number', '+': 'reject' })).array(),
      '+': 'reject',
    }),
  ).array(),
  banditVersion: 'number.integer >= 0',
  contextualAttributes: 'string[]',
  'decisionMetric?': 'string',
  minUsersPerLeaf: 'number.integer > 0',
  maxLeaves: 'number.integer > 0',
  priorSampleSize: 'number.integer >= 0',
  holdoutPercent: 'number >= 0 & number <= 0.5',
  banditModelVersion: 'number.integer >= 0',
  'scheduleValue?': 'number',
  'scheduleUnit?': "'days' | 'hours'",
  'burnInValue?': 'number',
  'burnInUnit?': "'days' | 'hours'",
  'conversionWindowValue?': 'number | null',
  'conversionWindowUnit?': "'hours' | 'days' | null",
  'stage?': "'explore' | 'exploit' | 'paused'",
  'stageDateStarted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'analysisSummary?': type({
    snapshotId: 'string',
    'health?': type({
      srm: 'number | null',
      totalUsers: 'number',
      'multipleExposures?': 'number',
      'variationIds?': 'string[]',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  'autoSnapshots?': 'boolean',
  'nextSnapshotAttempt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'hasVisualChangesets?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ContextualBandit' })

export type ContextualBandit = typeof ContextualBanditSchema.infer

export const ContextualBanditQuerySchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  datasourceId: 'string',
  name: 'string',
  'description?': 'string',
  userIdType: 'string',
  query: 'string',
  targetingAttributeColumns: 'string[]',
  '+': 'reject',
}).configure({ ref: 'ContextualBanditQuery' })

export type ContextualBanditQuery = typeof ContextualBanditQuerySchema.infer

export const InterleavingExposureQuerySchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  datasourceId: 'string',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'description?': 'string',
  userIdTypes: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  ).and(type('unknown[] == 1')),
  query: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'InterleavingExposureQuery' })

export type InterleavingExposureQuery = typeof InterleavingExposureQuerySchema.infer

export const InterleavingSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  'description?': 'string',
  'project?': 'string',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  tags: 'string[]',
  archived: 'boolean',
  status: "'draft' | 'running' | 'stopped'",
  'dateStarted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateStopped?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  key: type('string').describe('The key your code passes to `interleave()` as `key`'),
  trackingKey: type('string').describe('The `experiment_id` recorded in exposures'),
  hashAttribute: 'string',
  seed: 'string',
  variations: type({
    control: type({
      id: 'string',
      key: 'string',
      name: 'string',
      'description?': 'string',
      config: type('string').describe("The ranker's config, as a JSON string"),
      '+': 'reject',
    }).describe('The default ranker.'),
    treatment: type({
      id: 'string',
      key: 'string',
      name: 'string',
      'description?': 'string',
      config: type('string').describe("The ranker's config, as a JSON string"),
      '+': 'reject',
    }).describe('The ranker being tested against control.'),
    '+': 'reject',
  }).describe('Exactly two rankers, by role.'),
  jsonSchema: type(
    type({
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
              (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
            ),
            enum: type(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
              (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
            ),
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      enabled: 'boolean',
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }).describe("Validation schema for the rankers' configs"),
  ).or('null'),
  datasourceId: 'string',
  interleavingExposureQueryId: 'string',
  userIdType: 'string',
  metrics: type(
    type({
      id: 'string',
      analyses: type(
        type(
          type(type({ type: "'paired'", '+': 'reject' })).or(
            type({ type: "'preference'", attribution: "'exposureCount'", '+': 'reject' }),
          ),
        ).array(),
      ).and(type('unknown[] >= 1')),
      '+': 'reject',
    }),
  ).array(),
  'coverage?': 'number >= 0 & number <= 1',
  'condition?': 'string',
  'savedGroups?': type(
    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
  ).array(),
  'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
  environmentSettings: type({ '[string]': type({ enabled: 'boolean', '+': 'reject' }) }),
  'autoSnapshots?': 'boolean',
  'nextSnapshotAttempt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
}).configure({ ref: 'Interleaving' })

export type Interleaving = typeof InterleavingSchema.infer

export const InterleavingSnapshotSchema = type({
  id: 'string',
  interleavingId: 'string',
  status: "'running' | 'success' | 'error'",
  'error?': 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  runStarted: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  settings: type({
    trackingKey: 'string',
    datasourceId: 'string',
    interleavingExposureQueryId: 'string',
    userIdType: 'string',
    variations: type({
      control: type({ id: 'string', key: type('string').and(/\S/), name: 'string', '+': 'reject' }),
      treatment: type({
        id: 'string',
        key: type('string').and(/\S/),
        name: 'string',
        '+': 'reject',
      }),
      '+': 'reject',
    }),
    metrics: type(
      type({
        id: 'string',
        analyses: type(
          type(
            type(type({ type: "'paired'", '+': 'reject' })).or(
              type({ type: "'preference'", attribution: "'exposureCount'", '+': 'reject' }),
            ),
          ).array(),
        ).and(type('unknown[] >= 1')),
        '+': 'reject',
      }),
    ).array(),
    pValueThreshold: 'number',
    startDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    endDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    '+': 'reject',
  }),
  'results?': type(
    type({
      metricId: 'string',
      analysis: type(type({ type: "'paired'", '+': 'reject' })).or(
        type({ type: "'preference'", attribution: "'exposureCount'", '+': 'reject' }),
      ),
      users: 'number',
      denominator: 'number',
      control: type({ value: 'number', cr: 'number', '+': 'reject' }),
      treatment: type({ value: 'number', cr: 'number', '+': 'reject' }),
      test: type({
        method: type("'paired_delta_t' | 'exact_binomial_sign'").describe(
          'Which test produced this result. paired_delta_t: paired delta-method t-test on per-user credited rates (paired analysis). exact_binomial_sign: exact binomial sign test over non-tied users with a Clopper-Pearson interval (preference analysis).',
        ),
        expected: 'number',
        ci: type(['number | null', 'number | null']),
        pValue: 'number | null',
        errorMessage: 'string | null',
        pValueErrorMessage:
          "'NUMERICAL_PVALUE_NOT_CONVERGED' | 'ALPHA_GREATER_THAN_0.5_FOR_SEQUENTIAL_ONE_SIDED_TEST' | null",
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Present once status is success'),
  'usersExposed?': type('number').describe(
    'Distinct units in the exposure query. Absent on snapshots run before this was recorded.',
  ),
  '+': 'reject',
}).configure({ ref: 'InterleavingSnapshot' })

export type InterleavingSnapshot = typeof InterleavingSnapshotSchema.infer

export const InterleavingSnapshotStatusSchema = type({
  id: 'string',
  status: "'running' | 'success' | 'error'",
  'error?': 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  runStarted: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  queries: type(
    type({
      query: 'string',
      status: "'queued' | 'running' | 'failed' | 'partially-succeeded' | 'succeeded'",
      name: 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'InterleavingSnapshotStatus' })

export type InterleavingSnapshotStatus = typeof InterleavingSnapshotStatusSchema.infer

export const CustomFieldSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  'description?': 'string',
  'placeholder?': 'string',
  'defaultValue?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(type('string').or('number')).or('boolean')).or(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).or(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).and(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).or('string[]'),
        ).or('number[]'),
      ).or('boolean[]'),
    ).or(
      type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).array(),
    ),
  ).or(
    type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).array(),
  ),
  type: "'text' | 'textarea' | 'markdown' | 'enum' | 'multiselect' | 'url' | 'number' | 'boolean' | 'date' | 'datetime'",
  'values?': 'string',
  'creatable?': 'boolean',
  required: 'boolean',
  'creator?': 'string',
  'projects?': 'string[]',
  sections: type("'feature' | 'experiment' | 'attribute'").array(),
  'active?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'CustomField' })

export type CustomField = typeof CustomFieldSchema.infer

export const MetricGroupSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  name: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  tags: 'string[]',
  projects: 'string[]',
  metrics: 'string[]',
  datasource: 'string',
  archived: 'boolean',
  '+': 'reject',
}).configure({ ref: 'MetricGroup' })

export type MetricGroup = typeof MetricGroupSchema.infer

export const TeamSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  createdBy: 'string',
  description: 'string',
  role: 'string',
  limitAccessByEnvironment: 'boolean',
  environments: 'string[]',
  'projectRoles?': type(
    type({
      role: 'string',
      limitAccessByEnvironment: 'boolean',
      environments: 'string[]',
      'teams?': 'string[]',
      'additionalRoles?': type(
        type({
          role: 'string',
          limitAccessByEnvironment: 'boolean',
          environments: 'string[]',
          '+': 'reject',
        }),
      ).array(),
      project: 'string',
      '+': 'reject',
    }),
  ).array(),
  members: 'string[]',
  managedByIdp: 'boolean',
  'managedBy?': type({ type: "'vercel'", resourceId: 'string', '+': 'reject' }),
  'defaultProject?': 'string',
  '+': 'reject',
}).configure({ ref: 'Team' })

export type Team = typeof TeamSchema.infer

export const ExperimentTemplateSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'project?': 'string',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  templateMetadata: type({
    name: 'string',
    'description?': type('string').narrow(
      (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
    ),
    '+': 'reject',
  }),
  type: "'standard'",
  'hypothesis?': 'string',
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  'tags?': 'string[]',
  'customFields?': type({ '[string]': 'string' }),
  datasource: 'string',
  exposureQuery: type({
    id: type('string').describe("The ID of one of the data source's assignment queries."),
    identifierType: type('string | null').describe(
      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
    ),
    '+': 'reject',
  }).describe('The assignment query, grouping its ID with the identifier type analyzed on.'),
  exposureQueryId: type('string').describe('Deprecated: use `exposureQuery`.'),
  'isClusterExperiment?': 'boolean',
  'clusterSubUnitIdentifier?': 'string',
  'hashAttribute?': 'string',
  'fallbackAttribute?': 'string',
  'disableStickyBucketing?': 'boolean',
  'goalMetrics?': 'string[]',
  'secondaryMetrics?': 'string[]',
  'guardrailMetrics?': 'string[]',
  'activationMetric?': 'string',
  statsEngine: "'bayesian' | 'frequentist'",
  'segment?': 'string',
  'skipPartialData?': 'boolean',
  targeting: type({
    coverage: 'number >= 0 & number <= 1',
    'savedGroups?': type(
      type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
    ).array(),
    'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
    condition: 'string',
    '+': 'reject',
  }),
  'customMetricSlices?': type(
    type({
      slices: type(type({ column: 'string', levels: 'string[]', '+': 'reject' })).array(),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ExperimentTemplate' })

export type ExperimentTemplate = typeof ExperimentTemplateSchema.infer

export const AnalyticsExplorationSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  datasource: 'string',
  status: "'running' | 'success' | 'error'",
  dateStart: 'string',
  dateEnd: 'string',
  'error?': 'string | null',
  result: type({
    rows: type(
      type({
        dimensions: type('string | null').array(),
        'values?': type(
          type({
            metricId: 'string',
            numerator: 'number | null',
            denominator: 'number | null',
            '+': 'reject',
          }),
        ).array(),
        'populationCount?': type('number').describe(
          "**Beta** — this field is new and may change in backwards-incompatible ways. Number of units in the dataset's population for this row. Only present when the request has a population; each value's numerator and denominator keep their usual meaning, limited to population members.",
        ),
        'steps?': type(
          type({
            count: 'number',
            timeFromPrevSumHrs: 'number | null',
            timeFromPrevSumSquaresHrs: 'number | null',
            '+': 'reject',
          }),
        ).array(),
        'journey?': type(
          type({
            kind: "'path'",
            direction: "'forward' | 'backward'",
            levels: 'string[]',
            count: 'number',
            '+': 'reject',
          }),
        ).or(
          type({
            kind: "'committed'",
            direction: "'forward' | 'backward'",
            stepIndex: 'number',
            value: 'string',
            count: 'number',
            '+': 'reject',
          }),
        ),
        '+': 'reject',
      }),
    ).array(),
    'rawRows?': type(type({ '[string]': 'unknown' })).array(),
    'truncated?': 'boolean',
    '+': 'reject',
  }),
  config: type(
    type(
      type(
        type(
          type(
            type({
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
          ).or(
            type({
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
          ),
        ).or(
          type({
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
        ),
      ).or(
        type({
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
            columnTypes: type({ '[string]': "'string' | 'number' | 'date' | 'boolean' | 'other'" }),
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
      ),
    ).or(
      type({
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
    ),
  ).or(
    type({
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
      type: "'journey'",
      dataset: type({
        type: "'journey'",
        factTableId: 'string | null',
        unit: 'string | null',
        stepColumns: type('string[]').and(type('unknown[] <= 3')),
        'stepGroups?': type(
          type(type({ column: 'string', pattern: 'string', '+': 'reject' })).array(),
        ).and(type('unknown[] <= 25')),
        anchorStepValues: 'string[] | null',
        direction: "'forward' | 'backward'",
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
        path: type(type(type({ value: 'string', '+': 'reject' })).array()).and(
          type('unknown[] <= 15'),
        ),
        lookaheadDepth: 'number.integer >= 1 & number.integer <= 4',
        optionsPerStep: type('number.integer >= 2 & number.integer <= 50').array(),
        'heightScale?': "'relative' | 'absolute'",
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  ),
  '+': 'reject',
}).configure({ ref: 'AnalyticsExploration' })

export type AnalyticsExploration = typeof AnalyticsExplorationSchema.infer

export const RampScheduleTemplateSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  steps: type(
    type({
      interval: type('number > 0 | null').describe(
        "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
      ),
      'approvalNotes?': 'string | null',
      'monitored?': type('boolean').describe(
        'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
      ),
      'holdConditions?': type({
        'minSampleSize?': 'number.integer > 0',
        'requiresApproval?': 'boolean',
        '+': 'reject',
      }),
      actions: type(
        type({
          targetType: "'feature-rule'",
          targetId: 'string',
          patch: type({
            ruleId: 'string',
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
            'enabled?': 'boolean | null',
            'force?': type('unknown').describe(
              "Ignored: templates never carry force values. Accepted so a schedule's steps can be copied into a template.",
            ),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  'endPatch?': type({
    'coverage?': 'number >= 0 & number <= 1',
    'condition?': 'string',
    'savedGroups?': type(
      type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
    ).array(),
    'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
    'allEnvironments?': 'boolean',
    'environments?': 'string[]',
    '+': 'reject',
  }),
  'official?': 'boolean',
  'monitoringConfig?': type(
    type({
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
      exposureQuery: type({
        id: type('string').describe("The ID of one of the data source's assignment queries."),
        identifierType: type('string | null').describe(
          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
        ),
        '+': 'reject',
      }).describe('The assignment query, grouping its ID with the identifier type analyzed on.'),
      exposureQueryId: type('string').describe('Deprecated: use `exposureQuery`.'),
      '+': 'reject',
    }),
  ).or('null'),
  'lockdownConfig?': type(type({ mode: "'none' | 'locked'", '+': 'reject' })).or('null'),
  order: type('number').describe(
    'Manual display order within the org (read-only; managed via the app).',
  ),
  '+': 'reject',
}).configure({ ref: 'RampScheduleTemplate' })

export type RampScheduleTemplate = typeof RampScheduleTemplateSchema.infer

export const LearningSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  authors: 'string[]',
  title: 'string',
  text: 'string',
  tags: 'string[]',
  supportingExperimentIds: 'string[]',
  contradictingExperimentIds: 'string[]',
  projects: 'string[]',
  status: 'string',
  source: "'ai' | 'manual' | 'api'",
  '+': 'reject',
}).configure({ ref: 'Learning' })

export type Learning = typeof LearningSchema.infer

export const HoldoutSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  description: type('string').narrow(
    (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
  ),
  projects: type('string[]').describe(
    'Project IDs this Holdout applies to. An empty array means All Projects.',
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  tags: 'string[]',
  archived: 'boolean',
  stage: type("'draft' | 'running' | 'analysis-period' | 'stopped'").describe(
    'Lifecycle stage of the Holdout. Use the start, start-analysis, and stop endpoints to move through the lifecycle.',
  ),
  trackingKey: 'string',
  experimentId: type('string').describe(
    "ID of the companion experiment that stores this Holdout's analysis. Use it with the experiment results endpoints (e.g. GET /experiments/{experimentId}/results). Pass phase=0 for results across the whole Holdout period, or phase=1 for results limited to the analysis period.",
  ),
  skipAsDefaultHoldout: type('boolean').describe(
    'When true, this Holdout is not selected automatically when creating Feature Flags or experiments in Projects assigned to the Holdout.',
  ),
  holdoutSize: type('number > 0 & number <= 0.5').describe(
    'Proportion of traffic placed in the holdout group (e.g. 0.05 for 5%). An equally sized comparison group is sampled from the remaining traffic for measurement, so 2× this value enters the holdout experiment in total. Must be greater than 0 and at most 0.5.',
  ),
  hashAttribute: type('string').describe('Attribute used to assign users to the Holdout.'),
  targetingCondition: type('string').describe('Targeting condition as a JSON string.'),
  'savedGroupTargeting?': type(
    type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
  ).array(),
  datasourceId: 'string',
  assignmentQuery: type({
    id: type('string').describe("The ID of one of the data source's assignment queries."),
    identifierType: type('string | null').describe(
      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
    ),
    '+': 'reject',
  }).describe('The assignment query, grouping its ID with the identifier type analyzed on.'),
  assignmentQueryId: type('string').describe('Deprecated: use `assignmentQuery`.'),
  goalMetrics: 'string[]',
  secondaryMetrics: 'string[]',
  'statsEngine?': type("'bayesian' | 'frequentist'").describe(
    'Statistics engine used to analyze this Holdout.',
  ),
  variations: type(
    type({
      variationId: 'string',
      key: 'string',
      name: 'string',
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      '+': 'reject',
    }),
  ).array(),
  environments: type({
    '[string]': type({
      enabled: type('boolean').describe('Whether the Holdout is active in this environment.'),
      '+': 'reject',
    }),
  }).describe(
    'Per-environment state, keyed by environment ID. Environments not present are disabled.',
  ),
  linkedFeatures: type(
    type({
      id: 'string',
      dateAdded: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Feature Flags held out by this Holdout. Manage these through the Feature Flag endpoints.',
    ),
  linkedExperiments: type(
    type({
      id: 'string',
      dateAdded: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Experiments held out by this Holdout. Manage these through the experiment endpoints.',
    ),
  'dateStarted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'analysisStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the Holdout entered its analysis period.'),
  'dateStopped?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'statusUpdateSchedule?': type(
    type({
      'startAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO datetime to move the Holdout from `draft` to `running`. Must be in the future while the Holdout is still a draft.',
      ),
      'startAnalysisPeriodAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO datetime to move the Holdout from `running` to `analysis-period`. Requires `startAt` while the Holdout is still a draft.',
      ),
      'stopAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'ISO datetime to stop the Holdout. Requires `startAnalysisPeriodAt` unless the analysis period has already begun.',
      ),
      '+': 'reject',
    }).describe(
      'Automatic stage transitions for the Holdout. Dates must be consecutive: `startAt` before `startAnalysisPeriodAt` before `stopAt`. Send `null` to delete the schedule.',
    ),
  ).or('null'),
  'nextScheduledStatusUpdate?': type(
    type({
      type: "'start' | 'startAnalysisPeriod' | 'stop'",
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }).describe('The next stage transition that will run automatically.'),
  ).or('null'),
  '+': 'reject',
}).configure({ ref: 'Holdout' })

export type Holdout = typeof HoldoutSchema.infer

export const AutoRunSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  source: "'cli-wizard' | 'skill' | 'eppo-import'",
  agent: 'string | null',
  createdBy: type('string | null').describe('Id of the user who ran the wizard'),
  metadata: type({
    '[string]': type(
      type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        ).or('number'),
      ).or('boolean'),
    ).or('null'),
  }).describe(
    'What the wizard learned about the environment it ran in — language, packageManager, framework, versions. Open by design; do not rely on any single key being present',
  ),
  artifacts: type(
    type({
      kind: "'sdk-connection' | 'feature' | 'experiment' | 'attribute' | 'metric' | 'fact-table' | 'saved-group' | 'environment' | 'tag'",
      id: 'string',
      label: 'string',
      by: "'developer' | 'growthbook'",
      detail: 'string | null',
      'externalId?': type('string | null').describe(
        'Id in the system this was imported from, when it was imported',
      ),
      'action?': type("'created' | 'updated' | 'existing' | 'deleted' | 'failed'").describe(
        'What the run did to this object',
      ),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      '+': 'reject',
    }),
  ).array(),
  checks: type(
    type({
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      ok: 'boolean',
      required: 'boolean',
      '+': 'reject',
    }),
  ).array(),
  outcome: "'completed' | 'partial' | 'failed' | null",
  failureReason: 'string | null',
  dateCompleted: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  url: type('string').describe(
    "Absolute URL of the run's page in the app. Built server-side so callers never guess the app origin",
  ),
  '+': 'reject',
}).configure({ ref: 'AutoRun' })

export type AutoRun = typeof AutoRunSchema.infer

export const PopulationSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  projects: 'string[]',
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  name: 'string',
  description: 'string',
  datasource: 'string',
  userIdTypes: 'string[]',
  steps: type(
    type({
      source: type({ type: "'factTable'", factTableId: 'string', '+': 'reject' }),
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
      'aggregateFilter?': type('string').describe(
        'Conditions on each unit\'s total within the queried date range, such as ">=3" or ">=3,<10". Requires aggregateFilterColumn',
      ),
      'aggregateFilterColumn?': type('string').describe(
        'Numeric column to total, or "$$count" to count rows. Requires aggregateFilter',
      ),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'Population' })

export type Population = typeof PopulationSchema.infer

export const WebhookSecretSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  key: 'string',
  'description?': 'string',
  'allowedOrigins?': type('string[]').describe(
    'Origins the secret may be sent to. Empty allows any.',
  ),
  '+': 'reject',
}).configure({ ref: 'WebhookSecret' })

export type WebhookSecret = typeof WebhookSecretSchema.infer

export const SdkWebhookSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  endpoint: 'string',
  sdkConnections: 'string[]',
  httpMethod: "'GET' | 'PUT' | 'POST' | 'DELETE' | 'PURGE' | 'PATCH'",
  payloadFormat:
    "'standard' | 'standard-no-payload' | 'sdkPayload' | 'edgeConfig' | 'edgeConfigUnescaped' | 'vercelNativeIntegration' | 'none'",
  'payloadKey?': 'string',
  'headers?': type('string').describe(
    'JSON-encoded object of extra headers. Only returned by GET, to callers who can edit the webhook.',
  ),
  'signingKey?': type('string').describe(
    'Used to verify the signature header. Only returned by GET, to callers who can edit the webhook.',
  ),
  lastSuccess: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  error: 'string',
  consecutiveFailures: 'number',
  disabled: type('boolean').describe(
    'Set after repeated failures; changing the endpoint clears it',
  ),
  timeoutSeconds: type('number.integer >= 1 | null').describe(
    'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
  ),
  '+': 'reject',
}).configure({ ref: 'SdkWebhook' })

export type SdkWebhook = typeof SdkWebhookSchema.infer

export const ConfirmationHeldSchema = type({
  confirmation: ConfirmationSchema,
  message: 'string',
  '+': 'reject',
}).configure({ ref: 'ConfirmationHeld' })

export type ConfirmationHeld = typeof ConfirmationHeldSchema.infer

export const ExperimentSnapshotSchema = type({
  id: 'string',
  experiment: 'string',
  status: type("'queued' | 'running' | 'success' | 'error'").describe(
    '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
  ),
  'error?': type('string').describe('Why the update failed. Present only when "status" is "error"'),
  updateScope: type("'all_metrics' | 'new_metrics'").describe(
    '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
  ),
  '+': 'reject',
}).configure({ ref: 'ExperimentSnapshot' })

export type ExperimentSnapshot = typeof ExperimentSnapshotSchema.infer

export const VisualChangeSchema = type({
  'id?': 'string',
  'description?': 'string',
  'css?': 'string',
  'js?': 'string',
  variation: 'string',
  'domMutations?': type(
    type({
      selector: 'string',
      action: "'append' | 'set' | 'remove'",
      attribute: 'string',
      'value?': 'string',
      'parentSelector?': 'string',
      'insertBeforeSelector?': 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'VisualChange' })

export type VisualChange = typeof VisualChangeSchema.infer

export const FeatureDefinitionSchema = type({
  defaultValue: type(
    type(type(type('string').or('number')).or('unknown[]')).or(type({ '[string]': 'unknown' })),
  ).or('null'),
  'rules?': type(
    type({
      'force?': type(
        type(type(type('string').or('number')).or('unknown[]')).or(type({ '[string]': 'unknown' })),
      ).or('null'),
      'weights?': 'number[]',
      'variations?': type(
        type(
          type(type(type('string').or('number')).or('unknown[]')).or(
            type({ '[string]': 'unknown' }),
          ),
        ).or('null'),
      ).array(),
      'hashAttribute?': 'string',
      'namespace?': type(type('number | string').array()).and(type('unknown[] == 3')),
      'key?': 'string',
      'coverage?': 'number',
      'condition?': type({ '[string]': 'unknown' }),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'FeatureDefinition' })

export type FeatureDefinition = typeof FeatureDefinitionSchema.infer

export const ApiErrorConflictDetailsSchema = type({
  conflicts: 'unknown[]',
  '+': 'reject',
}).configure({ ref: 'ApiErrorConflictDetails' })

export type ApiErrorConflictDetails = typeof ApiErrorConflictDetailsSchema.infer

export const ApiErrorChecklistIncompleteDetailsSchema = type({
  remainingChecklistItems: type(
    type({
      key: 'string',
      required: 'boolean',
      status: "'complete' | 'incomplete'",
      manual: 'boolean',
      reason: 'string',
      'hardBlock?': 'boolean',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ApiErrorChecklistIncompleteDetails' })

export type ApiErrorChecklistIncompleteDetails =
  typeof ApiErrorChecklistIncompleteDetailsSchema.infer

export const ApiErrorPendingDraftPublishFailedDetailsSchema = type({
  failedFeatureDrafts: type(
    type({
      featureId: 'string',
      revisionVersion: 'number',
      reason: "'merge-conflict' | 'needs-rebase' | 'needs-approval' | 'publish-error'",
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ApiErrorPendingDraftPublishFailedDetails' })

export type ApiErrorPendingDraftPublishFailedDetails =
  typeof ApiErrorPendingDraftPublishFailedDetailsSchema.infer

export const ApiErrorInvalidStatusDetailsSchema = type({
  currentStatus: 'string',
  expectedStatuses: 'string[]',
  '+': 'reject',
}).configure({ ref: 'ApiErrorInvalidStatusDetails' })

export type ApiErrorInvalidStatusDetails = typeof ApiErrorInvalidStatusDetailsSchema.infer

export const ApiErrorRequiresFullRefreshDetailsSchema = type({
  reason: 'string',
  '+': 'reject',
}).configure({ ref: 'ApiErrorRequiresFullRefreshDetails' })

export type ApiErrorRequiresFullRefreshDetails =
  typeof ApiErrorRequiresFullRefreshDetailsSchema.infer

export const ApiErrorDimensionAlreadyUpToDateDetailsSchema = type({
  overallResultsAsOf: 'string',
  '+': 'reject',
}).configure({ ref: 'ApiErrorDimensionAlreadyUpToDateDetails' })

export type ApiErrorDimensionAlreadyUpToDateDetails =
  typeof ApiErrorDimensionAlreadyUpToDateDetailsSchema.infer

export const ApiErrorMetricsAlreadyUpToDateDetailsSchema = type({
  latestSnapshotId: type('string').describe('The snapshot of the latest Overall Results'),
  '+': 'reject',
}).configure({ ref: 'ApiErrorMetricsAlreadyUpToDateDetails' })

export type ApiErrorMetricsAlreadyUpToDateDetails =
  typeof ApiErrorMetricsAlreadyUpToDateDetailsSchema.infer

export const ApiErrorSnapshotInProgressDetailsSchema = type({
  'snapshotId?': type('string').describe(
    "The snapshot of the update. Poll it to know its status. Absent when it isn't known",
  ),
  '+': 'reject',
}).configure({ ref: 'ApiErrorSnapshotInProgressDetails' })

export type ApiErrorSnapshotInProgressDetails = typeof ApiErrorSnapshotInProgressDetailsSchema.infer

export const ApiErrorNewMetricsUpdateUnavailableDetailsSchema = type({
  reason:
    "'no_base_snapshot' | 'not_latest_phase' | 'phase_ended' | 'unsupported_experiment_type' | 'unsupported_data_source' | 'incremental_pipeline' | 'metric_not_supported' | 'settings_changed' | 'analysis_dates_changed' | 'base_incomplete'",
  '+': 'reject',
}).configure({ ref: 'ApiErrorNewMetricsUpdateUnavailableDetails' })

export type ApiErrorNewMetricsUpdateUnavailableDetails =
  typeof ApiErrorNewMetricsUpdateUnavailableDetailsSchema.infer

export const ApiErrorInvalidTrackingKeyDetailsSchema = type({
  pattern: 'string',
  example: 'string',
  '+': 'reject',
}).configure({ ref: 'ApiErrorInvalidTrackingKeyDetails' })

export type ApiErrorInvalidTrackingKeyDetails = typeof ApiErrorInvalidTrackingKeyDetailsSchema.infer

export const ApiErrorChangesConflictDetailsSchema = type({
  fields: 'string[]',
  featureIds: 'string[]',
  urlRedirectIds: 'string[]',
  visualChangesetIds: 'string[]',
  '+': 'reject',
}).configure({ ref: 'ApiErrorChangesConflictDetails' })

export type ApiErrorChangesConflictDetails = typeof ApiErrorChangesConflictDetailsSchema.infer

export const ApiErrorUnscopedRuleDetailsSchema = type({
  ruleIds: 'string[]',
  '+': 'reject',
}).configure({ ref: 'ApiErrorUnscopedRuleDetails' })

export type ApiErrorUnscopedRuleDetails = typeof ApiErrorUnscopedRuleDetailsSchema.infer

export const ApiErrorCustomHookErrorDetailsSchema = type({
  hooks: type(
    type({
      hookName: 'string',
      rejected: 'boolean',
      message: 'string',
      'stack?': 'string',
      'log?': 'string',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'ApiErrorCustomHookErrorDetails' })

export type ApiErrorCustomHookErrorDetails = typeof ApiErrorCustomHookErrorDetailsSchema.infer

export const BypassedGatesSchema = type({
  type: type('string').describe(
    'The gate that was bypassed (e.g. "approval-required", "stale-base", "schema-break").',
  ),
  outcome: "'bypassed'",
  via: type(
    "'ignoreWarnings' | 'skipSchemaValidation' | 'skipHooks' | 'bypassApprovalPermission' | 'restApiBypassesReviews' | 'revertsBypassApproval' | 'skipChecklist'",
  ).describe(
    "How the gate was bypassed. The value identifies a request field (`ignoreWarnings`, `skipSchemaValidation`, or `skipHooks`), the caller's permission (`bypassApprovalPermission`), or an organization setting (`restApiBypassesReviews`, or `revertsBypassApproval` on a revert).",
  ),
  '+': 'reject',
}).configure({ ref: 'bypassedGates' })

export type BypassedGates = typeof BypassedGatesSchema.infer

export const FeaturesSchema = type({
  '[string]': type({
    featureId: type('string').describe('The feature key'),
    isStale: type('boolean').describe(
      'Whether the feature is considered stale overall (all enabled environments are stale). Always false when neverStale is true.',
    ),
    staleReason: type
      .enumerated(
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
      )
      .describe(
        "Reason for the feature's stale or non-stale status. `never-stale` when stale detection is disabled. Non-stale reasons: `recently-updated`, `active-draft`, `has-dependents`, `temp-rollout` (a rule serves a recently stopped experiment's released variation). Stale reasons: `no-rules`, `rules-one-sided`, `abandoned-draft`, `toggled-off`, `old-temp-rollout` (the environment only serves the released variation of an experiment stopped more than 30 days ago). Null when non-stale with no single cause (see staleByEnv).\n",
      ),
    neverStale: type('boolean').describe(
      'When true the feature is permanently excluded from stale detection.',
    ),
    'staleByEnv?': type({
      '[string]': type({
        isStale: type('boolean').describe('Whether this environment is stale'),
        reason: type(
          "'no-rules' | 'rules-one-sided' | 'abandoned-draft' | 'toggled-off' | 'active-experiment' | 'temp-rollout' | 'old-temp-rollout' | 'has-rules' | 'recently-updated' | 'active-draft' | 'has-dependents' | null",
        ).describe('Reason for the stale status in this environment'),
        'evaluatesTo?': type('string').describe(
          'The deterministic value this feature evaluates to in this environment. Uses the same raw string encoding as `feature.defaultValue`. Only present when the value is deterministic or the environment is toggled off.\n',
        ),
        'tempRollout?': type("'temp-rollout' | 'old-temp-rollout'").describe(
          "Present when a reachable rule still serves a stopped experiment's released variation (a temporary rollout that can be cleaned up). `old-temp-rollout` once the experiment has been stopped for more than 30 days.\n",
        ),
        '+': 'reject',
      }),
    }).describe(
      'Per-environment staleness breakdown, keyed by environment ID. Present when environments exist and neverStale is false.',
    ),
    '+': 'reject',
  }),
})
  .describe(
    'Map of feature ID to stale status. Only requested features that were found and readable are included.',
  )
  .configure({ ref: 'features' })

export type Features = typeof FeaturesSchema.infer

export const ConflictsSchema = type({
  name: 'string',
  key: 'string',
  resolved: 'boolean',
  base: 'string',
  live: 'string',
  revision: 'string',
  '+': 'reject',
}).configure({ ref: 'conflicts' })

export type Conflicts = typeof ConflictsSchema.infer

export const ResultSchema = type({
  'defaultValue?': 'string',
  'rules?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                description: type('string').narrow(
                  (data, ctx) =>
                    [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                ),
                'condition?': 'string',
                id: 'string',
                allEnvironments: 'boolean',
                'environments?': 'string[]',
                'allProjects?': 'boolean',
                'projects?': 'string[]',
                'enabled?': 'boolean',
                'scheduleRules?': type(
                  type({ timestamp: 'string | null', enabled: 'boolean', '+': 'reject' }),
                ).array(),
                'savedGroups?': type(
                  type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                ).array(),
                'prerequisites?': type(
                  type({ id: 'string', condition: 'string', '+': 'reject' }),
                ).array(),
                'scheduleType?': "'none' | 'schedule' | 'ramp'",
                type: "'force'",
                value: 'string',
                'sparse?': 'boolean',
                '+': 'reject',
              }),
            ).or(
              type({
                description: type('string').narrow(
                  (data, ctx) =>
                    [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
                ),
                'condition?': 'string',
                id: 'string',
                allEnvironments: 'boolean',
                'environments?': 'string[]',
                'allProjects?': 'boolean',
                'projects?': 'string[]',
                'enabled?': 'boolean',
                'scheduleRules?': type(
                  type({ timestamp: 'string | null', enabled: 'boolean', '+': 'reject' }),
                ).array(),
                'savedGroups?': type(
                  type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
                ).array(),
                'prerequisites?': type(
                  type({ id: 'string', condition: 'string', '+': 'reject' }),
                ).array(),
                'scheduleType?': "'none' | 'schedule' | 'ramp'",
                type: "'rollout'",
                value: 'string',
                'sparse?': 'boolean',
                coverage: 'number',
                hashAttribute: 'string',
                'fallbackAttribute?': 'string',
                'seed?': 'string',
                'hashVersion?': '1 | 2',
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              description: type('string').narrow(
                (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
              ),
              'condition?': 'string',
              id: 'string',
              allEnvironments: 'boolean',
              'environments?': 'string[]',
              'allProjects?': 'boolean',
              'projects?': 'string[]',
              'enabled?': 'boolean',
              'scheduleRules?': type(
                type({ timestamp: 'string | null', enabled: 'boolean', '+': 'reject' }),
              ).array(),
              'savedGroups?': type(
                type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
              ).array(),
              'prerequisites?': type(
                type({ id: 'string', condition: 'string', '+': 'reject' }),
              ).array(),
              'scheduleType?': "'none' | 'schedule' | 'ramp'",
              type: "'experiment'",
              'experimentType?': "'standard' | 'multi-armed-bandit'",
              'hypothesis?': 'string',
              trackingKey: 'string',
              hashAttribute: 'string',
              'fallbackAttribute?': 'string',
              'hashVersion?': 'number',
              'disableStickyBucketing?': 'boolean',
              'bucketVersion?': 'number',
              'minBucketVersion?': 'number',
              'namespace?': type(
                type({
                  enabled: 'boolean',
                  name: 'string',
                  range: type(['number', 'number']),
                  'format?': "'legacy'",
                  '+': 'reject',
                }),
              ).or(
                type({
                  enabled: 'boolean',
                  name: 'string',
                  ranges: type(type(['number', 'number'])).array(),
                  'hashAttribute?': 'string',
                  'hashVersion?': 'number',
                  format: "'multiRange'",
                  '+': 'reject',
                }),
              ),
              'coverage?': 'number',
              'datasource?': 'string',
              'exposureQueryId?': 'string',
              'goalMetrics?': 'string[]',
              'secondaryMetrics?': 'string[]',
              'guardrailMetrics?': 'string[]',
              'activationMetric?': 'string',
              'segment?': 'string',
              'skipPartialData?': 'boolean',
              values: type(
                type({ value: 'string', weight: 'number', 'name?': 'string', '+': 'reject' }),
              ).array(),
              'regressionAdjustmentEnabled?': 'boolean',
              'sequentialTestingEnabled?': 'boolean',
              'sequentialTestingTuningParameter?': 'number',
              'statsEngine?': "'bayesian' | 'frequentist'",
              'banditStage?': "'explore' | 'exploit' | 'paused'",
              'banditStageDateStarted?': 'unknown',
              'banditScheduleValue?': 'number',
              'banditScheduleUnit?': "'hours' | 'days'",
              'banditBurnInValue?': 'number',
              'banditBurnInUnit?': "'hours' | 'days'",
              'banditConversionWindowValue?': 'number | null',
              'banditConversionWindowUnit?': "'hours' | 'days' | null",
              'templateId?': 'string',
              'customFields?': type({ '[string]': 'unknown' }),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            description: type('string').narrow(
              (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
            ),
            'condition?': 'string',
            id: 'string',
            allEnvironments: 'boolean',
            'environments?': 'string[]',
            'allProjects?': 'boolean',
            'projects?': 'string[]',
            'enabled?': 'boolean',
            'scheduleRules?': type(
              type({ timestamp: 'string | null', enabled: 'boolean', '+': 'reject' }),
            ).array(),
            'savedGroups?': type(
              type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
            ).array(),
            'prerequisites?': type(
              type({ id: 'string', condition: 'string', '+': 'reject' }),
            ).array(),
            'scheduleType?': "'none' | 'schedule' | 'ramp'",
            type: "'experiment-ref'",
            experimentId: 'string',
            variations: type(
              type({ variationId: 'string', value: 'string', '+': 'reject' }),
            ).array(),
            'sparse?': 'boolean',
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          description: type('string').narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
          'condition?': 'string',
          id: 'string',
          allEnvironments: 'boolean',
          'environments?': 'string[]',
          'allProjects?': 'boolean',
          'projects?': 'string[]',
          'enabled?': 'boolean',
          'scheduleRules?': type(
            type({ timestamp: 'string | null', enabled: 'boolean', '+': 'reject' }),
          ).array(),
          'savedGroups?': type(
            type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
          ).array(),
          'prerequisites?': type(
            type({ id: 'string', condition: 'string', '+': 'reject' }),
          ).array(),
          'scheduleType?': "'none' | 'schedule' | 'ramp'",
          type: "'contextual-bandit-ref'",
          contextualBanditId: 'string',
          variations: type(type({ variationId: 'string', value: 'string', '+': 'reject' })).array(),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        description: type('string').narrow(
          (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
        ),
        'condition?': 'string',
        id: 'string',
        allEnvironments: 'boolean',
        'environments?': 'string[]',
        'allProjects?': 'boolean',
        'projects?': 'string[]',
        'enabled?': 'boolean',
        'scheduleRules?': type(
          type({ timestamp: 'string | null', enabled: 'boolean', '+': 'reject' }),
        ).array(),
        'savedGroups?': type(
          type({ match: "'all' | 'none' | 'any'", ids: 'string[]', '+': 'reject' }),
        ).array(),
        'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
        'scheduleType?': "'none' | 'schedule' | 'ramp'",
        type: "'safe-rollout'",
        controlValue: 'string',
        variationValue: 'string',
        safeRolloutId: 'string',
        status: "'running' | 'rolled-back' | 'released' | 'stopped'",
        hashAttribute: 'string',
        seed: 'string',
        trackingKey: 'string',
        '+': 'reject',
      }),
    ),
  ).array(),
  'environmentsEnabled?': type({ '[string]': 'boolean' }),
  'prerequisites?': type(type({ id: 'string', condition: 'string', '+': 'reject' })).array(),
  'archived?': 'boolean',
  'metadata?': type({ 'releaseType?': 'string', 'riskLevel?': 'string' }).narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['releaseType', 'riskLevel'].includes(key) || type('unknown').allows(value),
    ),
  ),
  'holdout?': type(type({ id: 'string', value: 'string', '+': 'reject' })).or('null'),
  '+': 'reject',
}).configure({ ref: 'result' })

export type Result = typeof ResultSchema.infer

export const LogSchema = type({
  'id?': type('string').describe(
    "Log entry ID. Use a `Comment` entry's id with the PUT/DELETE log endpoints to edit or delete an owned comment. Absent on legacy entries stored inline on the revision.",
  ),
  action: type('string').describe(
    'Entry type — content edits (e.g. "add rule", "edit defaultValue", "rebase"), review lifecycle events ("Review Requested", "Approved", "Requested Changes"), comments ("Comment"), or other audit events.',
  ),
  subject: 'string',
  value: type('string').describe('JSON-encoded payload for the entry'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  user: type(EventUserSchema).or('null'),
  '+': 'reject',
}).configure({ ref: 'log' })

export type Log = typeof LogSchema.infer

export const ChecklistItemsSchema = type({
  key: 'string',
  required: 'boolean',
  status: "'complete' | 'incomplete'",
  manual: 'boolean',
  reason: 'string',
  'hardBlock?': type('boolean').describe(
    'When true, this item cannot be bypassed with `skipChecklist` — the experiment cannot be started until it is resolved.',
  ),
  'featureId?': type('string').describe('The linked Feature Flag the item is about.'),
  '+': 'reject',
}).configure({ ref: 'checklistItems' })

export type ChecklistItems = typeof ChecklistItemsSchema.infer

export const GatesSchema = type({
  key: type('string').describe(
    'The checklist item, or `rampLocked:<featureId>` for a linked Feature Flag a ramp locks.',
  ),
  type: type('string').describe(
    'Gate kind: "checklist-item", "approval-required", "merge-conflict", "unrelated-draft-changes", "permission-denied" or "ramp-locked".',
  ),
  'featureId?': type('string').describe(
    'The linked Feature Flag whose authority decides this gate.',
  ),
  severity: "'blocker' | 'warning'",
  messages: 'string[]',
  override: type('string | null').describe(
    'Request flag that gets past this gate on retry, if any (`skipChecklist`).',
  ),
  requiresPermission: type('string | null').describe(
    "Permission on the linked Feature Flag's Project that bypasses this gate.",
  ),
  resolution: type(type({ action: 'string', method: 'string', path: 'string', '+': 'reject' }))
    .or('null')
    .describe('A route that resolves the gate.'),
  '+': 'reject',
}).configure({ ref: 'gates' })

export type Gates = typeof GatesSchema.infer

export const PublishedFeatureDraftsSchema = type({
  featureId: 'string',
  revisionVersion: 'number',
  '+': 'reject',
}).configure({ ref: 'publishedFeatureDrafts' })

export type PublishedFeatureDrafts = typeof PublishedFeatureDraftsSchema.infer

export const SnapshotSchema = type({
  id: 'string',
  experiment: 'string',
  status: type("'queued' | 'running' | 'success' | 'error'").describe(
    '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
  ),
  'error?': type('string').describe('Why the update failed. Present only when "status" is "error"'),
  updateScope: type("'all_metrics' | 'new_metrics'").describe(
    '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
  ),
  '+': 'reject',
}).configure({ ref: 'snapshot' })

export type Snapshot = typeof SnapshotSchema.infer

export const ScreenshotSchema = type({
  path: type('string').describe('URL or path to the uploaded screenshot'),
  description: type('string').describe('Description of the screenshot'),
  '+': 'reject',
}).configure({ ref: 'screenshot' })

export type Screenshot = typeof ScreenshotSchema.infer

export const ExperimentsSchema = type({ id: 'string', name: 'string', '+': 'reject' }).configure({
  ref: 'experiments',
})

export type Experiments = typeof ExperimentsSchema.infer

export const CurrentLeafWeightsSchema = type({
  leafId: 'number.integer',
  condition: type({ '[string]': 'unknown' }),
  weights: type(type({ variationId: 'string', weight: 'number', '+': 'reject' })).array(),
  '+': 'reject',
}).configure({ ref: 'currentLeafWeights' })

export type CurrentLeafWeights = typeof CurrentLeafWeightsSchema.infer

export const SnapshotsSchema = type({
  id: 'string',
  contextualBandit: 'string',
  status: "'pending' | 'running' | 'success' | 'error' | 'partial'",
  'weightsWereUpdated?': 'boolean',
  'contextualBanditEventId?': 'string | null',
  'error?': 'string',
  dateCreated: 'string',
  '+': 'reject',
}).configure({ ref: 'snapshots' })

export type Snapshots = typeof SnapshotsSchema.infer

export const EventsSchema = type({
  id: 'string',
  contextualBandit: 'string',
  snapshotId: 'string',
  weightsWereUpdated: 'boolean',
  'degreesOfFreedom?': 'number.integer >= 0',
  dateCreated: 'string',
  '+': 'reject',
}).configure({ ref: 'events' })

export type Events = typeof EventsSchema.infer

export const ExperimentResults2Schema = type({
  experimentId: 'string',
  experimentName: 'string',
  status: 'string',
  'result?': type('string').describe('Result of the experiment, set when stopped'),
  date: 'string',
  datasourceId: 'string',
  variations: type(
    type({
      variationId: 'string',
      variationName: 'string',
      'users?': 'number',
      'value?': 'number',
      'mean?': 'number',
      'lift?': type('number').describe('Relative uplift mean for this variation, if available'),
      'effectStandardError?': type('number').describe('Standard error of `lift`, if available'),
      'ci?': type(['number', 'number']).describe('Confidence interval [lower, upper]'),
      'pValue?': 'number',
      'chanceToWin?': 'number',
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'experimentResults' })

export type ExperimentResults2 = typeof ExperimentResults2Schema.infer

export const TablesSchema = type({
  database: 'string',
  schema: 'string',
  table: 'string',
  columnCount: 'number',
  '+': 'reject',
}).configure({ ref: 'tables' })

export type Tables = typeof TablesSchema.infer

export const ResultsSchema = type({
  entityType: "'feature' | 'saved-group' | 'config' | 'constant' | 'sdk-connection'",
  id: type('string').describe('The identifier used in the request.'),
  version: 'number.integer',
  revisionId: type('string').describe("The revision's id (`rev_…` or `frev_…`)."),
  status: "'published' | 'would-publish'",
  '+': 'reject',
}).configure({ ref: 'results' })

export type Results = typeof ResultsSchema.infer

export const SuppressedSchema = type({ 'error?': 'string', 'warnings?': 'string[]', '+': 'reject' })
  .describe(
    'Outcomes the previous state produced too, which Incremental Changes Only would hide on a real save',
  )
  .configure({ ref: 'suppressed' })

export type Suppressed = typeof SuppressedSchema.infer

export const VersionsSchema = type({
  auditId: type('string').describe('Identifier for this version, used to revert to it'),
  event: type('string').describe('The audit event that produced this version (create/update)'),
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'userName?': 'string',
  'userEmail?': 'string',
  customHook: CustomHookSchema.describe("The hook's full state at this version"),
  '+': 'reject',
}).configure({ ref: 'versions' })

export type Versions = typeof VersionsSchema.infer

export const UpdatedMemberSchema = type({
  id: 'string',
  role: 'string',
  environments: 'string[]',
  limitAccessByEnvironment: 'boolean',
  'additionalRoles?': type(
    type({
      role: 'string',
      environments: 'string[]',
      'limitAccessByEnvironment?': 'boolean',
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
    ),
  'projectRoles?': type(
    type({
      project: 'string',
      role: 'string',
      limitAccessByEnvironment: 'boolean',
      environments: 'string[]',
      'additionalRoles?': type(
        type({
          role: 'string',
          environments: 'string[]',
          'limitAccessByEnvironment?': 'boolean',
          '+': 'reject',
        }),
      )
        .array()
        .describe(
          'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
        ),
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'updatedMember' })

export type UpdatedMember = typeof UpdatedMemberSchema.infer

export const ApprovalFlowsSchema = type({
  savedGroups: type(SavedGroupApprovalRuleSchema).array(),
  sdkConnections: type(SdkConnectionApprovalRuleSchema).array(),
  '+': 'reject',
}).configure({ ref: 'approvalFlows' })

export type ApprovalFlows = typeof ApprovalFlowsSchema.infer

export const MonitoringSchema = type({
  enabled: 'boolean',
  monitoringMode: "'auto' | 'manual'",
  autoUpdate: 'boolean',
  effectiveAutoUpdate: 'boolean',
  'blockedReason?': 'string | null',
  currentStepMonitored: 'boolean',
  'nextSnapshotAt?': 'string | null',
  'safeRolloutId?': type('string | null').describe(
    'Internal ID of the linked monitoring experiment.',
  ),
  '+': 'reject',
}).configure({ ref: 'monitoring' })

export type Monitoring = typeof MonitoringSchema.infer

export const HealthSummarySchema = type({
  safeToAdvance: type('boolean').describe(
    "True only when every hold condition is cleared: the step interval has elapsed, any required approval has been granted, min sample size is met, and all monitored metrics are within bounds. Equivalent to `decision === 'advance'`.",
  ),
  decision: type("'advance' | 'hold' | 'rollback' | 'pause'").describe(
    'Current evaluator decision for the active step. Incorporates all hold conditions (timing, approval, min sample, metric health). When monitoring data is not yet available, the evaluator returns `hold` with a descriptive `decisionReason`.',
  ),
  'decisionReason?': type('string').describe(
    'Human-readable reason for a hold, rollback, or pause decision.',
  ),
  signals: type(
    "'guardrail-failing' | 'signal-regression' | 'srm' | 'multiple-exposures' | 'no-traffic' | 'below-min-sample' | 'healthy' | 'awaiting-data'",
  )
    .array()
    .describe(
      'All active health signals, not just the top-priority one. Useful for surfacing multiple concurrent issues (e.g. SRM + guardrail failing simultaneously). `healthy` is the sole entry when no issues are detected.',
    ),
  'snapshotAt?': type('string').describe(
    'ISO timestamp of the most recent successful analysis snapshot.',
  ),
  'traffic?': type({
    totalUsers: type('number').describe('Total unique users across all variations.'),
    variationUnits: type('number[]').describe(
      'Per-variation user counts. Index 0 = baseline arm (users continuing to see the existing behavior — either the configured control value on a v1 safe rollout, or users passed through to subsequent rules / feature default on a v2 monitored ramp). Index 1 = treatment arm (users exposed to the new rollout value).',
    ),
    'srm?': type({
      pValue: type('number').describe('SRM p-value from the traffic query.'),
      status: type("'ok' | 'failing'").describe(
        '`failing` when p-value is below the org SRM threshold, indicating a traffic imbalance.',
      ),
      '+': 'reject',
    }),
    'multipleExposures?': type({
      count: type('number').describe('Number of users exposed to both variations.'),
      percent: type('number').describe('Fraction of total users with multiple exposures (0–1).'),
      status: "'ok' | 'warning'",
      '+': 'reject',
    }),
    '+': 'reject',
  }).describe(
    'Traffic health from the latest snapshot. Absent when no snapshot has been taken yet.',
  ),
  metrics: type({
    '[string]': type({
      id: type('string').describe('Metric ID.'),
      'name?': type('string').describe(
        'Human-readable metric name. Absent if the metric definition has been deleted.',
      ),
      status: type("'failing' | 'within-bounds' | 'not-enough-data'").describe(
        '`failing` = statistically significant regression; `within-bounds` = no significant harm detected; `not-enough-data` = insufficient data to evaluate.',
      ),
      role: type("'guardrail' | 'signal'").describe(
        'Whether this metric is a guardrail (triggers rollback on loss) or a signal (triggers hold on loss).',
      ),
      'relativeLift?': type('number').describe(
        'Expected relative lift of the treatment arm vs the baseline arm (e.g. 0.05 = +5%). See `traffic.variationUnits` for what each arm represents.',
      ),
      'absoluteLift?': type('number').describe(
        'Absolute difference in conversion rate between the treatment and baseline arms.',
      ),
      'ciHarmBound?': type('number').describe(
        'One-tailed CI bound in the direction of potential harm. For normal metrics (higher is better) this is the lower CI bound; for inverse metrics (lower is better, e.g. errors, latency) this is the upper CI bound. Values further from zero in the harmful direction indicate greater potential regression.',
      ),
      'pValue?': type('number').describe(
        'Two-sided p-value for the metric effect. Only present when the stats engine produces a frequentist result.',
      ),
      '+': 'reject',
    }),
  }).describe(
    'Per-metric health keyed by metric ID. Only includes metrics configured as guardrails or signals on this schedule.',
  ),
  '+': 'reject',
})
  .describe(
    'Populated when monitoring is enabled and analysis data is available. Contains the current evaluator decision, aggregate traffic health, and per-metric status with effect sizes.',
  )
  .configure({ ref: 'healthSummary' })

export type HealthSummary = typeof HealthSummarySchema.infer

export const FeatureDraftPublishFailuresSchema = type({
  featureId: 'string',
  revisionVersion: 'number',
  reason: 'string',
  '+': 'reject',
}).configure({ ref: 'featureDraftPublishFailures' })

export type FeatureDraftPublishFailures = typeof FeatureDraftPublishFailuresSchema.infer

export const ColumnsSchema = type({
  column: 'string',
  name: 'string',
  datatype: 'string',
  '+': 'reject',
}).configure({ ref: 'columns' })

export type Columns = typeof ColumnsSchema.infer

export const MetricsSchema = type({
  metricId: 'string',
  metricType: 'string',
  needsUnit: 'boolean',
  '+': 'reject',
}).configure({ ref: 'metrics' })

export type Metrics = typeof MetricsSchema.infer

export const ValuesSchema = type({ '[string]': 'string[]' }).configure({ ref: 'values' })

export type Values = typeof ValuesSchema.infer

export const LearningsSchema = type({
  id: 'string',
  dateCreated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  owner: type('string').describe(
    'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
  ),
  'ownerEmail?': type('string').describe(
    'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
  ),
  authors: 'string[]',
  title: 'string',
  text: 'string',
  tags: 'string[]',
  supportingExperimentIds: 'string[]',
  contradictingExperimentIds: 'string[]',
  projects: 'string[]',
  status: 'string',
  source: "'ai' | 'manual' | 'api'",
  similarity: type('number').describe('Cosine similarity of the learning to the query (0-1)'),
  '+': 'reject',
}).configure({ ref: 'learnings' })

export type Learnings = typeof LearningsSchema.infer

export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 100')
    .describe('The number of items to return'),
)
export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0')
    .describe('How many items to skip (use in conjunction with limit for pagination)'),
)
export const ProjectIdParamsSchema = resolver(type('string').describe('Filter by project id'))
export const ClientKeyParamsSchema = resolver(
  type('string').describe("Filter by a SDK connection's client key"),
)
export const SkipPaginationParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe(
      'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
    ),
)
export const IdParamsSchema = resolver(type('string').describe('The id of the requested resource'))
export const WithRevisionsParamsSchema = resolver(
  type("'all' | 'drafts' | 'published' | 'none'").describe(
    'Also return feature revisions (all, draft, or published statuses)',
  ),
)
export const IdsParamsSchema = resolver(
  type('string').describe(
    'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
  ),
)
export const FeatureIdParamsSchema = resolver(type('string'))
export const StatusParamsSchema = resolver(
  type('unknown')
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
)
export const AuthorParamsSchema = resolver(type('string'))
export const MineParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe(
      "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
    ),
)
export const VersionParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const OverrideDraftLimitParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe(
      'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
    ),
)
export const RuleIdParamsSchema = resolver(type('string'))
export const ArchivedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe(
      'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
    ),
)
export const SkipSchemaValidationParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
)
export const IgnoreWarningsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe('Deprecated — pass `ignoreWarnings` in the request body instead.'),
)
export const FormatParamsSchema = resolver(
  type("'minimal' | 'full'").describe(
    '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
  ),
)
export const BaseParamsSchema = resolver(
  type('unknown')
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
)
export const LogIdParamsSchema = resolver(type('string'))
export const DatasourceIdParamsSchema = resolver(type('string').describe('Filter by Data Source'))
export const TrackingKeyParamsSchema = resolver(
  type('string').describe('Filter by experiment tracking key'),
)
export const ExperimentIdParamsSchema = resolver(
  type('string').describe(
    'Filter the returned list by the experiment tracking key (not the internal experiment ID). Note, this was deprecated to help reduce confusion, consider using `trackingKey` instead, which is functionally identical. You cannot use both params at the same time.',
  ),
)
export const QParamsSchema = resolver(
  type('string').describe(
    "Raw experiment search/filter string (same syntax as the app's experiment list filters, e.g. `status:running tag:checkout`). Negation (`!`) and operators (`~`, `^`, `>`, `<`, `=`) are not supported and return a 400",
  ),
)
export const OwnerParamsSchema = resolver(
  type('string').describe('Filter by comma-separated owner ids, names, or emails'),
)
export const ResultParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'dnf' | 'won' | 'lost' | 'inconclusive'").array(),
      )
      .describe(
        "Filter by comma-separated results (won, lost, inconclusive, dnf). Matches the experiment's recorded result — set when an experiment is stopped and retained if it's later restarted, so running experiments can match too",
      ),
  ),
)
export const TagParamsSchema = resolver(type('string').describe('Filter by comma-separated tags'))
export const ImplementationTypeParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'feature' | 'visualChange' | 'redirect'").array(),
      )
      .describe(
        'Filter by comma-separated implementation types (feature, visualChange, redirect) — the kinds of changes linked to the experiment. To filter standard experiments vs bandits, use `bandits` instead',
      ),
  ),
)
export const MetricIdParamsSchema = resolver(
  type('string').describe(
    'Filter by comma-separated metric ids. Matches experiments that use a metric as a goal, secondary, or guardrail metric',
  ),
)
export const BanditsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe('When true, return only multi-armed bandits; when false, exclude them'),
)
export const SortByParamsSchema = resolver(
  type("'dateCreated' | 'dateUpdated' | 'name'").describe('Field to sort the results by'),
)
export const SortOrderParamsSchema = resolver(
  type("'asc' | 'desc'").describe('Sort direction (used with `sortBy`)'),
)
export const PhaseParamsSchema = resolver(
  type('string').describe(
    'Phase index, defaulting to the latest phase. `experiment.enhancedStatus` describes the latest phase, so it is omitted for any other phase.',
  ),
)
export const DimensionParamsSchema = resolver(type('string'))
export const LinkedChangesParamsSchema = resolver(
  type("'materialize' | 'remove'").describe(
    'Required while the experiment still serves through linked changes. "materialize" keeps a stopped experiment\'s released variation as a permanent force rule on each linked Feature Flag; "remove" acknowledges that the linked changes stop serving.',
  ),
)
export const VariationIdParamsSchema = resolver(type('string'))
export const SnapshotIdParamsSchema = resolver(type('string').describe('The snapshot id'))
export const EventIdParamsSchema = resolver(type('string').describe('The event id'))
export const AutoPublishParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe('Publish the resulting revision immediately instead of leaving it as a draft.'),
)
export const DraftVersionParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .describe(
      "Remove the rule from this existing draft revision instead of live. Required when the rule hasn't been published yet — omitting it targets the live revision, which has nothing to remove.",
    ),
)
export const IncludeArchivedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe(
      'Whether to include archived metrics. Defaults to `true`. Pass `false` to return only non-archived metrics.',
    ),
)
export const TypeParamsSchema = resolver(
  type('string').describe(
    'Filter by comma-separated experiment types (feature, visualChange, redirect)',
  ),
)
export const StartDateParamsSchema = resolver(
  type('string').describe(
    'Only include experiments that have a phase which ended on or after this date',
  ),
)
export const EndDateParamsSchema = resolver(
  type('string').describe(
    'Only include experiments that have a phase which ended on or before this date',
  ),
)
export const PropertyParamsSchema = resolver(type('string').describe('The attribute property'))
export const WithProxyParamsSchema = resolver(type('string'))
export const MultiOrgParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(
  type('string').describe('The key of the requested sdkConnection'),
)
export const SdkConnectionIdParamsSchema = resolver(
  type('string').describe('Restrict results to revisions of a single SDK Connection.'),
)
export const WebhookIdParamsSchema = resolver(
  type('string').describe("The webhook's id in this revision"),
)
export const DataSourceIdParamsSchema = resolver(
  type('string').describe('The id of the data source'),
)
export const IncludeExperimentParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .describe('Include the associated experiment in payload'),
)
export const VisualChangeIdParamsSchema = resolver(
  type('string').describe('Specify a specific visual change'),
)
export const SavedGroupIdParamsSchema = resolver(
  type('string').describe(
    'Restrict results to revisions for a single saved group. When omitted, returns revisions across every saved group the caller can read.',
  ),
)
export const EffectiveParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe(
      "When true, includes fields inherited across the lineage (the family's accumulated schema). When false (default), returns only this config's own fields.",
    ),
)
export const SourceParamsSchema = resolver(
  type('string').describe(
    'Render using a previously-captured source projection (its named types). Only affects the typed-code formats (`typescript`/`protobuf`/`python`/`go`/`rust`); ignored if the source has no projection.',
  ),
)
export const SearchParamsSchema = resolver(
  type('string').describe(
    'Search string to search organization names, owner emails, and external ids by',
  ),
)
export const FactTableIdParamsSchema = resolver(
  type('string').describe('Specify a specific fact table'),
)
export const IdTypeParamsSchema = resolver(
  type('string').describe(
    'Only return runs for this id type. When omitted, runs for all id types are returned.',
  ),
)
export const RunIdParamsSchema = resolver(
  type('string').describe('The id of the aggregated table run (e.g. aftr_...)'),
)
export const DeleteMissingParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
    .describe('Whether to delete code references that are no longer present in the submitted data'),
)
export const UserNameParamsSchema = resolver(type('string').describe('Name of the user.'))
export const UserEmailParamsSchema = resolver(type('string').describe('Email address of the user.'))
export const GlobalRoleParamsSchema = resolver(type('string').describe('Name of the global role'))
export const WaitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0 & number.integer <= 30')
    .describe('Seconds to wait for a decision before responding, up to 30'),
)
export const TableIdParamsSchema = resolver(
  type('string').describe('The id of the information schema table'),
)
export const EnvironmentParamsSchema = resolver(type('string'))
export const ProjectParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')
      .describe('Comma-separated Project ids. Matches ramps on Feature Flags in any of them.'),
  ),
)
export const FeatureParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown')
      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
      .to('string[]')
      .describe('Comma-separated Feature Flag ids.'),
  ),
)
export const CustomFieldsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
      const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
        const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
        return name === undefined ? acc : { ...acc, [name]: value }
      }, {})
      return Object.keys(out).length > 0 ? out : data
    },
    type({
      '[string]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }).describe(
      'Custom field values, as `customFields[<key>]=<value>`. Comma-separate several values for one key.',
    ),
  ),
)
export const ReasonParamsSchema = resolver(
  type('string').describe(
    "Used when the body has no `reason`, for tools whose payload can't be changed.",
  ),
)
export const EntityTypeParamsSchema = resolver(
  type.enumerated(
    'agreement',
    'approvalFlow',
    'revision',
    'aiPrompt',
    'aiCredential',
    'attribute',
    'experiment',
    'project',
    'environment',
    'feature',
    'featureRevisionLog',
    'urlRedirect',
    'experimentQaOverride',
    'metric',
    'metricAnalysis',
    'metricGroup',
    'populationData',
    'population',
    'datasource',
    'comment',
    'sdk-connection',
    'user',
    'organization',
    'apiKey',
    'oauthAuthCode',
    'oauthGrant',
    'oauthRefreshToken',
    'installation',
    'savedGroup',
    'constant',
    'config',
    'segment',
    'archetype',
    'team',
    'vercelNativeIntegration',
    'factTable',
    'customField',
    'autoRun',
    'experimentTemplate',
    'safeRollout',
    'decisionCriteria',
    'execReport',
    'holdout',
    'savedQuery',
    'dashboard',
    'dashboardTemplate',
    'incrementalRefresh',
    'vector',
    'customHook',
    'ssoConnection',
    'sqlResultChunk',
    'rampSchedule',
    'rampScheduleTemplate',
    'learning',
    'contextualBandit',
    'interleaving',
    'eventForwarderConfig',
  ),
)
export const EntityIdParamsSchema = resolver(
  type('string').describe('Omit for every entity of this type'),
)
export const BeforeParamsSchema = resolver(
  type('string').describe(
    "Only return entries older than this date-time. To page back, pass the previous page's `nextCursor` instead.",
  ),
)
export const EventsParamsSchema = resolver(
  type('string').describe(
    'Comma-separated exact event names, e.g. "feature.updated". Wildcards like "feature.*" are not supported.',
  ),
)
export const AfterParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Only events at or after this time'),
)
export const IndexParamsSchema = resolver(type('string'))
export const DeleteMembersParamsSchema = resolver(
  type('string').describe("When 'true', enables deleting a team that contains members"),
)
export const CacheParamsSchema = resolver(
  type("'preferred' | 'required' | 'never'").describe(
    'Controls cache behavior for this exploration: `preferred` (default) returns a cached result if one exists, otherwise runs a new query; `never` always runs a new query, ignoring any cached results; `required` only returns a cached result, if none exists returns exploration: null with a message',
  ),
)
export const QueryParamsSchema = resolver(
  type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
)
export const SkipParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0 & number.integer <= 10000'),
)
export const MetricIdsParamsSchema = resolver(
  type('unknown').pipe(
    (data) => {
      if (typeof data !== 'string') return data
      const text = data
      return text === '' ? [] : text.split(',')
    },
    type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).array(),
      ).and(type('1 <= unknown[] <= 20')),
    ),
  ),
)
export const StageParamsSchema = resolver(
  type("'draft' | 'running' | 'analysis-period' | 'stopped'"),
)

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Pass your API key as the Bearer token. See [Authentication](/api/introduction#authentication).',
}
export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'Pass your API key as the username and leave the password blank. See [Authentication](/api/introduction#authentication).',
}

export const ConfirmationHeldResponse = {
  description:
    'Held until a person confirms it in GrowthBook. Poll the Location until the confirmation completes.',
  headers: {
    Location: { description: 'The confirmation to poll', schema: resolver(type('string')) },
    'Retry-After': {
      description: 'Seconds to wait before polling',
      schema: resolver(type('number.integer')),
    },
  },
  content: { 'application/json': { schema: resolver(ConfirmationHeldSchema) } },
}
