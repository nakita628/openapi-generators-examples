import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ScheduleRuleSchema = v.pipe(
  v.strictObject({
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the rule should be enabled or disabled at the specified timestamp.'),
    ),
    timestamp: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('ISO timestamp when the rule should activate.'),
    ),
  }),
  v.metadata({ ref: 'ScheduleRule' }),
)

export type ScheduleRule = v.InferOutput<typeof ScheduleRuleSchema>

export const FeatureForceRuleSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.strictObject({
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        condition: v.optional(v.string()),
        id: v.string(),
        enabled: v.boolean(),
        scheduleRules: v.optional(
          v.pipe(
            v.array(ScheduleRuleSchema),
            v.description(
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        scheduleType: v.optional(
          v.pipe(
            v.picklist(['none', 'schedule', 'ramp']),
            v.description(
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
            ),
          ),
        ),
        rampScheduleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
            ),
          ),
        ),
        savedGroupTargeting: v.optional(
          v.array(
            v.strictObject({
              matchType: v.picklist(['all', 'any', 'none']),
              savedGroups: v.array(v.string()),
            }),
          ),
        ),
        prerequisites: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('Feature ID of the prerequisite')),
              condition: v.string(),
            }),
          ),
        ),
        allProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
            ),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
            ),
          ),
        ),
      }),
      v.description(
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      ),
    ),
    v.strictObject({
      type: v.literal('force'),
      value: v.string(),
      sparse: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
          ),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'FeatureForceRule' }),
)

export type FeatureForceRule = v.InferOutput<typeof FeatureForceRuleSchema>

export const FeatureRolloutRuleSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.strictObject({
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        condition: v.optional(v.string()),
        id: v.string(),
        enabled: v.boolean(),
        scheduleRules: v.optional(
          v.pipe(
            v.array(ScheduleRuleSchema),
            v.description(
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        scheduleType: v.optional(
          v.pipe(
            v.picklist(['none', 'schedule', 'ramp']),
            v.description(
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
            ),
          ),
        ),
        rampScheduleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
            ),
          ),
        ),
        savedGroupTargeting: v.optional(
          v.array(
            v.strictObject({
              matchType: v.picklist(['all', 'any', 'none']),
              savedGroups: v.array(v.string()),
            }),
          ),
        ),
        prerequisites: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('Feature ID of the prerequisite')),
              condition: v.string(),
            }),
          ),
        ),
        allProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
            ),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
            ),
          ),
        ),
      }),
      v.description(
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      ),
    ),
    v.strictObject({
      type: v.literal('rollout'),
      value: v.string(),
      sparse: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
          ),
        ),
      ),
      coverage: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      hashAttribute: v.string(),
      fallbackAttribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
          ),
        ),
      ),
      seed: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional seed for the hash function; defaults to the rule id'),
        ),
      ),
      hashVersion: v.optional(
        v.pipe(
          v.union([v.literal(1), v.literal(2)]),
          v.description(
            'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
          ),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'FeatureRolloutRule' }),
)

export type FeatureRolloutRule = v.InferOutput<typeof FeatureRolloutRuleSchema>

export const FeatureExperimentRuleSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.strictObject({
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        condition: v.optional(v.string()),
        id: v.string(),
        enabled: v.boolean(),
        scheduleRules: v.optional(
          v.pipe(
            v.array(ScheduleRuleSchema),
            v.description(
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        scheduleType: v.optional(
          v.pipe(
            v.picklist(['none', 'schedule', 'ramp']),
            v.description(
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
            ),
          ),
        ),
        rampScheduleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
            ),
          ),
        ),
        savedGroupTargeting: v.optional(
          v.array(
            v.strictObject({
              matchType: v.picklist(['all', 'any', 'none']),
              savedGroups: v.array(v.string()),
            }),
          ),
        ),
        prerequisites: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('Feature ID of the prerequisite')),
              condition: v.string(),
            }),
          ),
        ),
        allProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
            ),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
            ),
          ),
        ),
      }),
      v.description(
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      ),
    ),
    v.strictObject({
      type: v.literal('experiment'),
      trackingKey: v.optional(v.string()),
      hashAttribute: v.optional(v.string()),
      fallbackAttribute: v.optional(v.string()),
      disableStickyBucketing: v.optional(v.boolean()),
      bucketVersion: v.optional(v.number()),
      minBucketVersion: v.optional(v.number()),
      namespace: v.optional(
        v.strictObject({
          enabled: v.boolean(),
          name: v.string(),
          range: v.pipe(v.array(v.number()), v.length(2)),
        }),
      ),
      coverage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      value: v.optional(
        v.pipe(
          v.array(
            v.strictObject({ value: v.string(), weight: v.number(), name: v.optional(v.string()) }),
          ),
          v.description('Variation values with weights'),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'FeatureExperimentRule' }),
)

export type FeatureExperimentRule = v.InferOutput<typeof FeatureExperimentRuleSchema>

export const FeatureExperimentRefRuleSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.strictObject({
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        condition: v.optional(v.string()),
        id: v.string(),
        enabled: v.boolean(),
        scheduleRules: v.optional(
          v.pipe(
            v.array(ScheduleRuleSchema),
            v.description(
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        scheduleType: v.optional(
          v.pipe(
            v.picklist(['none', 'schedule', 'ramp']),
            v.description(
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
            ),
          ),
        ),
        rampScheduleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
            ),
          ),
        ),
        savedGroupTargeting: v.optional(
          v.array(
            v.strictObject({
              matchType: v.picklist(['all', 'any', 'none']),
              savedGroups: v.array(v.string()),
            }),
          ),
        ),
        prerequisites: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('Feature ID of the prerequisite')),
              condition: v.string(),
            }),
          ),
        ),
        allProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
            ),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
            ),
          ),
        ),
      }),
      v.description(
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      ),
    ),
    v.strictObject({
      type: v.literal('experiment-ref'),
      variations: v.array(v.strictObject({ value: v.string(), variationId: v.string() })),
      experimentId: v.string(),
      sparse: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
          ),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'FeatureExperimentRefRule' }),
)

export type FeatureExperimentRefRule = v.InferOutput<typeof FeatureExperimentRefRuleSchema>

export const FeatureContextualBanditRefRuleSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.strictObject({
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        condition: v.optional(v.string()),
        id: v.string(),
        enabled: v.boolean(),
        scheduleRules: v.optional(
          v.pipe(
            v.array(ScheduleRuleSchema),
            v.description(
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        scheduleType: v.optional(
          v.pipe(
            v.picklist(['none', 'schedule', 'ramp']),
            v.description(
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
            ),
          ),
        ),
        rampScheduleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
            ),
          ),
        ),
        savedGroupTargeting: v.optional(
          v.array(
            v.strictObject({
              matchType: v.picklist(['all', 'any', 'none']),
              savedGroups: v.array(v.string()),
            }),
          ),
        ),
        prerequisites: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('Feature ID of the prerequisite')),
              condition: v.string(),
            }),
          ),
        ),
        allProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
            ),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
            ),
          ),
        ),
      }),
      v.description(
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      ),
    ),
    v.strictObject({
      type: v.literal('contextual-bandit-ref'),
      variations: v.array(v.strictObject({ value: v.string(), variationId: v.string() })),
      contextualBanditId: v.string(),
    }),
  ]),
  v.metadata({ ref: 'FeatureContextualBanditRefRule' }),
)

export type FeatureContextualBanditRefRule = v.InferOutput<
  typeof FeatureContextualBanditRefRuleSchema
>

export const FeatureSafeRolloutRuleSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.strictObject({
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        condition: v.optional(v.string()),
        id: v.string(),
        enabled: v.boolean(),
        scheduleRules: v.optional(
          v.pipe(
            v.array(ScheduleRuleSchema),
            v.description(
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        scheduleType: v.optional(
          v.pipe(
            v.picklist(['none', 'schedule', 'ramp']),
            v.description(
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
            ),
          ),
        ),
        rampScheduleId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
            ),
          ),
        ),
        savedGroupTargeting: v.optional(
          v.array(
            v.strictObject({
              matchType: v.picklist(['all', 'any', 'none']),
              savedGroups: v.array(v.string()),
            }),
          ),
        ),
        prerequisites: v.optional(
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('Feature ID of the prerequisite')),
              condition: v.string(),
            }),
          ),
        ),
        allProjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
            ),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
            ),
          ),
        ),
      }),
      v.description(
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      ),
    ),
    v.strictObject({
      type: v.literal('safe-rollout'),
      controlValue: v.string(),
      variationValue: v.string(),
      seed: v.optional(v.string()),
      hashAttribute: v.optional(v.string()),
      trackingKey: v.optional(v.string()),
      safeRolloutId: v.optional(v.string()),
      status: v.optional(v.picklist(['running', 'released', 'rolled-back', 'stopped'])),
    }),
  ]),
  v.metadata({ ref: 'FeatureSafeRolloutRule' }),
)

export type FeatureSafeRolloutRule = v.InferOutput<typeof FeatureSafeRolloutRuleSchema>

export const FeatureRuleV1Schema = v.pipe(
  v.union([
    FeatureForceRuleSchema,
    FeatureRolloutRuleSchema,
    FeatureExperimentRuleSchema,
    FeatureExperimentRefRuleSchema,
    FeatureContextualBanditRefRuleSchema,
    FeatureSafeRolloutRuleSchema,
  ]),
  v.metadata({ ref: 'FeatureRuleV1' }),
)

export type FeatureRuleV1 = v.InferOutput<typeof FeatureRuleV1Schema>

export const FeatureEnvironmentV1Schema = v.pipe(
  v.strictObject({
    enabled: v.boolean(),
    defaultValue: v.string(),
    rules: v.array(FeatureRuleV1Schema),
    definition: v.optional(
      v.pipe(
        v.string(),
        v.description('A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)'),
      ),
    ),
    draft: v.optional(
      v.strictObject({
        enabled: v.boolean(),
        defaultValue: v.string(),
        rules: v.array(FeatureRuleV1Schema),
        definition: v.optional(
          v.pipe(
            v.string(),
            v.description('A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)'),
          ),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'FeatureEnvironmentV1' }),
)

export type FeatureEnvironmentV1 = v.InferOutput<typeof FeatureEnvironmentV1Schema>

export const FeatureV1Schema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    archived: v.boolean(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    project: v.string(),
    targetingAllProjects: v.optional(v.boolean()),
    targetingProjects: v.optional(v.array(v.string())),
    valueType: v.picklist(['boolean', 'string', 'number', 'json']),
    defaultValue: v.string(),
    baseConfig: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Key of the config backing this flag ("Config mode"), or null. The config supplies the base JSON and schema. The internal `@config:` directive is scrubbed from values; `@const:` references are preserved. (v2 additionally exposes per-rule config fields.)',
        ),
      ),
    ),
    defaultValueConfig: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Config within `baseConfig`'s family that the default value resolves to (a descendant), or null when the default uses `baseConfig` directly.",
        ),
      ),
    ),
    tags: v.array(v.string()),
    environments: v.record(v.string(), FeatureEnvironmentV1Schema),
    prerequisites: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Feature IDs. Each feature must evaluate to `true`'),
      ),
    ),
    revision: v.strictObject({
      id: v.optional(
        v.pipe(v.string(), v.description("Stable id of the feature's live revision.")),
      ),
      version: v.pipe(v.number(), v.integer()),
      comment: v.string(),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      createdBy: v.string(),
      publishedBy: v.string(),
    }),
    customFields: v.optional(v.record(v.string(), v.any())),
    holdout: v.optional(
      v.union([
        v.strictObject({
          id: v.pipe(v.string(), v.description('Holdout ID')),
          value: v.pipe(
            v.string(),
            v.description('The feature value assigned to users in the holdout treatment group'),
          ),
        }),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'FeatureV1' }),
)

export type FeatureV1 = v.InferOutput<typeof FeatureV1Schema>

export const PaginationFieldsSchema = v.pipe(
  v.strictObject({
    limit: v.pipe(v.number(), v.integer()),
    offset: v.pipe(v.number(), v.integer()),
    count: v.pipe(v.number(), v.integer()),
    total: v.pipe(v.number(), v.integer()),
    hasMore: v.boolean(),
    nextOffset: v.nullable(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'PaginationFields' }),
)

export type PaginationFields = v.InferOutput<typeof PaginationFieldsSchema>

export const FeatureRevisionV1Schema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description(
        'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
      ),
    ),
    featureId: v.pipe(v.string(), v.description('The feature this revision belongs to')),
    baseVersion: v.pipe(v.number(), v.integer()),
    version: v.pipe(v.number(), v.integer()),
    comment: v.string(),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    status: v.string(),
    createdBy: v.optional(v.string()),
    publishedBy: v.optional(v.string()),
    defaultValue: v.optional(
      v.pipe(v.string(), v.description('The default value at the time this revision was created')),
    ),
    rules: v.record(v.string(), v.array(FeatureRuleV1Schema)),
    definitions: v.optional(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description('A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)'),
        ),
      ),
    ),
    environmentsEnabled: v.optional(
      v.pipe(
        v.record(v.string(), v.boolean()),
        v.description(
          'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
        ),
      ),
    ),
    envPrerequisites: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('Feature ID')),
              condition: v.string(),
            }),
          ),
        ),
        v.description(
          'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        ),
      ),
    ),
    prerequisites: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(v.string(), v.description('Feature ID')),
            condition: v.string(),
          }),
        ),
        v.description(
          'Feature-level prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            description: v.pipe(v.string(), v.maxCodePoints(10000)),
            owner: v.pipe(
              v.string(),
              v.description(
                'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
              ),
            ),
            project: v.string(),
            tags: v.array(v.string()),
            neverStale: v.boolean(),
            valueType: v.string(),
            jsonSchema: v.partial(
              v.strictObject({
                schemaType: v.picklist(['schema', 'simple']),
                schema: v.string(),
                simple: v.record(v.string(), v.any()),
                date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                enabled: v.boolean(),
              }),
            ),
            customFields: v.record(v.string(), v.any()),
            baseConfig: v.nullable(v.string()),
          }),
        ),
        v.description(
          'Metadata fields captured in this revision (only present when metadata gating is enabled)',
        ),
      ),
    ),
    rampActions: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.strictObject({
              mode: v.literal('create'),
              name: v.optional(v.string()),
              environment: v.optional(v.nullable(v.string())),
              templateId: v.optional(v.string()),
              startActions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                        hashAttribute: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                          ),
                        ),
                        seed: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Hash seed for a promoted force rule. Defaults to the rule id.',
                          ),
                        ),
                        hashVersion: v.pipe(
                          v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                          v.description(
                            'Hash algorithm version for a promoted force rule. Defaults to 2.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              steps: v.optional(
                v.array(
                  v.strictObject({
                    interval: v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                    actions: v.optional(
                      v.array(
                        v.strictObject({
                          targetType: v.optional(v.literal('feature-rule')),
                          targetId: v.optional(v.string()),
                          patch: v.partial(
                            v.strictObject({
                              ruleId: v.string(),
                              coverage: v.pipe(
                                v.union([
                                  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                                  v.null(),
                                ]),
                                v.description(
                                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                ),
                              ),
                              condition: v.nullable(v.string()),
                              savedGroups: v.union([
                                v.array(
                                  v.strictObject({
                                    match: v.picklist(['all', 'none', 'any']),
                                    ids: v.array(v.string()),
                                  }),
                                ),
                                v.null(),
                              ]),
                              prerequisites: v.union([
                                v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                                v.null(),
                              ]),
                              allEnvironments: v.nullable(v.boolean()),
                              environments: v.union([v.array(v.string()), v.null()]),
                              force: v.pipe(
                                v.any(),
                                v.description(
                                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                ),
                              ),
                              enabled: v.nullable(v.boolean()),
                            }),
                          ),
                        }),
                      ),
                    ),
                    approvalNotes: v.optional(v.nullable(v.string())),
                    monitored: v.optional(v.boolean()),
                    holdConditions: v.optional(
                      v.partial(
                        v.strictObject({
                          minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                          requiresApproval: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              endActions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                      }),
                    ),
                  }),
                ),
              ),
              startDate: v.optional(
                v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                  ),
                ),
              ),
              cutoffDate: v.optional(
                v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                  ),
                ),
              ),
              ruleId: v.string(),
              monitoringConfig: v.optional(
                v.strictObject({
                  datasourceId: v.string(),
                  guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
                  signalMetricIds: v.optional(v.array(v.string())),
                  updateScheduleMinutes: v.optional(
                    v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
                  ),
                  monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
                  autoUpdate: v.optional(v.boolean()),
                  srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficGracePeriodHours: v.optional(
                    v.pipe(
                      v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                      v.description(
                        'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      ),
                    ),
                  ),
                  multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  exposureQuery: v.pipe(
                    v.strictObject({
                      id: v.pipe(
                        v.string(),
                        v.description("The ID of one of the data source's assignment queries."),
                      ),
                      identifierType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                        ),
                      ),
                    }),
                    v.description(
                      'The assignment query, grouping its ID with the identifier type analyzed on.',
                    ),
                  ),
                  exposureQueryId: v.pipe(
                    v.string(),
                    v.description('Deprecated: use `exposureQuery`.'),
                    v.metadata({ deprecated: true }),
                  ),
                }),
              ),
              lockdownConfig: v.optional(v.strictObject({ mode: v.picklist(['none', 'locked']) })),
              requiresStartApproval: v.optional(v.nullable(v.boolean())),
            }),
            v.strictObject({
              name: v.optional(v.string()),
              environment: v.optional(v.nullable(v.string())),
              templateId: v.optional(v.string()),
              startActions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                        hashAttribute: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                          ),
                        ),
                        seed: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Hash seed for a promoted force rule. Defaults to the rule id.',
                          ),
                        ),
                        hashVersion: v.pipe(
                          v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                          v.description(
                            'Hash algorithm version for a promoted force rule. Defaults to 2.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              steps: v.optional(
                v.array(
                  v.strictObject({
                    interval: v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                    actions: v.optional(
                      v.array(
                        v.strictObject({
                          targetType: v.optional(v.literal('feature-rule')),
                          targetId: v.optional(v.string()),
                          patch: v.partial(
                            v.strictObject({
                              ruleId: v.string(),
                              coverage: v.pipe(
                                v.union([
                                  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                                  v.null(),
                                ]),
                                v.description(
                                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                ),
                              ),
                              condition: v.nullable(v.string()),
                              savedGroups: v.union([
                                v.array(
                                  v.strictObject({
                                    match: v.picklist(['all', 'none', 'any']),
                                    ids: v.array(v.string()),
                                  }),
                                ),
                                v.null(),
                              ]),
                              prerequisites: v.union([
                                v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                                v.null(),
                              ]),
                              allEnvironments: v.nullable(v.boolean()),
                              environments: v.union([v.array(v.string()), v.null()]),
                              force: v.pipe(
                                v.any(),
                                v.description(
                                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                ),
                              ),
                              enabled: v.nullable(v.boolean()),
                            }),
                          ),
                        }),
                      ),
                    ),
                    approvalNotes: v.optional(v.nullable(v.string())),
                    monitored: v.optional(v.boolean()),
                    holdConditions: v.optional(
                      v.partial(
                        v.strictObject({
                          minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                          requiresApproval: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              endActions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                      }),
                    ),
                  }),
                ),
              ),
              startDate: v.optional(
                v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                  ),
                ),
              ),
              cutoffDate: v.optional(
                v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                  ),
                ),
              ),
              ruleId: v.string(),
              monitoringConfig: v.optional(
                v.strictObject({
                  datasourceId: v.string(),
                  guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
                  signalMetricIds: v.optional(v.array(v.string())),
                  updateScheduleMinutes: v.optional(
                    v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
                  ),
                  monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
                  autoUpdate: v.optional(v.boolean()),
                  srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficGracePeriodHours: v.optional(
                    v.pipe(
                      v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                      v.description(
                        'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      ),
                    ),
                  ),
                  multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  exposureQuery: v.pipe(
                    v.strictObject({
                      id: v.pipe(
                        v.string(),
                        v.description("The ID of one of the data source's assignment queries."),
                      ),
                      identifierType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                        ),
                      ),
                    }),
                    v.description(
                      'The assignment query, grouping its ID with the identifier type analyzed on.',
                    ),
                  ),
                  exposureQueryId: v.pipe(
                    v.string(),
                    v.description('Deprecated: use `exposureQuery`.'),
                    v.metadata({ deprecated: true }),
                  ),
                }),
              ),
              lockdownConfig: v.optional(v.strictObject({ mode: v.picklist(['none', 'locked']) })),
              requiresStartApproval: v.optional(v.nullable(v.boolean())),
              mode: v.literal('update'),
              rampScheduleId: v.string(),
            }),
            v.strictObject({
              mode: v.literal('detach'),
              rampScheduleId: v.string(),
              ruleId: v.string(),
              deleteScheduleWhenEmpty: v.optional(v.boolean()),
            }),
          ]),
        ),
        v.description(
          'Pending ramp schedule actions that will be applied when this draft is published',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FeatureRevisionV1' }),
)

export type FeatureRevisionV1 = v.InferOutput<typeof FeatureRevisionV1Schema>

export const FeatureWithRevisionsV1Schema = v.pipe(
  v.intersect([
    FeatureV1Schema,
    v.partial(v.strictObject({ revisions: v.array(FeatureRevisionV1Schema) })),
  ]),
  v.metadata({ ref: 'FeatureWithRevisionsV1' }),
)

export type FeatureWithRevisionsV1 = v.InferOutput<typeof FeatureWithRevisionsV1Schema>

export const FeatureBaseRuleSchema = v.pipe(
  v.strictObject({
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    condition: v.optional(v.string()),
    id: v.string(),
    enabled: v.boolean(),
    scheduleRules: v.optional(
      v.pipe(
        v.array(ScheduleRuleSchema),
        v.description(
          'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    scheduleType: v.optional(
      v.pipe(
        v.picklist(['none', 'schedule', 'ramp']),
        v.description(
          'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
        ),
      ),
    ),
    rampScheduleId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
        ),
      ),
    ),
    savedGroupTargeting: v.optional(
      v.array(
        v.strictObject({
          matchType: v.picklist(['all', 'any', 'none']),
          savedGroups: v.array(v.string()),
        }),
      ),
    ),
    prerequisites: v.optional(
      v.array(
        v.strictObject({
          id: v.pipe(v.string(), v.description('Feature ID of the prerequisite')),
          condition: v.string(),
        }),
      ),
    ),
    allProjects: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
        ),
      ),
    ),
    projects: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FeatureBaseRule' }),
)

export type FeatureBaseRule = v.InferOutput<typeof FeatureBaseRuleSchema>

export const FeatureRuleV2Schema = v.pipe(
  v.intersect([
    v.union([
      v.intersect([
        FeatureForceRuleSchema,
        v.partial(
          v.strictObject({
            config: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
              ),
            ),
          }),
        ),
      ]),
      v.intersect([
        FeatureRolloutRuleSchema,
        v.partial(
          v.strictObject({
            config: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
              ),
            ),
          }),
        ),
      ]),
      FeatureExperimentRuleSchema,
      v.intersect([
        FeatureBaseRuleSchema,
        v.strictObject({
          type: v.literal('experiment-ref'),
          variations: v.array(
            v.strictObject({
              value: v.string(),
              variationId: v.string(),
              config: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                  ),
                ),
              ),
            }),
          ),
          experimentId: v.string(),
          sparse: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
              ),
            ),
          ),
        }),
      ]),
      v.intersect([
        FeatureBaseRuleSchema,
        v.strictObject({
          type: v.literal('contextual-bandit-ref'),
          variations: v.array(
            v.strictObject({
              value: v.string(),
              variationId: v.string(),
              config: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                  ),
                ),
              ),
            }),
          ),
          contextualBanditId: v.string(),
        }),
      ]),
      FeatureSafeRolloutRuleSchema,
    ]),
    v.strictObject({
      allEnvironments: v.pipe(
        v.boolean(),
        v.description(
          'When true the rule applies to all environments. When false only the environments listed in `environments` receive the rule.',
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The environment IDs this rule is active in. Populated when `allEnvironments` is false.',
          ),
        ),
      ),
      pendingRamp: v.optional(
        v.pipe(
          v.picklist(['create', 'detach']),
          v.description(
            'Present on draft revisions only. "create" means a ramp schedule will be created for this rule on publish. "detach" means an existing live ramp schedule will be removed on publish. Use PUT/DELETE .../rules/{ruleId}/ramp-schedule to modify.',
          ),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'FeatureRuleV2' }),
)

export type FeatureRuleV2 = v.InferOutput<typeof FeatureRuleV2Schema>

export const FeatureEnvironmentV2Schema = v.pipe(
  v.strictObject({
    enabled: v.boolean(),
    defaultValue: v.string(),
    definition: v.optional(
      v.pipe(
        v.string(),
        v.description('A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)'),
      ),
    ),
  }),
  v.metadata({ ref: 'FeatureEnvironmentV2' }),
)

export type FeatureEnvironmentV2 = v.InferOutput<typeof FeatureEnvironmentV2Schema>

export const EventUserSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(
        v.picklist(['dashboard', 'api_key', 'system']),
        v.description(
          '`dashboard` (signed-in member), `api_key` (API key or personal access token) or `system`',
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description("The member's user ID. Absent for an organization API key"),
        ),
      ),
      apiKey: v.optional(
        v.pipe(v.string(), v.description("The API key's ID, when the action came through one")),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description("The member's name, or the organization API key's name")),
      ),
      email: v.optional(
        v.pipe(v.string(), v.description("The member's email. Absent for an organization API key")),
      ),
      requestedBy: v.optional(
        v.pipe(
          v.strictObject({ id: v.string(), name: v.string(), email: v.string() }),
          v.description('The member named with `X-GrowthBook-Requested-By`'),
        ),
      ),
      assumedRole: v.optional(
        v.pipe(v.boolean(), v.description("Whether the key assumed the named member's role")),
      ),
    }),
    v.description('Who performed an action'),
  ),
  v.metadata({ ref: 'EventUser' }),
)

export type EventUser = v.InferOutput<typeof EventUserSchema>

export const FeatureRevisionSummarySchema = v.pipe(
  v.strictObject({
    id: v.optional(v.pipe(v.string(), v.description("Stable id of the feature's live revision."))),
    version: v.pipe(v.number(), v.integer()),
    comment: v.string(),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.optional(EventUserSchema),
    publishedBy: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'FeatureRevisionSummary' }),
)

export type FeatureRevisionSummary = v.InferOutput<typeof FeatureRevisionSummarySchema>

export const FeatureV2Schema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    archived: v.boolean(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
      ),
    ),
    project: v.string(),
    targetingAllProjects: v.optional(v.boolean()),
    targetingProjects: v.optional(v.array(v.string())),
    valueType: v.picklist(['boolean', 'string', 'number', 'json']),
    defaultValue: v.string(),
    baseConfig: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Key of the config backing this flag ("Config mode"). Requires `valueType: "json"` and a live config. The config supplies the base JSON and schema; `defaultValue` and rule values are override patches on top. null or omitted for a plain flag.',
        ),
      ),
    ),
    defaultValueConfig: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
        ),
      ),
    ),
    tags: v.array(v.string()),
    rules: v.pipe(
      v.array(FeatureRuleV2Schema),
      v.description(
        'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
      ),
    ),
    environments: v.pipe(
      v.record(v.string(), FeatureEnvironmentV2Schema),
      v.description(
        'Per-environment enabled state and SDK payload. Rules are on the top-level `rules` field.',
      ),
    ),
    prerequisites: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Feature IDs. Each feature must evaluate to `true`'),
      ),
    ),
    revision: FeatureRevisionSummarySchema,
    customFields: v.optional(v.record(v.string(), v.any())),
    holdout: v.optional(
      v.union([
        v.strictObject({
          id: v.pipe(v.string(), v.description('Holdout ID')),
          value: v.pipe(
            v.string(),
            v.description('The feature value assigned to users in the holdout treatment group'),
          ),
        }),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'FeatureV2' }),
)

export type FeatureV2 = v.InferOutput<typeof FeatureV2Schema>

export const FeatureRevisionV2Schema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description(
        'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
      ),
    ),
    featureId: v.pipe(v.string(), v.description('The feature this revision belongs to')),
    baseVersion: v.pipe(v.number(), v.integer()),
    version: v.pipe(v.number(), v.integer()),
    comment: v.string(),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    status: v.string(),
    createdBy: v.optional(EventUserSchema),
    publishedBy: v.optional(EventUserSchema),
    defaultValue: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The default value at the time this revision was created. When the feature is in Config mode, this is the JSON override patch merged on top of the config (its own keys win); otherwise it is the full value.',
        ),
      ),
    ),
    defaultValueConfig: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
        ),
      ),
    ),
    rules: v.pipe(
      v.array(FeatureRuleV2Schema),
      v.description(
        'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
      ),
    ),
    definitions: v.optional(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description('A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)'),
        ),
      ),
    ),
    environmentsEnabled: v.optional(
      v.pipe(
        v.record(v.string(), v.boolean()),
        v.description(
          'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
        ),
      ),
    ),
    envPrerequisites: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.array(
            v.strictObject({
              id: v.pipe(v.string(), v.description('Feature ID of the prerequisite boolean flag')),
            }),
          ),
        ),
        v.description(
          'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        ),
      ),
    ),
    prerequisites: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(v.string(), v.description('Feature ID of the prerequisite boolean flag')),
          }),
        ),
        v.description(
          'Feature-level prerequisites captured in this revision. Each entry is a boolean flag ID that must evaluate to true for this flag to be active for a given user.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            description: v.pipe(v.string(), v.maxCodePoints(10000)),
            owner: v.pipe(
              v.string(),
              v.description(
                'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
              ),
            ),
            project: v.string(),
            tags: v.array(v.string()),
            neverStale: v.boolean(),
            valueType: v.string(),
            jsonSchema: v.partial(
              v.strictObject({
                schemaType: v.picklist(['schema', 'simple']),
                schema: v.string(),
                simple: v.record(v.string(), v.any()),
                date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                enabled: v.boolean(),
              }),
            ),
            customFields: v.record(v.string(), v.any()),
            baseConfig: v.nullable(v.string()),
          }),
        ),
        v.description(
          'Metadata fields captured in this revision (only present when metadata gating is enabled)',
        ),
      ),
    ),
    rampActions: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.strictObject({
              mode: v.literal('create'),
              name: v.optional(v.string()),
              environment: v.optional(v.nullable(v.string())),
              templateId: v.optional(v.string()),
              startActions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                        hashAttribute: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                          ),
                        ),
                        seed: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Hash seed for a promoted force rule. Defaults to the rule id.',
                          ),
                        ),
                        hashVersion: v.pipe(
                          v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                          v.description(
                            'Hash algorithm version for a promoted force rule. Defaults to 2.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              steps: v.optional(
                v.array(
                  v.strictObject({
                    interval: v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                    actions: v.optional(
                      v.array(
                        v.strictObject({
                          targetType: v.optional(v.literal('feature-rule')),
                          targetId: v.optional(v.string()),
                          patch: v.partial(
                            v.strictObject({
                              ruleId: v.string(),
                              coverage: v.pipe(
                                v.union([
                                  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                                  v.null(),
                                ]),
                                v.description(
                                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                ),
                              ),
                              condition: v.nullable(v.string()),
                              savedGroups: v.union([
                                v.array(
                                  v.strictObject({
                                    match: v.picklist(['all', 'none', 'any']),
                                    ids: v.array(v.string()),
                                  }),
                                ),
                                v.null(),
                              ]),
                              prerequisites: v.union([
                                v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                                v.null(),
                              ]),
                              allEnvironments: v.nullable(v.boolean()),
                              environments: v.union([v.array(v.string()), v.null()]),
                              force: v.pipe(
                                v.any(),
                                v.description(
                                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                ),
                              ),
                              enabled: v.nullable(v.boolean()),
                            }),
                          ),
                        }),
                      ),
                    ),
                    approvalNotes: v.optional(v.nullable(v.string())),
                    monitored: v.optional(v.boolean()),
                    holdConditions: v.optional(
                      v.partial(
                        v.strictObject({
                          minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                          requiresApproval: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              endActions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                      }),
                    ),
                  }),
                ),
              ),
              startDate: v.optional(
                v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                  ),
                ),
              ),
              cutoffDate: v.optional(
                v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                  ),
                ),
              ),
              ruleId: v.string(),
              monitoringConfig: v.optional(
                v.strictObject({
                  datasourceId: v.string(),
                  guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
                  signalMetricIds: v.optional(v.array(v.string())),
                  updateScheduleMinutes: v.optional(
                    v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
                  ),
                  monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
                  autoUpdate: v.optional(v.boolean()),
                  srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficGracePeriodHours: v.optional(
                    v.pipe(
                      v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                      v.description(
                        'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      ),
                    ),
                  ),
                  multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  exposureQuery: v.pipe(
                    v.strictObject({
                      id: v.pipe(
                        v.string(),
                        v.description("The ID of one of the data source's assignment queries."),
                      ),
                      identifierType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                        ),
                      ),
                    }),
                    v.description(
                      'The assignment query, grouping its ID with the identifier type analyzed on.',
                    ),
                  ),
                  exposureQueryId: v.pipe(
                    v.string(),
                    v.description('Deprecated: use `exposureQuery`.'),
                    v.metadata({ deprecated: true }),
                  ),
                }),
              ),
              lockdownConfig: v.optional(v.strictObject({ mode: v.picklist(['none', 'locked']) })),
              requiresStartApproval: v.optional(v.nullable(v.boolean())),
            }),
            v.strictObject({
              name: v.optional(v.string()),
              environment: v.optional(v.nullable(v.string())),
              templateId: v.optional(v.string()),
              startActions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                        hashAttribute: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                          ),
                        ),
                        seed: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Hash seed for a promoted force rule. Defaults to the rule id.',
                          ),
                        ),
                        hashVersion: v.pipe(
                          v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                          v.description(
                            'Hash algorithm version for a promoted force rule. Defaults to 2.',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              steps: v.optional(
                v.array(
                  v.strictObject({
                    interval: v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                    actions: v.optional(
                      v.array(
                        v.strictObject({
                          targetType: v.optional(v.literal('feature-rule')),
                          targetId: v.optional(v.string()),
                          patch: v.partial(
                            v.strictObject({
                              ruleId: v.string(),
                              coverage: v.pipe(
                                v.union([
                                  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                                  v.null(),
                                ]),
                                v.description(
                                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                ),
                              ),
                              condition: v.nullable(v.string()),
                              savedGroups: v.union([
                                v.array(
                                  v.strictObject({
                                    match: v.picklist(['all', 'none', 'any']),
                                    ids: v.array(v.string()),
                                  }),
                                ),
                                v.null(),
                              ]),
                              prerequisites: v.union([
                                v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                                v.null(),
                              ]),
                              allEnvironments: v.nullable(v.boolean()),
                              environments: v.union([v.array(v.string()), v.null()]),
                              force: v.pipe(
                                v.any(),
                                v.description(
                                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                                ),
                              ),
                              enabled: v.nullable(v.boolean()),
                            }),
                          ),
                        }),
                      ),
                    ),
                    approvalNotes: v.optional(v.nullable(v.string())),
                    monitored: v.optional(v.boolean()),
                    holdConditions: v.optional(
                      v.partial(
                        v.strictObject({
                          minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                          requiresApproval: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              endActions: v.optional(
                v.array(
                  v.strictObject({
                    targetType: v.optional(v.literal('feature-rule')),
                    targetId: v.optional(v.string()),
                    patch: v.partial(
                      v.strictObject({
                        ruleId: v.string(),
                        coverage: v.pipe(
                          v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                          v.description(
                            'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                          ),
                        ),
                        condition: v.nullable(v.string()),
                        savedGroups: v.union([
                          v.array(
                            v.strictObject({
                              match: v.picklist(['all', 'none', 'any']),
                              ids: v.array(v.string()),
                            }),
                          ),
                          v.null(),
                        ]),
                        prerequisites: v.union([
                          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                          v.null(),
                        ]),
                        allEnvironments: v.nullable(v.boolean()),
                        environments: v.union([v.array(v.string()), v.null()]),
                        force: v.pipe(
                          v.any(),
                          v.description(
                            'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                          ),
                        ),
                        enabled: v.nullable(v.boolean()),
                      }),
                    ),
                  }),
                ),
              ),
              startDate: v.optional(
                v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                  ),
                ),
              ),
              cutoffDate: v.optional(
                v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                  ),
                ),
              ),
              ruleId: v.string(),
              monitoringConfig: v.optional(
                v.strictObject({
                  datasourceId: v.string(),
                  guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
                  signalMetricIds: v.optional(v.array(v.string())),
                  updateScheduleMinutes: v.optional(
                    v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
                  ),
                  monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
                  autoUpdate: v.optional(v.boolean()),
                  srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  noTrafficGracePeriodHours: v.optional(
                    v.pipe(
                      v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
                      v.description(
                        'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      ),
                    ),
                  ),
                  multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
                  exposureQuery: v.pipe(
                    v.strictObject({
                      id: v.pipe(
                        v.string(),
                        v.description("The ID of one of the data source's assignment queries."),
                      ),
                      identifierType: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                        ),
                      ),
                    }),
                    v.description(
                      'The assignment query, grouping its ID with the identifier type analyzed on.',
                    ),
                  ),
                  exposureQueryId: v.pipe(
                    v.string(),
                    v.description('Deprecated: use `exposureQuery`.'),
                    v.metadata({ deprecated: true }),
                  ),
                }),
              ),
              lockdownConfig: v.optional(v.strictObject({ mode: v.picklist(['none', 'locked']) })),
              requiresStartApproval: v.optional(v.nullable(v.boolean())),
              mode: v.literal('update'),
              rampScheduleId: v.string(),
            }),
            v.strictObject({
              mode: v.literal('detach'),
              rampScheduleId: v.string(),
              ruleId: v.string(),
              deleteScheduleWhenEmpty: v.optional(v.boolean()),
            }),
          ]),
        ),
        v.description(
          'Pending ramp schedule actions that will be applied when this draft is published',
        ),
      ),
    ),
    autoPublishOnApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, the revision is armed to publish automatically once governance allows (immediately on approval, or on `scheduledPublishAt` if set).',
        ),
      ),
    ),
    scheduledPublishAt: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Target date for a deferred (scheduled) publish. Null/absent means publish as soon as approved.',
        ),
      ),
    ),
    scheduledPublishLockEdits: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, content edits to this draft are frozen while the schedule is pending (rebasing is still allowed).',
        ),
      ),
    ),
    scheduledPublishLockOthers: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, publishing other drafts of this feature is blocked while the schedule is pending.',
        ),
      ),
    ),
    scheduledPublishBypassApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the schedule was created for an unapproved draft by a caller with Bypass draft approvals access. This kind of schedule cannot be edited; cancel it and create a new schedule instead. Anyone with Publish access can cancel it.',
        ),
      ),
    ),
    scheduledPublishLastError: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Set when a due scheduled publish keeps failing (e.g. still awaiting approval, merge conflict). Indicates the schedule is stuck and retrying.',
        ),
      ),
    ),
    autoPublishEnabledBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
        ),
      ),
    ),
    autoPublishEnabledByUser: v.optional(
      v.pipe(
        EventUserSchema,
        v.description("Who armed the deferred publish, with an API key's name"),
      ),
    ),
    scheduledPublishAttempts: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'How many times the poller has tried to publish this revision. Read with `scheduledPublishGaveUpAt` to tell a schedule that is still retrying from one that has been parked.',
        ),
      ),
    ),
    scheduledPublishGaveUpAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
        ),
      ),
    ),
    reviews: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            userId: v.pipe(
              v.string(),
              v.description(
                "Who reviewed: a member's user ID, or an API key's ID when it reviewed as itself",
              ),
            ),
            user: v.optional(EventUserSchema),
            status: v.picklist([
              'approved',
              'changes-requested',
              'approved-stale',
              'changes-requested-stale',
            ]),
            timestamp: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
        v.description(
          'Reviewer verdicts for the current review cycle (one entry per reviewer). Verdicts flip to their -stale variants when draft content changes after submission; the list is cleared when a new review cycle starts. Absent on revisions that predate this field.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FeatureRevisionV2' }),
)

export type FeatureRevisionV2 = v.InferOutput<typeof FeatureRevisionV2Schema>

export const FeatureWithRevisionsV2Schema = v.pipe(
  v.intersect([
    FeatureV2Schema,
    v.partial(v.strictObject({ revisions: v.array(FeatureRevisionV2Schema) })),
  ]),
  v.metadata({ ref: 'FeatureWithRevisionsV2' }),
)

export type FeatureWithRevisionsV2 = v.InferOutput<typeof FeatureWithRevisionsV2Schema>

export const TargetingRuleSchema = v.pipe(
  v.pipe(
    v.strictObject({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Short note on why the rule exists (e.g. `Beta testers only`).'),
        ),
      ),
      enabled: v.optional(v.boolean()),
      condition: v.optional(v.string()),
      savedGroups: v.optional(
        v.array(
          v.strictObject({ match: v.picklist(['all', 'none', 'any']), ids: v.array(v.string()) }),
        ),
      ),
      prerequisites: v.optional(v.array(v.strictObject({ id: v.string(), condition: v.string() }))),
      allEnvironments: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
          ),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['force', 'rollout']),
          v.description(
            'Use "force" for a standard targeting rule, or "rollout" for a percentage rollout (coverage < 1). Defaults to "force". Both are functionally equivalent; a force rule with coverage < 1 behaves as a rollout.',
          ),
        ),
      ),
      value: v.pipe(v.string(), v.description('The value to serve when this rule matches.')),
      config: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
          ),
        ),
      ),
      sparse: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
          ),
        ),
      ),
      coverage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          v.description(
            'Percentage of users to include (0–1). Defaults to 1. When less than 1, hashAttribute is required.',
          ),
        ),
      ),
      hashAttribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Attribute to hash on for consistent assignment. Required when coverage < 1.',
          ),
        ),
      ),
      fallbackAttribute: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
          ),
        ),
      ),
      seed: v.optional(v.string()),
      hashVersion: v.optional(
        v.pipe(
          v.union([v.literal(1), v.literal(2)]),
          v.description(
            'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
          ),
        ),
      ),
    }),
    v.description(
      'A targeting rule that serves a specific value to users matching the conditions. Set coverage < 1 for a percentage rollout.',
    ),
  ),
  v.metadata({ ref: 'Targeting Rule' }),
)

export type TargetingRule = v.InferOutput<typeof TargetingRuleSchema>

export const ExperimentRuleSchema = v.pipe(
  v.pipe(
    v.strictObject({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Short note on why the rule exists (e.g. `Beta testers only`).'),
        ),
      ),
      enabled: v.optional(v.boolean()),
      condition: v.optional(v.string()),
      savedGroups: v.optional(
        v.array(
          v.strictObject({ match: v.picklist(['all', 'none', 'any']), ids: v.array(v.string()) }),
        ),
      ),
      prerequisites: v.optional(v.array(v.strictObject({ id: v.string(), condition: v.string() }))),
      allEnvironments: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
          ),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
          ),
        ),
      ),
      type: v.pipe(
        v.literal('experiment-ref'),
        v.description('Must be "experiment-ref" for an experiment rule.'),
      ),
      experimentId: v.pipe(v.string(), v.description('ID of the linked experiment.')),
      variations: v.array(
        v.strictObject({
          variationId: v.optional(v.string()),
          value: v.string(),
          config: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Key of a config to back this variation value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
              ),
            ),
          ),
        }),
      ),
      sparse: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "JSON features only. When true, each variation value is a partial object merged onto the feature's default value instead of replacing it.",
          ),
        ),
      ),
    }),
    v.description('An experiment rule that links a feature value to an existing experiment.'),
  ),
  v.metadata({ ref: 'Experiment Rule' }),
)

export type ExperimentRule = v.InferOutput<typeof ExperimentRuleSchema>

export const SafeRolloutRuleSchema = v.pipe(
  v.pipe(
    v.strictObject({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Short note on why the rule exists (e.g. `Beta testers only`).'),
        ),
      ),
      enabled: v.optional(v.boolean()),
      condition: v.optional(v.string()),
      savedGroups: v.optional(
        v.array(
          v.strictObject({ match: v.picklist(['all', 'none', 'any']), ids: v.array(v.string()) }),
        ),
      ),
      prerequisites: v.optional(v.array(v.strictObject({ id: v.string(), condition: v.string() }))),
      allEnvironments: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
          ),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
          ),
        ),
      ),
      type: v.pipe(
        v.literal('safe-rollout'),
        v.description('Must be "safe-rollout" for a safe rollout rule.'),
      ),
      controlValue: v.string(),
      variationValue: v.string(),
      hashAttribute: v.string(),
      trackingKey: v.optional(v.string()),
      seed: v.optional(v.string()),
      safeRolloutFields: v.strictObject({
        datasourceId: v.string(),
        exposureQuery: v.optional(
          v.pipe(
            v.strictObject({
              id: v.pipe(
                v.string(),
                v.description("The ID of one of the data source's assignment queries."),
              ),
              identifierType: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                  ),
                ),
              ),
            }),
            v.description(
              'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
            ),
          ),
        ),
        exposureQueryId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
        maxDuration: v.strictObject({
          amount: v.pipe(v.number(), v.gtValue(0)),
          unit: v.picklist(['weeks', 'days', 'hours', 'minutes']),
        }),
        autoRollback: v.optional(v.boolean()),
        rampUpSchedule: v.optional(
          v.strictObject({
            enabled: v.boolean(),
            steps: v.optional(
              v.pipe(
                v.array(
                  v.strictObject({ percent: v.pipe(v.number(), v.minValue(0), v.maxValue(1)) }),
                ),
                v.minLength(1),
              ),
            ),
          }),
        ),
      }),
    }),
    v.description(
      'A safe rollout rule with automated guardrail monitoring and optional auto-rollback.',
    ),
  ),
  v.metadata({ ref: 'Safe Rollout Rule' }),
)

export type SafeRolloutRule = v.InferOutput<typeof SafeRolloutRuleSchema>

export const ArchetypeSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.string(),
    dateUpdated: v.string(),
    name: v.string(),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    isPublic: v.boolean(),
    attributes: v.pipe(
      v.record(v.string(), v.any()),
      v.description('The attributes to set when using this Archetype'),
    ),
    projects: v.optional(v.array(v.string())),
    environments: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Limit this Archetype to specific environments. Omit or leave empty to apply to all environments.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Archetype' }),
)

export type Archetype = v.InferOutput<typeof ArchetypeSchema>

export const LookbackOverrideSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.picklist(['date', 'window']),
      value: v.pipe(
        v.union([
          v.pipe(
            v.number(),
            v.description(
              'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
            ),
          ),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
            ),
          ),
        ]),
        v.description(
          'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
        ),
      ),
      valueUnit: v.optional(
        v.pipe(
          v.picklist(['minutes', 'hours', 'days', 'weeks']),
          v.description('Used when type is "window". Defaults to "days".'),
        ),
      ),
    }),
    v.description(
      'Controls the lookback override for the experiment. For type "window", value must be a non-negative number and valueUnit is required.',
    ),
  ),
  v.metadata({ ref: 'LookbackOverride' }),
)

export type LookbackOverride = v.InferOutput<typeof LookbackOverrideSchema>

export const ExperimentDecisionFrameworkSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        decisionCriteriaId: v.string(),
        decisionFrameworkMetricOverrides: v.array(
          v.strictObject({
            id: v.pipe(v.string(), v.description('ID of the metric to override settings for.')),
            targetMDE: v.optional(
              v.pipe(
                v.pipe(v.number(), v.gtValue(0)),
                v.description(
                  'The target relative MDE to use for the metric, expressed as proportions (e.g. use 0.1 for 10%). Must be greater than 0.',
                ),
              ),
            ),
          }),
        ),
      }),
    ),
    v.description(
      'Controls the decision framework and metric overrides for the experiment. Replaces the entire stored object on update (does not patch individual fields).',
    ),
  ),
  v.metadata({ ref: 'ExperimentDecisionFrameworkSettings' }),
)

export type ExperimentDecisionFrameworkSettings = v.InferOutput<
  typeof ExperimentDecisionFrameworkSettingsSchema
>

export const ExperimentMetricOverrideEntrySchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.string(), v.description('ID of the metric to override settings for.')),
      windowType: v.optional(v.picklist(['conversion', 'lookback', ''])),
      windowHours: v.optional(v.number()),
      delayHours: v.optional(v.number()),
      properPriorOverride: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Must be true for the override to take effect. If true, the other proper prior settings in this object will be used if present.',
          ),
        ),
      ),
      properPriorEnabled: v.optional(v.boolean()),
      properPriorMean: v.optional(v.number()),
      properPriorStdDev: v.optional(v.number()),
      regressionAdjustmentOverride: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Must be true for the override to take effect. If true, the other regression adjustment settings in this object will be used if present.',
          ),
        ),
      ),
      regressionAdjustmentEnabled: v.optional(v.boolean()),
      regressionAdjustmentDays: v.optional(v.number()),
    }),
    v.description(
      'Per-metric analysis overrides stored on the experiment (matches internal metricOverrides).',
    ),
  ),
  v.metadata({ ref: 'ExperimentMetricOverrideEntry' }),
)

export type ExperimentMetricOverrideEntry = v.InferOutput<
  typeof ExperimentMetricOverrideEntrySchema
>

export const ExperimentMetricSchema = v.pipe(
  v.strictObject({
    metricId: v.string(),
    overrides: v.partial(
      v.strictObject({
        delayHours: v.number(),
        windowHours: v.number(),
        window: v.picklist(['conversion', 'lookback', '']),
        properPriorOverride: v.boolean(),
        properPriorEnabled: v.boolean(),
        properPriorMean: v.number(),
        properPriorStdDev: v.number(),
        regressionAdjustmentOverride: v.boolean(),
        regressionAdjustmentEnabled: v.boolean(),
        regressionAdjustmentDays: v.number(),
        winRiskThreshold: v.pipe(
          v.number(),
          v.description('No longer used. Never returned.'),
          v.metadata({ deprecated: true }),
        ),
        loseRiskThreshold: v.pipe(
          v.number(),
          v.description('No longer used. Never returned.'),
          v.metadata({ deprecated: true }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'ExperimentMetric' }),
)

export type ExperimentMetric = v.InferOutput<typeof ExperimentMetricSchema>

export const ExperimentAnalysisSettingsSchema = v.pipe(
  v.strictObject({
    datasourceId: v.string(),
    assignmentQuery: v.pipe(
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description("The ID of one of the data source's assignment queries."),
        ),
        identifierType: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          ),
        ),
      }),
      v.description('The assignment query, grouping its ID with the identifier type analyzed on.'),
    ),
    assignmentQueryId: v.pipe(
      v.string(),
      v.description('Deprecated: use `assignmentQuery`.'),
      v.metadata({ deprecated: true }),
    ),
    isClusterExperiment: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether this is a cluster-randomized experiment (randomized on the assignment query's identifier type, analyzed on clusterSubUnitIdentifier).",
        ),
      ),
    ),
    clusterSubUnitIdentifier: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For cluster experiments, the nested sub-unit identifier type analyzed within each cluster (e.g. user_id).',
        ),
      ),
    ),
    experimentId: v.string(),
    segmentId: v.string(),
    queryFilter: v.string(),
    inProgressConversions: v.picklist(['include', 'exclude']),
    attributionModel: v.pipe(
      v.picklist(['firstExposure', 'experimentDuration', 'lookbackOverride']),
      v.description(
        'Setting attribution model to `"experimentDuration"` is the same as selecting "Ignore Conversion Windows" for the Conversion Window Override. Setting it to `"lookbackOverride"` requires a `lookbackOverride` object to be provided.',
      ),
    ),
    lookbackOverride: v.optional(LookbackOverrideSchema),
    statsEngine: v.picklist(['bayesian', 'frequentist']),
    regressionAdjustmentEnabled: v.optional(v.boolean()),
    sequentialTestingEnabled: v.optional(v.boolean()),
    sequentialTestingTuningParameter: v.optional(v.number()),
    postStratificationEnabled: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.boolean(), v.description('When null, the organization default is used.')),
          v.pipe(v.null(), v.description('When null, the organization default is used.')),
        ]),
        v.description('When null, the organization default is used.'),
      ),
    ),
    decisionFrameworkSettings: v.optional(
      v.pipe(
        ExperimentDecisionFrameworkSettingsSchema,
        v.description(
          'Controls the decision framework and metric overrides for the experiment. Replaces the entire stored object on update (does not patch individual fields).',
        ),
      ),
    ),
    metricOverrides: v.optional(
      v.pipe(
        v.array(ExperimentMetricOverrideEntrySchema),
        v.description(
          'Per-metric analysis overrides; also reflected in goals/secondaryMetrics/guardrails overrides when applicable. On create/update, this replaces the entire stored array (it does not patch individual entries).',
        ),
      ),
    ),
    goals: v.array(ExperimentMetricSchema),
    secondaryMetrics: v.array(ExperimentMetricSchema),
    guardrails: v.array(ExperimentMetricSchema),
    activationMetric: v.optional(ExperimentMetricSchema),
  }),
  v.metadata({ ref: 'ExperimentAnalysisSettings' }),
)

export type ExperimentAnalysisSettings = v.InferOutput<typeof ExperimentAnalysisSettingsSchema>

export const ScheduledStopPlanSchema = v.pipe(
  v.pipe(
    v.strictObject({
      mode: v.picklist(['notify', 'auto-ship', 'force-ship', 'stop']),
      tiebreakerMetricId: v.optional(v.string()),
      fallback: v.optional(
        v.pipe(
          v.picklist(['notify', 'force-ship']),
          v.description(
            'What to do at the scheduled end when there is no clear winner. Required when `mode` is `"auto-ship"`; ignored for other modes.',
          ),
        ),
      ),
      fallbackVariationId: v.optional(v.string()),
    }),
    v.description(
      'What happens at the scheduled end date. `notify` keeps the experiment running and just notifies (soft). `auto-ship` (requires the Decision Framework) ships the winning variation and stops; multi-winner ties break on `tiebreakerMetricId` (higher lift); with no clear winner, `fallback` either keeps running (`notify`) or ships `fallbackVariationId`. `force-ship` stops and rolls out `fallbackVariationId`. `stop` is a hard deadline that stops with no rollout. For `force-ship` and `stop`, the Decision Framework verdict (won/lost/inconclusive) is recorded as metadata when available.',
    ),
  ),
  v.metadata({ ref: 'ScheduledStopPlan' }),
)

export type ScheduledStopPlan = v.InferOutput<typeof ScheduledStopPlanSchema>

export const ExperimentSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    trackingKey: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    type: v.picklist(['standard', 'multi-armed-bandit', 'holdout']),
    project: v.string(),
    hypothesis: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    tags: v.array(v.string()),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    archived: v.boolean(),
    status: v.string(),
    autoRefresh: v.boolean(),
    hashAttribute: v.string(),
    fallbackAttribute: v.optional(v.string()),
    hashVersion: v.union([v.literal(1), v.literal(2)]),
    disableStickyBucketing: v.optional(v.boolean()),
    bucketVersion: v.optional(v.number()),
    minBucketVersion: v.optional(v.number()),
    variations: v.array(
      v.strictObject({
        variationId: v.string(),
        key: v.string(),
        name: v.string(),
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        screenshots: v.array(v.string()),
      }),
    ),
    phases: v.array(
      v.strictObject({
        name: v.string(),
        dateStarted: v.string(),
        dateEnded: v.string(),
        reasonForStopping: v.string(),
        seed: v.string(),
        coverage: v.number(),
        trafficSplit: v.array(v.strictObject({ variationId: v.string(), weight: v.number() })),
        namespace: v.optional(
          v.strictObject({
            namespaceId: v.string(),
            enabled: v.optional(v.boolean()),
            range: v.optional(v.pipe(v.array(v.number()), v.length(2))),
            ranges: v.optional(v.array(v.tuple([v.number(), v.number()]))),
          }),
        ),
        targetingCondition: v.string(),
        prerequisites: v.optional(
          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
        ),
        savedGroupTargeting: v.optional(
          v.array(
            v.strictObject({
              matchType: v.picklist(['all', 'any', 'none']),
              savedGroups: v.array(v.string()),
            }),
          ),
        ),
      }),
    ),
    settings: ExperimentAnalysisSettingsSchema,
    resultSummary: v.optional(
      v.strictObject({
        status: v.string(),
        winner: v.string(),
        conclusions: v.string(),
        releasedVariationId: v.string(),
        excludeFromPayload: v.boolean(),
      }),
    ),
    shareLevel: v.optional(v.picklist(['public', 'organization'])),
    publicUrl: v.optional(v.string()),
    banditScheduleValue: v.optional(v.number()),
    banditScheduleUnit: v.optional(v.picklist(['days', 'hours'])),
    banditBurnInValue: v.optional(v.number()),
    banditBurnInUnit: v.optional(v.picklist(['days', 'hours'])),
    banditConversionWindowValue: v.optional(v.number()),
    banditConversionWindowUnit: v.optional(v.picklist(['days', 'hours'])),
    linkedFeatures: v.optional(v.array(v.string())),
    attributeScopeAllProjects: v.optional(v.boolean()),
    hasVisualChangesets: v.optional(v.boolean()),
    hasURLRedirects: v.optional(v.boolean()),
    customFields: v.optional(v.record(v.string(), v.any())),
    customMetricSlices: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            slices: v.array(v.strictObject({ column: v.string(), levels: v.array(v.string()) })),
          }),
        ),
        v.description('Custom slices that apply to ALL applicable metrics in the experiment'),
      ),
    ),
    precomputedUnitDimensionIds: v.optional(v.pipe(v.array(v.string()), v.maxLength(3))),
    defaultDashboardId: v.optional(
      v.pipe(v.string(), v.description('ID of the default dashboard for this experiment.')),
    ),
    templateId: v.optional(v.string()),
    statusUpdateSchedule: v.optional(
      v.union([
        v.pipe(
          v.partial(
            v.strictObject({
              startAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
                ),
              ),
              stopAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
                ),
              ),
              stopAfter: v.pipe(
                v.strictObject({
                  value: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                  unit: v.picklist(['hours', 'days']),
                }),
                v.description(
                  "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
                ),
              ),
              scheduledStopPlan: v.pipe(
                ScheduledStopPlanSchema,
                v.description(
                  'End-of-experiment automation applied at the scheduled end. Required whenever a `stopAt` or `stopAfter` is set (any mode, including `notify`).',
                ),
              ),
            }),
          ),
          v.description(
            'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
          ),
        ),
        v.null(),
      ]),
    ),
    nextScheduledStatusUpdate: v.optional(
      v.union([
        v.strictObject({
          type: v.picklist(['start', 'stop']),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'Experiment' }),
)

export type Experiment = v.InferOutput<typeof ExperimentSchema>

export const ExperimentResultsSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateUpdated: v.string(),
    experimentId: v.string(),
    phase: v.string(),
    dateStart: v.string(),
    dateEnd: v.string(),
    dimension: v.strictObject({
      type: v.string(),
      id: v.optional(v.string()),
      dimensions: v.optional(
        v.array(v.strictObject({ type: v.string(), id: v.optional(v.string()) })),
      ),
    }),
    settings: ExperimentAnalysisSettingsSchema,
    queryIds: v.array(v.string()),
    health: v.optional(
      v.pipe(
        v.strictObject({
          srm: v.pipe(
            v.union([
              v.strictObject({
                pValue: v.pipe(v.number(), v.description('Sample ratio mismatch p-value.')),
                status: v.pipe(
                  v.picklist(['healthy', 'unhealthy', 'not-enough-traffic']),
                  v.description(
                    "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                  ),
                ),
                threshold: v.pipe(
                  v.number(),
                  v.description(
                    "The organization's SRM p-value threshold. The check is `unhealthy` when `pValue` is below it.",
                  ),
                ),
                totalUnits: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Units the p-value was computed on: clusters for cluster experiments, otherwise the randomization unit.',
                  ),
                ),
                variationUnits: v.pipe(
                  v.union([v.array(v.number()), v.null()]),
                  v.description("Units per variation, in the experiment's variation order."),
                ),
              }),
              v.null(),
            ]),
            v.description(
              'Sample ratio mismatch check for the experiment as a whole. It comes from the traffic query, or from the overall result when that query did not run or failed. null when neither is available, for example on some dimension breakdowns.',
            ),
          ),
          multipleExposures: v.pipe(
            v.union([
              v.strictObject({
                count: v.pipe(
                  v.number(),
                  v.description(
                    'Units exposed to more than one variation. They are excluded from the analysis.',
                  ),
                ),
                totalUnits: v.pipe(
                  v.number(),
                  v.description('Units `percent` is measured against.'),
                ),
                percent: v.pipe(
                  v.number(),
                  v.description('`count` divided by `totalUnits`, as a fraction from 0 to 1.'),
                ),
                status: v.pipe(
                  v.picklist(['healthy', 'unhealthy', 'not-enough-traffic']),
                  v.description(
                    "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                  ),
                ),
                threshold: v.pipe(
                  v.number(),
                  v.description(
                    "The organization's threshold, as a fraction from 0 to 1. The check is `unhealthy` when `percent` reaches or exceeds it.",
                  ),
                ),
              }),
              v.null(),
            ]),
            v.description(
              'Multiple exposures check. For cluster experiments it counts sub-units. null when the snapshot has no unit total to measure against, for example on dimension breakdowns whose traffic query did not run or failed.',
            ),
          ),
          unknownVariations: v.pipe(
            v.array(v.string()),
            v.description(
              "Variation IDs found in the exposure data that match none of the experiment's variations. A non-empty list usually means the tracked variation IDs are misconfigured.",
            ),
          ),
          power: v.pipe(
            v.union([
              v.strictObject({
                isLowPowered: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the experiment is unlikely to detect its target effect by the end of its planned run.',
                  ),
                ),
                additionalDaysNeeded: v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Estimated extra days needed to reach the target power. null when the experiment is not expected to reach it at the current traffic.',
                  ),
                ),
              }),
              v.null(),
            ]),
            v.description(
              'Mid-experiment power estimate. null when the snapshot did not compute one or the calculation failed.',
            ),
          ),
          covariateImbalance: v.pipe(
            v.union([
              v.strictObject({
                isImbalanced: v.pipe(
                  v.boolean(),
                  v.description(
                    "Whether variations already differed on the experiment's metrics before exposure (pre-exposure bias).",
                  ),
                ),
                numGoalMetricsImbalanced: v.number(),
                numGuardrailMetricsImbalanced: v.number(),
                numSecondaryMetricsImbalanced: v.number(),
              }),
              v.null(),
            ]),
            v.description('Pre-exposure bias check. null when the snapshot did not compute one.'),
          ),
          cluster: v.optional(
            v.pipe(
              v.strictObject({
                mixedAssignment: v.union([
                  v.strictObject({
                    totalClusters: v.number(),
                    mixedClusters: v.pipe(
                      v.number(),
                      v.description('Clusters whose sub-units saw more than one variation.'),
                    ),
                    percent: v.number(),
                    status: v.pipe(
                      v.picklist(['healthy', 'unhealthy', 'not-enough-traffic']),
                      v.description(
                        "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                      ),
                    ),
                  }),
                  v.null(),
                ]),
                unitsInMultipleClusters: v.union([
                  v.strictObject({
                    totalUnits: v.number(),
                    multiClusterUnits: v.pipe(
                      v.number(),
                      v.description('Sub-units that appear in more than one cluster.'),
                    ),
                    percent: v.number(),
                    status: v.pipe(
                      v.picklist(['healthy', 'unhealthy', 'not-enough-traffic']),
                      v.description(
                        "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                      ),
                    ),
                  }),
                  v.null(),
                ]),
                reliability: v.pipe(
                  v.union([
                    v.strictObject({
                      status: v.picklist(['healthy', 'unhealthy']),
                      minClustersPerVariation: v.pipe(
                        v.number(),
                        v.description('Recommended minimum number of clusters per variation.'),
                      ),
                      maxClusterShare: v.pipe(
                        v.number(),
                        v.description(
                          'Share of sub-units, as a fraction from 0 to 1, that no single cluster should reach.',
                        ),
                      ),
                      tooFewClusters: v.pipe(
                        v.union([
                          v.strictObject({
                            variationIndex: v.number(),
                            variationKey: v.string(),
                            variationId: v.optional(v.string()),
                            clusters: v.number(),
                          }),
                          v.null(),
                        ]),
                        v.description(
                          'The variation with the fewest clusters, when it has fewer than `minClustersPerVariation`. `variationIndex` and `variationKey` come from the snapshot; `variationId` is the current variation with that key, omitted when none matches.',
                        ),
                      ),
                      oversizedCluster: v.pipe(
                        v.union([
                          v.strictObject({
                            id: v.string(),
                            percent: v.pipe(
                              v.number(),
                              v.description(
                                "The cluster's share of sub-units, as a fraction from 0 to 1.",
                              ),
                            ),
                          }),
                          v.null(),
                        ]),
                        v.description(
                          'The largest cluster, when its share reaches `maxClusterShare`.',
                        ),
                      ),
                    }),
                    v.null(),
                  ]),
                  v.description(
                    'Whether there are enough clusters, evenly sized enough, to trust the results. `unhealthy` when either `tooFewClusters` or `oversizedCluster` is set. The app shows it as a warning on the results; it is not part of `enhancedStatus.decision`. null when the snapshot has no cluster counts.',
                  ),
                ),
              }),
              v.description('Cluster experiment checks. Omitted for other experiments.'),
            ),
          ),
        }),
        v.description(
          'Health checks for the snapshot as a whole, with the same verdicts the app shows. They are not broken down by dimension value.',
        ),
      ),
    ),
    results: v.array(
      v.strictObject({
        dimension: v.string(),
        totalUsers: v.number(),
        checks: v.strictObject({
          srm: v.pipe(
            v.number(),
            v.description(
              "Sample ratio mismatch p-value for this row's units. `health.srm` is the experiment-wide check with a verdict; the two can differ slightly as this comes from the metric query and the other comes from the traffic query. If they disagree, rely on the `health.srm` value.",
            ),
          ),
        }),
        metrics: v.array(
          v.strictObject({
            metricId: v.string(),
            metricName: v.optional(v.string()),
            variations: v.array(
              v.strictObject({
                variationId: v.string(),
                variationName: v.optional(v.string()),
                users: v.optional(v.number()),
                analyses: v.array(
                  v.strictObject({
                    engine: v.picklist(['bayesian', 'frequentist']),
                    numerator: v.number(),
                    denominator: v.number(),
                    mean: v.number(),
                    stddev: v.number(),
                    percentChange: v.number(),
                    effectStandardError: v.pipe(
                      v.number(),
                      v.description('Standard error of the estimated effect (`percentChange`).'),
                    ),
                    ciLow: v.number(),
                    ciHigh: v.number(),
                    pValue: v.optional(v.number()),
                    risk: v.optional(v.number()),
                    chanceToBeatControl: v.optional(v.number()),
                    errorMessage: v.optional(v.string()),
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'ExperimentResults' }),
)

export type ExperimentResults = v.InferOutput<typeof ExperimentResultsSchema>

export const ExperimentWithEnhancedStatusSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    trackingKey: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    type: v.picklist(['standard', 'multi-armed-bandit', 'holdout']),
    project: v.string(),
    hypothesis: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    tags: v.array(v.string()),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    archived: v.boolean(),
    status: v.string(),
    autoRefresh: v.boolean(),
    hashAttribute: v.string(),
    fallbackAttribute: v.optional(v.string()),
    hashVersion: v.union([v.literal(1), v.literal(2)]),
    disableStickyBucketing: v.optional(v.boolean()),
    bucketVersion: v.optional(v.number()),
    minBucketVersion: v.optional(v.number()),
    variations: v.array(
      v.strictObject({
        variationId: v.string(),
        key: v.string(),
        name: v.string(),
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        screenshots: v.array(v.string()),
      }),
    ),
    phases: v.array(
      v.strictObject({
        name: v.string(),
        dateStarted: v.string(),
        dateEnded: v.string(),
        reasonForStopping: v.string(),
        seed: v.string(),
        coverage: v.number(),
        trafficSplit: v.array(v.strictObject({ variationId: v.string(), weight: v.number() })),
        namespace: v.optional(
          v.strictObject({
            namespaceId: v.string(),
            enabled: v.optional(v.boolean()),
            range: v.optional(v.pipe(v.array(v.number()), v.length(2))),
            ranges: v.optional(v.array(v.tuple([v.number(), v.number()]))),
          }),
        ),
        targetingCondition: v.string(),
        prerequisites: v.optional(
          v.array(v.strictObject({ id: v.string(), condition: v.string() })),
        ),
        savedGroupTargeting: v.optional(
          v.array(
            v.strictObject({
              matchType: v.picklist(['all', 'any', 'none']),
              savedGroups: v.array(v.string()),
            }),
          ),
        ),
      }),
    ),
    settings: ExperimentAnalysisSettingsSchema,
    resultSummary: v.optional(
      v.strictObject({
        status: v.string(),
        winner: v.string(),
        conclusions: v.string(),
        releasedVariationId: v.string(),
        excludeFromPayload: v.boolean(),
      }),
    ),
    shareLevel: v.optional(v.picklist(['public', 'organization'])),
    publicUrl: v.optional(v.string()),
    banditScheduleValue: v.optional(v.number()),
    banditScheduleUnit: v.optional(v.picklist(['days', 'hours'])),
    banditBurnInValue: v.optional(v.number()),
    banditBurnInUnit: v.optional(v.picklist(['days', 'hours'])),
    banditConversionWindowValue: v.optional(v.number()),
    banditConversionWindowUnit: v.optional(v.picklist(['days', 'hours'])),
    linkedFeatures: v.optional(v.array(v.string())),
    attributeScopeAllProjects: v.optional(v.boolean()),
    hasVisualChangesets: v.optional(v.boolean()),
    hasURLRedirects: v.optional(v.boolean()),
    customFields: v.optional(v.record(v.string(), v.any())),
    customMetricSlices: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            slices: v.array(v.strictObject({ column: v.string(), levels: v.array(v.string()) })),
          }),
        ),
        v.description('Custom slices that apply to ALL applicable metrics in the experiment'),
      ),
    ),
    precomputedUnitDimensionIds: v.optional(v.pipe(v.array(v.string()), v.maxLength(3))),
    defaultDashboardId: v.optional(
      v.pipe(v.string(), v.description('ID of the default dashboard for this experiment.')),
    ),
    templateId: v.optional(v.string()),
    statusUpdateSchedule: v.optional(
      v.union([
        v.pipe(
          v.partial(
            v.strictObject({
              startAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
                ),
              ),
              stopAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
                ),
              ),
              stopAfter: v.pipe(
                v.strictObject({
                  value: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                  unit: v.picklist(['hours', 'days']),
                }),
                v.description(
                  "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
                ),
              ),
              scheduledStopPlan: v.pipe(
                ScheduledStopPlanSchema,
                v.description(
                  'End-of-experiment automation applied at the scheduled end. Required whenever a `stopAt` or `stopAfter` is set (any mode, including `notify`).',
                ),
              ),
            }),
          ),
          v.description(
            'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
          ),
        ),
        v.null(),
      ]),
    ),
    nextScheduledStatusUpdate: v.optional(
      v.union([
        v.strictObject({
          type: v.picklist(['start', 'stop']),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
        v.null(),
      ]),
    ),
    enhancedStatus: v.optional(
      v.strictObject({
        status: v.picklist(['Running', 'Stopped', 'Draft', 'Scheduled', 'Archived']),
        detailedStatus: v.optional(v.string()),
        needsAttention: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the app flags this experiment as needing attention.'),
          ),
        ),
        decision: v.optional(
          v.pipe(
            v.strictObject({
              category: v.pipe(
                v.picklist(['ready-for-action', 'has-issue', 'collecting-data']),
                v.description(
                  'What `status` asks of you. `ready-for-action`: the results are ready to act on (`ship-now`, `rollback-now`, `ready-for-review`, `scheduled-end-review`). `has-issue`: something needs fixing before the results can be trusted (`unhealthy`, `data-incomplete`, `no-data`). `collecting-data`: keep the experiment running (`days-left`, `before-min-duration`).',
                ),
              ),
              status: v.pipe(
                v.picklist([
                  'ship-now',
                  'rollback-now',
                  'ready-for-review',
                  'scheduled-end-review',
                  'days-left',
                  'before-min-duration',
                  'no-data',
                  'unhealthy',
                  'data-incomplete',
                ]),
                v.description(
                  '`ship-now`, `rollback-now` and `ready-for-review` are recommendations from the Experiment Decision Framework and are only rendered if the Decision Framework is enabled for your organization. `unhealthy` means a health check is failing (see `healthIssues`). `data-incomplete` means some metrics could not be computed (see `erroredMetricIds`). `days-left` and `before-min-duration` mean the experiment should keep running. `scheduled-end-review` means the scheduled end date passed without a recommendation.',
                ),
              ),
              reason: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Explanation of the status, as shown in the app.'),
                ),
              ),
              daysLeft: v.optional(
                v.pipe(
                  v.nullable(v.number()),
                  v.description(
                    'Days until the scheduled end date or, without one, until the experiment is expected to reach its target power. Set when `status` is `days-left`. null when the experiment is not expected to reach its target power at the current traffic.',
                  ),
                ),
              ),
              variations: v.optional(
                v.pipe(
                  v.array(
                    v.strictObject({
                      variationId: v.string(),
                      action: v.pipe(
                        v.union([v.picklist(['ship', 'rollback', 'review']), v.null()]),
                        v.description(
                          'Action the decision criteria reached for this variation. null when no rule applied.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Variations the recommendation applies to. Set for `ship-now`, `rollback-now` and `ready-for-review`.',
                  ),
                ),
              ),
              healthIssues: v.optional(
                v.pipe(
                  v.array(
                    v.picklist([
                      'sample-ratio-mismatch',
                      'multiple-exposures',
                      'low-power',
                      'covariate-imbalance',
                      'mixed-cluster-assignment',
                      'units-in-multiple-clusters',
                    ]),
                  ),
                  v.description(
                    'What is wrong with the experiment. Set when `status` is `unhealthy`. The results endpoint has the numbers behind each one under `result.health`: `sample-ratio-mismatch` in `srm`, `multiple-exposures` in `multipleExposures`, `low-power` in `power`, `covariate-imbalance` in `covariateImbalance`, `mixed-cluster-assignment` in `cluster.mixedAssignment` and `units-in-multiple-clusters` in `cluster.unitsInMultipleClusters`.',
                  ),
                ),
              ),
              erroredMetricIds: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Metrics that could not be computed. Set when `status` is `data-incomplete`.',
                  ),
                ),
              ),
            }),
            v.description(
              'The decision behind `detailedStatus` for a running experiment, based on the latest successful standard snapshot of the latest phase. Omitted when there is nothing to report yet.',
            ),
          ),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'ExperimentWithEnhancedStatus' }),
)

export type ExperimentWithEnhancedStatus = v.InferOutput<typeof ExperimentWithEnhancedStatusSchema>

export const VisualChangesetSchema = v.pipe(
  v.strictObject({
    id: v.optional(v.string()),
    urlPatterns: v.array(
      v.strictObject({
        include: v.optional(v.boolean()),
        type: v.picklist(['simple', 'regex']),
        pattern: v.string(),
      }),
    ),
    editorUrl: v.string(),
    experiment: v.optional(v.string()),
    contextualBandit: v.optional(v.string()),
    visualChanges: v.array(
      v.strictObject({
        id: v.optional(v.string()),
        description: v.optional(v.string()),
        css: v.optional(v.string()),
        js: v.optional(v.string()),
        variation: v.string(),
        domMutations: v.array(
          v.strictObject({
            selector: v.string(),
            action: v.picklist(['append', 'set', 'remove']),
            attribute: v.string(),
            value: v.optional(v.string()),
            parentSelector: v.optional(v.string()),
            insertBeforeSelector: v.optional(v.string()),
          }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'VisualChangeset' }),
)

export type VisualChangeset = v.InferOutput<typeof VisualChangesetSchema>

export const MetricSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    managedBy: v.pipe(
      v.picklist(['', 'api', 'config', 'admin']),
      v.description(
        'Where this metric must be managed from. If not set (empty string), it can be managed from anywhere.',
      ),
    ),
    dateCreated: v.string(),
    dateUpdated: v.string(),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    datasourceId: v.string(),
    name: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    type: v.picklist(['binomial', 'count', 'duration', 'revenue']),
    tags: v.array(v.string()),
    projects: v.array(v.string()),
    archived: v.boolean(),
    behavior: v.strictObject({
      goal: v.picklist(['increase', 'decrease']),
      cappingSettings: v.optional(
        v.pipe(
          v.strictObject({
            type: v.picklist(['none', 'absolute', 'percentile']),
            value: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
                ),
              ),
            ),
            ignoreZeros: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
                ),
              ),
            ),
          }),
          v.description('Controls how outliers are handled'),
        ),
      ),
      cap: v.optional(v.pipe(v.number(), v.metadata({ deprecated: true }))),
      capping: v.optional(
        v.pipe(
          v.union([v.picklist(['absolute', 'percentile']), v.null()]),
          v.metadata({ deprecated: true }),
        ),
      ),
      capValue: v.optional(v.pipe(v.number(), v.metadata({ deprecated: true }))),
      windowSettings: v.pipe(
        v.strictObject({
          type: v.picklist(['none', 'conversion', 'lookback']),
          delayValue: v.optional(
            v.pipe(
              v.number(),
              v.description('Wait this long after experiment exposure before counting conversions'),
            ),
          ),
          delayUnit: v.optional(v.picklist(['minutes', 'hours', 'days', 'weeks'])),
          windowValue: v.optional(v.number()),
          windowUnit: v.optional(v.picklist(['minutes', 'hours', 'days', 'weeks'])),
        }),
        v.description('Controls the conversion window for the metric'),
      ),
      priorSettings: v.optional(
        v.pipe(
          v.strictObject({
            override: v.pipe(
              v.boolean(),
              v.description(
                'If false, the organization default settings will be used instead of the other settings in this object',
              ),
            ),
            proper: v.pipe(
              v.boolean(),
              v.description(
                'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
              ),
            ),
            mean: v.pipe(
              v.number(),
              v.description(
                'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
              ),
            ),
            stddev: v.pipe(
              v.pipe(v.number(), v.gtValue(0)),
              v.description(
                'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
              ),
            ),
          }),
          v.description('Controls the bayesian prior for the metric.'),
        ),
      ),
      conversionWindowStart: v.optional(v.pipe(v.number(), v.metadata({ deprecated: true }))),
      conversionWindowEnd: v.optional(v.pipe(v.number(), v.metadata({ deprecated: true }))),
      riskThresholdSuccess: v.pipe(
        v.number(),
        v.description('No longer used. Always the default value.'),
        v.metadata({ deprecated: true }),
      ),
      riskThresholdDanger: v.pipe(
        v.number(),
        v.description('No longer used. Always the default value.'),
        v.metadata({ deprecated: true }),
      ),
      minPercentChange: v.number(),
      maxPercentChange: v.number(),
      minSampleSize: v.number(),
      targetMDE: v.number(),
    }),
    sql: v.optional(
      v.strictObject({
        identifierTypes: v.array(v.string()),
        conversionSQL: v.string(),
        userAggregationSQL: v.string(),
        denominatorMetricId: v.string(),
      }),
    ),
    sqlBuilder: v.optional(
      v.strictObject({
        identifierTypeColumns: v.array(
          v.strictObject({ identifierType: v.string(), columnName: v.string() }),
        ),
        tableName: v.string(),
        valueColumnName: v.string(),
        timestampColumnName: v.string(),
        conditions: v.array(
          v.strictObject({ column: v.string(), operator: v.string(), value: v.string() }),
        ),
      }),
    ),
    mixpanel: v.optional(
      v.strictObject({
        eventName: v.string(),
        eventValue: v.string(),
        userAggregation: v.string(),
        conditions: v.array(
          v.strictObject({ property: v.string(), operator: v.string(), value: v.string() }),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'Metric' }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const MetricUsageSchema = v.pipe(
  v.strictObject({
    metricId: v.pipe(v.string(), v.description('The metric ID')),
    error: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Set when the metric does not exist or the caller has no permission to read it.',
        ),
      ),
    ),
    experiments: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            experimentId: v.pipe(v.string(), v.description('The experiment ID')),
            experimentStatus: v.pipe(
              v.picklist(['draft', 'running', 'stopped']),
              v.description('The current status of the experiment'),
            ),
            lastSnapshotAttempt: v.pipe(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.null(),
              ]),
              v.description('The last time a snapshot was attempted for this experiment'),
            ),
          }),
        ),
        v.description('List of experiments using this metric'),
      ),
    ),
    lastSnapshotAttempt: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description('The most recent snapshot attempt across all experiments using this metric'),
      ),
    ),
  }),
  v.metadata({ ref: 'MetricUsage' }),
)

export type MetricUsage = v.InferOutput<typeof MetricUsageSchema>

export const SegmentSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    datasourceId: v.string(),
    identifierType: v.string(),
    name: v.string(),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    query: v.optional(v.string()),
    dateCreated: v.string(),
    dateUpdated: v.string(),
    managedBy: v.optional(
      v.pipe(
        v.picklist(['', 'api', 'config']),
        v.description(
          'Where this segment must be managed from. If not set (empty string), it can be managed from anywhere.',
        ),
      ),
    ),
    type: v.optional(v.picklist(['SQL', 'FACT'])),
    factTableId: v.optional(v.string()),
    filters: v.optional(v.array(v.string())),
    projects: v.optional(v.array(v.string())),
  }),
  v.metadata({ ref: 'Segment' }),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const DimensionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.string(),
    dateUpdated: v.string(),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    datasourceId: v.string(),
    identifierType: v.string(),
    name: v.string(),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    query: v.string(),
    timing: v.optional(
      v.pipe(
        v.picklist(['none', 'rowTimestamp', 'validityRange']),
        v.description(
          "What the query returns and how the value at a unit's first exposure is resolved. `none` (default): one value per unit, resolved with MAX(value). `rowTimestamp`: timestamped rows; the query also returns a `timestamp` column and the latest row at or before first exposure is used. `validityRange`: validity ranges; the query also returns `start_timestamp` and `end_timestamp` (NULL = still valid) columns and the row valid at first exposure is used. Only supported for SQL Data Sources.",
        ),
      ),
    ),
    nullLabel: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description(
          'Label used in experiment results for units with no dimension value. Leave empty to use the default null label.',
        ),
      ),
    ),
    managedBy: v.optional(
      v.pipe(
        v.picklist(['', 'api', 'config']),
        v.description(
          'Where this dimension must be managed from. If not set (empty string), it can be managed from anywhere.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Dimension' }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const ProjectSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    publicId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL-safe slug used in SDK payload metadata. Auto-generated from name if not provided.',
        ),
      ),
    ),
    restrictAccess: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, only members with an explicit role on this Project (directly or via a team) can access it. Members with the manageTeam permission retain access.',
        ),
      ),
    ),
    allowTargeting: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether Feature Flags owned by other Projects may add this Project to their Targeting Projects. Defaults to true. Turning it off blocks new targeting (and All Projects); existing targeting is kept.',
        ),
      ),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    settings: v.optional(
      v.partial(
        v.strictObject({
          statsEngine: v.string(),
          confidenceLevel: v.number(),
          pValueThreshold: v.number(),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'Project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const EnvironmentSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    description: v.string(),
    toggleOnList: v.boolean(),
    defaultState: v.boolean(),
    projects: v.array(v.string()),
    parent: v.optional(v.string()),
    isProduction: v.boolean(),
  }),
  v.metadata({ ref: 'Environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const AttributeSchema = v.pipe(
  v.strictObject({
    property: v.string(),
    datatype: v.picklist([
      'boolean',
      'string',
      'number',
      'secureString',
      'enum',
      'string[]',
      'number[]',
      'secureString[]',
    ]),
    description: v.optional(v.string()),
    hashAttribute: v.optional(v.boolean()),
    archived: v.optional(v.boolean()),
    enum: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Comma-separated list of allowed values. Required for the 'enum' datatype. For array datatypes (string[], number[], secureString[]) it optionally restricts the list to these values. Ignored for all other datatypes.",
        ),
      ),
    ),
    format: v.optional(v.picklist(['', 'version', 'date', 'isoCountryCode'])),
    projects: v.optional(v.array(v.string())),
    tags: v.optional(v.array(v.string())),
    customFields: v.optional(v.record(v.string(), v.string())),
  }),
  v.metadata({ ref: 'Attribute' }),
)

export type Attribute = v.InferOutput<typeof AttributeSchema>

export const SdkConnectionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    organization: v.string(),
    languages: v.array(v.string()),
    sdkVersion: v.optional(v.string()),
    environment: v.string(),
    project: v.pipe(
      v.string(),
      v.description(
        "Use 'projects' instead. This is only for backwards compatibility and contains the first project only.",
      ),
    ),
    projects: v.optional(v.array(v.string())),
    encryptPayload: v.boolean(),
    encryptionKey: v.string(),
    includeVisualExperiments: v.optional(v.boolean()),
    includeDraftExperiments: v.optional(v.boolean()),
    includeDraftExperimentRefs: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, experiment-ref rules linked to draft experiments are included in feature definitions. Off by default.',
        ),
      ),
    ),
    includeExperimentNames: v.optional(v.boolean()),
    includeRedirectExperiments: v.optional(v.boolean()),
    allowCustomJs: v.optional(v.boolean()),
    allowCrossOriginRedirects: v.optional(v.boolean()),
    includeRuleIds: v.optional(v.boolean()),
    includeProjectIdInMetadata: v.optional(v.boolean()),
    includeCustomFieldsInMetadata: v.optional(v.boolean()),
    allowedCustomFieldsInMetadata: v.optional(v.array(v.string())),
    includeTagsInMetadata: v.optional(v.boolean()),
    includeExperimentScheduleInMetadata: v.optional(v.boolean()),
    tracesEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Send SDK evaluation traces to GrowthBook. Only available to organizations with tracing enabled.',
        ),
      ),
    ),
    key: v.string(),
    proxyEnabled: v.boolean(),
    proxyHost: v.string(),
    proxySigningKey: v.string(),
    sseEnabled: v.optional(v.boolean()),
    hashSecureAttributes: v.optional(v.boolean()),
    remoteEvalEnabled: v.optional(v.boolean()),
    savedGroupReferencesEnabled: v.optional(
      v.pipe(v.boolean(), v.description('Deprecated. Use `savedGroupFormat`.')),
    ),
    savedGroupFormat: v.optional(
      v.pipe(
        v.picklist(['inline', 'referencesV1', 'referencesV2']),
        v.description(
          "How Saved Groups are written into this connection's payload. `referencesV2` needs an SDK version that supports it; the payload steps down to `referencesV1` if not.",
        ),
      ),
    ),
    includeReferencedPrerequisites: v.optional(v.boolean()),
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'An archived connection serves no payload. A connection must be archived before it can be deleted.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SdkConnection' }),
)

export type SdkConnection = v.InferOutput<typeof SdkConnectionSchema>

export const SdkConnectionRevisionReviewSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    userId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    decision: v.picklist(['approve', 'request-changes', 'comment']),
    comment: v.optional(v.string()),
    stale: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
        ),
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'SdkConnectionRevisionReview' }),
)

export type SdkConnectionRevisionReview = v.InferOutput<typeof SdkConnectionRevisionReviewSchema>

export const SdkConnectionRevisionActivityLogEntrySchema = v.pipe(
  v.strictObject({
    id: v.string(),
    userId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    action: v.picklist([
      'created',
      'updated',
      'reviewed',
      'approved',
      'requested-changes',
      'commented',
      'review-requested',
      'review-retracted',
      'merged',
      'discarded',
      'reopened',
      'recalled',
      'scheduled-publish',
      'scheduled-publish-updated',
      'scheduled-publish-canceled',
      'merge-recovered',
    ]),
    description: v.optional(v.nullable(v.string())),
    proposedChangesSnapshot: v.optional(
      v.array(
        v.union([
          v.strictObject({
            op: v.literal('add'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('remove'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('replace'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('move'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('copy'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('test'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
        ]),
      ),
    ),
    targetSnapshot: v.optional(v.any()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'SdkConnectionRevisionActivityLogEntry' }),
)

export type SdkConnectionRevisionActivityLogEntry = v.InferOutput<
  typeof SdkConnectionRevisionActivityLogEntrySchema
>

export const SdkConnectionRevisionSettingsSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    eventTracker: v.optional(v.string()),
    languages: v.array(v.string()),
    sdkVersion: v.optional(v.string()),
    environment: v.string(),
    projects: v.array(v.string()),
    encryptPayload: v.boolean(),
    hashSecureAttributes: v.optional(v.boolean()),
    includeVisualExperiments: v.optional(v.boolean()),
    includeDraftExperiments: v.optional(v.boolean()),
    includeDraftExperimentRefs: v.optional(v.boolean()),
    includeExperimentNames: v.optional(v.boolean()),
    includeRedirectExperiments: v.optional(v.boolean()),
    allowCustomJs: v.optional(v.boolean()),
    allowCrossOriginRedirects: v.optional(v.boolean()),
    includeRuleIds: v.optional(v.boolean()),
    includeProjectIdInMetadata: v.optional(v.boolean()),
    includeCustomFieldsInMetadata: v.optional(v.boolean()),
    allowedCustomFieldsInMetadata: v.optional(v.array(v.string())),
    includeTagsInMetadata: v.optional(v.boolean()),
    includeExperimentScheduleInMetadata: v.optional(v.boolean()),
    remoteEvalEnabled: v.optional(v.boolean()),
    tracesEnabled: v.optional(v.boolean()),
    savedGroupReferencesEnabled: v.optional(v.boolean()),
    savedGroupFormat: v.optional(v.picklist(['inline', 'referencesV1', 'referencesV2'])),
    includeReferencedPrerequisites: v.optional(v.boolean()),
    proxyEnabled: v.optional(v.boolean()),
    proxyHost: v.optional(v.string()),
    archived: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'SdkConnectionRevisionSettings' }),
)

export type SdkConnectionRevisionSettings = v.InferOutput<
  typeof SdkConnectionRevisionSettingsSchema
>

export const SdkConnectionRevisionWebhookSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    endpoint: v.string(),
    httpMethod: v.picklist(['GET', 'PUT', 'POST', 'DELETE', 'PURGE', 'PATCH']),
    headers: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSON-encoded object of extra headers. Only returned by the read endpoints, to callers who can edit the webhook.',
        ),
      ),
    ),
    payloadFormat: v.optional(
      v.picklist([
        'standard',
        'standard-no-payload',
        'sdkPayload',
        'edgeConfig',
        'edgeConfigUnescaped',
        'vercelNativeIntegration',
        'none',
      ]),
    ),
    payloadKey: v.optional(v.string()),
    timeoutSeconds: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()])),
  }),
  v.metadata({ ref: 'SdkConnectionRevisionWebhook' }),
)

export type SdkConnectionRevisionWebhook = v.InferOutput<typeof SdkConnectionRevisionWebhookSchema>

export const SdkConnectionRevisionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    version: v.optional(v.pipe(v.number(), v.integer())),
    title: v.optional(v.string()),
    status: v.picklist([
      'draft',
      'pending-review',
      'approved',
      'changes-requested',
      'merged',
      'discarded',
    ]),
    authorId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    author: v.optional(
      v.pipe(EventUserSchema, v.description("Who created the revision, with an API key's name")),
    ),
    contributors: v.optional(v.array(v.string())),
    revertedFrom: v.optional(v.string()),
    reviews: v.array(SdkConnectionRevisionReviewSchema),
    activityLog: v.array(SdkConnectionRevisionActivityLogEntrySchema),
    autoPublishOnApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Publish automatically the moment this revision is approved.'),
      ),
    ),
    autoPublishEnabledBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
        ),
      ),
    ),
    autoPublishEnabledByUser: v.optional(
      v.pipe(
        EventUserSchema,
        v.description("Who armed the deferred publish, with an API key's name"),
      ),
    ),
    scheduledPublishAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
        ),
      ),
    ),
    scheduledPublishLockEdits: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Content edits to this revision are frozen until it fires.'),
      ),
    ),
    scheduledPublishLockOthers: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
        ),
      ),
    ),
    scheduledPublishBypassApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
        ),
      ),
    ),
    scheduledPublishAttempts: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many times the poller has tried to publish this revision.'),
      ),
    ),
    scheduledPublishLastError: v.optional(
      v.pipe(v.string(), v.description('Why the most recent deferred-publish attempt failed.')),
    ),
    scheduledPublishGaveUpAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
        ),
      ),
    ),
    resolution: v.optional(
      v.strictObject({
        action: v.picklist(['merged', 'discarded']),
        userId: v.pipe(
          v.string(),
          v.description(
            "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          ),
        ),
        user: v.optional(EventUserSchema),
        dateCreated: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    baseSdkConnection: v.pipe(
      SdkConnectionRevisionSettingsSchema,
      v.description('The settings when the revision was created'),
    ),
    proposedSdkConnection: v.pipe(
      SdkConnectionRevisionSettingsSchema,
      v.description("The settings with this revision's changes applied"),
    ),
    baseSdkWebhooks: v.pipe(
      v.array(SdkConnectionRevisionWebhookSchema),
      v.description('The webhooks when the revision was created'),
    ),
    proposedSdkWebhooks: v.pipe(
      v.array(SdkConnectionRevisionWebhookSchema),
      v.description("The webhooks with this revision's changes applied"),
    ),
    proposedChanges: v.pipe(
      v.array(
        v.union([
          v.strictObject({
            op: v.literal('add'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('remove'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('replace'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('move'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('copy'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('test'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
        ]),
      ),
      v.description(
        'The raw JSON Patch ops. Most callers can read the `proposed*` fields instead.',
      ),
    ),
  }),
  v.metadata({ ref: 'SdkConnectionRevision' }),
)

export type SdkConnectionRevision = v.InferOutput<typeof SdkConnectionRevisionSchema>

export const DataSourceSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: v.string(),
    name: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    projectIds: v.array(v.string()),
    eventTracker: v.string(),
    identifierTypes: v.array(
      v.strictObject({ id: v.string(), description: v.pipe(v.string(), v.maxCodePoints(10000)) }),
    ),
    assignmentQueries: v.array(
      v.strictObject({
        id: v.string(),
        name: v.string(),
        description: v.pipe(v.string(), v.maxCodePoints(10000)),
        identifierTypes: v.array(v.string()),
        identifierType: v.pipe(v.string(), v.metadata({ deprecated: true })),
        sql: v.string(),
        includesNameColumns: v.boolean(),
        dimensionColumns: v.array(v.string()),
        projects: v.array(v.string()),
        columnMapping: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                experimentIdColumn: v.string(),
                variationIdColumn: v.string(),
                timestampColumn: v.string(),
                userIdColumns: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Column for each identifier type, keyed by type'),
                ),
                experimentNameColumn: v.string(),
                variationNameColumn: v.string(),
              }),
            ),
            v.description(
              "The column `sql` returns for each role, where it isn't the canonical name (`experiment_id`, `variation_id`, `timestamp`, `experiment_name`, `variation_name`, or the identifier type's own name). Roles not listed use the canonical name.",
            ),
          ),
        ),
        error: v.optional(
          v.pipe(v.string(), v.description('Why the last validation of this query failed')),
        ),
      }),
    ),
    identifierJoinQueries: v.array(
      v.strictObject({ identifierTypes: v.array(v.string()), sql: v.string() }),
    ),
    mixpanelSettings: v.optional(
      v.strictObject({
        viewedExperimentEventName: v.string(),
        experimentIdProperty: v.string(),
        variationIdProperty: v.string(),
        extraUserIdProperty: v.string(),
      }),
    ),
    pipelineSettings: v.optional(
      v.strictObject({
        allowWriting: v.pipe(
          v.boolean(),
          v.description('Let GrowthBook write temporary tables to speed up analysis'),
        ),
        mode: v.picklist(['ephemeral', 'incremental']),
        writeDatabase: v.optional(v.string()),
        writeDataset: v.pipe(v.string(), v.description('Schema (or dataset) to write tables to')),
        unitsTableRetentionHours: v.pipe(v.number(), v.gtValue(0)),
        unitsTableDeletion: v.optional(v.boolean()),
        includedExperimentIds: v.optional(v.array(v.string())),
        excludedExperimentIds: v.optional(v.array(v.string())),
        incrementalOptInExperimentIds: v.optional(v.array(v.string())),
      }),
    ),
    maxConcurrentQueries: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
    queryCacheTTLMins: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  }),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const PostgresConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('postgres'),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    database: v.string(),
    user: v.string(),
    password: v.string(),
    defaultSchema: v.optional(v.string()),
    ssl: v.optional(v.boolean()),
    caCert: v.optional(v.string()),
    clientCert: v.optional(v.string()),
    clientKey: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PostgresConnection' }),
)

export type PostgresConnection = v.InferOutput<typeof PostgresConnectionSchema>

export const RedshiftConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('redshift'),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    database: v.string(),
    user: v.string(),
    password: v.string(),
    defaultSchema: v.optional(v.string()),
    ssl: v.optional(v.boolean()),
    caCert: v.optional(v.string()),
    clientCert: v.optional(v.string()),
    clientKey: v.optional(v.string()),
  }),
  v.metadata({ ref: 'RedshiftConnection' }),
)

export type RedshiftConnection = v.InferOutput<typeof RedshiftConnectionSchema>

export const VerticaConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('vertica'),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    database: v.string(),
    user: v.string(),
    password: v.string(),
    defaultSchema: v.optional(v.string()),
    ssl: v.optional(v.boolean()),
    caCert: v.optional(v.string()),
    clientCert: v.optional(v.string()),
    clientKey: v.optional(v.string()),
  }),
  v.metadata({ ref: 'VerticaConnection' }),
)

export type VerticaConnection = v.InferOutput<typeof VerticaConnectionSchema>

export const MysqlConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('mysql'),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    database: v.string(),
    user: v.string(),
    password: v.string(),
    ssl: v.optional(v.boolean()),
    caCert: v.optional(v.string()),
    clientCert: v.optional(v.string()),
    clientKey: v.optional(v.string()),
  }),
  v.metadata({ ref: 'MysqlConnection' }),
)

export type MysqlConnection = v.InferOutput<typeof MysqlConnectionSchema>

export const MssqlConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('mssql'),
    server: v.string(),
    port: v.pipe(v.number(), v.integer()),
    database: v.string(),
    user: v.string(),
    password: v.string(),
    defaultSchema: v.optional(v.string()),
    requestTimeout: v.optional(v.pipe(v.number(), v.integer())),
    options: v.optional(
      v.partial(v.strictObject({ encrypt: v.boolean(), trustServerCertificate: v.boolean() })),
    ),
  }),
  v.metadata({ ref: 'MssqlConnection' }),
)

export type MssqlConnection = v.InferOutput<typeof MssqlConnectionSchema>

export const SnowflakeConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('snowflake'),
    account: v.string(),
    accessUrl: v.optional(v.string()),
    username: v.string(),
    password: v.optional(v.pipe(v.string(), v.description('For `password` auth'))),
    database: v.string(),
    schema: v.string(),
    role: v.optional(v.string()),
    warehouse: v.optional(v.string()),
    authMethod: v.optional(v.picklist(['password', 'key-pair', 'workload-identity'])),
    privateKey: v.optional(v.string()),
    privateKeyPassword: v.optional(v.string()),
    workloadIdentityProvider: v.optional(v.picklist(['AWS', 'AZURE', 'GCP'])),
  }),
  v.metadata({ ref: 'SnowflakeConnection' }),
)

export type SnowflakeConnection = v.InferOutput<typeof SnowflakeConnectionSchema>

export const BigQueryConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('bigquery'),
    authType: v.optional(
      v.pipe(
        v.picklist(['auto', 'json']),
        v.description("`auto` uses the server's own credentials: self-hosted only"),
      ),
    ),
    projectId: v.optional(v.string()),
    clientEmail: v.optional(v.string()),
    privateKey: v.optional(v.string()),
    apiEndpoint: v.optional(v.string()),
    reservation: v.optional(v.string()),
    defaultProject: v.string(),
    defaultDataset: v.string(),
  }),
  v.metadata({ ref: 'BigQueryConnection' }),
)

export type BigQueryConnection = v.InferOutput<typeof BigQueryConnectionSchema>

export const AthenaConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('athena'),
    authType: v.optional(
      v.pipe(
        v.picklist(['auto', 'accessKey', 'assumeRole']),
        v.description("`auto` uses the server's own credentials: self-hosted only"),
      ),
    ),
    accessKeyId: v.optional(v.string()),
    secretAccessKey: v.optional(v.string()),
    assumeRoleARN: v.optional(v.string()),
    roleSessionName: v.optional(v.string()),
    durationSeconds: v.optional(v.pipe(v.number(), v.integer())),
    externalId: v.optional(v.string()),
    region: v.string(),
    database: v.optional(v.string()),
    bucketUri: v.string(),
    workGroup: v.optional(v.string()),
    catalog: v.optional(v.string()),
    resultReuseMaxAgeInMinutes: v.optional(v.string()),
  }),
  v.metadata({ ref: 'AthenaConnection' }),
)

export type AthenaConnection = v.InferOutput<typeof AthenaConnectionSchema>

export const PrestoConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('presto'),
    engine: v.picklist(['presto', 'trino']),
    authType: v.optional(v.picklist(['basicAuth', 'none', 'customAuth', 'kerberos'])),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    user: v.optional(v.pipe(v.string(), v.description('Presto only'))),
    trinoUser: v.optional(v.pipe(v.string(), v.description('Trino only'))),
    username: v.optional(v.pipe(v.string(), v.description('For basicAuth'))),
    password: v.optional(v.pipe(v.string(), v.description('For basicAuth'))),
    customAuth: v.optional(v.string()),
    kerberosServicePrincipal: v.optional(v.string()),
    kerberosClientPrincipal: v.optional(v.string()),
    kerberosUser: v.optional(v.string()),
    source: v.optional(v.string()),
    catalog: v.string(),
    schema: v.string(),
    requestTimeout: v.optional(v.pipe(v.number(), v.integer())),
    ssl: v.optional(v.boolean()),
    caCert: v.optional(v.string()),
    clientCert: v.optional(v.string()),
    clientKey: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PrestoConnection' }),
)

export type PrestoConnection = v.InferOutput<typeof PrestoConnectionSchema>

export const DatabricksConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('databricks'),
    authType: v.picklist(['pat', 'oauth-m2m']),
    token: v.optional(v.pipe(v.string(), v.description('For pat'))),
    oauthClientId: v.optional(v.pipe(v.string(), v.description('For oauth-m2m'))),
    oauthClientSecret: v.optional(v.pipe(v.string(), v.description('For oauth-m2m'))),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    path: v.string(),
    catalog: v.string(),
  }),
  v.metadata({ ref: 'DatabricksConnection' }),
)

export type DatabricksConnection = v.InferOutput<typeof DatabricksConnectionSchema>

export const ClickHouseConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('clickhouse'),
    url: v.string(),
    port: v.pipe(v.number(), v.integer()),
    username: v.optional(v.string()),
    password: v.string(),
    database: v.string(),
    maxExecutionTime: v.optional(v.pipe(v.number(), v.integer())),
    ssl: v.optional(v.boolean()),
    caCert: v.optional(v.string()),
    clientCert: v.optional(v.string()),
    clientKey: v.optional(v.string()),
    caCertPath: v.optional(v.string()),
    clientCertPath: v.optional(v.string()),
    clientKeyPath: v.optional(v.string()),
    clientCertChainPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `*Path` fields read PEM files on the GrowthBook server: self-hosted with a single organization only',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ClickHouseConnection' }),
)

export type ClickHouseConnection = v.InferOutput<typeof ClickHouseConnectionSchema>

export const MixpanelConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('mixpanel'),
    username: v.string(),
    secret: v.string(),
    projectId: v.string(),
    server: v.optional(v.picklist(['standard', 'eu'])),
  }),
  v.metadata({ ref: 'MixpanelConnection' }),
)

export type MixpanelConnection = v.InferOutput<typeof MixpanelConnectionSchema>

export const AdobeExperiencePlatformQueryServiceConnectionSchema = v.pipe(
  v.strictObject({
    type: v.literal('adobe_experience_platform_query_service'),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    database: v.string(),
    username: v.string(),
    technicalAccountId: v.string(),
    credential: v.string(),
  }),
  v.metadata({ ref: 'AdobeExperiencePlatformQueryServiceConnection' }),
)

export type AdobeExperiencePlatformQueryServiceConnection = v.InferOutput<
  typeof AdobeExperiencePlatformQueryServiceConnectionSchema
>

export const InformationSchemaSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    datasourceId: v.string(),
    status: v.picklist(['PENDING', 'COMPLETE']),
    error: v.optional(
      v.strictObject({
        errorType: v.picklist(['generic', 'not_supported', 'missing_params']),
        message: v.string(),
      }),
    ),
    databases: v.array(
      v.strictObject({
        databaseName: v.string(),
        path: v.optional(v.string()),
        dateCreated: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        dateUpdated: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        schemas: v.array(
          v.strictObject({
            schemaName: v.string(),
            path: v.optional(v.string()),
            dateCreated: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            dateUpdated: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            tables: v.array(
              v.strictObject({
                tableName: v.string(),
                path: v.optional(v.string()),
                id: v.string(),
                numOfColumns: v.number(),
                dateCreated: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                dateUpdated: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'InformationSchema' }),
)

export type InformationSchema = v.InferOutput<typeof InformationSchemaSchema>

export const VisualEditorCbExperimentStubSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    trackingKey: v.string(),
    name: v.string(),
    status: v.string(),
    project: v.string(),
    hashAttribute: v.string(),
    hashVersion: v.literal(2),
    type: v.literal('contextual-bandit'),
    variations: v.array(
      v.strictObject({
        variationId: v.string(),
        key: v.string(),
        name: v.string(),
        description: v.string(),
        status: v.optional(v.picklist(['active', 'pending', 'deactivated'])),
      }),
    ),
  }),
  v.metadata({ ref: 'VisualEditorCbExperimentStub' }),
)

export type VisualEditorCbExperimentStub = v.InferOutput<typeof VisualEditorCbExperimentStubSchema>

export const SavedGroupSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    type: v.picklist(['condition', 'list', 'remote']),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    owner: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
        ),
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    condition: v.optional(
      v.pipe(
        v.string(),
        v.description("When type = 'condition', this is the JSON-encoded condition for the group"),
      ),
    ),
    attributeKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "When type = 'list' or 'remote', this is the attribute key the group is based on",
        ),
      ),
    ),
    values: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description("When type = 'list', this is the list of values for the attribute key"),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    projects: v.optional(v.array(v.string())),
    archived: v.optional(v.boolean()),
    useEmptyListGroup: v.optional(v.boolean()),
    currentUploadVersion: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "When type = 'remote', the version of the upload the group uses. Absent when it uses none.",
        ),
      ),
    ),
    currentUpload: v.optional(
      v.pipe(
        v.union([
          v.strictObject({
            version: v.pipe(v.number(), v.integer()),
            dateCreated: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            numeric: v.pipe(
              v.boolean(),
              v.description(
                "Whether the group's attribute is a number. Loaders store number IDs in their shortest form, String(Number(id)).",
              ),
            ),
          }),
          v.null(),
        ]),
        v.description(
          "When type = 'remote', the upload whose IDs the group uses, or null if it has none. Loaders load this version.",
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SavedGroup' }),
)

export type SavedGroup = v.InferOutput<typeof SavedGroupSchema>

export const SavedGroupRevisionReviewSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    userId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    decision: v.picklist(['approve', 'request-changes', 'comment']),
    comment: v.optional(v.string()),
    stale: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
        ),
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'SavedGroupRevisionReview' }),
)

export type SavedGroupRevisionReview = v.InferOutput<typeof SavedGroupRevisionReviewSchema>

export const SavedGroupRevisionActivityLogEntrySchema = v.pipe(
  v.strictObject({
    id: v.string(),
    userId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    action: v.picklist([
      'created',
      'updated',
      'reviewed',
      'approved',
      'requested-changes',
      'commented',
      'review-requested',
      'review-retracted',
      'merged',
      'discarded',
      'reopened',
      'recalled',
      'scheduled-publish',
      'scheduled-publish-updated',
      'scheduled-publish-canceled',
      'merge-recovered',
    ]),
    description: v.optional(v.nullable(v.string())),
    proposedChangesSnapshot: v.optional(
      v.array(
        v.union([
          v.strictObject({
            op: v.literal('add'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('remove'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('replace'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('move'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('copy'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('test'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
        ]),
      ),
    ),
    targetSnapshot: v.optional(v.any()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'SavedGroupRevisionActivityLogEntry' }),
)

export type SavedGroupRevisionActivityLogEntry = v.InferOutput<
  typeof SavedGroupRevisionActivityLogEntrySchema
>

export const SavedGroupRevisionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    version: v.optional(v.pipe(v.number(), v.integer())),
    title: v.optional(v.string()),
    status: v.picklist([
      'draft',
      'pending-review',
      'approved',
      'changes-requested',
      'merged',
      'discarded',
    ]),
    authorId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    author: v.optional(
      v.pipe(EventUserSchema, v.description("Who created the revision, with an API key's name")),
    ),
    authorEmail: v.optional(v.string()),
    contributors: v.optional(v.array(v.string())),
    revertedFrom: v.optional(v.string()),
    reviews: v.array(SavedGroupRevisionReviewSchema),
    activityLog: v.array(SavedGroupRevisionActivityLogEntrySchema),
    autoPublishOnApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Publish automatically the moment this revision is approved.'),
      ),
    ),
    autoPublishEnabledBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
        ),
      ),
    ),
    autoPublishEnabledByUser: v.optional(
      v.pipe(
        EventUserSchema,
        v.description("Who armed the deferred publish, with an API key's name"),
      ),
    ),
    scheduledPublishAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
        ),
      ),
    ),
    scheduledPublishLockEdits: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Content edits to this revision are frozen until it fires.'),
      ),
    ),
    scheduledPublishLockOthers: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
        ),
      ),
    ),
    scheduledPublishBypassApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
        ),
      ),
    ),
    scheduledPublishAttempts: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many times the poller has tried to publish this revision.'),
      ),
    ),
    scheduledPublishLastError: v.optional(
      v.pipe(v.string(), v.description('Why the most recent deferred-publish attempt failed.')),
    ),
    scheduledPublishGaveUpAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
        ),
      ),
    ),
    resolution: v.optional(
      v.strictObject({
        action: v.picklist(['merged', 'discarded']),
        userId: v.pipe(
          v.string(),
          v.description(
            "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          ),
        ),
        user: v.optional(EventUserSchema),
        dateCreated: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    baseSavedGroup: SavedGroupSchema,
    proposedSavedGroup: SavedGroupSchema,
    proposedChanges: v.array(
      v.union([
        v.strictObject({
          op: v.literal('add'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
        v.strictObject({
          op: v.literal('remove'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('replace'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
        v.strictObject({
          op: v.literal('move'),
          from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('copy'),
          from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('test'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
      ]),
    ),
  }),
  v.metadata({ ref: 'SavedGroupRevision' }),
)

export type SavedGroupRevision = v.InferOutput<typeof SavedGroupRevisionSchema>

export const SavedGroupReferenceResourceSchema = v.pipe(
  v.strictObject({ id: v.string(), name: v.optional(v.string()), project: v.optional(v.string()) }),
  v.metadata({ ref: 'SavedGroupReferenceResource' }),
)

export type SavedGroupReferenceResource = v.InferOutput<typeof SavedGroupReferenceResourceSchema>

export const SavedGroupReferencesSchema = v.pipe(
  v.strictObject({
    features: v.array(SavedGroupReferenceResourceSchema),
    experiments: v.array(
      v.strictObject({
        id: v.string(),
        name: v.optional(v.string()),
        project: v.optional(v.string()),
        projects: v.optional(v.array(v.string())),
      }),
    ),
    contextualBandits: v.array(SavedGroupReferenceResourceSchema),
    interleavings: v.array(SavedGroupReferenceResourceSchema),
    savedGroups: v.array(
      v.strictObject({
        id: v.string(),
        groupName: v.optional(v.string()),
        projects: v.optional(v.array(v.string())),
      }),
    ),
  }),
  v.metadata({ ref: 'SavedGroupReferences' }),
)

export type SavedGroupReferences = v.InferOutput<typeof SavedGroupReferencesSchema>

export const SavedGroupUploadSchema = v.pipe(
  v.strictObject({
    savedGroupId: v.string(),
    version: v.pipe(v.number(), v.integer()),
    fileName: v.pipe(
      v.nullable(v.string()),
      v.description("The uploaded file's original name, if it was given"),
    ),
    size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
    sha256: v.pipe(
      v.nullable(v.string()),
      v.description(
        "Hex SHA-256 of the file, set once it's validated. Null if it isn't validated yet, or wasn't read in full.",
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description(
        'Who uploaded it: a user ID, or an API key ID (`key_…`) for a key acting as itself',
      ),
    ),
    status: v.pipe(
      v.union([
        v.strictObject({ type: v.literal('pending') }),
        v.strictObject({
          type: v.literal('valid'),
          idCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('IDs in the file, before removing duplicates'),
          ),
        }),
        v.strictObject({
          type: v.literal('invalid'),
          invalidLineCount: v.pipe(v.number(), v.integer(), v.minValue(0)),
          errors: v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(500))), v.maxLength(10)),
            v.description('The first problems found in the file'),
          ),
        }),
      ]),
      v.description(
        '`pending` until GrowthBook has checked the whole file. Loaders only see `valid` uploads.',
      ),
    ),
    loads: v.pipe(
      v.array(
        v.strictObject({
          storeId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description(
              "The data store's ID, such as `redis-us-east`, set in the loader's config. Loaders sharing a store (such as one Redis) use the same ID. Shown in the UI.",
            ),
          ),
          status: v.pipe(
            v.union([
              v.strictObject({ type: v.literal('loading') }),
              v.strictObject({
                type: v.literal('loaded'),
                rowCount: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(0)),
                  v.description('Unique IDs loaded'),
                ),
              }),
              v.pipe(
                v.strictObject({
                  type: v.literal('invalid'),
                  invalidLineCount: v.pipe(v.number(), v.integer(), v.minValue(0)),
                  errors: v.pipe(
                    v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(500))), v.maxLength(10)),
                    v.description('The first problems found in the file'),
                  ),
                }),
                v.description(
                  'The file has problems, so the store kept serving the previous upload',
                ),
              ),
              v.strictObject({
                type: v.literal('failed'),
                error: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(2000)),
                  v.description('A problem in the data store, not the file'),
                ),
              }),
            ]),
            v.description(
              'Loaders validate the file while loading it, so each store reports its own result.',
            ),
          ),
          dateUpdated: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      v.description("Each data store's latest report on loading this upload"),
    ),
  }),
  v.metadata({ ref: 'SavedGroupUpload' }),
)

export type SavedGroupUpload = v.InferOutput<typeof SavedGroupUploadSchema>

export const ConstantSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    key: v.pipe(
      v.string(),
      v.description('Stable reference handle; used as `@const:key` in values'),
    ),
    name: v.string(),
    type: v.picklist(['string', 'json']),
    owner: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
        ),
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The default value (raw string for `string` constants, JSON-encoded for `json` constants)',
        ),
      ),
    ),
    environmentValues: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Per-environment value overrides (environment id → value). Falls back to `value` when an environment is absent.',
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    project: v.optional(
      v.pipe(
        v.string(),
        v.description('The project this constant belongs to (empty = all projects)'),
      ),
    ),
    archived: v.optional(v.boolean()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Constant' }),
)

export type Constant = v.InferOutput<typeof ConstantSchema>

export const ConstantRevisionReviewSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    userId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    decision: v.picklist(['approve', 'request-changes', 'comment']),
    comment: v.optional(v.string()),
    stale: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
        ),
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'ConstantRevisionReview' }),
)

export type ConstantRevisionReview = v.InferOutput<typeof ConstantRevisionReviewSchema>

export const ConstantRevisionActivityLogEntrySchema = v.pipe(
  v.strictObject({
    id: v.string(),
    userId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    action: v.picklist([
      'created',
      'updated',
      'reviewed',
      'approved',
      'requested-changes',
      'commented',
      'review-requested',
      'review-retracted',
      'merged',
      'discarded',
      'reopened',
      'recalled',
      'scheduled-publish',
      'scheduled-publish-updated',
      'scheduled-publish-canceled',
      'merge-recovered',
    ]),
    description: v.optional(v.nullable(v.string())),
    proposedChangesSnapshot: v.optional(
      v.array(
        v.union([
          v.strictObject({
            op: v.literal('add'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('remove'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('replace'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('move'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('copy'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('test'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
        ]),
      ),
    ),
    targetSnapshot: v.optional(v.any()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'ConstantRevisionActivityLogEntry' }),
)

export type ConstantRevisionActivityLogEntry = v.InferOutput<
  typeof ConstantRevisionActivityLogEntrySchema
>

export const ConstantRevisionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    version: v.optional(v.pipe(v.number(), v.integer())),
    title: v.optional(v.string()),
    status: v.picklist([
      'draft',
      'pending-review',
      'approved',
      'changes-requested',
      'merged',
      'discarded',
    ]),
    authorId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    author: v.optional(
      v.pipe(EventUserSchema, v.description("Who created the revision, with an API key's name")),
    ),
    authorEmail: v.optional(v.string()),
    contributors: v.optional(v.array(v.string())),
    revertedFrom: v.optional(v.string()),
    reviews: v.array(ConstantRevisionReviewSchema),
    activityLog: v.array(ConstantRevisionActivityLogEntrySchema),
    autoPublishOnApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Publish automatically the moment this revision is approved.'),
      ),
    ),
    autoPublishEnabledBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
        ),
      ),
    ),
    autoPublishEnabledByUser: v.optional(
      v.pipe(
        EventUserSchema,
        v.description("Who armed the deferred publish, with an API key's name"),
      ),
    ),
    scheduledPublishAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
        ),
      ),
    ),
    scheduledPublishLockEdits: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Content edits to this revision are frozen until it fires.'),
      ),
    ),
    scheduledPublishLockOthers: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
        ),
      ),
    ),
    scheduledPublishBypassApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
        ),
      ),
    ),
    scheduledPublishAttempts: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many times the poller has tried to publish this revision.'),
      ),
    ),
    scheduledPublishLastError: v.optional(
      v.pipe(v.string(), v.description('Why the most recent deferred-publish attempt failed.')),
    ),
    scheduledPublishGaveUpAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
        ),
      ),
    ),
    resolution: v.optional(
      v.strictObject({
        action: v.picklist(['merged', 'discarded']),
        userId: v.pipe(
          v.string(),
          v.description(
            "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          ),
        ),
        user: v.optional(EventUserSchema),
        dateCreated: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    baseConstant: ConstantSchema,
    proposedConstant: ConstantSchema,
    proposedChanges: v.array(
      v.union([
        v.strictObject({
          op: v.literal('add'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
        v.strictObject({
          op: v.literal('remove'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('replace'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
        v.strictObject({
          op: v.literal('move'),
          from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('copy'),
          from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('test'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
      ]),
    ),
  }),
  v.metadata({ ref: 'ConstantRevision' }),
)

export type ConstantRevision = v.InferOutput<typeof ConstantRevisionSchema>

export const ConstantReferencesSchema = v.pipe(
  v.strictObject({
    features: v.array(
      v.strictObject({
        id: v.string(),
        name: v.optional(v.string()),
        project: v.optional(v.string()),
      }),
    ),
    constants: v.array(
      v.strictObject({
        id: v.string(),
        key: v.string(),
        name: v.string(),
        project: v.optional(v.string()),
      }),
    ),
  }),
  v.metadata({ ref: 'ConstantReferences' }),
)

export type ConstantReferences = v.InferOutput<typeof ConstantReferencesSchema>

export const ConfigSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    key: v.pipe(
      v.string(),
      v.description('Stable reference handle; used as `@config:key` in values'),
    ),
    name: v.string(),
    owner: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
        ),
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    parent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The `key` of the config this one inherits from (lineage parent — the primary spine). Synthesized into `$extends` at resolution time and never stored in `value`.',
        ),
      ),
    ),
    extends: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Additional composition bases (config `key`s) layered on top of `parent`, in precedence order (later overrides earlier; all override `parent`; this config's own keys win last). Like `parent`, set via this field — never via a `@config:` entry in `value`.",
        ),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "This config's own base value as a JSON object (its declared fields only — inherited fields are layered in at resolution time, not stored here). Per-environment/project variants are expressed via `scopedOverrides`, not here.",
        ),
      ),
    ),
    scopedOverrides: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            config: v.pipe(
              v.string(),
              v.description(
                'The `key` of the flavor config (a child config) whose value patches this config when the scope matches.',
              ),
            ),
            environments: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'Environment ids this entry applies to. Empty/omitted = any environment.',
                ),
              ),
            ),
            projects: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('Project ids this entry applies to. Empty/omitted = any project.'),
              ),
            ),
          }),
        ),
        v.description(
          "Ordered, first-match-wins environment/project-scoped variant selection. Each entry points at a flavor config (a child config, by `key`) whose value is deep-merged onto this config's resolved value when the (environment, project) scope matches — resolved at build time, per layer. This is how you create an environment-scoped override (as opposed to a plain child config): make a child config for the override value, then add it here with its scope. Send the complete list to replace it; an empty array clears all overrides. Entries must reference existing configs, may not reference this config itself, and may not be unreachable (fully subsumed by an earlier entry).",
        ),
      ),
    ),
    scopedConfig: v.optional(
      v.pipe(
        v.strictObject({
          parent: v.pipe(
            v.string(),
            v.description('The base config this one is a scoped override of.'),
          ),
          environments: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'Environments this override applies to (empty/absent = every environment).',
              ),
            ),
          ),
          projects: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Projects this override applies to (empty/absent = every project).'),
            ),
          ),
        }),
        v.description(
          'Present ONLY when this config is an environment/project-scoped override (a "flavor") of another config. Its value is a patch that applies solely within the listed environments/projects, layered onto `parent` at resolution — it is NOT a standalone config. A plain config (including an ordinary child that just inherits from a `parent`) omits this field entirely. Read-only: create/change the relationship via the parent config\'s `scopedOverrides`, never by setting this directly.',
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    project: v.optional(
      v.pipe(
        v.string(),
        v.description('The project this config belongs to (empty = all projects)'),
      ),
    ),
    archived: v.optional(v.boolean()),
    schema: v.optional(
      v.pipe(
        v.strictObject({
          type: v.literal('json-schema'),
          value: v.pipe(
            v.record(v.string(), v.any()),
            v.description('A JSON Schema document (an object).'),
          ),
        }),
        v.description(
          "This config's own field definitions as a JSON Schema document (its contribution to the family's effective schema). Inherited fields are owned by ancestors and are not repeated here.",
        ),
      ),
    ),
    extensible: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether this config family permits extra keys beyond the declared fields (child configs, feature rules, ad-hoc overrides). Only the root config's flag applies. Absent = inherit the org default.",
        ),
      ),
    ),
    invariants: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(128)),
              v.description('Unique name for the rule.'),
            ),
            rule: v.pipe(
              v.record(v.string(), v.any()),
              v.description(
                "A mongo condition (mongrule) boolean expression over the config's fields.",
              ),
            ),
            message: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(10000)),
              v.description('Human-readable error shown when the rule is violated.'),
            ),
          }),
        ),
        v.description(
          "Cross-field validation rules (relational checks JSON Schema can't express, e.g. implications or comparing two fields), evaluated against the resolved value at publish.",
        ),
      ),
    ),
    locked: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether this Config is locked to a published revision. Drafts can still be created and edited while locked, but no change can be published until a user with Bypass draft approvals access unlocks it.',
        ),
      ),
    ),
    experimentGuard: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the experiment guard is enabled. When enabled, publishing a value used by a running experiment returns a warning that must be acknowledged with `ignoreWarnings: true`. Disabling the guard requires Bypass draft approvals access.',
        ),
      ),
    ),
    lockedRevision: v.optional(
      v.pipe(
        v.strictObject({ id: v.string(), version: v.number() }),
        v.description(
          'The pinned published revision (present only when `locked`). Fetch it via `GET /configs-revisions/:key/:version` for a value guaranteed not to disappear or mutate — use it to pin reproducible builds.',
        ),
      ),
    ),
    lockedBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Who locked the config: a member's user ID, or an API key's ID when it acted as itself",
        ),
      ),
    ),
    dateLocked: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the config was locked (when `locked`).'),
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const ConfigSchemaSourceSchema = v.pipe(
  v.union([
    v.strictObject({
      type: v.literal('json-schema'),
      value: v.pipe(
        v.record(v.string(), v.any()),
        v.description('A JSON Schema document (an object).'),
      ),
    }),
    v.strictObject({
      type: v.literal('typescript'),
      value: v.pipe(v.string(), v.description('TypeScript source — an interface or object type.')),
    }),
    v.strictObject({
      type: v.literal('protobuf'),
      value: v.pipe(
        v.string(),
        v.description('Protobuf (proto3) source — a `message` definition.'),
      ),
    }),
    v.strictObject({
      type: v.literal('python'),
      value: v.pipe(v.string(), v.description('Python source — a Pydantic `BaseModel` class.')),
    }),
    v.strictObject({
      type: v.literal('go'),
      value: v.pipe(v.string(), v.description('Go source — a `struct` definition.')),
    }),
    v.strictObject({
      type: v.literal('rust'),
      value: v.pipe(v.string(), v.description('Rust source — a serde `struct` definition.')),
    }),
  ]),
  v.metadata({ ref: 'ConfigSchemaSource' }),
)

export type ConfigSchemaSource = v.InferOutput<typeof ConfigSchemaSourceSchema>

export const ConfigSchemaWarningSchema = v.pipe(
  v.strictObject({
    code: v.picklist([
      'dropped-declaration',
      'non-object-root',
      'unresolved-type',
      'unsupported-member',
      'redundant-declaration',
      'undeclared-rule-field',
      'inferred-field',
    ]),
    message: v.string(),
    path: v.optional(v.string()),
  }),
  v.metadata({ ref: 'ConfigSchemaWarning' }),
)

export type ConfigSchemaWarning = v.InferOutput<typeof ConfigSchemaWarningSchema>

export const ConfigRevisionReviewSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    userId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    decision: v.picklist(['approve', 'request-changes', 'comment']),
    comment: v.optional(v.string()),
    stale: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
        ),
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'ConfigRevisionReview' }),
)

export type ConfigRevisionReview = v.InferOutput<typeof ConfigRevisionReviewSchema>

export const ConfigRevisionActivityLogEntrySchema = v.pipe(
  v.strictObject({
    id: v.string(),
    userId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    action: v.picklist([
      'created',
      'updated',
      'reviewed',
      'approved',
      'requested-changes',
      'commented',
      'review-requested',
      'review-retracted',
      'merged',
      'discarded',
      'reopened',
      'recalled',
      'scheduled-publish',
      'scheduled-publish-updated',
      'scheduled-publish-canceled',
      'merge-recovered',
    ]),
    description: v.optional(v.nullable(v.string())),
    proposedChangesSnapshot: v.optional(
      v.array(
        v.union([
          v.strictObject({
            op: v.literal('add'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('remove'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('replace'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
          v.strictObject({
            op: v.literal('move'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('copy'),
            from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          }),
          v.strictObject({
            op: v.literal('test'),
            path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
            value: v.any(),
          }),
        ]),
      ),
    ),
    targetSnapshot: v.optional(v.any()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.optional(EventUserSchema),
  }),
  v.metadata({ ref: 'ConfigRevisionActivityLogEntry' }),
)

export type ConfigRevisionActivityLogEntry = v.InferOutput<
  typeof ConfigRevisionActivityLogEntrySchema
>

export const ConfigRevisionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    version: v.optional(v.pipe(v.number(), v.integer())),
    title: v.optional(v.string()),
    status: v.picklist([
      'draft',
      'pending-review',
      'approved',
      'changes-requested',
      'merged',
      'discarded',
    ]),
    authorId: v.pipe(
      v.string(),
      v.description("Who acted: a member's user ID, or an API key's ID when it acted as itself"),
    ),
    author: v.optional(
      v.pipe(EventUserSchema, v.description("Who created the revision, with an API key's name")),
    ),
    authorEmail: v.optional(v.string()),
    contributors: v.optional(v.array(v.string())),
    revertedFrom: v.optional(v.string()),
    reviews: v.array(ConfigRevisionReviewSchema),
    activityLog: v.array(ConfigRevisionActivityLogEntrySchema),
    autoPublishOnApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Publish automatically the moment this revision is approved.'),
      ),
    ),
    autoPublishEnabledBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
        ),
      ),
    ),
    autoPublishEnabledByUser: v.optional(
      v.pipe(
        EventUserSchema,
        v.description("Who armed the deferred publish, with an API key's name"),
      ),
    ),
    scheduledPublishAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
        ),
      ),
    ),
    scheduledPublishLockEdits: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Content edits to this revision are frozen until it fires.'),
      ),
    ),
    scheduledPublishLockOthers: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
        ),
      ),
    ),
    scheduledPublishBypassApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
        ),
      ),
    ),
    scheduledPublishAttempts: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('How many times the poller has tried to publish this revision.'),
      ),
    ),
    scheduledPublishLastError: v.optional(
      v.pipe(v.string(), v.description('Why the most recent deferred-publish attempt failed.')),
    ),
    scheduledPublishGaveUpAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
        ),
      ),
    ),
    resolution: v.optional(
      v.strictObject({
        action: v.picklist(['merged', 'discarded']),
        userId: v.pipe(
          v.string(),
          v.description(
            "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          ),
        ),
        user: v.optional(EventUserSchema),
        dateCreated: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    baseConfig: ConfigSchema,
    proposedConfig: ConfigSchema,
    proposedChanges: v.array(
      v.union([
        v.strictObject({
          op: v.literal('add'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
        v.strictObject({
          op: v.literal('remove'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('replace'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
        v.strictObject({
          op: v.literal('move'),
          from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('copy'),
          from: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
        }),
        v.strictObject({
          op: v.literal('test'),
          path: v.pipe(v.string(), v.regex(/^\/[^\/]+$/)),
          value: v.any(),
        }),
      ]),
    ),
  }),
  v.metadata({ ref: 'ConfigRevision' }),
)

export type ConfigRevision = v.InferOutput<typeof ConfigRevisionSchema>

export const ConfigReferencesSchema = v.pipe(
  v.strictObject({
    features: v.array(
      v.strictObject({
        id: v.string(),
        name: v.optional(v.string()),
        project: v.optional(v.string()),
      }),
    ),
    constants: v.array(
      v.strictObject({
        id: v.string(),
        key: v.string(),
        name: v.string(),
        project: v.optional(v.string()),
        isConfig: v.optional(v.boolean()),
      }),
    ),
  }),
  v.metadata({ ref: 'ConfigReferences' }),
)

export type ConfigReferences = v.InferOutput<typeof ConfigReferencesSchema>

export const ConfigKeyUsageSchema = v.pipe(
  v.strictObject({
    familyKeys: v.array(v.string()),
    implementations: v.array(
      v.strictObject({
        featureId: v.string(),
        project: v.optional(v.string()),
        location: v.picklist(['defaultValue', 'rule']),
        ruleType: v.optional(v.string()),
        ruleId: v.optional(v.string()),
        experimentId: v.optional(v.string()),
        experimentName: v.optional(v.string()),
        experimentStatus: v.optional(v.string()),
        variationId: v.optional(v.string()),
        configKey: v.string(),
        relation: v.optional(v.picklist(['self', 'ancestor', 'descendant', 'other'])),
        keys: v.array(v.string()),
        state: v.picklist(['live', 'draft']),
        revisionVersion: v.optional(v.number()),
      }),
    ),
  }),
  v.metadata({ ref: 'ConfigKeyUsage' }),
)

export type ConfigKeyUsage = v.InferOutput<typeof ConfigKeyUsageSchema>

export const ConfigLineageSchema = v.pipe(
  v.strictObject({
    root: v.pipe(v.string(), v.description('The key of the family root (the topmost ancestor).')),
    target: v.pipe(v.string(), v.description("The requested config's key.")),
    ancestors: v.pipe(
      v.array(v.string()),
      v.description("The target's ancestor keys, root-first, ending at its immediate parent."),
    ),
    descendants: v.pipe(
      v.array(v.string()),
      v.description('Keys of every config that descends from the target.'),
    ),
    nodes: v.pipe(
      v.array(
        v.strictObject({
          key: v.string(),
          name: v.string(),
          parent: v.pipe(
            v.nullable(v.string()),
            v.description("The lineage parent's key (tree spine), or null for the family root."),
          ),
          extends: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'Additional composition bases (mixin config keys) layered on top of `parent`. The tree shape follows `parent`/`depth`; these express composition beyond the parent/child spine.',
              ),
            ),
          ),
          project: v.optional(v.string()),
          archived: v.boolean(),
          depth: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Distance from the family root along the `parent` spine (root is 0).'),
          ),
          isTarget: v.pipe(v.boolean(), v.description('True for the requested config.')),
          incompatibleFields: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'Own value keys whose value no longer conforms to the effective (inherited) field type and must be fixed. Empty when all conform.',
              ),
            ),
          ),
          orphanedFields: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                "Own value keys the schema doesn't declare, for example because an ancestor removed the field. They're still served, but nothing checks them, and validation rules see them as null. When the base Config doesn't allow extra fields, publishing this Config fails until they're removed or added to a schema.",
              ),
            ),
          ),
        }),
      ),
      v.description('Every config in the family (root plus all descendants), breadth-first.'),
    ),
  }),
  v.metadata({ ref: 'ConfigLineage' }),
)

export type ConfigLineage = v.InferOutput<typeof ConfigLineageSchema>

export const ConfigSchemaVerifySchema = v.pipe(
  v.strictObject({
    inSync: v.pipe(
      v.boolean(),
      v.description(
        "True when the supplied schema is canonically identical to the config's stored schema.",
      ),
    ),
    fingerprint: v.pipe(
      v.string(),
      v.description("Canonical fingerprint of the config's stored schema."),
    ),
    incomingFingerprint: v.pipe(
      v.string(),
      v.description('Canonical fingerprint of the supplied schema.'),
    ),
    drift: v.optional(
      v.pipe(
        v.strictObject({
          contract: v.pipe(
            v.array(
              v.strictObject({
                key: v.string(),
                change: v.picklist(['added', 'removed', 'changed']),
              }),
            ),
            v.description(
              'Changes that alter what validates (type/enum/required/nullable/bounds/structure, or an added/removed field).',
            ),
          ),
          docs: v.pipe(
            v.array(
              v.strictObject({
                key: v.string(),
                change: v.picklist(['added', 'removed', 'changed']),
              }),
            ),
            v.description('Description-only changes (no effect on validation).'),
          ),
        }),
        v.description('Present only when `inSync` is false.'),
      ),
    ),
    ancestorOwnedFields: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            key: v.string(),
            ownedBy: v.pipe(
              v.string(),
              v.description('Key of the ancestor config that owns the field.'),
            ),
            identical: v.pipe(
              v.boolean(),
              v.description(
                "True when the supplied definition matches the ancestor's contract — a save would strip it harmlessly (with a warning). False means a save would be rejected.",
              ),
            ),
          }),
        ),
        v.description(
          'Supplied fields an ancestor config already owns ("base wins"). Subtract these from `drift.contract` adds when round-tripping a full effective schema.',
        ),
      ),
    ),
    warnings: v.optional(v.array(ConfigSchemaWarningSchema)),
  }),
  v.metadata({ ref: 'ConfigSchemaVerify' }),
)

export type ConfigSchemaVerify = v.InferOutput<typeof ConfigSchemaVerifySchema>

export const ConfigSchemaExportSchema = v.pipe(
  v.strictObject({
    schema: v.pipe(
      ConfigSchemaSourceSchema,
      v.description(
        'The config\'s schema in the requested format: a JSON Schema document (`{ type: "json-schema", value }`) or rendered TypeScript source (`{ type: "typescript", value }`).',
      ),
    ),
    effective: v.pipe(
      v.boolean(),
      v.description(
        "True when the schema includes inherited fields accumulated across the lineage; false when it is only this config's own fields.",
      ),
    ),
    additionalProperties: v.pipe(
      v.boolean(),
      v.description('Whether the config family permits extra keys.'),
    ),
  }),
  v.metadata({ ref: 'ConfigSchemaExport' }),
)

export type ConfigSchemaExport = v.InferOutput<typeof ConfigSchemaExportSchema>

export const FeatureRevisionRefSchema = v.pipe(
  v.strictObject({
    entityType: v.literal('feature'),
    id: v.pipe(v.string(), v.description('Feature Flag id.')),
    version: v.pipe(v.pipe(v.number(), v.integer()), v.description('Revision version to publish.')),
  }),
  v.metadata({ ref: 'FeatureRevisionRef' }),
)

export type FeatureRevisionRef = v.InferOutput<typeof FeatureRevisionRefSchema>

export const SavedGroupRevisionRefSchema = v.pipe(
  v.strictObject({
    entityType: v.literal('saved-group'),
    id: v.pipe(v.string(), v.description('Saved Group id.')),
    version: v.pipe(v.pipe(v.number(), v.integer()), v.description('Revision version to publish.')),
  }),
  v.metadata({ ref: 'SavedGroupRevisionRef' }),
)

export type SavedGroupRevisionRef = v.InferOutput<typeof SavedGroupRevisionRefSchema>

export const ConfigRevisionRefSchema = v.pipe(
  v.strictObject({
    entityType: v.literal('config'),
    key: v.pipe(v.string(), v.description('Config key.')),
    version: v.pipe(v.pipe(v.number(), v.integer()), v.description('Revision version to publish.')),
  }),
  v.metadata({ ref: 'ConfigRevisionRef' }),
)

export type ConfigRevisionRef = v.InferOutput<typeof ConfigRevisionRefSchema>

export const ConstantRevisionRefSchema = v.pipe(
  v.strictObject({
    entityType: v.literal('constant'),
    key: v.pipe(v.string(), v.description('Constant key.')),
    version: v.pipe(v.pipe(v.number(), v.integer()), v.description('Revision version to publish.')),
  }),
  v.metadata({ ref: 'ConstantRevisionRef' }),
)

export type ConstantRevisionRef = v.InferOutput<typeof ConstantRevisionRefSchema>

export const SdkConnectionRevisionRefSchema = v.pipe(
  v.strictObject({
    entityType: v.literal('sdk-connection'),
    id: v.pipe(v.string(), v.description('SDK Connection id.')),
    version: v.pipe(v.pipe(v.number(), v.integer()), v.description('Revision version to publish.')),
  }),
  v.metadata({ ref: 'SdkConnectionRevisionRef' }),
)

export type SdkConnectionRevisionRef = v.InferOutput<typeof SdkConnectionRevisionRefSchema>

export const RevisionIdRefSchema = v.pipe(
  v.strictObject({
    entityType: v.picklist(['feature', 'saved-group', 'config', 'constant', 'sdk-connection']),
    revisionId: v.pipe(
      v.string(),
      v.description(
        'A revision id from this API or the revision webhooks (`rev_…` / `frev_…`). Alternative to identifier + version.',
      ),
    ),
  }),
  v.metadata({ ref: 'RevisionIdRef' }),
)

export type RevisionIdRef = v.InferOutput<typeof RevisionIdRefSchema>

export const CustomHookSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    hook: v.pipe(
      v.picklist([
        'validateFeature',
        'validateFeatureRevision',
        'validateConfig',
        'validateConfigRevision',
        'validateExperiment',
        'validateSdkConnection',
        'validateSdkConnectionRevision',
      ]),
      v.description('Which save/publish event runs the hook (and which entity type it validates)'),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        'JavaScript function body executed in the sandbox. Throw an Error to block the save; call `addWarning(msg)` for a soft warning.',
      ),
    ),
    enabled: v.boolean(),
    projects: v.pipe(
      v.array(v.string()),
      v.description(
        'Project ids the hook applies to (empty = all projects). Always empty for entity-scoped hooks.',
      ),
    ),
    entityType: v.optional(
      v.pipe(
        v.picklist(['feature', 'config', 'experiment', 'sdkConnection']),
        v.description('Set (with entityId) to scope the hook to a single resource.'),
      ),
    ),
    entityId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The scoped resource: a feature id, an experiment id, an SDK Connection id, or a config key. A config-scoped hook always runs for that config and every config that inherits from it (via parent/extends, transitively).',
        ),
      ),
    ),
    incrementalChangesOnly: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, errors/warnings that already existed before the change being validated are suppressed',
        ),
      ),
    ),
    lastSuccess: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastFailure: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'CustomHook' }),
)

export type CustomHook = v.InferOutput<typeof CustomHookSchema>

export const OrganizationSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The Growthbook unique identifier for the organization'),
      ),
      externalId: v.pipe(
        v.string(),
        v.description(
          'An optional identifier that you use within your company for the organization',
        ),
      ),
      dateCreated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the organization was created'),
      ),
      name: v.pipe(v.string(), v.description('The name of the organization')),
      ownerEmail: v.pipe(v.string(), v.description('The email address of the organization owner')),
    }),
  ),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const FactTableColumnSchema = v.pipe(
  v.strictObject({
    column: v.pipe(v.string(), v.description('The actual column name in the database/SQL query')),
    datatype: v.pipe(
      v.picklist(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', '']),
      v.description(
        "The column's data type (can be an override of the warehouse-reported datatype, for JSON string columns for example).",
      ),
    ),
    dataTypeFromWarehouse: v.optional(
      v.pipe(
        v.picklist(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', '']),
        v.description('The warehouse-reported datatype.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    numberFormat: v.optional(
      v.picklist([
        '',
        'currency',
        'time:seconds',
        'time:milliseconds',
        'memory:bytes',
        'memory:kilobytes',
      ]),
    ),
    jsonFields: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.strictObject({
              datatype: v.picklist([
                'number',
                'string',
                'date',
                'boolean',
                'json',
                'binary',
                'other',
                '',
              ]),
            }),
          ),
        ),
        v.description('For JSON columns, defines the structure of nested fields'),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Display name for the column (can be different from the actual column name)'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('What the column contains.'),
      ),
    ),
    alwaysInlineFilter: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether this column should always be included as an inline filter in queries'),
    ),
    conditionalInlineFilters: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
        ),
      ),
    ),
    deleted: v.optional(v.boolean(), false),
    isAutoSliceColumn: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
      ),
    ),
    autoSlices: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Specific slices to automatically analyze for this column.'),
      ),
    ),
    lockedAutoSlices: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
        ),
      ),
    ),
    isVirtual: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
      ),
    ),
    sql: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
        ),
      ),
    ),
    topValues: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The most common values for this column, sampled from the warehouse to populate filter pickers and auto slices. Read-only.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    topValuesDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When topValues was last refreshed for this column.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    dateCreated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    dateUpdated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'FactTableColumn' }),
)

export type FactTableColumn = v.InferOutput<typeof FactTableColumnSchema>

export const FactTableSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    projects: v.array(v.string()),
    tags: v.array(v.string()),
    datasource: v.string(),
    userIdTypes: v.array(v.string()),
    userIdColumns: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Maps an identifier type to the column holding it, for SQL that does not alias its columns to the identifier type names, e.g. `{"user_id": "userId"}`. May also be a single-level field path into a JSON column (`properties.userId`). Unmapped types use the identifier type name as the column name.',
        ),
      ),
    ),
    aggregatedFactTableSettings: v.optional(
      v.pipe(
        v.strictObject({
          idTypes: v.array(v.string()),
          updateTime: v.strictObject({ time: v.string(), timezone: v.string() }),
          lookbackWindow: v.pipe(v.number(), v.integer(), v.gtValue(0)),
          restateChunkDays: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(7)),
          ),
        }),
        v.description(
          'Settings for maintaining shared daily aggregated tables (a subset of userIdTypes plus the daily update time and restate lookback window) used to speed up CUPED. Requires the data pipeline (pipeline-mode) feature.',
        ),
      ),
    ),
    sql: v.string(),
    timestampColumn: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The column holding the event timestamp. Must be a date column on this fact table. Defaults to "timestamp" when unset.',
        ),
      ),
    ),
    eventName: v.optional(
      v.pipe(v.string(), v.description('The event name used in SQL template variables')),
    ),
    columns: v.optional(
      v.pipe(
        v.array(FactTableColumnSchema),
        v.description('Array of column definitions for this fact table'),
      ),
    ),
    columnsError: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Error message if there was an issue parsing the SQL schema'),
        v.metadata({ readOnly: true }),
      ),
    ),
    columnRefreshPending: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "True while the fact table's column schema is being detected in the background. While true, `columns` may be empty or incomplete and metrics referencing not-yet-detected columns cannot be created.",
        ),
      ),
    ),
    archived: v.optional(v.boolean()),
    autoSliceUpdatesEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether Auto Slice values for this fact table's columns are refreshed automatically in the background.",
        ),
      ),
    ),
    managedBy: v.pipe(
      v.picklist(['', 'api', 'admin', 'dbt']),
      v.description(
        'Where this fact table must be managed from. If not set (empty string), it can be managed from anywhere.',
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'FactTable' }),
)

export type FactTable = v.InferOutput<typeof FactTableSchema>

export const FactTableColumnInputSchema = v.pipe(
  v.strictObject({
    column: v.pipe(v.string(), v.description('The actual column name in the database/SQL query')),
    datatype: v.optional(
      v.pipe(
        v.picklist(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', '']),
        v.description(
          'The column\'s data type. Omit (or send "") to have it auto-detected from the SQL.',
        ),
      ),
    ),
    numberFormat: v.optional(
      v.picklist([
        '',
        'currency',
        'time:seconds',
        'time:milliseconds',
        'memory:bytes',
        'memory:kilobytes',
      ]),
    ),
    jsonFields: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.strictObject({
              datatype: v.picklist([
                'number',
                'string',
                'date',
                'boolean',
                'json',
                'binary',
                'other',
                '',
              ]),
            }),
          ),
        ),
        v.description('For JSON columns, defines the structure of nested fields'),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Display name for the column (can be different from the actual column name)'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10000)),
        v.description('What the column contains.'),
      ),
    ),
    alwaysInlineFilter: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether this column should always be included as an inline filter in queries'),
    ),
    conditionalInlineFilters: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
        ),
      ),
    ),
    deleted: v.optional(v.boolean(), false),
    isAutoSliceColumn: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
      ),
    ),
    autoSlices: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Specific slices to automatically analyze for this column.'),
      ),
    ),
    lockedAutoSlices: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
        ),
      ),
    ),
    isVirtual: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
      ),
    ),
    sql: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FactTableColumnInput' }),
)

export type FactTableColumnInput = v.InferOutput<typeof FactTableColumnInputSchema>

export const FactTableFilterSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    value: v.string(),
    managedBy: v.pipe(
      v.picklist(['', 'api']),
      v.description(
        'Where this fact table filter must be managed from. If not set (empty string), it can be managed from anywhere.',
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'FactTableFilter' }),
)

export type FactTableFilter = v.InferOutput<typeof FactTableFilterSchema>

export const AggregatedFactTableSchema = v.pipe(
  v.strictObject({
    idType: v.pipe(v.string(), v.description('The id type this aggregated table is keyed by')),
    status: v.pipe(
      v.picklist(['running', 'error', 'pending', 'active']),
      v.description(
        'Materialization status: `pending` (not yet built), `running` (a refresh is in progress), `active` (materialized and queryable), or `error` (the last run failed).',
      ),
    ),
    tableFullName: v.pipe(
      v.nullable(v.string()),
      v.description('Fully-qualified warehouse table name, or null if it has not been created yet'),
    ),
    firstEventDate: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Earliest event date covered by the materialized data'),
    ),
    lastEventDate: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('Latest event date covered by the materialized data'),
    ),
    lastMaxTimestamp: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'Event-time high-water mark; the next incremental refresh appends events after this timestamp',
      ),
    ),
    lastError: v.pipe(
      v.nullable(v.string()),
      v.description('Error message from the last failed run, if any'),
    ),
    dateUpdated: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the aggregation metadata was last updated'),
    ),
    pendingRestate: v.pipe(
      v.boolean(),
      v.description(
        'Whether the next run will be forced to drop and rebuild the table instead of appending incrementally',
      ),
    ),
    pendingRestateReason: v.pipe(
      v.union([v.picklist(['incomplete-write', 'schema-drift']), v.null()]),
      v.description('Why a restate is pending, if `pendingRestate` is true'),
    ),
  }),
  v.metadata({ ref: 'AggregatedFactTable' }),
)

export type AggregatedFactTable = v.InferOutput<typeof AggregatedFactTableSchema>

export const AggregatedTableRefreshTriggerSchema = v.pipe(
  v.strictObject({
    idType: v.pipe(v.string(), v.description('The id type this refresh targets')),
    runId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The id of the run, set when status is started or failed and null when skipped.',
      ),
    ),
    status: v.pipe(
      v.picklist(['started', 'failed', 'skipped']),
      v.description('Whether a refresh was started, failed to be created, or was skipped'),
    ),
    reason: v.pipe(
      v.union([
        v.picklist([
          'already-in-progress',
          'datasource-not-found',
          'pipeline-not-configured',
          'unsupported-datasource',
          'no-eligible-metrics',
        ]),
        v.null(),
      ]),
      v.description('Why the refresh was skipped, when status is skipped.'),
    ),
    error: v.pipe(
      v.nullable(v.string()),
      v.description('The error message when status is failed; null otherwise.'),
    ),
  }),
  v.metadata({ ref: 'AggregatedTableRefreshTrigger' }),
)

export type AggregatedTableRefreshTrigger = v.InferOutput<
  typeof AggregatedTableRefreshTriggerSchema
>

export const AggregatedTableRunSummarySchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The run id (e.g. aftr_...)')),
    idType: v.pipe(v.string(), v.description('The id type this run materialized')),
    mode: v.pipe(
      v.picklist(['incremental', 'restate']),
      v.description('Whether this run appended new data or rebuilt the table'),
    ),
    status: v.pipe(
      v.picklist(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded']),
      v.description('Overall run status derived from its warehouse queries'),
    ),
    runStarted: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When query execution began'),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the run record was created'),
    ),
    finishedAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the run finished, or null if still in progress'),
    ),
    error: v.pipe(v.nullable(v.string()), v.description('Error message when the run failed')),
    queryIds: v.pipe(
      v.array(v.string()),
      v.description(
        'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
      ),
    ),
  }),
  v.metadata({ ref: 'AggregatedTableRunSummary' }),
)

export type AggregatedTableRunSummary = v.InferOutput<typeof AggregatedTableRunSummarySchema>

export const AggregatedTableRunSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The run id (e.g. aftr_...)')),
    idType: v.pipe(v.string(), v.description('The id type this run materialized')),
    mode: v.pipe(
      v.picklist(['incremental', 'restate']),
      v.description('Whether this run appended new data or rebuilt the table'),
    ),
    status: v.pipe(
      v.picklist(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded']),
      v.description('Overall run status derived from its warehouse queries'),
    ),
    runStarted: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When query execution began'),
    ),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the run record was created'),
    ),
    finishedAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the run finished, or null if still in progress'),
    ),
    error: v.pipe(v.nullable(v.string()), v.description('Error message when the run failed')),
    queryIds: v.pipe(
      v.array(v.string()),
      v.description(
        'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
      ),
    ),
    factTableId: v.string(),
    datasourceId: v.string(),
    result: v.pipe(
      v.union([
        v.strictObject({
          lastMaxTimestamp: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          firstEventDate: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
          lastEventDate: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        }),
        v.null(),
      ]),
      v.description('Coverage written on success, or null while running/failed'),
    ),
  }),
  v.metadata({ ref: 'AggregatedTableRun' }),
)

export type AggregatedTableRun = v.InferOutput<typeof AggregatedTableRunSchema>

export const FactMetricSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    projects: v.array(v.string()),
    tags: v.array(v.string()),
    datasource: v.string(),
    metricType: v.picklist([
      'proportion',
      'retention',
      'mean',
      'quantile',
      'ratio',
      'dailyParticipation',
      'funnel',
      'compound',
    ]),
    numerator: v.optional(
      v.strictObject({
        factTableId: v.string(),
        column: v.string(),
        aggregation: v.optional(
          v.picklist(['sum', 'max', 'count distinct', 'hll merge', 'kll merge']),
        ),
        filters: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        inlineFilters: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        rowFilters: v.optional(
          v.pipe(
            v.array(
              v.strictObject({
                operator: v.picklist([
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
                ]),
                values: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                    ),
                  ),
                ),
                column: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Required for all operators except sql_expr and saved_filter.'),
                  ),
                ),
              }),
            ),
            v.description('Filters to apply to the rows of the fact table before aggregation.'),
          ),
        ),
        aggregateFilterColumn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Column to use to filter users after aggregation. Either '$$count' of rows or the name of a numeric column that will be summed by user. Must specify `aggregateFilter` if using this. Only can be used with 'retention' and 'proportion' metrics.",
            ),
          ),
        ),
        aggregateFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Simple comparison operator and value to apply after aggregation (e.g. '= 10' or '>= 1'). Requires `aggregateFilterColumn`.",
            ),
          ),
        ),
      }),
    ),
    denominator: v.optional(
      v.strictObject({
        factTableId: v.string(),
        column: v.string(),
        filters: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        inlineFilters: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        rowFilters: v.optional(
          v.pipe(
            v.array(
              v.strictObject({
                operator: v.picklist([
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
                ]),
                values: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                    ),
                  ),
                ),
                column: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Required for all operators except sql_expr and saved_filter.'),
                  ),
                ),
              }),
            ),
            v.description('Filters to apply to the rows of the fact table before aggregation.'),
          ),
        ),
      }),
    ),
    inverse: v.pipe(
      v.boolean(),
      v.description(
        'Set to true for things like Bounce Rate, where you want the metric to decrease',
      ),
    ),
    quantileSettings: v.optional(
      v.pipe(
        v.strictObject({
          type: v.pipe(
            v.picklist(['event', 'unit']),
            v.description('Whether the quantile is over unit aggregations or raw event values'),
          ),
          ignoreZeros: v.pipe(
            v.boolean(),
            v.description('If true, zero values will be ignored when calculating the quantile'),
          ),
          quantile: v.pipe(
            v.pipe(v.number(), v.minValue(0.001), v.maxValue(0.999), v.multipleOf(0.001)),
            v.description('The quantile value (from 0.001 to 0.999)'),
          ),
          quantileEventCountColumn: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Optional override for the source-column name used to recover per-row event counts when numerator.aggregation is 'kll merge'. Defaults to '<numerator.column>_n_events'. Only valid for event-quantile metrics with a 'kll merge' numerator.",
              ),
            ),
          ),
        }),
        v.description(
          'Controls the settings for quantile metrics (mandatory if metricType is "quantile")',
        ),
      ),
    ),
    funnelSettings: v.optional(
      v.pipe(
        v.strictObject({
          steps: v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  name: v.pipe(v.string(), v.description('Display name for the funnel step')),
                  factTableId: v.pipe(
                    v.string(),
                    v.description('The fact table this step draws events from'),
                  ),
                  rowFilters: v.pipe(
                    v.array(
                      v.strictObject({
                        operator: v.picklist([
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
                        ]),
                        values: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                            ),
                          ),
                        ),
                        column: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Required for all operators except sql_expr and saved_filter.',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.description('Filters that decide whether an event row counts as this step'),
                  ),
                  optional: v.pipe(
                    v.boolean(),
                    v.description(
                      'When true, this step still counts for its own conversion but does not anchor later steps. Later steps window off the nearest prior required step (or exposure, for experiment funnel metrics, when every prior step is optional).',
                    ),
                  ),
                  conversionWindow: v.optional(
                    v.union([
                      v.pipe(
                        v.strictObject({
                          unit: v.picklist(['weeks', 'days', 'hours', 'minutes']),
                          value: v.pipe(v.number(), v.gtValue(0)),
                        }),
                        v.description(
                          "Bounds how long after the nearest prior required step (or exposure, for the first step / after only-optional priors of an experiment funnel metric) this step's event can occur.",
                        ),
                      ),
                      v.null(),
                    ]),
                  ),
                }),
              ),
              v.minLength(2),
              v.maxLength(20),
            ),
            v.description('Ordered list of funnel steps. Minimum 2 steps required.'),
          ),
          ordering: v.optional(
            v.pipe(
              v.picklist(['sequential', 'strict', 'unordered']),
              v.description("Step ordering mode. Only 'sequential' is supported in v1."),
            ),
          ),
          concurrencyWindowSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'Out-of-order tolerance between adjacent steps in seconds. Defaults to 0.',
              ),
            ),
          ),
        }),
        v.description('Funnel metric settings (required when metricType is "funnel")'),
      ),
    ),
    compoundSettings: v.optional(
      v.pipe(
        v.strictObject({
          components: v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  factTableId: v.pipe(
                    v.string(),
                    v.description('The fact table this component draws events from'),
                  ),
                  rowFilters: v.pipe(
                    v.array(
                      v.strictObject({
                        operator: v.picklist([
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
                        ]),
                        values: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                            ),
                          ),
                        ),
                        column: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Required for all operators except sql_expr and saved_filter.',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filters that decide whether an event row counts for this component',
                    ),
                  ),
                }),
              ),
              v.minLength(2),
              v.maxLength(20),
            ),
            v.description(
              'A unit passes when it has at least one matching event for every component, in any order. Minimum 2 components required.',
            ),
          ),
        }),
        v.description('Compound metric settings (required when metricType is "compound")'),
      ),
    ),
    cappingSettings: v.pipe(
      v.strictObject({
        type: v.picklist(['none', 'absolute', 'percentile']),
        value: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
            ),
          ),
        ),
        ignoreZeros: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
            ),
          ),
        ),
      }),
      v.description('Controls how outliers are handled'),
    ),
    lowerCappingSettings: v.optional(
      v.union([
        v.pipe(
          v.strictObject({
            type: v.picklist(['none', 'absolute', 'percentile']),
            value: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'When type is absolute, this is the lower bound. When type is percentile, this is the lower percentile (from 0.0 to 1.0).',
                ),
              ),
            ),
            ignoreZeros: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
                ),
              ),
            ),
          }),
          v.description(
            'Independent lower-tail capping settings. Configured separately from the upper tail, so the type can differ.',
          ),
        ),
        v.null(),
      ]),
    ),
    windowSettings: v.pipe(
      v.strictObject({
        type: v.picklist(['none', 'conversion', 'lookback']),
        delayValue: v.optional(
          v.pipe(
            v.number(),
            v.description('Wait this long after experiment exposure before counting conversions.'),
          ),
        ),
        delayUnit: v.optional(v.picklist(['minutes', 'hours', 'days', 'weeks'])),
        windowValue: v.optional(v.number()),
        windowUnit: v.optional(v.picklist(['minutes', 'hours', 'days', 'weeks'])),
      }),
      v.description('Controls the conversion window for the metric'),
    ),
    priorSettings: v.pipe(
      v.strictObject({
        override: v.pipe(
          v.boolean(),
          v.description(
            'If false, the organization default settings will be used instead of the other settings in this object',
          ),
        ),
        proper: v.pipe(
          v.boolean(),
          v.description(
            'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
          ),
        ),
        mean: v.pipe(
          v.number(),
          v.description(
            'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
          ),
        ),
        stddev: v.pipe(
          v.number(),
          v.description(
            'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
          ),
        ),
      }),
      v.description('Controls the bayesian prior for the metric'),
    ),
    regressionAdjustmentSettings: v.pipe(
      v.strictObject({
        override: v.pipe(
          v.boolean(),
          v.description('If false, the organization default settings will be used'),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Controls whether or not regression adjustment is applied to the metric'),
          ),
        ),
        days: v.optional(
          v.pipe(
            v.number(),
            v.description('Number of pre-exposure days to use for the regression adjustment'),
          ),
        ),
      }),
      v.description('Controls the regression adjustment (CUPED) settings for the metric'),
    ),
    riskThresholdSuccess: v.pipe(
      v.number(),
      v.description('No longer used. Always the default value.'),
      v.metadata({ deprecated: true }),
    ),
    riskThresholdDanger: v.pipe(
      v.number(),
      v.description('No longer used. Always the default value.'),
      v.metadata({ deprecated: true }),
    ),
    displayAsPercentage: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true and the metric is a ratio metric, variation means will be displayed as a percentage',
        ),
      ),
    ),
    minPercentChange: v.number(),
    maxPercentChange: v.number(),
    minSampleSize: v.number(),
    targetMDE: v.number(),
    managedBy: v.pipe(
      v.picklist(['', 'api', 'admin', 'dbt']),
      v.description(
        'Where this fact metric must be managed from. If not set (empty string), it can be managed from anywhere.',
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    archived: v.optional(v.boolean()),
    metricAutoSlices: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Array of slice column names that will be automatically included in metric analysis. This is an enterprise feature.',
        ),
      ),
    ),
    replaces: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Ids of older metrics (legacy or fact) that this metric supersedes, for example the legacy metric it was migrated from. Informational only - GrowthBook uses it to link the old and new definitions in the UI and to keep showing results from a snapshot that was created before an experiment switched to this metric.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FactMetric' }),
)

export type FactMetric = v.InferOutput<typeof FactMetricSchema>

export const MetricAnalysisSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The ID of the created metric analysis')),
    status: v.pipe(
      v.string(),
      v.description('The status of the analysis (e.g., "running", "completed", "error")'),
    ),
    settings: v.optional(v.record(v.string(), v.any())),
  }),
  v.metadata({ ref: 'MetricAnalysis' }),
)

export type MetricAnalysis = v.InferOutput<typeof MetricAnalysisSchema>

export const BulkImportErrorSchema = v.pipe(
  v.strictObject({
    resourceType: v.picklist(['factTable', 'factTableFilter', 'factMetric']),
    id: v.string(),
    message: v.string(),
  }),
  v.metadata({ ref: 'BulkImportError' }),
)

export type BulkImportError = v.InferOutput<typeof BulkImportErrorSchema>

export const CodeRefSchema = v.pipe(
  v.strictObject({
    organization: v.pipe(v.string(), v.description('The organization name')),
    dateUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the code references were last updated'),
    ),
    feature: v.pipe(v.string(), v.description('Feature identifier')),
    repo: v.pipe(v.string(), v.description('Repository name')),
    branch: v.pipe(v.string(), v.description('Branch name')),
    platform: v.optional(
      v.pipe(
        v.picklist(['github', 'gitlab', 'bitbucket']),
        v.description('Source control platform'),
      ),
    ),
    refs: v.array(
      v.strictObject({
        filePath: v.pipe(v.string(), v.description('Path to the file containing the reference')),
        startingLineNumber: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Line number where the reference starts'),
        ),
        lines: v.pipe(v.string(), v.description('The code lines containing the reference')),
        flagKey: v.pipe(v.string(), v.description('The feature flag key referenced')),
      }),
    ),
  }),
  v.metadata({ ref: 'CodeRef' }),
)

export type CodeRef = v.InferOutput<typeof CodeRefSchema>

export const MemberSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.optional(v.string()),
    email: v.string(),
    globalRole: v.string(),
    environments: v.optional(v.array(v.string())),
    limitAccessByEnvironment: v.optional(v.boolean()),
    additionalRoles: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            role: v.string(),
            environments: v.array(v.string()),
            limitAccessByEnvironment: v.optional(v.boolean()),
          }),
        ),
        v.description(
          'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
        ),
      ),
    ),
    managedByIdp: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the member is provisioned and managed by an identity provider (SCIM).',
        ),
      ),
    ),
    managedbyIdp: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Deprecated: use `managedByIdp`.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    teams: v.optional(v.array(v.string())),
    projectRoles: v.optional(
      v.array(
        v.strictObject({
          project: v.string(),
          role: v.string(),
          limitAccessByEnvironment: v.boolean(),
          environments: v.array(v.string()),
          additionalRoles: v.optional(
            v.pipe(
              v.array(
                v.strictObject({
                  role: v.string(),
                  environments: v.array(v.string()),
                  limitAccessByEnvironment: v.optional(v.boolean()),
                }),
              ),
              v.description(
                'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
              ),
            ),
          ),
        }),
      ),
    ),
    lastLoginDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateCreated: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateUpdated: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const QuerySchema = v.pipe(
  v.strictObject({
    id: v.string(),
    organization: v.string(),
    datasource: v.string(),
    language: v.string(),
    query: v.string(),
    queryType: v.string(),
    createdAt: v.string(),
    startedAt: v.string(),
    finishedAt: v.nullable(v.string()),
    status: v.picklist(['running', 'queued', 'failed', 'partially-succeeded', 'succeeded']),
    error: v.pipe(v.nullable(v.string()), v.description('Why the query failed')),
    externalId: v.string(),
    dependencies: v.array(v.string()),
    runAtEnd: v.boolean(),
  }),
  v.metadata({ ref: 'Query' }),
)

export type Query = v.InferOutput<typeof QuerySchema>

export const RequireReviewRuleSchema = v.pipe(
  v.partial(
    v.strictObject({
      requireReviewOn: v.boolean(),
      projects: v.array(v.string()),
      resetReviewOnChange: v.boolean(),
      environments: v.array(v.string()),
      featureRequireEnvironmentReview: v.boolean(),
      featureRequireMetadataReview: v.boolean(),
      blockSelfApproval: v.boolean(),
      autopublishOnApproval: v.boolean(),
      requiredApproverTeams: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'RequireReviewRule' }),
)

export type RequireReviewRule = v.InferOutput<typeof RequireReviewRuleSchema>

export const SavedGroupApprovalRuleSchema = v.pipe(
  v.strictObject({
    required: v.boolean(),
    projects: v.optional(v.array(v.string())),
    resetReviewOnChange: v.optional(v.boolean()),
    requireMetadataReview: v.optional(v.boolean()),
    blockSelfApproval: v.optional(v.boolean()),
    autopublishOnApproval: v.optional(v.boolean()),
    requiredApproverTeams: v.optional(v.array(v.string())),
  }),
  v.metadata({ ref: 'SavedGroupApprovalRule' }),
)

export type SavedGroupApprovalRule = v.InferOutput<typeof SavedGroupApprovalRuleSchema>

export const SdkConnectionApprovalRuleSchema = v.pipe(
  v.strictObject({
    required: v.boolean(),
    projects: v.optional(v.array(v.string())),
    resetReviewOnChange: v.optional(v.boolean()),
    requireMetadataReview: v.optional(v.boolean()),
    blockSelfApproval: v.optional(v.boolean()),
    autopublishOnApproval: v.optional(v.boolean()),
    requiredApproverTeams: v.optional(v.array(v.string())),
    environments: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Environment IDs this rule applies to. Omitted or empty means every environment. Unlike the other fields, a Project rule does not inherit this from the all-Projects rule.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SdkConnectionApprovalRule' }),
)

export type SdkConnectionApprovalRule = v.InferOutput<typeof SdkConnectionApprovalRuleSchema>

export const TargetingReviewRuleSchema = v.pipe(
  v.strictObject({
    projects: v.pipe(
      v.array(v.string()),
      v.description(
        'Targeting Project IDs this rule applies to. An empty list is the organization-wide default.',
      ),
    ),
    mode: v.pipe(
      v.picklist(['strict', 'loose']),
      v.description(
        "`strict`: a Feature Flag delivered into these Targeting Projects must also satisfy their approval requirements, and a Targeting Project with a rule of its own must be approved by one of its reviewers. `loose`: only the flag's primary project governs approvals.",
      ),
    ),
  }),
  v.metadata({ ref: 'TargetingReviewRule' }),
)

export type TargetingReviewRule = v.InferOutput<typeof TargetingReviewRuleSchema>

export const SettingsSchema = v.pipe(
  v.strictObject({
    confidenceLevel: v.number(),
    northStar: v.union([
      v.partial(v.strictObject({ title: v.string(), metricIds: v.array(v.string()) })),
      v.null(),
    ]),
    metricDefaults: v.partial(
      v.strictObject({
        priorSettings: v.strictObject({
          override: v.boolean(),
          proper: v.boolean(),
          mean: v.number(),
          stddev: v.number(),
        }),
        minimumSampleSize: v.number(),
        maxPercentageChange: v.number(),
        minPercentageChange: v.number(),
        targetMDE: v.number(),
      }),
    ),
    pastExperimentsMinLength: v.number(),
    metricAnalysisDays: v.number(),
    updateSchedule: v.union([
      v.partial(
        v.strictObject({
          type: v.picklist(['cron', 'never', 'stale']),
          cron: v.nullable(v.string()),
          hours: v.nullable(v.number()),
          analysisEndDateMode: v.picklist(['runTime', 'lag', 'fixedTime']),
          analysisEndDateLagHours: v.nullable(v.number()),
          analysisEndDateTime: v.union([
            v.pipe(v.string(), v.regex(/^([01]\d|2[0-3]):[0-5]\d$/)),
            v.null(),
          ]),
        }),
      ),
      v.null(),
    ]),
    multipleExposureMinPercent: v.number(),
    defaultRole: v.partial(
      v.strictObject({
        role: v.string(),
        limitAccessByEnvironment: v.boolean(),
        environments: v.array(v.string()),
      }),
    ),
    statsEngine: v.string(),
    pValueThreshold: v.number(),
    regressionAdjustmentEnabled: v.boolean(),
    regressionAdjustmentDays: v.number(),
    sequentialTestingEnabled: v.boolean(),
    sequentialTestingTuningParameter: v.number(),
    attributionModel: v.picklist(['firstExposure', 'experimentDuration', 'lookbackOverride']),
    targetMDE: v.number(),
    delayHours: v.number(),
    windowType: v.string(),
    windowHours: v.number(),
    winRisk: v.pipe(
      v.number(),
      v.description('No longer used. Always the default value.'),
      v.metadata({ deprecated: true }),
    ),
    loseRisk: v.pipe(
      v.number(),
      v.description('No longer used. Always the default value.'),
      v.metadata({ deprecated: true }),
    ),
    secureAttributeSalt: v.string(),
    killswitchConfirmation: v.boolean(),
    requireReviews: v.array(RequireReviewRuleSchema),
    approvalFlows: v.strictObject({
      savedGroups: v.array(SavedGroupApprovalRuleSchema),
      sdkConnections: v.array(SdkConnectionApprovalRuleSchema),
    }),
    targetingReviewMode: v.optional(v.array(TargetingReviewRuleSchema)),
    restApiBypassesReviews: v.optional(v.boolean()),
    requireRebaseBeforePublish: v.optional(v.boolean()),
    revertsBypassApproval: v.optional(v.boolean()),
    maxConcurrentDrafts: v.optional(v.number()),
    featureKeyExample: v.string(),
    featureRegexValidator: v.string(),
    sparseJSONRulesByDefault: v.optional(v.boolean()),
    banditScheduleValue: v.number(),
    banditScheduleUnit: v.picklist(['hours', 'days']),
    banditBurnInValue: v.number(),
    banditBurnInUnit: v.picklist(['hours', 'days']),
    banditPeriodWeighting: v.optional(v.boolean()),
    experimentMinLengthDays: v.number(),
    experimentMaxLengthDays: v.optional(v.nullable(v.number())),
    preferredEnvironment: v.optional(v.nullable(v.string())),
    maxMetricSliceLevels: v.optional(v.number()),
    topValuesLookbackValue: v.optional(v.number()),
    topValuesLookbackUnit: v.optional(v.literal('days')),
  }),
  v.metadata({ ref: 'Settings' }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const RequireReviewRuleInputSchema = v.pipe(
  v.strictObject({
    requireReviewOn: v.boolean(),
    projects: v.optional(v.array(v.string())),
    resetReviewOnChange: v.optional(v.boolean()),
    environments: v.optional(v.array(v.string())),
    featureRequireEnvironmentReview: v.optional(v.boolean()),
    featureRequireMetadataReview: v.optional(v.boolean()),
    blockSelfApproval: v.optional(v.boolean()),
    autopublishOnApproval: v.optional(v.boolean()),
    requiredApproverTeams: v.optional(v.array(v.string())),
  }),
  v.metadata({ ref: 'RequireReviewRuleInput' }),
)

export type RequireReviewRuleInput = v.InferOutput<typeof RequireReviewRuleInputSchema>

export const ConfirmationSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    status: v.picklist(['pending', 'running', 'completed', 'rejected', 'expired']),
    actions: v.array(
      v.strictObject({
        action: v.picklist([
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
        ]),
        environments: v.array(v.string()),
      }),
    ),
    summary: v.string(),
    url: v.string(),
    expiresAt: v.string(),
    response: v.union([
      v.strictObject({ status: v.number(), body: v.optional(v.any()) }),
      v.null(),
    ]),
    note: v.nullable(v.string()),
  }),
  v.metadata({ ref: 'Confirmation' }),
)

export type Confirmation = v.InferOutput<typeof ConfirmationSchema>

export const InformationSchemaTableSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    datasourceId: v.string(),
    informationSchemaId: v.string(),
    tableName: v.string(),
    tableSchema: v.string(),
    databaseName: v.string(),
    columns: v.array(v.strictObject({ columnName: v.string(), dataType: v.string() })),
    refreshMS: v.number(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'InformationSchemaTable' }),
)

export type InformationSchemaTable = v.InferOutput<typeof InformationSchemaTableSchema>

export const RampScheduleSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('Unique identifier (rs_ prefix)')),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    entityType: v.literal('feature'),
    entityId: v.string(),
    targets: v.pipe(
      v.array(
        v.strictObject({
          id: v.string(),
          entityType: v.literal('feature'),
          entityId: v.string(),
          ruleId: v.optional(v.nullable(v.string())),
          environment: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Legacy disambiguator used alongside `ruleId` for pre-v2 ramps. May be null on newer targets.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ),
          status: v.picklist(['pending-join', 'active']),
          activatingRevisionVersion: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Feature revision version that activates this ramp; cleared once published',
              ),
            ),
          ),
        }),
      ),
      v.description('Controlled entity references'),
    ),
    startActions: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            targetType: v.literal('feature-rule'),
            targetId: v.string(),
            patch: v.strictObject({
              ruleId: v.string(),
              coverage: v.optional(
                v.pipe(
                  v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                  v.description(
                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  ),
                ),
              ),
              condition: v.optional(v.nullable(v.string())),
              savedGroups: v.optional(
                v.union([
                  v.array(
                    v.strictObject({
                      match: v.picklist(['all', 'none', 'any']),
                      ids: v.array(v.string()),
                    }),
                  ),
                  v.null(),
                ]),
              ),
              prerequisites: v.optional(
                v.union([
                  v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                  v.null(),
                ]),
              ),
              allEnvironments: v.optional(v.nullable(v.boolean())),
              environments: v.optional(v.union([v.array(v.string()), v.null()])),
              force: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                  ),
                ),
              ),
              enabled: v.optional(v.nullable(v.boolean())),
              hashAttribute: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                  ),
                ),
              ),
              seed: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('Hash seed for a promoted force rule. Defaults to the rule id.'),
                ),
              ),
              hashVersion: v.optional(
                v.pipe(
                  v.union([v.union([v.literal(1), v.literal(2)]), v.null()]),
                  v.description('Hash algorithm version for a promoted force rule. Defaults to 2.'),
                ),
              ),
            }),
          }),
        ),
        v.description(
          'Actions that restore controlled rules to their pre-ramp state. Applied when rolling back or jumping to start, and the base every step accumulates on; the only place a plan can set hashAttribute, seed or hashVersion.',
        ),
      ),
    ),
    steps: v.pipe(
      v.array(
        v.strictObject({
          interval: v.pipe(
            v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
            v.description(
              "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
            ),
          ),
          approvalNotes: v.optional(v.nullable(v.string())),
          monitored: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
              ),
            ),
          ),
          holdConditions: v.optional(
            v.partial(
              v.strictObject({
                minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
                requiresApproval: v.boolean(),
              }),
            ),
          ),
          actions: v.array(
            v.strictObject({
              targetType: v.literal('feature-rule'),
              targetId: v.string(),
              patch: v.strictObject({
                ruleId: v.string(),
                coverage: v.optional(
                  v.pipe(
                    v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                    v.description(
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                    ),
                  ),
                ),
                condition: v.optional(v.nullable(v.string())),
                savedGroups: v.optional(
                  v.union([
                    v.array(
                      v.strictObject({
                        match: v.picklist(['all', 'none', 'any']),
                        ids: v.array(v.string()),
                      }),
                    ),
                    v.null(),
                  ]),
                ),
                prerequisites: v.optional(
                  v.union([
                    v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                    v.null(),
                  ]),
                ),
                allEnvironments: v.optional(v.nullable(v.boolean())),
                environments: v.optional(v.union([v.array(v.string()), v.null()])),
                force: v.optional(
                  v.pipe(
                    v.any(),
                    v.description(
                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                    ),
                  ),
                ),
                enabled: v.optional(v.nullable(v.boolean())),
              }),
            }),
          ),
        }),
      ),
      v.description('Ordered ramp steps'),
    ),
    endActions: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            targetType: v.literal('feature-rule'),
            targetId: v.string(),
            patch: v.strictObject({
              ruleId: v.string(),
              coverage: v.optional(
                v.pipe(
                  v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                  v.description(
                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  ),
                ),
              ),
              condition: v.optional(v.nullable(v.string())),
              savedGroups: v.optional(
                v.union([
                  v.array(
                    v.strictObject({
                      match: v.picklist(['all', 'none', 'any']),
                      ids: v.array(v.string()),
                    }),
                  ),
                  v.null(),
                ]),
              ),
              prerequisites: v.optional(
                v.union([
                  v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                  v.null(),
                ]),
              ),
              allEnvironments: v.optional(v.nullable(v.boolean())),
              environments: v.optional(v.union([v.array(v.string()), v.null()])),
              force: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                  ),
                ),
              ),
              enabled: v.optional(v.nullable(v.boolean())),
            }),
          }),
        ),
        v.description(
          'Actions applied on top of all step patches when the ramp completes. Represents the final desired rule state.',
        ),
      ),
    ),
    startDate: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'When the ramp fires. Absent/null means immediately on publish; set to a future datetime to delay start and keep the rule disabled until that time.',
        ),
      ),
    ),
    cutoffDate: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Rule-level kill date. When reached, the ramp is completed and the rule is disabled (enabled=false). Use for time-boxed rules that must stop serving on a fixed date regardless of ramp progress. Set to null to clear.',
        ),
      ),
    ),
    requiresStartApproval: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When true, the ramp holds at step -1 with its rule disabled (zero traffic) until a human approves the start via /actions/approve-step. Composes with startDate ('hold until approved, then arm for that date').",
        ),
      ),
    ),
    startApprovedAt: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          "When the current launch's start was approved. Cleared on every return to step -1 (publish, rollback), re-arming the approval gate.",
        ),
      ),
    ),
    status: v.picklist(['pending', 'ready', 'running', 'paused', 'completed', 'rolled-back']),
    currentStepIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1)),
      v.description('Index of current step; -1 = not yet started'),
    ),
    startedAt: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    phaseStartedAt: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'Anchor for cumulative interval timing; resets after each approval gate is satisfied',
        ),
      ),
    ),
    pausedAt: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    nextStepAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        "When the current step's time gate elapses; null for steps with no interval (pure approval gates) and terminal states",
      ),
    ),
    nextProcessAt: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    elapsedMs: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Milliseconds since startedAt (computed at response time, not stored)'),
      ),
    ),
    lockdownConfig: v.optional(v.strictObject({ mode: v.picklist(['none', 'locked']) })),
    monitoringConfig: v.optional(
      v.union([
        v.strictObject({
          datasourceId: v.string(),
          guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
          signalMetricIds: v.optional(v.array(v.string())),
          updateScheduleMinutes: v.optional(
            v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
          ),
          monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
          autoUpdate: v.optional(v.boolean()),
          srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
          noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
          noTrafficGracePeriodHours: v.optional(
            v.pipe(
              v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
              v.description(
                'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
              ),
            ),
          ),
          multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
          exposureQuery: v.pipe(
            v.strictObject({
              id: v.pipe(
                v.string(),
                v.description("The ID of one of the data source's assignment queries."),
              ),
              identifierType: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                ),
              ),
            }),
            v.description(
              'The assignment query, grouping its ID with the identifier type analyzed on.',
            ),
          ),
          exposureQueryId: v.pipe(
            v.string(),
            v.description('Deprecated: use `exposureQuery`.'),
            v.metadata({ deprecated: true }),
          ),
        }),
        v.null(),
      ]),
    ),
    experimentHealthAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
    currentStepEnteredAt: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    stepApproval: v.optional(
      v.pipe(
        v.union([
          v.strictObject({
            stepIndex: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Index of the step that was approved.'),
            ),
            approvedAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the approval was granted.'),
            ),
            approvedBy: v.pipe(
              v.string(),
              v.description(
                "Who approved: the approver's user ID, or the API key's ID when a key approved as itself.",
              ),
            ),
            approvedByUser: v.optional(
              v.pipe(EventUserSchema, v.description("The approver, with an API key's name.")),
            ),
            context: v.pipe(
              v.picklist(['ui', 'api']),
              v.description('Surface through which the approval was granted.'),
            ),
          }),
          v.null(),
        ]),
        v.description(
          'Approval record for the current step. Valid only while `stepApproval.stepIndex === currentStepIndex`.',
        ),
      ),
    ),
    awaitingApproval: v.pipe(
      v.boolean(),
      v.description(
        "Computed at read time: whether a human approval is the gate blocking the schedule right now — either the start-approval gate (`requiresStartApproval` before step 0) or the current step's `holdConditions.requiresApproval` once its time hold (if any) has elapsed. Paused schedules report `false` (the pause is the blocking gate). For monitored steps the approve-step endpoint may still reject an approval until analysis-based gates clear.",
      ),
    ),
    monitoringStartDate: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.null(),
        ]),
        v.description(
          'When the monitored section most recently started (first monitored step entered). Used for no-traffic grace period gating.',
        ),
      ),
    ),
    lastRollbackAt: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
    ),
    lastRollbackReason: v.optional(v.nullable(v.string())),
    stepFailure: v.optional(
      v.pipe(
        v.union([
          v.strictObject({
            attempts: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Failed attempts since the last clean pass.'),
            ),
            lastError: v.pipe(v.string(), v.description("The most recent attempt's error.")),
            retryAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the scheduler makes the next attempt.'),
            ),
          }),
          v.null(),
        ]),
        v.description(
          'Set while the scheduler is retrying a failed step. The schedule holds at its current step and pauses once the retries run out. Use `/actions/retry` to make the next attempt now.',
        ),
      ),
    ),
    monitoringStatus: v.optional(
      v.pipe(
        v.union([
          v.strictObject({
            safeRolloutId: v.optional(v.nullable(v.string())),
            monitoringMode: v.pipe(
              v.picklist(['auto', 'manual']),
              v.description(
                'User-selected monitoring mode. `auto` schedules snapshots automatically; `manual` requires clicking Update.',
              ),
            ),
            autoUpdate: v.pipe(
              v.boolean(),
              v.description(
                'Legacy alias for auto-update behavior. Prefer `monitoringMode` (`auto` means true, `manual` means false).',
              ),
            ),
            effectiveAutoUpdate: v.pipe(
              v.boolean(),
              v.description(
                'Computed runtime flag. True only when monitoring mode is auto and schedule state allows automatic snapshot scheduling.',
              ),
            ),
            blockedReason: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'When `effectiveAutoUpdate` is false, this describes the computed reason auto-updates are currently blocked.',
                ),
              ),
            ),
            nextSnapshotAt: v.optional(
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.null(),
                ]),
                v.description('When the next automatic snapshot query will run'),
              ),
            ),
            currentStepMonitored: v.pipe(
              v.boolean(),
              v.description('Whether the step at currentStepIndex has monitoring enabled'),
            ),
          }),
          v.null(),
        ]),
        v.description('Read-only monitoring status. Present when monitoringConfig is set.'),
      ),
    ),
  }),
  v.metadata({ ref: 'RampSchedule' }),
)

export type RampSchedule = v.InferOutput<typeof RampScheduleSchema>

export const MatchedRampScheduleSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    featureId: v.string(),
    result: v.picklist(['applied', 'skipped']),
    message: v.optional(v.string()),
  }),
  v.metadata({ ref: 'MatchedRampSchedule' }),
)

export type MatchedRampSchedule = v.InferOutput<typeof MatchedRampScheduleSchema>

export const ReportSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.string(),
    dateUpdated: v.string(),
    title: v.string(),
    description: v.string(),
    type: v.pipe(
      v.picklist(['experiment-snapshot', 'experiment']),
      v.description(
        'Report type. `experiment-snapshot` is the current shape and is what `POST /reports` always creates. `experiment` is a deprecated legacy shape that is read-only through this API; it cannot be created or refreshed and is preserved only for backward compatibility when reading reports created before the new shape existed.',
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['published', 'private']),
        v.description(
          'UI lifecycle marker. Note: this does NOT control public shareability — see `shareLevel` for visibility controls.',
        ),
      ),
    ),
    shareLevel: v.optional(
      v.pipe(
        v.picklist(['public', 'organization', 'private']),
        v.description(
          "Visibility of the report. `private` (default) restricts access to the report's owner. `organization` makes it visible to all members of the organization in the GrowthBook UI. `public` additionally exposes it via a shareable URL (returned as `shareUrl`); anyone with the URL can view it without authentication.",
        ),
      ),
    ),
    shareUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Public URL for viewing the report. Only present when `shareLevel` is `public`.',
        ),
      ),
    ),
    experimentId: v.optional(v.string()),
    owner: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The userId of the report owner. Absent for reports created before owner attribution existed.',
        ),
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    snapshotId: v.optional(
      v.pipe(v.string(), v.description('Snapshot ID (experiment-snapshot type only)')),
    ),
    snapshotStatus: v.optional(
      v.pipe(
        v.picklist(['queued', 'running', 'success', 'error']),
        v.description('Status of the latest snapshot (poll this after refresh)'),
      ),
    ),
    snapshotError: v.optional(
      v.pipe(v.string(), v.description('Error message if snapshot failed')),
    ),
    analysisSettings: v.optional(
      v.partial(
        v.strictObject({
          statsEngine: v.picklist(['bayesian', 'frequentist']),
          goalMetrics: v.array(v.string()),
          secondaryMetrics: v.array(v.string()),
          guardrailMetrics: v.array(v.string()),
          activationMetric: v.string(),
          metricOverrides: v.pipe(
            v.array(
              v.strictObject({
                id: v.string(),
                windowType: v.optional(v.picklist(['conversion', 'lookback', ''])),
                windowHours: v.optional(v.number()),
                delayHours: v.optional(v.number()),
                properPriorOverride: v.optional(v.boolean()),
                properPriorEnabled: v.optional(v.boolean()),
                properPriorMean: v.optional(v.number()),
                properPriorStdDev: v.optional(v.pipe(v.number(), v.gtValue(0))),
                regressionAdjustmentOverride: v.optional(v.boolean()),
                regressionAdjustmentEnabled: v.optional(v.boolean()),
                regressionAdjustmentDays: v.optional(v.number()),
                winRisk: v.optional(
                  v.pipe(
                    v.number(),
                    v.description('No longer used. Accepted and ignored.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
                loseRisk: v.optional(
                  v.pipe(
                    v.number(),
                    v.description('No longer used. Accepted and ignored.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
              }),
            ),
            v.description('Per-metric window, prior, and regression-adjustment overrides'),
          ),
          customMetricSlices: v.pipe(
            v.array(
              v.strictObject({
                slices: v.array(
                  v.strictObject({ column: v.string(), levels: v.array(v.string()) }),
                ),
              }),
            ),
            v.description('Custom metric slice definitions'),
          ),
          dimension: v.string(),
          differenceType: v.pipe(
            v.picklist(['relative', 'absolute', 'scaled']),
            v.description(
              'How lifts are expressed in results: `relative` (% change), `absolute` (raw difference), or `scaled` (scaled impact)',
            ),
          ),
          dateStarted: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          dateEnded: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          regressionAdjustmentEnabled: v.boolean(),
          sequentialTestingEnabled: v.boolean(),
          sequentialTestingTuningParameter: v.pipe(
            v.number(),
            v.description('Tuning parameter for sequential testing (frequentist only)'),
          ),
          attributionModel: v.pipe(
            v.picklist(['firstExposure', 'experimentDuration', 'lookbackOverride']),
            v.description(
              'Metric conversion window attribution model: `firstExposure`, `experimentDuration`, or `lookbackOverride`',
            ),
          ),
          lookbackOverride: v.pipe(
            v.union([
              v.strictObject({ type: v.literal('date'), value: v.any() }),
              v.strictObject({
                type: v.literal('window'),
                value: v.pipe(v.number(), v.minValue(0)),
                valueUnit: v.picklist(['minutes', 'hours', 'days', 'weeks']),
              }),
            ]),
            v.description('Lookback window used when `attributionModel` is `lookbackOverride`'),
          ),
          trackingKey: v.pipe(
            v.string(),
            v.description('Tracking key used to identify experiment exposures'),
          ),
          exposureQuery: v.pipe(
            v.strictObject({
              id: v.pipe(
                v.string(),
                v.description("The ID of one of the data source's assignment queries."),
              ),
              identifierType: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                ),
              ),
            }),
            v.description(
              'The assignment query, grouping its ID with the identifier type analyzed on.',
            ),
          ),
          exposureQueryId: v.pipe(
            v.string(),
            v.description('Deprecated: use `exposureQuery`.'),
            v.metadata({ deprecated: true }),
          ),
          segment: v.pipe(v.string(), v.description('Segment ID to filter users by')),
          queryFilter: v.pipe(
            v.string(),
            v.description('Raw SQL WHERE clause added to the exposure query'),
          ),
          skipPartialData: v.pipe(
            v.boolean(),
            v.description(
              'When true, exclude users who have not completed the full conversion window',
            ),
          ),
        }),
      ),
    ),
    experimentMetadata: v.optional(
      v.partial(
        v.strictObject({
          type: v.pipe(
            v.picklist(['standard', 'multi-armed-bandit', 'holdout']),
            v.description('Experiment type'),
          ),
          variations: v.pipe(
            v.array(
              v.strictObject({
                id: v.string(),
                name: v.string(),
                key: v.string(),
                weight: v.pipe(v.number(), v.description('Traffic weight (0–1)')),
              }),
            ),
            v.description(
              'Variation metadata with current traffic weights — use to label result columns',
            ),
          ),
          phases: v.pipe(
            v.array(
              v.partial(
                v.strictObject({
                  name: v.string(),
                  dateStarted: v.string(),
                  dateEnded: v.string(),
                  coverage: v.pipe(v.number(), v.description('Traffic coverage (0–1)')),
                }),
              ),
            ),
            v.description('Experiment phases'),
          ),
        }),
      ),
    ),
    results: v.optional(ExperimentResultsSchema),
  }),
  v.metadata({ ref: 'Report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const NamespaceSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description("The unique internal identifier for the namespace (e.g. 'ns-abc123')."),
    ),
    displayName: v.pipe(v.string(), v.description('Human-readable display name.')),
    description: v.string(),
    status: v.picklist(['active', 'inactive']),
    format: v.pipe(
      v.picklist(['legacy', 'multiRange']),
      v.description(
        "Namespace format. 'multiRange' supports multiple ranges per experiment and a configurable hash attribute.",
      ),
    ),
    hashAttribute: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user attribute used to assign bucket membership. Only present on multiRange namespaces.',
        ),
      ),
    ),
    seed: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The seed used for bucket hashing. Changing this re-randomizes which traffic is eligible for which experiment. Use the rotateSeed endpoint to change it.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Namespace' }),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const NamespaceExperimentMemberSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The internal experiment ID.')),
    name: v.pipe(v.string(), v.description('Display name of the experiment.')),
    trackingKey: v.pipe(v.string(), v.description('The experiment tracking key used by the SDK.')),
    status: v.pipe(
      v.picklist(['draft', 'running', 'stopped']),
      v.description('The current status of the experiment.'),
    ),
    ranges: v.pipe(
      v.array(v.tuple([v.number(), v.number()])),
      v.description(
        'The ranges claimed within this namespace, as [start, end] pairs between 0 and 1.',
      ),
    ),
  }),
  v.metadata({ ref: 'NamespaceExperimentMember' }),
)

export type NamespaceExperimentMember = v.InferOutput<typeof NamespaceExperimentMemberSchema>

export const EventWebhookSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    name: v.string(),
    url: v.string(),
    enabled: v.boolean(),
    events: v.pipe(
      v.array(v.string()),
      v.description(
        'Event names or wildcards such as "feature.*", or "*" for every event. A `datadog` webhook sends only the events it supports.',
      ),
    ),
    projects: v.array(v.string()),
    tags: v.array(v.string()),
    environments: v.array(v.string()),
    payloadType: v.picklist(['raw', 'json', 'slack', 'discord', 'datadog']),
    method: v.picklist(['POST', 'PUT', 'PATCH']),
    headers: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('Only returned by GET')),
    ),
    timeoutSeconds: v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
      v.description(
        'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
      ),
    ),
    datadog: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            service: v.pipe(
              v.string(),
              v.description(
                "The Datadog service the changes are sent to. The webhook's Projects, tags and environments choose which changes those are.",
              ),
            ),
          }),
        ),
        v.description('Settings for the `datadog` payload type.'),
      ),
    ),
    signingKey: v.optional(
      v.pipe(
        v.string(),
        v.description('Used to verify the signature header on each request. Only returned by GET.'),
      ),
    ),
    lastRunAt: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    lastState: v.picklist(['none', 'success', 'error']),
    lastResponseBody: v.nullable(v.string()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'EventWebhook' }),
)

export type EventWebhook = v.InferOutput<typeof EventWebhookSchema>

export const EventWebhookLogSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    event: v.optional(v.string()),
    url: v.optional(v.string()),
    method: v.optional(v.picklist(['POST', 'PUT', 'PATCH'])),
    result: v.picklist(['success', 'error']),
    responseCode: v.nullable(v.number()),
    responseBody: v.nullable(v.string()),
    payload: v.record(v.string(), v.any()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'EventWebhookLog' }),
)

export type EventWebhookLog = v.InferOutput<typeof EventWebhookLogSchema>

export const AuditSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    event: v.pipe(v.string(), v.description('e.g. "feature.update"')),
    entity: v.strictObject({ object: v.string(), id: v.string(), name: v.optional(v.string()) }),
    parent: v.optional(v.strictObject({ object: v.string(), id: v.string() })),
    user: v.pipe(
      v.partial(
        v.strictObject({
          id: v.string(),
          email: v.string(),
          name: v.string(),
          apiKey: v.pipe(v.string(), v.description('Id of the API key that made the change')),
          requestedBy: v.pipe(
            v.strictObject({ id: v.string(), name: v.string(), email: v.string() }),
            v.description('The member named with `X-GrowthBook-Requested-By`'),
          ),
          assumedRole: v.pipe(
            v.boolean(),
            v.description("Whether the key assumed the named member's role"),
          ),
          system: v.boolean(),
        }),
      ),
      v.description('Who made the change: a member, an API key, or the system'),
    ),
    reason: v.optional(v.string()),
    details: v.optional(
      v.pipe(v.string(), v.description('JSON-encoded, usually `pre`, `post` and `context`')),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Audit' }),
)

export type Audit = v.InferOutput<typeof AuditSchema>

export const EventSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    event: v.pipe(v.string(), v.description('e.g. "feature.updated"')),
    version: v.optional(v.pipe(v.number(), v.description('Absent on legacy events'))),
    data: v.pipe(
      v.record(v.string(), v.any()),
      v.description('The same payload event webhooks receive'),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ExplorationPopulationSchema = v.pipe(
  v.strictObject({
    populationId: v.pipe(v.string(), v.description('ID of the saved Population')),
    unit: v.pipe(
      v.string(),
      v.description(
        "Identifier type that defines population membership. Every metric's unit must match it, and the Population must support it.",
      ),
    ),
  }),
  v.metadata({ ref: 'ExplorationPopulation' }),
)

export type ExplorationPopulation = v.InferOutput<typeof ExplorationPopulationSchema>

export const DashboardSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    uid: v.string(),
    organization: v.string(),
    experimentId: v.optional(v.string()),
    isDefault: v.boolean(),
    isDeleted: v.boolean(),
    userId: v.string(),
    editLevel: v.picklist(['published', 'private']),
    shareLevel: v.picklist(['published', 'private']),
    enableAutoUpdates: v.boolean(),
    updateSchedule: v.optional(
      v.union([
        v.strictObject({ type: v.literal('stale'), hours: v.number() }),
        v.strictObject({ type: v.literal('cron'), cron: v.string() }),
      ]),
    ),
    title: v.string(),
    globalControls: v.optional(
      v.partial(
        v.strictObject({
          dateRange: v.strictObject({
            predefined: v.picklist([
              'today',
              'yesterday',
              'last7Days',
              'last30Days',
              'last90Days',
              'last12Months',
              'lastCalendarYear',
              'customLookback',
              'customDateRange',
            ]),
            lookbackValue: v.optional(v.nullable(v.number())),
            lookbackUnit: v.optional(
              v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
            ),
            startDate: v.optional(v.nullable(v.string())),
            endDate: v.optional(v.nullable(v.string())),
          }),
          dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
          projects: v.array(v.string()),
          experimentSearchString: v.string(),
        }),
      ),
    ),
    comparison: v.optional(
      v.strictObject({
        enabled: v.boolean(),
        mode: v.optional(
          v.picklist([
            'previousPeriod',
            'previousPeriodMatchDayOfWeek',
            'previousYear',
            'previousYearMatchDayOfWeek',
            'custom',
          ]),
        ),
        previousTimeFrame: v.optional(
          v.strictObject({
            predefined: v.picklist([
              'today',
              'yesterday',
              'last7Days',
              'last30Days',
              'last90Days',
              'last12Months',
              'lastCalendarYear',
              'customLookback',
              'customDateRange',
            ]),
            lookbackValue: v.optional(v.nullable(v.number())),
            lookbackUnit: v.optional(
              v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
            ),
            startDate: v.optional(v.nullable(v.string())),
            endDate: v.optional(v.nullable(v.string())),
          }),
        ),
      }),
    ),
    grid: v.optional(
      v.strictObject({
        cols: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)), 24),
        rowHeight: v.optional(v.pipe(v.number(), v.integer(), v.minValue(8)), 40),
      }),
    ),
    projects: v.optional(v.array(v.string())),
    nextUpdate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastUpdated: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    blocks: v.array(
      v.union([
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('metric-explorer'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          factMetricId: v.string(),
          visualizationType: v.picklist(['histogram', 'bigNumber', 'timeseries']),
          valueType: v.picklist(['avg', 'sum']),
          metricAnalysisId: v.string(),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          comparisonMetricAnalysisId: v.optional(v.string()),
          analysisSettings: v.strictObject({
            userIdType: v.string(),
            lookbackDays: v.number(),
            populationType: v.picklist([
              'metric',
              'factTable',
              'exposureQuery',
              'population',
              'segment',
            ]),
            populationId: v.nullable(v.string()),
            additionalNumeratorFilters: v.optional(v.array(v.string())),
            additionalDenominatorFilters: v.optional(v.array(v.string())),
            startDate: v.string(),
            endDate: v.string(),
          }),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('markdown'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          content: v.string(),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('experiment-metadata'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          experimentId: v.string(),
          showDescription: v.boolean(),
          showHypothesis: v.boolean(),
          showVariationImages: v.boolean(),
          variationIds: v.optional(v.array(v.string())),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('experiment-metric'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.string(),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          experimentId: v.string(),
          metricIds: v.array(v.string()),
          variationIds: v.array(v.string()),
          baselineRow: v.number(),
          differenceType: v.picklist(['absolute', 'relative', 'scaled']),
          columnsFilter: v.array(
            v.picklist([
              'Metric & Variation Names',
              'Baseline Average',
              'Variation Averages',
              'Chance to Win',
              'CI Graph',
              'Lift',
            ]),
          ),
          sliceTagsFilter: v.array(v.string()),
          metricTagFilter: v.array(v.string()),
          sortBy: v.union([
            v.picklist(['metrics', 'metricTags', 'significance', 'change']),
            v.null(),
          ]),
          sortDirection: v.union([v.picklist(['asc', 'desc']), v.null()]),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('metric-experiments'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          metricId: v.string(),
          projects: v.array(v.string()),
          experimentSearchString: v.string(),
          differenceType: v.picklist(['absolute', 'relative', 'scaled']),
          bandits: v.boolean(),
          startDateRange: v.optional(
            v.strictObject({
              predefined: v.picklist([
                'today',
                'yesterday',
                'last7Days',
                'last30Days',
                'last90Days',
                'last12Months',
                'lastCalendarYear',
                'customLookback',
                'customDateRange',
              ]),
              lookbackValue: v.optional(v.nullable(v.number())),
              lookbackUnit: v.optional(
                v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
              ),
              startDate: v.optional(v.nullable(v.string())),
              endDate: v.optional(v.nullable(v.string())),
            }),
          ),
          endDateRange: v.optional(
            v.strictObject({
              predefined: v.picklist([
                'today',
                'yesterday',
                'last7Days',
                'last30Days',
                'last90Days',
                'last12Months',
                'lastCalendarYear',
                'customLookback',
                'customDateRange',
              ]),
              lookbackValue: v.optional(v.nullable(v.number())),
              lookbackUnit: v.optional(
                v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
              ),
              startDate: v.optional(v.nullable(v.string())),
              endDate: v.optional(v.nullable(v.string())),
            }),
          ),
          columns: v.optional(v.array(v.strictObject({ id: v.string(), visible: v.boolean() }))),
          globalControlSettings: v.optional(
            v.partial(
              v.strictObject({
                dateRange: v.boolean(),
                projects: v.boolean(),
                experimentSearchString: v.boolean(),
              }),
            ),
          ),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('experiments-scaled-impact'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          dateRange: v.strictObject({
            predefined: v.picklist([
              'today',
              'yesterday',
              'last7Days',
              'last30Days',
              'last90Days',
              'last12Months',
              'lastCalendarYear',
              'customLookback',
              'customDateRange',
            ]),
            lookbackValue: v.optional(v.nullable(v.number())),
            lookbackUnit: v.optional(
              v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
            ),
            startDate: v.optional(v.nullable(v.string())),
            endDate: v.optional(v.nullable(v.string())),
          }),
          projects: v.array(v.string()),
          experimentSearchString: v.optional(v.string()),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          globalControlSettings: v.optional(
            v.partial(
              v.strictObject({
                dateRange: v.boolean(),
                projects: v.boolean(),
                experimentSearchString: v.boolean(),
              }),
            ),
          ),
          metricId: v.string(),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('experiments-win-rate'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          dateRange: v.strictObject({
            predefined: v.picklist([
              'today',
              'yesterday',
              'last7Days',
              'last30Days',
              'last90Days',
              'last12Months',
              'lastCalendarYear',
              'customLookback',
              'customDateRange',
            ]),
            lookbackValue: v.optional(v.nullable(v.number())),
            lookbackUnit: v.optional(
              v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
            ),
            startDate: v.optional(v.nullable(v.string())),
            endDate: v.optional(v.nullable(v.string())),
          }),
          projects: v.array(v.string()),
          experimentSearchString: v.optional(v.string()),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          globalControlSettings: v.optional(
            v.partial(
              v.strictObject({
                dateRange: v.boolean(),
                projects: v.boolean(),
                experimentSearchString: v.boolean(),
              }),
            ),
          ),
          showProjectBreakdown: v.boolean(),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('experiments-status'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          dateRange: v.strictObject({
            predefined: v.picklist([
              'today',
              'yesterday',
              'last7Days',
              'last30Days',
              'last90Days',
              'last12Months',
              'lastCalendarYear',
              'customLookback',
              'customDateRange',
            ]),
            lookbackValue: v.optional(v.nullable(v.number())),
            lookbackUnit: v.optional(
              v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
            ),
            startDate: v.optional(v.nullable(v.string())),
            endDate: v.optional(v.nullable(v.string())),
          }),
          projects: v.array(v.string()),
          experimentSearchString: v.optional(v.string()),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          globalControlSettings: v.optional(
            v.partial(
              v.strictObject({
                dateRange: v.boolean(),
                projects: v.boolean(),
                experimentSearchString: v.boolean(),
              }),
            ),
          ),
          dateGranularity: v.optional(v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year'])),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('experiment-dimension'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.string(),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          experimentId: v.string(),
          dimensionId: v.string(),
          dimensionValues: v.array(v.string()),
          metricIds: v.array(v.string()),
          variationIds: v.array(v.string()),
          baselineRow: v.number(),
          differenceType: v.picklist(['absolute', 'relative', 'scaled']),
          columnsFilter: v.array(
            v.picklist([
              'Metric & Variation Names',
              'Baseline Average',
              'Variation Averages',
              'Chance to Win',
              'CI Graph',
              'Lift',
            ]),
          ),
          metricTagFilter: v.array(v.string()),
          sortBy: v.union([
            v.picklist(['metrics', 'metricTags', 'significance', 'change']),
            v.null(),
          ]),
          sortDirection: v.union([v.picklist(['asc', 'desc']), v.null()]),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('experiment-time-series'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.string(),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          experimentId: v.string(),
          metricId: v.optional(v.string()),
          metricIds: v.array(v.string()),
          variationIds: v.array(v.string()),
          differenceType: v.picklist(['absolute', 'relative', 'scaled']),
          sliceTagsFilter: v.array(v.string()),
          metricTagFilter: v.array(v.string()),
          sortBy: v.union([
            v.picklist(['metrics', 'metricTags', 'significance', 'change']),
            v.null(),
          ]),
          sortDirection: v.union([v.picklist(['asc', 'desc']), v.null()]),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('experiment-traffic'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          experimentId: v.string(),
          showTable: v.boolean(),
          showTimeseries: v.boolean(),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('sql-explorer'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          savedQueryId: v.string(),
          dataVizConfigIndex: v.optional(v.number()),
          blockConfig: v.array(v.string()),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('metric-exploration'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          explorerAnalysisId: v.string(),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          comparisonExplorerAnalysisId: v.optional(v.string()),
          globalControlSettings: v.optional(v.partial(v.strictObject({ dateRange: v.boolean() }))),
          config: v.strictObject({
            datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
            dimensions: v.array(
              v.union([
                v.strictObject({
                  dimensionType: v.literal('date'),
                  column: v.nullable(v.string()),
                  dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                v.strictObject({
                  dimensionType: v.literal('dynamic'),
                  column: v.nullable(v.string()),
                  maxValues: v.number(),
                }),
                v.strictObject({
                  dimensionType: v.literal('static'),
                  column: v.string(),
                  values: v.array(v.string()),
                }),
                v.strictObject({
                  dimensionType: v.literal('slice'),
                  slices: v.array(
                    v.strictObject({
                      name: v.string(),
                      filters: v.array(
                        v.strictObject({
                          operator: v.picklist([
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
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: v.picklist([
              'line',
              'area',
              'timeseries-table',
              'table',
              'bar',
              'stackedBar',
              'horizontalBar',
              'stackedHorizontalBar',
              'bigNumber',
              'rawTable',
            ]),
            dateRange: v.strictObject({
              predefined: v.picklist([
                'today',
                'yesterday',
                'last7Days',
                'last30Days',
                'last90Days',
                'last12Months',
                'lastCalendarYear',
                'customLookback',
                'customDateRange',
              ]),
              lookbackValue: v.optional(v.nullable(v.number())),
              lookbackUnit: v.optional(
                v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
              ),
              startDate: v.optional(v.nullable(v.string())),
              endDate: v.optional(v.nullable(v.string())),
            }),
            showAs: v.optional(
              v.pipe(
                v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
                v.description('Deprecated: use `showAs` on each metric value.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            chartSettings: v.optional(
              v.partial(
                v.strictObject({
                  categoryAxisLabel: v.string(),
                  valueAxisLabel: v.string(),
                  anchorYAxisToZero: v.pipe(
                    v.boolean(),
                    v.description(
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                    ),
                  ),
                  separateValueCharts: v.pipe(
                    v.boolean(),
                    v.description(
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                    ),
                  ),
                }),
              ),
            ),
            type: v.literal('metric'),
            dataset: v.strictObject({
              type: v.literal('metric'),
              values: v.array(
                v.strictObject({
                  name: v.string(),
                  rowFilters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                  type: v.literal('metric'),
                  metricId: v.string(),
                  unit: v.nullable(v.string()),
                  denominatorUnit: v.nullable(v.string()),
                  showAs: v.optional(
                    v.pipe(
                      v.picklist([
                        'total',
                        'per_unit',
                        'percent_of_population',
                        'per_population_member',
                      ]),
                      v.description(
                        "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                      ),
                    ),
                  ),
                }),
              ),
              population: v.optional(
                v.pipe(
                  ExplorationPopulationSchema,
                  v.description(
                    "**Beta** — this field is new and may change in backwards-incompatible ways. A saved Population applied to every metric in the request. Only proportion and mean metrics on the Population's Fact Table are supported, and mean metrics can't use percentile capping; the request is rejected if any metric is incompatible.",
                  ),
                ),
              ),
            }),
          }),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('fact-table-exploration'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          explorerAnalysisId: v.string(),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          comparisonExplorerAnalysisId: v.optional(v.string()),
          globalControlSettings: v.optional(v.partial(v.strictObject({ dateRange: v.boolean() }))),
          config: v.strictObject({
            datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
            dimensions: v.array(
              v.union([
                v.strictObject({
                  dimensionType: v.literal('date'),
                  column: v.nullable(v.string()),
                  dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                v.strictObject({
                  dimensionType: v.literal('dynamic'),
                  column: v.nullable(v.string()),
                  maxValues: v.number(),
                }),
                v.strictObject({
                  dimensionType: v.literal('static'),
                  column: v.string(),
                  values: v.array(v.string()),
                }),
                v.strictObject({
                  dimensionType: v.literal('slice'),
                  slices: v.array(
                    v.strictObject({
                      name: v.string(),
                      filters: v.array(
                        v.strictObject({
                          operator: v.picklist([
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
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: v.picklist([
              'line',
              'area',
              'timeseries-table',
              'table',
              'bar',
              'stackedBar',
              'horizontalBar',
              'stackedHorizontalBar',
              'bigNumber',
              'rawTable',
            ]),
            dateRange: v.strictObject({
              predefined: v.picklist([
                'today',
                'yesterday',
                'last7Days',
                'last30Days',
                'last90Days',
                'last12Months',
                'lastCalendarYear',
                'customLookback',
                'customDateRange',
              ]),
              lookbackValue: v.optional(v.nullable(v.number())),
              lookbackUnit: v.optional(
                v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
              ),
              startDate: v.optional(v.nullable(v.string())),
              endDate: v.optional(v.nullable(v.string())),
            }),
            showAs: v.optional(
              v.pipe(
                v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
                v.description('Deprecated: use `showAs` on each metric value.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            chartSettings: v.optional(
              v.partial(
                v.strictObject({
                  categoryAxisLabel: v.string(),
                  valueAxisLabel: v.string(),
                  anchorYAxisToZero: v.pipe(
                    v.boolean(),
                    v.description(
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                    ),
                  ),
                  separateValueCharts: v.pipe(
                    v.boolean(),
                    v.description(
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                    ),
                  ),
                }),
              ),
            ),
            type: v.literal('fact_table'),
            dataset: v.strictObject({
              type: v.literal('fact_table'),
              factTableId: v.nullable(v.string()),
              values: v.array(
                v.strictObject({
                  name: v.string(),
                  rowFilters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                  type: v.literal('fact_table'),
                  valueType: v.picklist(['unit_count', 'count', 'sum']),
                  valueColumn: v.nullable(v.string()),
                  unit: v.nullable(v.string()),
                }),
              ),
            }),
          }),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('data-source-exploration'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          explorerAnalysisId: v.string(),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          comparisonExplorerAnalysisId: v.optional(v.string()),
          globalControlSettings: v.optional(v.partial(v.strictObject({ dateRange: v.boolean() }))),
          config: v.strictObject({
            datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
            dimensions: v.array(
              v.union([
                v.strictObject({
                  dimensionType: v.literal('date'),
                  column: v.nullable(v.string()),
                  dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                v.strictObject({
                  dimensionType: v.literal('dynamic'),
                  column: v.nullable(v.string()),
                  maxValues: v.number(),
                }),
                v.strictObject({
                  dimensionType: v.literal('static'),
                  column: v.string(),
                  values: v.array(v.string()),
                }),
                v.strictObject({
                  dimensionType: v.literal('slice'),
                  slices: v.array(
                    v.strictObject({
                      name: v.string(),
                      filters: v.array(
                        v.strictObject({
                          operator: v.picklist([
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
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: v.picklist([
              'line',
              'area',
              'timeseries-table',
              'table',
              'bar',
              'stackedBar',
              'horizontalBar',
              'stackedHorizontalBar',
              'bigNumber',
              'rawTable',
            ]),
            dateRange: v.strictObject({
              predefined: v.picklist([
                'today',
                'yesterday',
                'last7Days',
                'last30Days',
                'last90Days',
                'last12Months',
                'lastCalendarYear',
                'customLookback',
                'customDateRange',
              ]),
              lookbackValue: v.optional(v.nullable(v.number())),
              lookbackUnit: v.optional(
                v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
              ),
              startDate: v.optional(v.nullable(v.string())),
              endDate: v.optional(v.nullable(v.string())),
            }),
            showAs: v.optional(
              v.pipe(
                v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
                v.description('Deprecated: use `showAs` on each metric value.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            chartSettings: v.optional(
              v.partial(
                v.strictObject({
                  categoryAxisLabel: v.string(),
                  valueAxisLabel: v.string(),
                  anchorYAxisToZero: v.pipe(
                    v.boolean(),
                    v.description(
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                    ),
                  ),
                  separateValueCharts: v.pipe(
                    v.boolean(),
                    v.description(
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                    ),
                  ),
                }),
              ),
            ),
            type: v.literal('data_source'),
            dataset: v.strictObject({
              type: v.literal('data_source'),
              table: v.string(),
              path: v.string(),
              timestampColumn: v.string(),
              columnTypes: v.record(
                v.string(),
                v.picklist(['string', 'number', 'date', 'boolean', 'other']),
              ),
              values: v.array(
                v.strictObject({
                  name: v.string(),
                  rowFilters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                  type: v.literal('data_source'),
                  valueType: v.picklist(['unit_count', 'count', 'sum']),
                  valueColumn: v.nullable(v.string()),
                  unit: v.nullable(v.string()),
                }),
              ),
            }),
          }),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('sql-exploration'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          explorerAnalysisId: v.string(),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          comparisonExplorerAnalysisId: v.optional(v.string()),
          globalControlSettings: v.optional(v.partial(v.strictObject({ dateRange: v.boolean() }))),
          config: v.strictObject({
            datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
            dimensions: v.array(
              v.union([
                v.strictObject({
                  dimensionType: v.literal('date'),
                  column: v.nullable(v.string()),
                  dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                v.strictObject({
                  dimensionType: v.literal('dynamic'),
                  column: v.nullable(v.string()),
                  maxValues: v.number(),
                }),
                v.strictObject({
                  dimensionType: v.literal('static'),
                  column: v.string(),
                  values: v.array(v.string()),
                }),
                v.strictObject({
                  dimensionType: v.literal('slice'),
                  slices: v.array(
                    v.strictObject({
                      name: v.string(),
                      filters: v.array(
                        v.strictObject({
                          operator: v.picklist([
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
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: v.picklist([
              'line',
              'area',
              'timeseries-table',
              'table',
              'bar',
              'stackedBar',
              'horizontalBar',
              'stackedHorizontalBar',
              'bigNumber',
              'rawTable',
            ]),
            dateRange: v.strictObject({
              predefined: v.picklist([
                'today',
                'yesterday',
                'last7Days',
                'last30Days',
                'last90Days',
                'last12Months',
                'lastCalendarYear',
                'customLookback',
                'customDateRange',
              ]),
              lookbackValue: v.optional(v.nullable(v.number())),
              lookbackUnit: v.optional(
                v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
              ),
              startDate: v.optional(v.nullable(v.string())),
              endDate: v.optional(v.nullable(v.string())),
            }),
            showAs: v.optional(
              v.pipe(
                v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
                v.description('Deprecated: use `showAs` on each metric value.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            chartSettings: v.optional(
              v.partial(
                v.strictObject({
                  categoryAxisLabel: v.string(),
                  valueAxisLabel: v.string(),
                  anchorYAxisToZero: v.pipe(
                    v.boolean(),
                    v.description(
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                    ),
                  ),
                  separateValueCharts: v.pipe(
                    v.boolean(),
                    v.description(
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                    ),
                  ),
                }),
              ),
            ),
            type: v.literal('sql'),
            dataset: v.strictObject({
              type: v.literal('sql'),
              sql: v.string(),
              timestampColumn: v.nullable(v.string()),
              columnTypes: v.record(
                v.string(),
                v.picklist(['string', 'number', 'date', 'boolean', 'other']),
              ),
              values: v.array(
                v.strictObject({
                  name: v.string(),
                  rowFilters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                  type: v.literal('sql'),
                  valueType: v.picklist(['unit_count', 'count', 'sum']),
                  valueColumn: v.nullable(v.string()),
                  unit: v.nullable(v.string()),
                }),
              ),
              hiddenColumns: v.optional(v.array(v.string())),
            }),
          }),
        }),
        v.strictObject({
          organization: v.string(),
          id: v.string(),
          uid: v.string(),
          type: v.literal('funnel-exploration'),
          title: v.string(),
          description: v.string(),
          snapshotId: v.optional(v.string()),
          layout: v.optional(
            v.strictObject({
              x: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
              y: v.pipe(v.number(), v.integer(), v.minValue(0)),
              w: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
              h: v.pipe(v.number(), v.integer(), v.minValue(1)),
              static: v.optional(v.boolean()),
            }),
          ),
          explorerAnalysisId: v.string(),
          comparison: v.optional(
            v.strictObject({
              enabled: v.boolean(),
              mode: v.optional(
                v.picklist([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ]),
              ),
              previousTimeFrame: v.optional(
                v.strictObject({
                  predefined: v.picklist([
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ]),
                  lookbackValue: v.optional(v.nullable(v.number())),
                  lookbackUnit: v.optional(
                    v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
                  ),
                  startDate: v.optional(v.nullable(v.string())),
                  endDate: v.optional(v.nullable(v.string())),
                }),
              ),
            }),
          ),
          comparisonExplorerAnalysisId: v.optional(v.string()),
          globalControlSettings: v.optional(v.partial(v.strictObject({ dateRange: v.boolean() }))),
          config: v.strictObject({
            datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
            dimensions: v.array(
              v.union([
                v.strictObject({
                  dimensionType: v.literal('date'),
                  column: v.nullable(v.string()),
                  dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                v.strictObject({
                  dimensionType: v.literal('dynamic'),
                  column: v.nullable(v.string()),
                  maxValues: v.number(),
                }),
                v.strictObject({
                  dimensionType: v.literal('static'),
                  column: v.string(),
                  values: v.array(v.string()),
                }),
                v.strictObject({
                  dimensionType: v.literal('slice'),
                  slices: v.array(
                    v.strictObject({
                      name: v.string(),
                      filters: v.array(
                        v.strictObject({
                          operator: v.picklist([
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
                          ]),
                          column: v.optional(v.string()),
                          values: v.optional(v.array(v.string())),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: v.picklist([
              'line',
              'area',
              'timeseries-table',
              'table',
              'bar',
              'stackedBar',
              'horizontalBar',
              'stackedHorizontalBar',
              'bigNumber',
              'rawTable',
            ]),
            dateRange: v.strictObject({
              predefined: v.picklist([
                'today',
                'yesterday',
                'last7Days',
                'last30Days',
                'last90Days',
                'last12Months',
                'lastCalendarYear',
                'customLookback',
                'customDateRange',
              ]),
              lookbackValue: v.optional(v.nullable(v.number())),
              lookbackUnit: v.optional(
                v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
              ),
              startDate: v.optional(v.nullable(v.string())),
              endDate: v.optional(v.nullable(v.string())),
            }),
            showAs: v.optional(
              v.pipe(
                v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
                v.description('Deprecated: use `showAs` on each metric value.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            chartSettings: v.optional(
              v.partial(
                v.strictObject({
                  categoryAxisLabel: v.string(),
                  valueAxisLabel: v.string(),
                  anchorYAxisToZero: v.pipe(
                    v.boolean(),
                    v.description(
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                    ),
                  ),
                  separateValueCharts: v.pipe(
                    v.boolean(),
                    v.description(
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                    ),
                  ),
                }),
              ),
            ),
            type: v.literal('funnel'),
            dataset: v.strictObject({
              type: v.literal('funnel'),
              unit: v.nullable(v.string()),
              steps: v.pipe(
                v.array(
                  v.strictObject({
                    name: v.string(),
                    factTableId: v.string(),
                    rowFilters: v.array(
                      v.strictObject({
                        operator: v.picklist([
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
                        ]),
                        column: v.optional(v.string()),
                        values: v.optional(v.array(v.string())),
                      }),
                    ),
                    optional: v.boolean(),
                    conversionWindow: v.optional(
                      v.union([
                        v.strictObject({
                          unit: v.picklist(['weeks', 'days', 'hours', 'minutes']),
                          value: v.pipe(v.number(), v.gtValue(0)),
                        }),
                        v.null(),
                      ]),
                    ),
                  }),
                ),
                v.maxLength(20),
              ),
              concurrencyWindowSeconds: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
              yAxisScale: v.optional(v.picklist(['count', 'percent'])),
            }),
          }),
          linkedFunnelMetricId: v.optional(v.nullable(v.string())),
        }),
      ]),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Dashboard' }),
)

export type Dashboard = v.InferOutput<typeof DashboardSchema>

export const ContextualBanditSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    description: v.optional(v.string()),
    project: v.optional(v.string()),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    tags: v.array(v.string()),
    archived: v.boolean(),
    status: v.picklist(['draft', 'running', 'stopped']),
    dateStarted: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateStopped: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    trackingKey: v.string(),
    hashAttribute: v.string(),
    variations: v.array(
      v.strictObject({
        id: v.string(),
        key: v.string(),
        name: v.string(),
        description: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'pending'])),
      }),
    ),
    datasource: v.string(),
    contextualBanditQueryId: v.string(),
    coverage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
    condition: v.optional(v.string()),
    savedGroups: v.optional(
      v.array(
        v.strictObject({ match: v.picklist(['all', 'none', 'any']), ids: v.array(v.string()) }),
      ),
    ),
    prerequisites: v.optional(v.array(v.strictObject({ id: v.string(), condition: v.string() }))),
    seed: v.string(),
    variationWeights: v.optional(
      v.array(v.strictObject({ variationId: v.string(), weight: v.number() })),
    ),
    currentLeafWeights: v.array(
      v.strictObject({
        leafId: v.pipe(v.number(), v.integer()),
        condition: v.record(v.string(), v.any()),
        weights: v.array(v.strictObject({ variationId: v.string(), weight: v.number() })),
      }),
    ),
    banditVersion: v.pipe(v.number(), v.integer(), v.minValue(0)),
    contextualAttributes: v.array(v.string()),
    decisionMetric: v.optional(v.string()),
    minUsersPerLeaf: v.pipe(v.number(), v.integer(), v.gtValue(0)),
    maxLeaves: v.pipe(v.number(), v.integer(), v.gtValue(0)),
    priorSampleSize: v.pipe(v.number(), v.integer(), v.minValue(0)),
    holdoutPercent: v.pipe(v.number(), v.minValue(0), v.maxValue(0.5)),
    banditModelVersion: v.pipe(v.number(), v.integer(), v.minValue(0)),
    scheduleValue: v.optional(v.number()),
    scheduleUnit: v.optional(v.picklist(['days', 'hours'])),
    burnInValue: v.optional(v.number()),
    burnInUnit: v.optional(v.picklist(['days', 'hours'])),
    conversionWindowValue: v.optional(v.nullable(v.number())),
    conversionWindowUnit: v.optional(v.union([v.picklist(['hours', 'days']), v.null()])),
    stage: v.optional(v.picklist(['explore', 'exploit', 'paused'])),
    stageDateStarted: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    analysisSummary: v.optional(
      v.strictObject({
        snapshotId: v.string(),
        health: v.optional(
          v.strictObject({
            srm: v.nullable(v.number()),
            totalUsers: v.number(),
            multipleExposures: v.optional(v.number()),
            variationIds: v.optional(v.array(v.string())),
          }),
        ),
      }),
    ),
    autoSnapshots: v.optional(v.boolean()),
    nextSnapshotAttempt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    hasVisualChangesets: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'ContextualBandit' }),
)

export type ContextualBandit = v.InferOutput<typeof ContextualBanditSchema>

export const ContextualBanditQuerySchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    datasourceId: v.string(),
    name: v.string(),
    description: v.optional(v.string()),
    userIdType: v.string(),
    query: v.string(),
    targetingAttributeColumns: v.array(v.string()),
  }),
  v.metadata({ ref: 'ContextualBanditQuery' }),
)

export type ContextualBanditQuery = v.InferOutput<typeof ContextualBanditQuerySchema>

export const InterleavingExposureQuerySchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    datasourceId: v.string(),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    description: v.optional(v.string()),
    userIdTypes: v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.length(1)),
    query: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.metadata({ ref: 'InterleavingExposureQuery' }),
)

export type InterleavingExposureQuery = v.InferOutput<typeof InterleavingExposureQuerySchema>

export const InterleavingSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    description: v.optional(v.string()),
    project: v.optional(v.string()),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    tags: v.array(v.string()),
    archived: v.boolean(),
    status: v.picklist(['draft', 'running', 'stopped']),
    dateStarted: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateStopped: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    key: v.pipe(v.string(), v.description('The key your code passes to `interleave()` as `key`')),
    trackingKey: v.pipe(v.string(), v.description('The `experiment_id` recorded in exposures')),
    hashAttribute: v.string(),
    seed: v.string(),
    variations: v.pipe(
      v.strictObject({
        control: v.pipe(
          v.strictObject({
            id: v.string(),
            key: v.string(),
            name: v.string(),
            description: v.optional(v.string()),
            config: v.pipe(v.string(), v.description("The ranker's config, as a JSON string")),
          }),
          v.description('The default ranker.'),
        ),
        treatment: v.pipe(
          v.strictObject({
            id: v.string(),
            key: v.string(),
            name: v.string(),
            description: v.optional(v.string()),
            config: v.pipe(v.string(), v.description("The ranker's config, as a JSON string")),
          }),
          v.description('The ranker being tested against control.'),
        ),
      }),
      v.description('Exactly two rankers, by role.'),
    ),
    jsonSchema: v.union([
      v.pipe(
        v.strictObject({
          schemaType: v.picklist(['schema', 'simple']),
          schema: v.string(),
          simple: v.strictObject({
            type: v.picklist(['object', 'object[]', 'primitive', 'primitive[]']),
            fields: v.array(
              v.strictObject({
                key: v.pipe(v.string(), v.maxCodePoints(64)),
                type: v.picklist(['integer', 'float', 'string', 'boolean']),
                required: v.boolean(),
                default: v.pipe(v.string(), v.maxCodePoints(256)),
                description: v.pipe(v.string(), v.maxCodePoints(10000)),
                enum: v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(256))), v.maxLength(256)),
                min: v.optional(v.number()),
                max: v.optional(v.number()),
                nullable: v.optional(v.boolean()),
                jsonSchema: v.optional(v.string()),
              }),
            ),
            additionalProperties: v.optional(v.boolean()),
            invariants: v.optional(
              v.array(
                v.strictObject({
                  name: v.pipe(v.string(), v.maxCodePoints(128)),
                  rule: v.string(),
                  message: v.pipe(v.string(), v.maxCodePoints(10000)),
                }),
              ),
            ),
          }),
          enabled: v.boolean(),
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
        v.description("Validation schema for the rankers' configs"),
      ),
      v.null(),
    ]),
    datasourceId: v.string(),
    interleavingExposureQueryId: v.string(),
    userIdType: v.string(),
    metrics: v.array(
      v.strictObject({
        id: v.string(),
        analyses: v.pipe(
          v.array(
            v.union([
              v.strictObject({ type: v.literal('paired') }),
              v.strictObject({
                type: v.literal('preference'),
                attribution: v.literal('exposureCount'),
              }),
            ]),
          ),
          v.minLength(1),
        ),
      }),
    ),
    coverage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
    condition: v.optional(v.string()),
    savedGroups: v.optional(
      v.array(
        v.strictObject({ match: v.picklist(['all', 'none', 'any']), ids: v.array(v.string()) }),
      ),
    ),
    prerequisites: v.optional(v.array(v.strictObject({ id: v.string(), condition: v.string() }))),
    environmentSettings: v.record(v.string(), v.strictObject({ enabled: v.boolean() })),
    autoSnapshots: v.optional(v.boolean()),
    nextSnapshotAttempt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Interleaving' }),
)

export type Interleaving = v.InferOutput<typeof InterleavingSchema>

export const InterleavingSnapshotSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    interleavingId: v.string(),
    status: v.picklist(['running', 'success', 'error']),
    error: v.optional(v.string()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    runStarted: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    settings: v.strictObject({
      trackingKey: v.string(),
      datasourceId: v.string(),
      interleavingExposureQueryId: v.string(),
      userIdType: v.string(),
      variations: v.strictObject({
        control: v.strictObject({
          id: v.string(),
          key: v.pipe(v.string(), v.regex(/\S/)),
          name: v.string(),
        }),
        treatment: v.strictObject({
          id: v.string(),
          key: v.pipe(v.string(), v.regex(/\S/)),
          name: v.string(),
        }),
      }),
      metrics: v.array(
        v.strictObject({
          id: v.string(),
          analyses: v.pipe(
            v.array(
              v.union([
                v.strictObject({ type: v.literal('paired') }),
                v.strictObject({
                  type: v.literal('preference'),
                  attribution: v.literal('exposureCount'),
                }),
              ]),
            ),
            v.minLength(1),
          ),
        }),
      ),
      pValueThreshold: v.number(),
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
    results: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            metricId: v.string(),
            analysis: v.union([
              v.strictObject({ type: v.literal('paired') }),
              v.strictObject({
                type: v.literal('preference'),
                attribution: v.literal('exposureCount'),
              }),
            ]),
            users: v.number(),
            denominator: v.number(),
            control: v.strictObject({ value: v.number(), cr: v.number() }),
            treatment: v.strictObject({ value: v.number(), cr: v.number() }),
            test: v.strictObject({
              method: v.pipe(
                v.picklist(['paired_delta_t', 'exact_binomial_sign']),
                v.description(
                  'Which test produced this result. paired_delta_t: paired delta-method t-test on per-user credited rates (paired analysis). exact_binomial_sign: exact binomial sign test over non-tied users with a Clopper-Pearson interval (preference analysis).',
                ),
              ),
              expected: v.number(),
              ci: v.tuple([v.nullable(v.number()), v.nullable(v.number())]),
              pValue: v.nullable(v.number()),
              errorMessage: v.nullable(v.string()),
              pValueErrorMessage: v.union([
                v.picklist([
                  'NUMERICAL_PVALUE_NOT_CONVERGED',
                  'ALPHA_GREATER_THAN_0.5_FOR_SEQUENTIAL_ONE_SIDED_TEST',
                ]),
                v.null(),
              ]),
            }),
          }),
        ),
        v.description('Present once status is success'),
      ),
    ),
    usersExposed: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Distinct units in the exposure query. Absent on snapshots run before this was recorded.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'InterleavingSnapshot' }),
)

export type InterleavingSnapshot = v.InferOutput<typeof InterleavingSnapshotSchema>

export const InterleavingSnapshotStatusSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    status: v.picklist(['running', 'success', 'error']),
    error: v.optional(v.string()),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    runStarted: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    queries: v.array(
      v.strictObject({
        query: v.string(),
        status: v.picklist(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded']),
        name: v.string(),
      }),
    ),
  }),
  v.metadata({ ref: 'InterleavingSnapshotStatus' }),
)

export type InterleavingSnapshotStatus = v.InferOutput<typeof InterleavingSnapshotStatusSchema>

export const CustomFieldSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    description: v.optional(v.string()),
    placeholder: v.optional(v.string()),
    defaultValue: v.optional(
      v.union([
        v.string(),
        v.number(),
        v.boolean(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.array(v.string()),
        v.array(v.number()),
        v.array(v.boolean()),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ]),
    ),
    type: v.picklist([
      'text',
      'textarea',
      'markdown',
      'enum',
      'multiselect',
      'url',
      'number',
      'boolean',
      'date',
      'datetime',
    ]),
    values: v.optional(v.string()),
    creatable: v.optional(v.boolean()),
    required: v.boolean(),
    creator: v.optional(v.string()),
    projects: v.optional(v.array(v.string())),
    sections: v.array(v.picklist(['feature', 'experiment', 'attribute'])),
    active: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'CustomField' }),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const MetricGroupSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    name: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    tags: v.array(v.string()),
    projects: v.array(v.string()),
    metrics: v.array(v.string()),
    datasource: v.string(),
    archived: v.boolean(),
  }),
  v.metadata({ ref: 'MetricGroup' }),
)

export type MetricGroup = v.InferOutput<typeof MetricGroupSchema>

export const TeamSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    createdBy: v.string(),
    description: v.string(),
    role: v.string(),
    limitAccessByEnvironment: v.boolean(),
    environments: v.array(v.string()),
    projectRoles: v.optional(
      v.array(
        v.strictObject({
          role: v.string(),
          limitAccessByEnvironment: v.boolean(),
          environments: v.array(v.string()),
          teams: v.optional(v.array(v.string())),
          additionalRoles: v.optional(
            v.array(
              v.strictObject({
                role: v.string(),
                limitAccessByEnvironment: v.boolean(),
                environments: v.array(v.string()),
              }),
            ),
          ),
          project: v.string(),
        }),
      ),
    ),
    members: v.pipe(v.array(v.string()), v.metadata({ readOnly: true })),
    managedByIdp: v.boolean(),
    managedBy: v.optional(
      v.union([v.strictObject({ type: v.literal('vercel'), resourceId: v.string() })]),
    ),
    defaultProject: v.optional(v.string()),
  }),
  v.metadata({ ref: 'Team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const ExperimentTemplateSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    project: v.optional(v.string()),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    templateMetadata: v.strictObject({
      name: v.string(),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    }),
    type: v.literal('standard'),
    hypothesis: v.optional(v.string()),
    description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
    tags: v.optional(v.array(v.string())),
    customFields: v.optional(v.record(v.string(), v.string())),
    datasource: v.string(),
    exposureQuery: v.pipe(
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description("The ID of one of the data source's assignment queries."),
        ),
        identifierType: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          ),
        ),
      }),
      v.description('The assignment query, grouping its ID with the identifier type analyzed on.'),
    ),
    exposureQueryId: v.pipe(
      v.string(),
      v.description('Deprecated: use `exposureQuery`.'),
      v.metadata({ deprecated: true }),
    ),
    isClusterExperiment: v.optional(v.boolean()),
    clusterSubUnitIdentifier: v.optional(v.string()),
    hashAttribute: v.optional(v.string()),
    fallbackAttribute: v.optional(v.string()),
    disableStickyBucketing: v.optional(v.boolean()),
    goalMetrics: v.optional(v.array(v.string())),
    secondaryMetrics: v.optional(v.array(v.string())),
    guardrailMetrics: v.optional(v.array(v.string())),
    activationMetric: v.optional(v.string()),
    statsEngine: v.picklist(['bayesian', 'frequentist']),
    segment: v.optional(v.string()),
    skipPartialData: v.optional(v.boolean()),
    targeting: v.strictObject({
      coverage: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      savedGroups: v.optional(
        v.array(
          v.strictObject({ match: v.picklist(['all', 'none', 'any']), ids: v.array(v.string()) }),
        ),
      ),
      prerequisites: v.optional(v.array(v.strictObject({ id: v.string(), condition: v.string() }))),
      condition: v.string(),
    }),
    customMetricSlices: v.optional(
      v.array(
        v.strictObject({
          slices: v.array(v.strictObject({ column: v.string(), levels: v.array(v.string()) })),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'ExperimentTemplate' }),
)

export type ExperimentTemplate = v.InferOutput<typeof ExperimentTemplateSchema>

export const AnalyticsExplorationSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    datasource: v.string(),
    status: v.picklist(['running', 'success', 'error']),
    dateStart: v.string(),
    dateEnd: v.string(),
    error: v.optional(v.nullable(v.string())),
    result: v.strictObject({
      rows: v.array(
        v.strictObject({
          dimensions: v.array(v.nullable(v.string())),
          values: v.optional(
            v.array(
              v.strictObject({
                metricId: v.string(),
                numerator: v.nullable(v.number()),
                denominator: v.nullable(v.number()),
              }),
            ),
          ),
          populationCount: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "**Beta** — this field is new and may change in backwards-incompatible ways. Number of units in the dataset's population for this row. Only present when the request has a population; each value's numerator and denominator keep their usual meaning, limited to population members.",
              ),
            ),
          ),
          steps: v.optional(
            v.array(
              v.strictObject({
                count: v.number(),
                timeFromPrevSumHrs: v.nullable(v.number()),
                timeFromPrevSumSquaresHrs: v.nullable(v.number()),
              }),
            ),
          ),
          journey: v.optional(
            v.union([
              v.strictObject({
                kind: v.literal('path'),
                direction: v.picklist(['forward', 'backward']),
                levels: v.array(v.string()),
                count: v.number(),
              }),
              v.strictObject({
                kind: v.literal('committed'),
                direction: v.picklist(['forward', 'backward']),
                stepIndex: v.number(),
                value: v.string(),
                count: v.number(),
              }),
            ]),
          ),
        }),
      ),
      rawRows: v.optional(v.array(v.record(v.string(), v.any()))),
      truncated: v.optional(v.boolean()),
    }),
    config: v.union([
      v.strictObject({
        datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
        dimensions: v.array(
          v.union([
            v.strictObject({
              dimensionType: v.literal('date'),
              column: v.nullable(v.string()),
              dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            v.strictObject({
              dimensionType: v.literal('dynamic'),
              column: v.nullable(v.string()),
              maxValues: v.number(),
            }),
            v.strictObject({
              dimensionType: v.literal('static'),
              column: v.string(),
              values: v.array(v.string()),
            }),
            v.strictObject({
              dimensionType: v.literal('slice'),
              slices: v.array(
                v.strictObject({
                  name: v.string(),
                  filters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: v.picklist([
          'line',
          'area',
          'timeseries-table',
          'table',
          'bar',
          'stackedBar',
          'horizontalBar',
          'stackedHorizontalBar',
          'bigNumber',
          'rawTable',
        ]),
        dateRange: v.strictObject({
          predefined: v.picklist([
            'today',
            'yesterday',
            'last7Days',
            'last30Days',
            'last90Days',
            'last12Months',
            'lastCalendarYear',
            'customLookback',
            'customDateRange',
          ]),
          lookbackValue: v.optional(v.nullable(v.number())),
          lookbackUnit: v.optional(
            v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
          ),
          startDate: v.optional(v.nullable(v.string())),
          endDate: v.optional(v.nullable(v.string())),
        }),
        showAs: v.optional(
          v.pipe(
            v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
            v.description('Deprecated: use `showAs` on each metric value.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        chartSettings: v.optional(
          v.partial(
            v.strictObject({
              categoryAxisLabel: v.string(),
              valueAxisLabel: v.string(),
              anchorYAxisToZero: v.pipe(
                v.boolean(),
                v.description(
                  'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                ),
              ),
              separateValueCharts: v.pipe(
                v.boolean(),
                v.description(
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                ),
              ),
            }),
          ),
        ),
        type: v.literal('metric'),
        dataset: v.strictObject({
          type: v.literal('metric'),
          values: v.array(
            v.strictObject({
              name: v.string(),
              rowFilters: v.array(
                v.strictObject({
                  operator: v.picklist([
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
                  ]),
                  column: v.optional(v.string()),
                  values: v.optional(v.array(v.string())),
                }),
              ),
              type: v.literal('metric'),
              metricId: v.string(),
              unit: v.nullable(v.string()),
              denominatorUnit: v.nullable(v.string()),
              showAs: v.optional(
                v.pipe(
                  v.picklist([
                    'total',
                    'per_unit',
                    'percent_of_population',
                    'per_population_member',
                  ]),
                  v.description(
                    "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                  ),
                ),
              ),
            }),
          ),
          population: v.optional(
            v.pipe(
              ExplorationPopulationSchema,
              v.description(
                "**Beta** — this field is new and may change in backwards-incompatible ways. A saved Population applied to every metric in the request. Only proportion and mean metrics on the Population's Fact Table are supported, and mean metrics can't use percentile capping; the request is rejected if any metric is incompatible.",
              ),
            ),
          ),
        }),
      }),
      v.strictObject({
        datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
        dimensions: v.array(
          v.union([
            v.strictObject({
              dimensionType: v.literal('date'),
              column: v.nullable(v.string()),
              dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            v.strictObject({
              dimensionType: v.literal('dynamic'),
              column: v.nullable(v.string()),
              maxValues: v.number(),
            }),
            v.strictObject({
              dimensionType: v.literal('static'),
              column: v.string(),
              values: v.array(v.string()),
            }),
            v.strictObject({
              dimensionType: v.literal('slice'),
              slices: v.array(
                v.strictObject({
                  name: v.string(),
                  filters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: v.picklist([
          'line',
          'area',
          'timeseries-table',
          'table',
          'bar',
          'stackedBar',
          'horizontalBar',
          'stackedHorizontalBar',
          'bigNumber',
          'rawTable',
        ]),
        dateRange: v.strictObject({
          predefined: v.picklist([
            'today',
            'yesterday',
            'last7Days',
            'last30Days',
            'last90Days',
            'last12Months',
            'lastCalendarYear',
            'customLookback',
            'customDateRange',
          ]),
          lookbackValue: v.optional(v.nullable(v.number())),
          lookbackUnit: v.optional(
            v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
          ),
          startDate: v.optional(v.nullable(v.string())),
          endDate: v.optional(v.nullable(v.string())),
        }),
        showAs: v.optional(
          v.pipe(
            v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
            v.description('Deprecated: use `showAs` on each metric value.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        chartSettings: v.optional(
          v.partial(
            v.strictObject({
              categoryAxisLabel: v.string(),
              valueAxisLabel: v.string(),
              anchorYAxisToZero: v.pipe(
                v.boolean(),
                v.description(
                  'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                ),
              ),
              separateValueCharts: v.pipe(
                v.boolean(),
                v.description(
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                ),
              ),
            }),
          ),
        ),
        type: v.literal('fact_table'),
        dataset: v.strictObject({
          type: v.literal('fact_table'),
          factTableId: v.nullable(v.string()),
          values: v.array(
            v.strictObject({
              name: v.string(),
              rowFilters: v.array(
                v.strictObject({
                  operator: v.picklist([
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
                  ]),
                  column: v.optional(v.string()),
                  values: v.optional(v.array(v.string())),
                }),
              ),
              type: v.literal('fact_table'),
              valueType: v.picklist(['unit_count', 'count', 'sum']),
              valueColumn: v.nullable(v.string()),
              unit: v.nullable(v.string()),
            }),
          ),
        }),
      }),
      v.strictObject({
        datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
        dimensions: v.array(
          v.union([
            v.strictObject({
              dimensionType: v.literal('date'),
              column: v.nullable(v.string()),
              dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            v.strictObject({
              dimensionType: v.literal('dynamic'),
              column: v.nullable(v.string()),
              maxValues: v.number(),
            }),
            v.strictObject({
              dimensionType: v.literal('static'),
              column: v.string(),
              values: v.array(v.string()),
            }),
            v.strictObject({
              dimensionType: v.literal('slice'),
              slices: v.array(
                v.strictObject({
                  name: v.string(),
                  filters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: v.picklist([
          'line',
          'area',
          'timeseries-table',
          'table',
          'bar',
          'stackedBar',
          'horizontalBar',
          'stackedHorizontalBar',
          'bigNumber',
          'rawTable',
        ]),
        dateRange: v.strictObject({
          predefined: v.picklist([
            'today',
            'yesterday',
            'last7Days',
            'last30Days',
            'last90Days',
            'last12Months',
            'lastCalendarYear',
            'customLookback',
            'customDateRange',
          ]),
          lookbackValue: v.optional(v.nullable(v.number())),
          lookbackUnit: v.optional(
            v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
          ),
          startDate: v.optional(v.nullable(v.string())),
          endDate: v.optional(v.nullable(v.string())),
        }),
        showAs: v.optional(
          v.pipe(
            v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
            v.description('Deprecated: use `showAs` on each metric value.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        chartSettings: v.optional(
          v.partial(
            v.strictObject({
              categoryAxisLabel: v.string(),
              valueAxisLabel: v.string(),
              anchorYAxisToZero: v.pipe(
                v.boolean(),
                v.description(
                  'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                ),
              ),
              separateValueCharts: v.pipe(
                v.boolean(),
                v.description(
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                ),
              ),
            }),
          ),
        ),
        type: v.literal('data_source'),
        dataset: v.strictObject({
          type: v.literal('data_source'),
          table: v.string(),
          path: v.string(),
          timestampColumn: v.string(),
          columnTypes: v.record(
            v.string(),
            v.picklist(['string', 'number', 'date', 'boolean', 'other']),
          ),
          values: v.array(
            v.strictObject({
              name: v.string(),
              rowFilters: v.array(
                v.strictObject({
                  operator: v.picklist([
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
                  ]),
                  column: v.optional(v.string()),
                  values: v.optional(v.array(v.string())),
                }),
              ),
              type: v.literal('data_source'),
              valueType: v.picklist(['unit_count', 'count', 'sum']),
              valueColumn: v.nullable(v.string()),
              unit: v.nullable(v.string()),
            }),
          ),
        }),
      }),
      v.strictObject({
        datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
        dimensions: v.array(
          v.union([
            v.strictObject({
              dimensionType: v.literal('date'),
              column: v.nullable(v.string()),
              dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            v.strictObject({
              dimensionType: v.literal('dynamic'),
              column: v.nullable(v.string()),
              maxValues: v.number(),
            }),
            v.strictObject({
              dimensionType: v.literal('static'),
              column: v.string(),
              values: v.array(v.string()),
            }),
            v.strictObject({
              dimensionType: v.literal('slice'),
              slices: v.array(
                v.strictObject({
                  name: v.string(),
                  filters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: v.picklist([
          'line',
          'area',
          'timeseries-table',
          'table',
          'bar',
          'stackedBar',
          'horizontalBar',
          'stackedHorizontalBar',
          'bigNumber',
          'rawTable',
        ]),
        dateRange: v.strictObject({
          predefined: v.picklist([
            'today',
            'yesterday',
            'last7Days',
            'last30Days',
            'last90Days',
            'last12Months',
            'lastCalendarYear',
            'customLookback',
            'customDateRange',
          ]),
          lookbackValue: v.optional(v.nullable(v.number())),
          lookbackUnit: v.optional(
            v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
          ),
          startDate: v.optional(v.nullable(v.string())),
          endDate: v.optional(v.nullable(v.string())),
        }),
        showAs: v.optional(
          v.pipe(
            v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
            v.description('Deprecated: use `showAs` on each metric value.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        chartSettings: v.optional(
          v.partial(
            v.strictObject({
              categoryAxisLabel: v.string(),
              valueAxisLabel: v.string(),
              anchorYAxisToZero: v.pipe(
                v.boolean(),
                v.description(
                  'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                ),
              ),
              separateValueCharts: v.pipe(
                v.boolean(),
                v.description(
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                ),
              ),
            }),
          ),
        ),
        type: v.literal('sql'),
        dataset: v.strictObject({
          type: v.literal('sql'),
          sql: v.string(),
          timestampColumn: v.nullable(v.string()),
          columnTypes: v.record(
            v.string(),
            v.picklist(['string', 'number', 'date', 'boolean', 'other']),
          ),
          values: v.array(
            v.strictObject({
              name: v.string(),
              rowFilters: v.array(
                v.strictObject({
                  operator: v.picklist([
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
                  ]),
                  column: v.optional(v.string()),
                  values: v.optional(v.array(v.string())),
                }),
              ),
              type: v.literal('sql'),
              valueType: v.picklist(['unit_count', 'count', 'sum']),
              valueColumn: v.nullable(v.string()),
              unit: v.nullable(v.string()),
            }),
          ),
          hiddenColumns: v.optional(v.array(v.string())),
        }),
      }),
      v.strictObject({
        datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
        dimensions: v.array(
          v.union([
            v.strictObject({
              dimensionType: v.literal('date'),
              column: v.nullable(v.string()),
              dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            v.strictObject({
              dimensionType: v.literal('dynamic'),
              column: v.nullable(v.string()),
              maxValues: v.number(),
            }),
            v.strictObject({
              dimensionType: v.literal('static'),
              column: v.string(),
              values: v.array(v.string()),
            }),
            v.strictObject({
              dimensionType: v.literal('slice'),
              slices: v.array(
                v.strictObject({
                  name: v.string(),
                  filters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: v.picklist([
          'line',
          'area',
          'timeseries-table',
          'table',
          'bar',
          'stackedBar',
          'horizontalBar',
          'stackedHorizontalBar',
          'bigNumber',
          'rawTable',
        ]),
        dateRange: v.strictObject({
          predefined: v.picklist([
            'today',
            'yesterday',
            'last7Days',
            'last30Days',
            'last90Days',
            'last12Months',
            'lastCalendarYear',
            'customLookback',
            'customDateRange',
          ]),
          lookbackValue: v.optional(v.nullable(v.number())),
          lookbackUnit: v.optional(
            v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
          ),
          startDate: v.optional(v.nullable(v.string())),
          endDate: v.optional(v.nullable(v.string())),
        }),
        showAs: v.optional(
          v.pipe(
            v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
            v.description('Deprecated: use `showAs` on each metric value.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        chartSettings: v.optional(
          v.partial(
            v.strictObject({
              categoryAxisLabel: v.string(),
              valueAxisLabel: v.string(),
              anchorYAxisToZero: v.pipe(
                v.boolean(),
                v.description(
                  'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                ),
              ),
              separateValueCharts: v.pipe(
                v.boolean(),
                v.description(
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                ),
              ),
            }),
          ),
        ),
        type: v.literal('funnel'),
        dataset: v.strictObject({
          type: v.literal('funnel'),
          unit: v.nullable(v.string()),
          steps: v.pipe(
            v.array(
              v.strictObject({
                name: v.string(),
                factTableId: v.string(),
                rowFilters: v.array(
                  v.strictObject({
                    operator: v.picklist([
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
                    ]),
                    column: v.optional(v.string()),
                    values: v.optional(v.array(v.string())),
                  }),
                ),
                optional: v.boolean(),
                conversionWindow: v.optional(
                  v.union([
                    v.strictObject({
                      unit: v.picklist(['weeks', 'days', 'hours', 'minutes']),
                      value: v.pipe(v.number(), v.gtValue(0)),
                    }),
                    v.null(),
                  ]),
                ),
              }),
            ),
            v.maxLength(20),
          ),
          concurrencyWindowSeconds: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
          yAxisScale: v.optional(v.picklist(['count', 'percent'])),
        }),
      }),
      v.strictObject({
        datasource: v.pipe(v.string(), v.description('ID of the datasource to query')),
        dimensions: v.array(
          v.union([
            v.strictObject({
              dimensionType: v.literal('date'),
              column: v.nullable(v.string()),
              dateGranularity: v.picklist(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            v.strictObject({
              dimensionType: v.literal('dynamic'),
              column: v.nullable(v.string()),
              maxValues: v.number(),
            }),
            v.strictObject({
              dimensionType: v.literal('static'),
              column: v.string(),
              values: v.array(v.string()),
            }),
            v.strictObject({
              dimensionType: v.literal('slice'),
              slices: v.array(
                v.strictObject({
                  name: v.string(),
                  filters: v.array(
                    v.strictObject({
                      operator: v.picklist([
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
                      ]),
                      column: v.optional(v.string()),
                      values: v.optional(v.array(v.string())),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: v.picklist([
          'line',
          'area',
          'timeseries-table',
          'table',
          'bar',
          'stackedBar',
          'horizontalBar',
          'stackedHorizontalBar',
          'bigNumber',
          'rawTable',
        ]),
        dateRange: v.strictObject({
          predefined: v.picklist([
            'today',
            'yesterday',
            'last7Days',
            'last30Days',
            'last90Days',
            'last12Months',
            'lastCalendarYear',
            'customLookback',
            'customDateRange',
          ]),
          lookbackValue: v.optional(v.nullable(v.number())),
          lookbackUnit: v.optional(
            v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
          ),
          startDate: v.optional(v.nullable(v.string())),
          endDate: v.optional(v.nullable(v.string())),
        }),
        showAs: v.optional(
          v.pipe(
            v.picklist(['total', 'per_unit', 'percent_of_population', 'per_population_member']),
            v.description('Deprecated: use `showAs` on each metric value.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        chartSettings: v.optional(
          v.partial(
            v.strictObject({
              categoryAxisLabel: v.string(),
              valueAxisLabel: v.string(),
              anchorYAxisToZero: v.pipe(
                v.boolean(),
                v.description(
                  'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                ),
              ),
              separateValueCharts: v.pipe(
                v.boolean(),
                v.description(
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                ),
              ),
            }),
          ),
        ),
        type: v.literal('journey'),
        dataset: v.strictObject({
          type: v.literal('journey'),
          factTableId: v.nullable(v.string()),
          unit: v.nullable(v.string()),
          stepColumns: v.pipe(v.array(v.string()), v.maxLength(3)),
          stepGroups: v.optional(
            v.pipe(
              v.array(v.strictObject({ column: v.string(), pattern: v.string() })),
              v.maxLength(25),
            ),
          ),
          anchorStepValues: v.union([v.array(v.string()), v.null()]),
          direction: v.picklist(['forward', 'backward']),
          rowFilters: v.array(
            v.strictObject({
              operator: v.picklist([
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
              ]),
              column: v.optional(v.string()),
              values: v.optional(v.array(v.string())),
            }),
          ),
          path: v.pipe(v.array(v.strictObject({ value: v.string() })), v.maxLength(15)),
          lookaheadDepth: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4)),
          optionsPerStep: v.array(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(50))),
          heightScale: v.optional(v.picklist(['relative', 'absolute'])),
        }),
      }),
    ]),
  }),
  v.metadata({ ref: 'AnalyticsExploration' }),
)

export type AnalyticsExploration = v.InferOutput<typeof AnalyticsExplorationSchema>

export const RampScheduleTemplateSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    steps: v.array(
      v.strictObject({
        interval: v.pipe(
          v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
          v.description(
            "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
          ),
        ),
        approvalNotes: v.optional(v.nullable(v.string())),
        monitored: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
            ),
          ),
        ),
        holdConditions: v.optional(
          v.partial(
            v.strictObject({
              minSampleSize: v.pipe(v.number(), v.integer(), v.gtValue(0)),
              requiresApproval: v.boolean(),
            }),
          ),
        ),
        actions: v.array(
          v.strictObject({
            targetType: v.literal('feature-rule'),
            targetId: v.string(),
            patch: v.strictObject({
              ruleId: v.string(),
              coverage: v.optional(
                v.pipe(
                  v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
                  v.description(
                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  ),
                ),
              ),
              condition: v.optional(v.nullable(v.string())),
              savedGroups: v.optional(
                v.union([
                  v.array(
                    v.strictObject({
                      match: v.picklist(['all', 'none', 'any']),
                      ids: v.array(v.string()),
                    }),
                  ),
                  v.null(),
                ]),
              ),
              prerequisites: v.optional(
                v.union([
                  v.array(v.strictObject({ id: v.string(), condition: v.string() })),
                  v.null(),
                ]),
              ),
              allEnvironments: v.optional(v.nullable(v.boolean())),
              environments: v.optional(v.union([v.array(v.string()), v.null()])),
              enabled: v.optional(v.nullable(v.boolean())),
              force: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    "Ignored: templates never carry force values. Accepted so a schedule's steps can be copied into a template.",
                  ),
                ),
              ),
            }),
          }),
        ),
      }),
    ),
    endPatch: v.optional(
      v.partial(
        v.strictObject({
          coverage: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          condition: v.string(),
          savedGroups: v.array(
            v.strictObject({ match: v.picklist(['all', 'none', 'any']), ids: v.array(v.string()) }),
          ),
          prerequisites: v.array(v.strictObject({ id: v.string(), condition: v.string() })),
          allEnvironments: v.boolean(),
          environments: v.array(v.string()),
        }),
      ),
    ),
    official: v.optional(v.boolean()),
    monitoringConfig: v.optional(
      v.union([
        v.strictObject({
          datasourceId: v.string(),
          guardrailMetricIds: v.pipe(v.array(v.string()), v.minLength(1)),
          signalMetricIds: v.optional(v.array(v.string())),
          updateScheduleMinutes: v.optional(
            v.union([v.pipe(v.number(), v.minValue(10)), v.null()]),
          ),
          monitoringMode: v.optional(v.picklist(['auto', 'manual'])),
          autoUpdate: v.optional(v.boolean()),
          srmAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
          noTrafficAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
          noTrafficGracePeriodHours: v.optional(
            v.pipe(
              v.union([v.pipe(v.number(), v.gtValue(0)), v.null()]),
              v.description(
                'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
              ),
            ),
          ),
          multipleExposureAction: v.optional(v.picklist(['rollback', 'hold', 'warn'])),
          exposureQuery: v.pipe(
            v.strictObject({
              id: v.pipe(
                v.string(),
                v.description("The ID of one of the data source's assignment queries."),
              ),
              identifierType: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                ),
              ),
            }),
            v.description(
              'The assignment query, grouping its ID with the identifier type analyzed on.',
            ),
          ),
          exposureQueryId: v.pipe(
            v.string(),
            v.description('Deprecated: use `exposureQuery`.'),
            v.metadata({ deprecated: true }),
          ),
        }),
        v.null(),
      ]),
    ),
    lockdownConfig: v.optional(
      v.union([v.strictObject({ mode: v.picklist(['none', 'locked']) }), v.null()]),
    ),
    order: v.pipe(
      v.number(),
      v.description('Manual display order within the org (read-only; managed via the app).'),
    ),
  }),
  v.metadata({ ref: 'RampScheduleTemplate' }),
)

export type RampScheduleTemplate = v.InferOutput<typeof RampScheduleTemplateSchema>

export const LearningSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    authors: v.array(v.string()),
    title: v.string(),
    text: v.string(),
    tags: v.array(v.string()),
    supportingExperimentIds: v.array(v.string()),
    contradictingExperimentIds: v.array(v.string()),
    projects: v.array(v.string()),
    status: v.string(),
    source: v.picklist(['ai', 'manual', 'api']),
  }),
  v.metadata({ ref: 'Learning' }),
)

export type Learning = v.InferOutput<typeof LearningSchema>

export const HoldoutSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    description: v.pipe(v.string(), v.maxCodePoints(10000)),
    projects: v.pipe(
      v.array(v.string()),
      v.description('Project IDs this Holdout applies to. An empty array means All Projects.'),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    tags: v.array(v.string()),
    archived: v.boolean(),
    stage: v.pipe(
      v.picklist(['draft', 'running', 'analysis-period', 'stopped']),
      v.description(
        'Lifecycle stage of the Holdout. Use the start, start-analysis, and stop endpoints to move through the lifecycle.',
      ),
    ),
    trackingKey: v.string(),
    experimentId: v.pipe(
      v.string(),
      v.description(
        "ID of the companion experiment that stores this Holdout's analysis. Use it with the experiment results endpoints (e.g. GET /experiments/{experimentId}/results). Pass phase=0 for results across the whole Holdout period, or phase=1 for results limited to the analysis period.",
      ),
    ),
    skipAsDefaultHoldout: v.pipe(
      v.boolean(),
      v.description(
        'When true, this Holdout is not selected automatically when creating Feature Flags or experiments in Projects assigned to the Holdout.',
      ),
    ),
    holdoutSize: v.pipe(
      v.pipe(v.number(), v.gtValue(0), v.maxValue(0.5)),
      v.description(
        'Proportion of traffic placed in the holdout group (e.g. 0.05 for 5%). An equally sized comparison group is sampled from the remaining traffic for measurement, so 2× this value enters the holdout experiment in total. Must be greater than 0 and at most 0.5.',
      ),
    ),
    hashAttribute: v.pipe(
      v.string(),
      v.description('Attribute used to assign users to the Holdout.'),
    ),
    targetingCondition: v.pipe(v.string(), v.description('Targeting condition as a JSON string.')),
    savedGroupTargeting: v.optional(
      v.array(
        v.strictObject({ match: v.picklist(['all', 'none', 'any']), ids: v.array(v.string()) }),
      ),
    ),
    datasourceId: v.string(),
    assignmentQuery: v.pipe(
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description("The ID of one of the data source's assignment queries."),
        ),
        identifierType: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          ),
        ),
      }),
      v.description('The assignment query, grouping its ID with the identifier type analyzed on.'),
    ),
    assignmentQueryId: v.pipe(
      v.string(),
      v.description('Deprecated: use `assignmentQuery`.'),
      v.metadata({ deprecated: true }),
    ),
    goalMetrics: v.array(v.string()),
    secondaryMetrics: v.array(v.string()),
    statsEngine: v.optional(
      v.pipe(
        v.picklist(['bayesian', 'frequentist']),
        v.description('Statistics engine used to analyze this Holdout.'),
      ),
    ),
    variations: v.array(
      v.strictObject({
        variationId: v.string(),
        key: v.string(),
        name: v.string(),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(10000))),
      }),
    ),
    environments: v.pipe(
      v.record(
        v.string(),
        v.strictObject({
          enabled: v.pipe(
            v.boolean(),
            v.description('Whether the Holdout is active in this environment.'),
          ),
        }),
      ),
      v.description(
        'Per-environment state, keyed by environment ID. Environments not present are disabled.',
      ),
    ),
    linkedFeatures: v.pipe(
      v.array(
        v.strictObject({
          id: v.string(),
          dateAdded: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      v.description(
        'Feature Flags held out by this Holdout. Manage these through the Feature Flag endpoints.',
      ),
    ),
    linkedExperiments: v.pipe(
      v.array(
        v.strictObject({
          id: v.string(),
          dateAdded: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      v.description(
        'Experiments held out by this Holdout. Manage these through the experiment endpoints.',
      ),
    ),
    dateStarted: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    analysisStartDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the Holdout entered its analysis period.'),
      ),
    ),
    dateStopped: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    statusUpdateSchedule: v.optional(
      v.union([
        v.pipe(
          v.partial(
            v.strictObject({
              startAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'ISO datetime to move the Holdout from `draft` to `running`. Must be in the future while the Holdout is still a draft.',
                ),
              ),
              startAnalysisPeriodAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'ISO datetime to move the Holdout from `running` to `analysis-period`. Requires `startAt` while the Holdout is still a draft.',
                ),
              ),
              stopAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'ISO datetime to stop the Holdout. Requires `startAnalysisPeriodAt` unless the analysis period has already begun.',
                ),
              ),
            }),
          ),
          v.description(
            'Automatic stage transitions for the Holdout. Dates must be consecutive: `startAt` before `startAnalysisPeriodAt` before `stopAt`. Send `null` to delete the schedule.',
          ),
        ),
        v.null(),
      ]),
    ),
    nextScheduledStatusUpdate: v.optional(
      v.union([
        v.pipe(
          v.strictObject({
            type: v.picklist(['start', 'startAnalysisPeriod', 'stop']),
            date: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
          v.description('The next stage transition that will run automatically.'),
        ),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'Holdout' }),
)

export type Holdout = v.InferOutput<typeof HoldoutSchema>

export const AutoRunSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    source: v.picklist(['cli-wizard', 'skill', 'eppo-import']),
    agent: v.nullable(v.string()),
    createdBy: v.pipe(v.nullable(v.string()), v.description('Id of the user who ran the wizard')),
    metadata: v.pipe(
      v.record(
        v.string(),
        v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.number(), v.boolean(), v.null()]),
      ),
      v.description(
        'What the wizard learned about the environment it ran in — language, packageManager, framework, versions. Open by design; do not rely on any single key being present',
      ),
    ),
    artifacts: v.array(
      v.strictObject({
        kind: v.picklist([
          'sdk-connection',
          'feature',
          'experiment',
          'attribute',
          'metric',
          'fact-table',
          'saved-group',
          'environment',
          'tag',
        ]),
        id: v.string(),
        label: v.string(),
        by: v.picklist(['developer', 'growthbook']),
        detail: v.nullable(v.string()),
        externalId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Id in the system this was imported from, when it was imported'),
          ),
        ),
        action: v.optional(
          v.pipe(
            v.picklist(['created', 'updated', 'existing', 'deleted', 'failed']),
            v.description('What the run did to this object'),
          ),
        ),
        dateCreated: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    ),
    checks: v.array(
      v.strictObject({
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        ok: v.boolean(),
        required: v.boolean(),
      }),
    ),
    outcome: v.union([v.picklist(['completed', 'partial', 'failed']), v.null()]),
    failureReason: v.nullable(v.string()),
    dateCompleted: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    url: v.pipe(
      v.string(),
      v.description(
        "Absolute URL of the run's page in the app. Built server-side so callers never guess the app origin",
      ),
    ),
  }),
  v.metadata({ ref: 'AutoRun' }),
)

export type AutoRun = v.InferOutput<typeof AutoRunSchema>

export const PopulationSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    projects: v.array(v.string()),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    name: v.string(),
    description: v.string(),
    datasource: v.string(),
    userIdTypes: v.array(v.string()),
    steps: v.array(
      v.strictObject({
        source: v.union([
          v.strictObject({ type: v.literal('factTable'), factTableId: v.string() }),
        ]),
        rowFilters: v.array(
          v.strictObject({
            operator: v.picklist([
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
            ]),
            column: v.optional(v.string()),
            values: v.optional(v.array(v.string())),
          }),
        ),
        aggregateFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Conditions on each unit\'s total within the queried date range, such as ">=3" or ">=3,<10". Requires aggregateFilterColumn',
            ),
          ),
        ),
        aggregateFilterColumn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Numeric column to total, or "$$count" to count rows. Requires aggregateFilter',
            ),
          ),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'Population' }),
)

export type Population = v.InferOutput<typeof PopulationSchema>

export const WebhookSecretSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    key: v.string(),
    description: v.optional(v.string()),
    allowedOrigins: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Origins the secret may be sent to. Empty allows any.'),
      ),
    ),
  }),
  v.metadata({ ref: 'WebhookSecret' }),
)

export type WebhookSecret = v.InferOutput<typeof WebhookSecretSchema>

export const SdkWebhookSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    name: v.string(),
    endpoint: v.string(),
    sdkConnections: v.array(v.string()),
    httpMethod: v.picklist(['GET', 'PUT', 'POST', 'DELETE', 'PURGE', 'PATCH']),
    payloadFormat: v.picklist([
      'standard',
      'standard-no-payload',
      'sdkPayload',
      'edgeConfig',
      'edgeConfigUnescaped',
      'vercelNativeIntegration',
      'none',
    ]),
    payloadKey: v.optional(v.string()),
    headers: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'JSON-encoded object of extra headers. Only returned by GET, to callers who can edit the webhook.',
        ),
      ),
    ),
    signingKey: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Used to verify the signature header. Only returned by GET, to callers who can edit the webhook.',
        ),
      ),
    ),
    lastSuccess: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    error: v.string(),
    consecutiveFailures: v.number(),
    disabled: v.pipe(
      v.boolean(),
      v.description('Set after repeated failures; changing the endpoint clears it'),
    ),
    timeoutSeconds: v.pipe(
      v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
      v.description(
        'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
      ),
    ),
  }),
  v.metadata({ ref: 'SdkWebhook' }),
)

export type SdkWebhook = v.InferOutput<typeof SdkWebhookSchema>

export const ConfirmationHeldSchema = v.pipe(
  v.strictObject({ confirmation: ConfirmationSchema, message: v.string() }),
  v.metadata({ ref: 'ConfirmationHeld' }),
)

export type ConfirmationHeld = v.InferOutput<typeof ConfirmationHeldSchema>

export const ExperimentSnapshotSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    experiment: v.string(),
    status: v.pipe(
      v.picklist(['queued', 'running', 'success', 'error']),
      v.description(
        '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
      ),
    ),
    error: v.optional(
      v.pipe(
        v.string(),
        v.description('Why the update failed. Present only when "status" is "error"'),
      ),
    ),
    updateScope: v.pipe(
      v.picklist(['all_metrics', 'new_metrics']),
      v.description(
        '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
      ),
    ),
  }),
  v.metadata({ ref: 'ExperimentSnapshot' }),
)

export type ExperimentSnapshot = v.InferOutput<typeof ExperimentSnapshotSchema>

export const VisualChangeSchema = v.pipe(
  v.strictObject({
    id: v.optional(v.string()),
    description: v.optional(v.string()),
    css: v.optional(v.string()),
    js: v.optional(v.string()),
    variation: v.string(),
    domMutations: v.optional(
      v.array(
        v.strictObject({
          selector: v.string(),
          action: v.picklist(['append', 'set', 'remove']),
          attribute: v.string(),
          value: v.optional(v.string()),
          parentSelector: v.optional(v.string()),
          insertBeforeSelector: v.optional(v.string()),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'VisualChange' }),
)

export type VisualChange = v.InferOutput<typeof VisualChangeSchema>

export const FeatureDefinitionSchema = v.pipe(
  v.strictObject({
    defaultValue: v.union([
      v.string(),
      v.number(),
      v.array(v.any()),
      v.record(v.string(), v.any()),
      v.null(),
    ]),
    rules: v.optional(
      v.array(
        v.partial(
          v.strictObject({
            force: v.union([
              v.string(),
              v.number(),
              v.array(v.any()),
              v.record(v.string(), v.any()),
              v.null(),
            ]),
            weights: v.array(v.number()),
            variations: v.array(
              v.union([
                v.string(),
                v.number(),
                v.array(v.any()),
                v.record(v.string(), v.any()),
                v.null(),
              ]),
            ),
            hashAttribute: v.string(),
            namespace: v.pipe(v.array(v.union([v.number(), v.string()])), v.length(3)),
            key: v.string(),
            coverage: v.number(),
            condition: v.record(v.string(), v.any()),
          }),
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FeatureDefinition' }),
)

export type FeatureDefinition = v.InferOutput<typeof FeatureDefinitionSchema>

export const ApiErrorConflictDetailsSchema = v.pipe(
  v.strictObject({ conflicts: v.array(v.any()) }),
  v.metadata({ ref: 'ApiErrorConflictDetails' }),
)

export type ApiErrorConflictDetails = v.InferOutput<typeof ApiErrorConflictDetailsSchema>

export const ApiErrorChecklistIncompleteDetailsSchema = v.pipe(
  v.strictObject({
    remainingChecklistItems: v.array(
      v.strictObject({
        key: v.string(),
        required: v.boolean(),
        status: v.picklist(['complete', 'incomplete']),
        manual: v.boolean(),
        reason: v.string(),
        hardBlock: v.optional(v.boolean()),
      }),
    ),
  }),
  v.metadata({ ref: 'ApiErrorChecklistIncompleteDetails' }),
)

export type ApiErrorChecklistIncompleteDetails = v.InferOutput<
  typeof ApiErrorChecklistIncompleteDetailsSchema
>

export const ApiErrorPendingDraftPublishFailedDetailsSchema = v.pipe(
  v.strictObject({
    failedFeatureDrafts: v.array(
      v.strictObject({
        featureId: v.string(),
        revisionVersion: v.number(),
        reason: v.picklist(['merge-conflict', 'needs-rebase', 'needs-approval', 'publish-error']),
      }),
    ),
  }),
  v.metadata({ ref: 'ApiErrorPendingDraftPublishFailedDetails' }),
)

export type ApiErrorPendingDraftPublishFailedDetails = v.InferOutput<
  typeof ApiErrorPendingDraftPublishFailedDetailsSchema
>

export const ApiErrorInvalidStatusDetailsSchema = v.pipe(
  v.strictObject({ currentStatus: v.string(), expectedStatuses: v.array(v.string()) }),
  v.metadata({ ref: 'ApiErrorInvalidStatusDetails' }),
)

export type ApiErrorInvalidStatusDetails = v.InferOutput<typeof ApiErrorInvalidStatusDetailsSchema>

export const ApiErrorRequiresFullRefreshDetailsSchema = v.pipe(
  v.strictObject({ reason: v.string() }),
  v.metadata({ ref: 'ApiErrorRequiresFullRefreshDetails' }),
)

export type ApiErrorRequiresFullRefreshDetails = v.InferOutput<
  typeof ApiErrorRequiresFullRefreshDetailsSchema
>

export const ApiErrorDimensionAlreadyUpToDateDetailsSchema = v.pipe(
  v.strictObject({ overallResultsAsOf: v.string() }),
  v.metadata({ ref: 'ApiErrorDimensionAlreadyUpToDateDetails' }),
)

export type ApiErrorDimensionAlreadyUpToDateDetails = v.InferOutput<
  typeof ApiErrorDimensionAlreadyUpToDateDetailsSchema
>

export const ApiErrorMetricsAlreadyUpToDateDetailsSchema = v.pipe(
  v.strictObject({
    latestSnapshotId: v.pipe(
      v.string(),
      v.description('The snapshot of the latest Overall Results'),
    ),
  }),
  v.metadata({ ref: 'ApiErrorMetricsAlreadyUpToDateDetails' }),
)

export type ApiErrorMetricsAlreadyUpToDateDetails = v.InferOutput<
  typeof ApiErrorMetricsAlreadyUpToDateDetailsSchema
>

export const ApiErrorSnapshotInProgressDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      snapshotId: v.pipe(
        v.string(),
        v.description(
          "The snapshot of the update. Poll it to know its status. Absent when it isn't known",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ApiErrorSnapshotInProgressDetails' }),
)

export type ApiErrorSnapshotInProgressDetails = v.InferOutput<
  typeof ApiErrorSnapshotInProgressDetailsSchema
>

export const ApiErrorNewMetricsUpdateUnavailableDetailsSchema = v.pipe(
  v.strictObject({
    reason: v.picklist([
      'no_base_snapshot',
      'not_latest_phase',
      'phase_ended',
      'unsupported_experiment_type',
      'unsupported_data_source',
      'incremental_pipeline',
      'metric_not_supported',
      'settings_changed',
      'analysis_dates_changed',
      'base_incomplete',
    ]),
  }),
  v.metadata({ ref: 'ApiErrorNewMetricsUpdateUnavailableDetails' }),
)

export type ApiErrorNewMetricsUpdateUnavailableDetails = v.InferOutput<
  typeof ApiErrorNewMetricsUpdateUnavailableDetailsSchema
>

export const ApiErrorInvalidTrackingKeyDetailsSchema = v.pipe(
  v.strictObject({ pattern: v.string(), example: v.string() }),
  v.metadata({ ref: 'ApiErrorInvalidTrackingKeyDetails' }),
)

export type ApiErrorInvalidTrackingKeyDetails = v.InferOutput<
  typeof ApiErrorInvalidTrackingKeyDetailsSchema
>

export const ApiErrorChangesConflictDetailsSchema = v.pipe(
  v.strictObject({
    fields: v.array(v.string()),
    featureIds: v.array(v.string()),
    urlRedirectIds: v.array(v.string()),
    visualChangesetIds: v.array(v.string()),
  }),
  v.metadata({ ref: 'ApiErrorChangesConflictDetails' }),
)

export type ApiErrorChangesConflictDetails = v.InferOutput<
  typeof ApiErrorChangesConflictDetailsSchema
>

export const ApiErrorUnscopedRuleDetailsSchema = v.pipe(
  v.strictObject({ ruleIds: v.array(v.string()) }),
  v.metadata({ ref: 'ApiErrorUnscopedRuleDetails' }),
)

export type ApiErrorUnscopedRuleDetails = v.InferOutput<typeof ApiErrorUnscopedRuleDetailsSchema>

export const ApiErrorCustomHookErrorDetailsSchema = v.pipe(
  v.strictObject({
    hooks: v.array(
      v.strictObject({
        hookName: v.string(),
        rejected: v.boolean(),
        message: v.string(),
        stack: v.optional(v.string()),
        log: v.optional(v.string()),
      }),
    ),
  }),
  v.metadata({ ref: 'ApiErrorCustomHookErrorDetails' }),
)

export type ApiErrorCustomHookErrorDetails = v.InferOutput<
  typeof ApiErrorCustomHookErrorDetailsSchema
>

export const BypassedGatesSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.string(),
      v.description(
        'The gate that was bypassed (e.g. "approval-required", "stale-base", "schema-break").',
      ),
    ),
    outcome: v.literal('bypassed'),
    via: v.pipe(
      v.picklist([
        'ignoreWarnings',
        'skipSchemaValidation',
        'skipHooks',
        'bypassApprovalPermission',
        'restApiBypassesReviews',
        'revertsBypassApproval',
        'skipChecklist',
      ]),
      v.description(
        "How the gate was bypassed. The value identifies a request field (`ignoreWarnings`, `skipSchemaValidation`, or `skipHooks`), the caller's permission (`bypassApprovalPermission`), or an organization setting (`restApiBypassesReviews`, or `revertsBypassApproval` on a revert).",
      ),
    ),
  }),
  v.metadata({ ref: 'bypassedGates' }),
)

export type BypassedGates = v.InferOutput<typeof BypassedGatesSchema>

export const FeaturesSchema = v.pipe(
  v.pipe(
    v.record(
      v.string(),
      v.strictObject({
        featureId: v.pipe(v.string(), v.description('The feature key')),
        isStale: v.pipe(
          v.boolean(),
          v.description(
            'Whether the feature is considered stale overall (all enabled environments are stale). Always false when neverStale is true.',
          ),
        ),
        staleReason: v.pipe(
          v.union([
            v.picklist([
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
            ]),
            v.null(),
          ]),
          v.description(
            "Reason for the feature's stale or non-stale status. `never-stale` when stale detection is disabled. Non-stale reasons: `recently-updated`, `active-draft`, `has-dependents`, `temp-rollout` (a rule serves a recently stopped experiment's released variation). Stale reasons: `no-rules`, `rules-one-sided`, `abandoned-draft`, `toggled-off`, `old-temp-rollout` (the environment only serves the released variation of an experiment stopped more than 30 days ago). Null when non-stale with no single cause (see staleByEnv).\n",
          ),
        ),
        neverStale: v.pipe(
          v.boolean(),
          v.description('When true the feature is permanently excluded from stale detection.'),
        ),
        staleByEnv: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.strictObject({
                isStale: v.pipe(v.boolean(), v.description('Whether this environment is stale')),
                reason: v.pipe(
                  v.union([
                    v.picklist([
                      'no-rules',
                      'rules-one-sided',
                      'abandoned-draft',
                      'toggled-off',
                      'active-experiment',
                      'temp-rollout',
                      'old-temp-rollout',
                      'has-rules',
                      'recently-updated',
                      'active-draft',
                      'has-dependents',
                    ]),
                    v.null(),
                  ]),
                  v.description('Reason for the stale status in this environment'),
                ),
                evaluatesTo: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The deterministic value this feature evaluates to in this environment. Uses the same raw string encoding as `feature.defaultValue`. Only present when the value is deterministic or the environment is toggled off.\n',
                    ),
                  ),
                ),
                tempRollout: v.optional(
                  v.pipe(
                    v.picklist(['temp-rollout', 'old-temp-rollout']),
                    v.description(
                      "Present when a reachable rule still serves a stopped experiment's released variation (a temporary rollout that can be cleaned up). `old-temp-rollout` once the experiment has been stopped for more than 30 days.\n",
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              'Per-environment staleness breakdown, keyed by environment ID. Present when environments exist and neverStale is false.',
            ),
          ),
        ),
      }),
    ),
    v.description(
      'Map of feature ID to stale status. Only requested features that were found and readable are included.',
    ),
  ),
  v.metadata({ ref: 'features' }),
)

export type Features = v.InferOutput<typeof FeaturesSchema>

export const ConflictsSchema = v.pipe(
  v.strictObject({
    name: v.string(),
    key: v.string(),
    resolved: v.boolean(),
    base: v.string(),
    live: v.string(),
    revision: v.string(),
  }),
  v.metadata({ ref: 'conflicts' }),
)

export type Conflicts = v.InferOutput<typeof ConflictsSchema>

export const ResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      defaultValue: v.string(),
      rules: v.array(
        v.union([
          v.strictObject({
            description: v.pipe(v.string(), v.maxCodePoints(10000)),
            condition: v.optional(v.string()),
            id: v.string(),
            allEnvironments: v.boolean(),
            environments: v.optional(v.array(v.string())),
            allProjects: v.optional(v.boolean()),
            projects: v.optional(v.array(v.string())),
            enabled: v.optional(v.boolean()),
            scheduleRules: v.optional(
              v.array(v.strictObject({ timestamp: v.nullable(v.string()), enabled: v.boolean() })),
            ),
            savedGroups: v.optional(
              v.array(
                v.strictObject({
                  match: v.picklist(['all', 'none', 'any']),
                  ids: v.array(v.string()),
                }),
              ),
            ),
            prerequisites: v.optional(
              v.array(v.strictObject({ id: v.string(), condition: v.string() })),
            ),
            scheduleType: v.optional(v.picklist(['none', 'schedule', 'ramp'])),
            type: v.literal('force'),
            value: v.string(),
            sparse: v.optional(v.boolean()),
          }),
          v.strictObject({
            description: v.pipe(v.string(), v.maxCodePoints(10000)),
            condition: v.optional(v.string()),
            id: v.string(),
            allEnvironments: v.boolean(),
            environments: v.optional(v.array(v.string())),
            allProjects: v.optional(v.boolean()),
            projects: v.optional(v.array(v.string())),
            enabled: v.optional(v.boolean()),
            scheduleRules: v.optional(
              v.array(v.strictObject({ timestamp: v.nullable(v.string()), enabled: v.boolean() })),
            ),
            savedGroups: v.optional(
              v.array(
                v.strictObject({
                  match: v.picklist(['all', 'none', 'any']),
                  ids: v.array(v.string()),
                }),
              ),
            ),
            prerequisites: v.optional(
              v.array(v.strictObject({ id: v.string(), condition: v.string() })),
            ),
            scheduleType: v.optional(v.picklist(['none', 'schedule', 'ramp'])),
            type: v.literal('rollout'),
            value: v.string(),
            sparse: v.optional(v.boolean()),
            coverage: v.number(),
            hashAttribute: v.string(),
            fallbackAttribute: v.optional(v.string()),
            seed: v.optional(v.string()),
            hashVersion: v.optional(v.union([v.literal(1), v.literal(2)])),
          }),
          v.strictObject({
            description: v.pipe(v.string(), v.maxCodePoints(10000)),
            condition: v.optional(v.string()),
            id: v.string(),
            allEnvironments: v.boolean(),
            environments: v.optional(v.array(v.string())),
            allProjects: v.optional(v.boolean()),
            projects: v.optional(v.array(v.string())),
            enabled: v.optional(v.boolean()),
            scheduleRules: v.optional(
              v.array(v.strictObject({ timestamp: v.nullable(v.string()), enabled: v.boolean() })),
            ),
            savedGroups: v.optional(
              v.array(
                v.strictObject({
                  match: v.picklist(['all', 'none', 'any']),
                  ids: v.array(v.string()),
                }),
              ),
            ),
            prerequisites: v.optional(
              v.array(v.strictObject({ id: v.string(), condition: v.string() })),
            ),
            scheduleType: v.optional(v.picklist(['none', 'schedule', 'ramp'])),
            type: v.literal('experiment'),
            experimentType: v.optional(v.picklist(['standard', 'multi-armed-bandit'])),
            hypothesis: v.optional(v.string()),
            trackingKey: v.string(),
            hashAttribute: v.string(),
            fallbackAttribute: v.optional(v.string()),
            hashVersion: v.optional(v.number()),
            disableStickyBucketing: v.optional(v.boolean()),
            bucketVersion: v.optional(v.number()),
            minBucketVersion: v.optional(v.number()),
            namespace: v.optional(
              v.union([
                v.strictObject({
                  enabled: v.boolean(),
                  name: v.string(),
                  range: v.tuple([v.number(), v.number()]),
                  format: v.optional(v.literal('legacy')),
                }),
                v.strictObject({
                  enabled: v.boolean(),
                  name: v.string(),
                  ranges: v.array(v.tuple([v.number(), v.number()])),
                  hashAttribute: v.optional(v.string()),
                  hashVersion: v.optional(v.number()),
                  format: v.literal('multiRange'),
                }),
              ]),
            ),
            coverage: v.optional(v.number()),
            datasource: v.optional(v.string()),
            exposureQueryId: v.optional(v.string()),
            goalMetrics: v.optional(v.array(v.string())),
            secondaryMetrics: v.optional(v.array(v.string())),
            guardrailMetrics: v.optional(v.array(v.string())),
            activationMetric: v.optional(v.string()),
            segment: v.optional(v.string()),
            skipPartialData: v.optional(v.boolean()),
            values: v.array(
              v.strictObject({
                value: v.string(),
                weight: v.number(),
                name: v.optional(v.string()),
              }),
            ),
            regressionAdjustmentEnabled: v.optional(v.boolean()),
            sequentialTestingEnabled: v.optional(v.boolean()),
            sequentialTestingTuningParameter: v.optional(v.number()),
            statsEngine: v.optional(v.picklist(['bayesian', 'frequentist'])),
            banditStage: v.optional(v.picklist(['explore', 'exploit', 'paused'])),
            banditStageDateStarted: v.optional(v.any()),
            banditScheduleValue: v.optional(v.number()),
            banditScheduleUnit: v.optional(v.picklist(['hours', 'days'])),
            banditBurnInValue: v.optional(v.number()),
            banditBurnInUnit: v.optional(v.picklist(['hours', 'days'])),
            banditConversionWindowValue: v.optional(v.nullable(v.number())),
            banditConversionWindowUnit: v.optional(
              v.union([v.picklist(['hours', 'days']), v.null()]),
            ),
            templateId: v.optional(v.string()),
            customFields: v.optional(v.record(v.string(), v.any())),
          }),
          v.strictObject({
            description: v.pipe(v.string(), v.maxCodePoints(10000)),
            condition: v.optional(v.string()),
            id: v.string(),
            allEnvironments: v.boolean(),
            environments: v.optional(v.array(v.string())),
            allProjects: v.optional(v.boolean()),
            projects: v.optional(v.array(v.string())),
            enabled: v.optional(v.boolean()),
            scheduleRules: v.optional(
              v.array(v.strictObject({ timestamp: v.nullable(v.string()), enabled: v.boolean() })),
            ),
            savedGroups: v.optional(
              v.array(
                v.strictObject({
                  match: v.picklist(['all', 'none', 'any']),
                  ids: v.array(v.string()),
                }),
              ),
            ),
            prerequisites: v.optional(
              v.array(v.strictObject({ id: v.string(), condition: v.string() })),
            ),
            scheduleType: v.optional(v.picklist(['none', 'schedule', 'ramp'])),
            type: v.literal('experiment-ref'),
            experimentId: v.string(),
            variations: v.array(v.strictObject({ variationId: v.string(), value: v.string() })),
            sparse: v.optional(v.boolean()),
          }),
          v.strictObject({
            description: v.pipe(v.string(), v.maxCodePoints(10000)),
            condition: v.optional(v.string()),
            id: v.string(),
            allEnvironments: v.boolean(),
            environments: v.optional(v.array(v.string())),
            allProjects: v.optional(v.boolean()),
            projects: v.optional(v.array(v.string())),
            enabled: v.optional(v.boolean()),
            scheduleRules: v.optional(
              v.array(v.strictObject({ timestamp: v.nullable(v.string()), enabled: v.boolean() })),
            ),
            savedGroups: v.optional(
              v.array(
                v.strictObject({
                  match: v.picklist(['all', 'none', 'any']),
                  ids: v.array(v.string()),
                }),
              ),
            ),
            prerequisites: v.optional(
              v.array(v.strictObject({ id: v.string(), condition: v.string() })),
            ),
            scheduleType: v.optional(v.picklist(['none', 'schedule', 'ramp'])),
            type: v.literal('contextual-bandit-ref'),
            contextualBanditId: v.string(),
            variations: v.array(v.strictObject({ variationId: v.string(), value: v.string() })),
          }),
          v.strictObject({
            description: v.pipe(v.string(), v.maxCodePoints(10000)),
            condition: v.optional(v.string()),
            id: v.string(),
            allEnvironments: v.boolean(),
            environments: v.optional(v.array(v.string())),
            allProjects: v.optional(v.boolean()),
            projects: v.optional(v.array(v.string())),
            enabled: v.optional(v.boolean()),
            scheduleRules: v.optional(
              v.array(v.strictObject({ timestamp: v.nullable(v.string()), enabled: v.boolean() })),
            ),
            savedGroups: v.optional(
              v.array(
                v.strictObject({
                  match: v.picklist(['all', 'none', 'any']),
                  ids: v.array(v.string()),
                }),
              ),
            ),
            prerequisites: v.optional(
              v.array(v.strictObject({ id: v.string(), condition: v.string() })),
            ),
            scheduleType: v.optional(v.picklist(['none', 'schedule', 'ramp'])),
            type: v.literal('safe-rollout'),
            controlValue: v.string(),
            variationValue: v.string(),
            safeRolloutId: v.string(),
            status: v.optional(
              v.picklist(['running', 'rolled-back', 'released', 'stopped']),
              'running',
            ),
            hashAttribute: v.string(),
            seed: v.string(),
            trackingKey: v.string(),
          }),
        ]),
      ),
      environmentsEnabled: v.record(v.string(), v.boolean()),
      prerequisites: v.array(v.strictObject({ id: v.string(), condition: v.string() })),
      archived: v.boolean(),
      metadata: v.pipe(
        v.partial(v.looseObject({ releaseType: v.string(), riskLevel: v.string() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['releaseType', 'riskLevel'].includes(key) || v.safeParse(v.any(), value).success,
          ),
        ),
      ),
      holdout: v.union([v.strictObject({ id: v.string(), value: v.string() }), v.null()]),
    }),
  ),
  v.metadata({ ref: 'result' }),
)

export type Result = v.InferOutput<typeof ResultSchema>

export const LogSchema = v.pipe(
  v.strictObject({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Log entry ID. Use a `Comment` entry's id with the PUT/DELETE log endpoints to edit or delete an owned comment. Absent on legacy entries stored inline on the revision.",
        ),
      ),
    ),
    action: v.pipe(
      v.string(),
      v.description(
        'Entry type — content edits (e.g. "add rule", "edit defaultValue", "rebase"), review lifecycle events ("Review Requested", "Approved", "Requested Changes"), comments ("Comment"), or other audit events.',
      ),
    ),
    subject: v.string(),
    value: v.pipe(v.string(), v.description('JSON-encoded payload for the entry')),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    user: v.union([EventUserSchema, v.null()]),
  }),
  v.metadata({ ref: 'log' }),
)

export type Log = v.InferOutput<typeof LogSchema>

export const ChecklistItemsSchema = v.pipe(
  v.strictObject({
    key: v.string(),
    required: v.boolean(),
    status: v.picklist(['complete', 'incomplete']),
    manual: v.boolean(),
    reason: v.string(),
    hardBlock: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, this item cannot be bypassed with `skipChecklist` — the experiment cannot be started until it is resolved.',
        ),
      ),
    ),
    featureId: v.optional(
      v.pipe(v.string(), v.description('The linked Feature Flag the item is about.')),
    ),
  }),
  v.metadata({ ref: 'checklistItems' }),
)

export type ChecklistItems = v.InferOutput<typeof ChecklistItemsSchema>

export const GatesSchema = v.pipe(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.description(
        'The checklist item, or `rampLocked:<featureId>` for a linked Feature Flag a ramp locks.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'Gate kind: "checklist-item", "approval-required", "merge-conflict", "unrelated-draft-changes", "permission-denied" or "ramp-locked".',
      ),
    ),
    featureId: v.optional(
      v.pipe(
        v.string(),
        v.description('The linked Feature Flag whose authority decides this gate.'),
      ),
    ),
    severity: v.picklist(['blocker', 'warning']),
    messages: v.array(v.string()),
    override: v.pipe(
      v.nullable(v.string()),
      v.description('Request flag that gets past this gate on retry, if any (`skipChecklist`).'),
    ),
    requiresPermission: v.pipe(
      v.nullable(v.string()),
      v.description("Permission on the linked Feature Flag's Project that bypasses this gate."),
    ),
    resolution: v.pipe(
      v.union([
        v.strictObject({ action: v.string(), method: v.string(), path: v.string() }),
        v.null(),
      ]),
      v.description('A route that resolves the gate.'),
    ),
  }),
  v.metadata({ ref: 'gates' }),
)

export type Gates = v.InferOutput<typeof GatesSchema>

export const PublishedFeatureDraftsSchema = v.pipe(
  v.strictObject({ featureId: v.string(), revisionVersion: v.number() }),
  v.metadata({ ref: 'publishedFeatureDrafts' }),
)

export type PublishedFeatureDrafts = v.InferOutput<typeof PublishedFeatureDraftsSchema>

export const SnapshotSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    experiment: v.string(),
    status: v.pipe(
      v.picklist(['queued', 'running', 'success', 'error']),
      v.description(
        '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
      ),
    ),
    error: v.optional(
      v.pipe(
        v.string(),
        v.description('Why the update failed. Present only when "status" is "error"'),
      ),
    ),
    updateScope: v.pipe(
      v.picklist(['all_metrics', 'new_metrics']),
      v.description(
        '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
      ),
    ),
  }),
  v.metadata({ ref: 'snapshot' }),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const ScreenshotSchema = v.pipe(
  v.strictObject({
    path: v.pipe(v.string(), v.description('URL or path to the uploaded screenshot')),
    description: v.pipe(v.string(), v.description('Description of the screenshot')),
  }),
  v.metadata({ ref: 'screenshot' }),
)

export type Screenshot = v.InferOutput<typeof ScreenshotSchema>

export const ExperimentsSchema = v.pipe(
  v.strictObject({ id: v.string(), name: v.string() }),
  v.metadata({ ref: 'experiments' }),
)

export type Experiments = v.InferOutput<typeof ExperimentsSchema>

export const CurrentLeafWeightsSchema = v.pipe(
  v.strictObject({
    leafId: v.pipe(v.number(), v.integer()),
    condition: v.record(v.string(), v.any()),
    weights: v.array(v.strictObject({ variationId: v.string(), weight: v.number() })),
  }),
  v.metadata({ ref: 'currentLeafWeights' }),
)

export type CurrentLeafWeights = v.InferOutput<typeof CurrentLeafWeightsSchema>

export const SnapshotsSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    contextualBandit: v.string(),
    status: v.picklist(['pending', 'running', 'success', 'error', 'partial']),
    weightsWereUpdated: v.optional(v.boolean()),
    contextualBanditEventId: v.optional(v.nullable(v.string())),
    error: v.optional(v.string()),
    dateCreated: v.string(),
  }),
  v.metadata({ ref: 'snapshots' }),
)

export type Snapshots = v.InferOutput<typeof SnapshotsSchema>

export const EventsSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    contextualBandit: v.string(),
    snapshotId: v.string(),
    weightsWereUpdated: v.boolean(),
    degreesOfFreedom: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
    dateCreated: v.string(),
  }),
  v.metadata({ ref: 'events' }),
)

export type Events = v.InferOutput<typeof EventsSchema>

export const ExperimentResults2Schema = v.pipe(
  v.strictObject({
    experimentId: v.string(),
    experimentName: v.string(),
    status: v.string(),
    result: v.optional(
      v.pipe(v.string(), v.description('Result of the experiment, set when stopped')),
    ),
    date: v.string(),
    datasourceId: v.string(),
    variations: v.array(
      v.strictObject({
        variationId: v.string(),
        variationName: v.string(),
        users: v.optional(v.number()),
        value: v.optional(v.number()),
        mean: v.optional(v.number()),
        lift: v.optional(
          v.pipe(
            v.number(),
            v.description('Relative uplift mean for this variation, if available'),
          ),
        ),
        effectStandardError: v.optional(
          v.pipe(v.number(), v.description('Standard error of `lift`, if available')),
        ),
        ci: v.optional(
          v.pipe(
            v.tuple([v.number(), v.number()]),
            v.description('Confidence interval [lower, upper]'),
          ),
        ),
        pValue: v.optional(v.number()),
        chanceToWin: v.optional(v.number()),
      }),
    ),
  }),
  v.metadata({ ref: 'experimentResults' }),
)

export type ExperimentResults2 = v.InferOutput<typeof ExperimentResults2Schema>

export const TablesSchema = v.pipe(
  v.strictObject({
    database: v.string(),
    schema: v.string(),
    table: v.string(),
    columnCount: v.number(),
  }),
  v.metadata({ ref: 'tables' }),
)

export type Tables = v.InferOutput<typeof TablesSchema>

export const ResultsSchema = v.pipe(
  v.strictObject({
    entityType: v.picklist(['feature', 'saved-group', 'config', 'constant', 'sdk-connection']),
    id: v.pipe(v.string(), v.description('The identifier used in the request.')),
    version: v.pipe(v.number(), v.integer()),
    revisionId: v.pipe(v.string(), v.description("The revision's id (`rev_…` or `frev_…`).")),
    status: v.picklist(['published', 'would-publish']),
  }),
  v.metadata({ ref: 'results' }),
)

export type Results = v.InferOutput<typeof ResultsSchema>

export const SuppressedSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ error: v.string(), warnings: v.array(v.string()) })),
    v.description(
      'Outcomes the previous state produced too, which Incremental Changes Only would hide on a real save',
    ),
  ),
  v.metadata({ ref: 'suppressed' }),
)

export type Suppressed = v.InferOutput<typeof SuppressedSchema>

export const VersionsSchema = v.pipe(
  v.strictObject({
    auditId: v.pipe(v.string(), v.description('Identifier for this version, used to revert to it')),
    event: v.pipe(
      v.string(),
      v.description('The audit event that produced this version (create/update)'),
    ),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    userName: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    customHook: v.pipe(CustomHookSchema, v.description("The hook's full state at this version")),
  }),
  v.metadata({ ref: 'versions' }),
)

export type Versions = v.InferOutput<typeof VersionsSchema>

export const UpdatedMemberSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    role: v.string(),
    environments: v.array(v.string()),
    limitAccessByEnvironment: v.boolean(),
    additionalRoles: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            role: v.string(),
            environments: v.array(v.string()),
            limitAccessByEnvironment: v.optional(v.boolean()),
          }),
        ),
        v.description(
          'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
        ),
      ),
    ),
    projectRoles: v.optional(
      v.array(
        v.strictObject({
          project: v.string(),
          role: v.string(),
          limitAccessByEnvironment: v.boolean(),
          environments: v.array(v.string()),
          additionalRoles: v.optional(
            v.pipe(
              v.array(
                v.strictObject({
                  role: v.string(),
                  environments: v.array(v.string()),
                  limitAccessByEnvironment: v.optional(v.boolean()),
                }),
              ),
              v.description(
                'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
              ),
            ),
          ),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'updatedMember' }),
)

export type UpdatedMember = v.InferOutput<typeof UpdatedMemberSchema>

export const ApprovalFlowsSchema = v.pipe(
  v.strictObject({
    savedGroups: v.array(SavedGroupApprovalRuleSchema),
    sdkConnections: v.array(SdkConnectionApprovalRuleSchema),
  }),
  v.metadata({ ref: 'approvalFlows' }),
)

export type ApprovalFlows = v.InferOutput<typeof ApprovalFlowsSchema>

export const MonitoringSchema = v.pipe(
  v.strictObject({
    enabled: v.boolean(),
    monitoringMode: v.picklist(['auto', 'manual']),
    autoUpdate: v.boolean(),
    effectiveAutoUpdate: v.boolean(),
    blockedReason: v.optional(v.nullable(v.string())),
    currentStepMonitored: v.boolean(),
    nextSnapshotAt: v.optional(v.nullable(v.string())),
    safeRolloutId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Internal ID of the linked monitoring experiment.'),
      ),
    ),
  }),
  v.metadata({ ref: 'monitoring' }),
)

export type Monitoring = v.InferOutput<typeof MonitoringSchema>

export const HealthSummarySchema = v.pipe(
  v.pipe(
    v.strictObject({
      safeToAdvance: v.pipe(
        v.boolean(),
        v.description(
          "True only when every hold condition is cleared: the step interval has elapsed, any required approval has been granted, min sample size is met, and all monitored metrics are within bounds. Equivalent to `decision === 'advance'`.",
        ),
      ),
      decision: v.pipe(
        v.picklist(['advance', 'hold', 'rollback', 'pause']),
        v.description(
          'Current evaluator decision for the active step. Incorporates all hold conditions (timing, approval, min sample, metric health). When monitoring data is not yet available, the evaluator returns `hold` with a descriptive `decisionReason`.',
        ),
      ),
      decisionReason: v.optional(
        v.pipe(
          v.string(),
          v.description('Human-readable reason for a hold, rollback, or pause decision.'),
        ),
      ),
      signals: v.pipe(
        v.array(
          v.picklist([
            'guardrail-failing',
            'signal-regression',
            'srm',
            'multiple-exposures',
            'no-traffic',
            'below-min-sample',
            'healthy',
            'awaiting-data',
          ]),
        ),
        v.description(
          'All active health signals, not just the top-priority one. Useful for surfacing multiple concurrent issues (e.g. SRM + guardrail failing simultaneously). `healthy` is the sole entry when no issues are detected.',
        ),
      ),
      snapshotAt: v.optional(
        v.pipe(
          v.string(),
          v.description('ISO timestamp of the most recent successful analysis snapshot.'),
        ),
      ),
      traffic: v.optional(
        v.pipe(
          v.strictObject({
            totalUsers: v.pipe(
              v.number(),
              v.description('Total unique users across all variations.'),
            ),
            variationUnits: v.pipe(
              v.array(v.number()),
              v.description(
                'Per-variation user counts. Index 0 = baseline arm (users continuing to see the existing behavior — either the configured control value on a v1 safe rollout, or users passed through to subsequent rules / feature default on a v2 monitored ramp). Index 1 = treatment arm (users exposed to the new rollout value).',
              ),
            ),
            srm: v.optional(
              v.strictObject({
                pValue: v.pipe(v.number(), v.description('SRM p-value from the traffic query.')),
                status: v.pipe(
                  v.picklist(['ok', 'failing']),
                  v.description(
                    '`failing` when p-value is below the org SRM threshold, indicating a traffic imbalance.',
                  ),
                ),
              }),
            ),
            multipleExposures: v.optional(
              v.strictObject({
                count: v.pipe(
                  v.number(),
                  v.description('Number of users exposed to both variations.'),
                ),
                percent: v.pipe(
                  v.number(),
                  v.description('Fraction of total users with multiple exposures (0–1).'),
                ),
                status: v.picklist(['ok', 'warning']),
              }),
            ),
          }),
          v.description(
            'Traffic health from the latest snapshot. Absent when no snapshot has been taken yet.',
          ),
        ),
      ),
      metrics: v.pipe(
        v.record(
          v.string(),
          v.strictObject({
            id: v.pipe(v.string(), v.description('Metric ID.')),
            name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Human-readable metric name. Absent if the metric definition has been deleted.',
                ),
              ),
            ),
            status: v.pipe(
              v.picklist(['failing', 'within-bounds', 'not-enough-data']),
              v.description(
                '`failing` = statistically significant regression; `within-bounds` = no significant harm detected; `not-enough-data` = insufficient data to evaluate.',
              ),
            ),
            role: v.pipe(
              v.picklist(['guardrail', 'signal']),
              v.description(
                'Whether this metric is a guardrail (triggers rollback on loss) or a signal (triggers hold on loss).',
              ),
            ),
            relativeLift: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Expected relative lift of the treatment arm vs the baseline arm (e.g. 0.05 = +5%). See `traffic.variationUnits` for what each arm represents.',
                ),
              ),
            ),
            absoluteLift: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Absolute difference in conversion rate between the treatment and baseline arms.',
                ),
              ),
            ),
            ciHarmBound: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'One-tailed CI bound in the direction of potential harm. For normal metrics (higher is better) this is the lower CI bound; for inverse metrics (lower is better, e.g. errors, latency) this is the upper CI bound. Values further from zero in the harmful direction indicate greater potential regression.',
                ),
              ),
            ),
            pValue: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'Two-sided p-value for the metric effect. Only present when the stats engine produces a frequentist result.',
                ),
              ),
            ),
          }),
        ),
        v.description(
          'Per-metric health keyed by metric ID. Only includes metrics configured as guardrails or signals on this schedule.',
        ),
      ),
    }),
    v.description(
      'Populated when monitoring is enabled and analysis data is available. Contains the current evaluator decision, aggregate traffic health, and per-metric status with effect sizes.',
    ),
  ),
  v.metadata({ ref: 'healthSummary' }),
)

export type HealthSummary = v.InferOutput<typeof HealthSummarySchema>

export const FeatureDraftPublishFailuresSchema = v.pipe(
  v.strictObject({ featureId: v.string(), revisionVersion: v.number(), reason: v.string() }),
  v.metadata({ ref: 'featureDraftPublishFailures' }),
)

export type FeatureDraftPublishFailures = v.InferOutput<typeof FeatureDraftPublishFailuresSchema>

export const ColumnsSchema = v.pipe(
  v.strictObject({ column: v.string(), name: v.string(), datatype: v.string() }),
  v.metadata({ ref: 'columns' }),
)

export type Columns = v.InferOutput<typeof ColumnsSchema>

export const MetricsSchema = v.pipe(
  v.strictObject({ metricId: v.string(), metricType: v.string(), needsUnit: v.boolean() }),
  v.metadata({ ref: 'metrics' }),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const ValuesSchema = v.pipe(
  v.record(v.string(), v.array(v.string())),
  v.metadata({ ref: 'values' }),
)

export type Values = v.InferOutput<typeof ValuesSchema>

export const LearningsSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    dateCreated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    owner: v.pipe(
      v.string(),
      v.description(
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      ),
    ),
    ownerEmail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
        ),
      ),
    ),
    authors: v.array(v.string()),
    title: v.string(),
    text: v.string(),
    tags: v.array(v.string()),
    supportingExperimentIds: v.array(v.string()),
    contradictingExperimentIds: v.array(v.string()),
    projects: v.array(v.string()),
    status: v.string(),
    source: v.picklist(['ai', 'manual', 'api']),
    similarity: v.pipe(
      v.number(),
      v.description('Cosine similarity of the learning to the query (0-1)'),
    ),
  }),
  v.metadata({ ref: 'learnings' }),
)

export type Learnings = v.InferOutput<typeof LearningsSchema>

export const LimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      '10',
    ),
    v.description('The number of items to return'),
    v.metadata({ default: 10 }),
  ),
)
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      '0',
    ),
    v.description('How many items to skip (use in conjunction with limit for pagination)'),
    v.metadata({ default: 0 }),
  ),
)
export const ProjectIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('Filter by project id')),
)
export const ClientKeyParamsSchema = resolver(
  v.pipe(v.string(), v.description("Filter by a SDK connection's client key")),
)
export const SkipPaginationParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    v.description(
      'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
    ),
  ),
)
export const IdParamsSchema = resolver(
  v.pipe(v.string(), v.description('The id of the requested resource')),
)
export const WithRevisionsParamsSchema = resolver(
  v.pipe(
    v.picklist(['all', 'drafts', 'published', 'none']),
    v.description('Also return feature revisions (all, draft, or published statuses)'),
  ),
)
export const IdsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
    ),
  ),
)
export const FeatureIdParamsSchema = resolver(v.string())
export const StatusParamsSchema = resolver(
  v.pipe(
    v.union([
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ]),
    v.description(
      'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
    ),
  ),
)
export const AuthorParamsSchema = resolver(v.string())
export const MineParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description(
      "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
    ),
  ),
)
export const VersionParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const OverrideDraftLimitParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description(
      'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
    ),
  ),
)
export const RuleIdParamsSchema = resolver(v.string())
export const ArchivedParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description(
      'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
    ),
  ),
)
export const SkipSchemaValidationParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description('Deprecated — pass `skipSchemaValidation` in the request body instead.'),
    v.metadata({ deprecated: true }),
  ),
)
export const IgnoreWarningsParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description('Deprecated — pass `ignoreWarnings` in the request body instead.'),
    v.metadata({ deprecated: true }),
  ),
)
export const FormatParamsSchema = resolver(
  v.pipe(
    v.picklist(['minimal', 'full']),
    v.description(
      '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
    ),
  ),
)
export const BaseParamsSchema = resolver(
  v.pipe(
    v.union([
      v.literal('baseVersion'),
      v.literal('live'),
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ]),
    v.description(
      "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
    ),
  ),
)
export const LogIdParamsSchema = resolver(v.string())
export const DatasourceIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('Filter by Data Source')),
)
export const TrackingKeyParamsSchema = resolver(
  v.pipe(v.string(), v.description('Filter by experiment tracking key')),
)
export const ExperimentIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      'Filter the returned list by the experiment tracking key (not the internal experiment ID). Note, this was deprecated to help reduce confusion, consider using `trackingKey` instead, which is functionally identical. You cannot use both params at the same time.',
    ),
    v.metadata({ deprecated: true }),
  ),
)
export const QParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      "Raw experiment search/filter string (same syntax as the app's experiment list filters, e.g. `status:running tag:checkout`). Negation (`!`) and operators (`~`, `^`, `>`, `<`, `=`) are not supported and return a 400",
    ),
  ),
)
export const OwnerParamsSchema = resolver(
  v.pipe(v.string(), v.description('Filter by comma-separated owner ids, names, or emails')),
)
export const ResultParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['dnf', 'won', 'lost', 'inconclusive'])),
    ),
    v.description(
      "Filter by comma-separated results (won, lost, inconclusive, dnf). Matches the experiment's recorded result — set when an experiment is stopped and retained if it's later restarted, so running experiments can match too",
    ),
  ),
)
export const TagParamsSchema = resolver(
  v.pipe(v.string(), v.description('Filter by comma-separated tags')),
)
export const ImplementationTypeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['feature', 'visualChange', 'redirect'])),
    ),
    v.description(
      'Filter by comma-separated implementation types (feature, visualChange, redirect) — the kinds of changes linked to the experiment. To filter standard experiments vs bandits, use `bandits` instead',
    ),
  ),
)
export const MetricIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      'Filter by comma-separated metric ids. Matches experiments that use a metric as a goal, secondary, or guardrail metric',
    ),
  ),
)
export const BanditsParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description('When true, return only multi-armed bandits; when false, exclude them'),
  ),
)
export const SortByParamsSchema = resolver(
  v.pipe(
    v.optional(v.picklist(['dateCreated', 'dateUpdated', 'name']), 'dateCreated'),
    v.description('Field to sort the results by'),
  ),
)
export const SortOrderParamsSchema = resolver(
  v.pipe(
    v.optional(v.picklist(['asc', 'desc']), 'asc'),
    v.description('Sort direction (used with `sortBy`)'),
  ),
)
export const PhaseParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      'Phase index, defaulting to the latest phase. `experiment.enhancedStatus` describes the latest phase, so it is omitted for any other phase.',
    ),
  ),
)
export const DimensionParamsSchema = resolver(v.string())
export const LinkedChangesParamsSchema = resolver(
  v.pipe(
    v.picklist(['materialize', 'remove']),
    v.description(
      'Required while the experiment still serves through linked changes. "materialize" keeps a stopped experiment\'s released variation as a permanent force rule on each linked Feature Flag; "remove" acknowledges that the linked changes stop serving.',
    ),
  ),
)
export const VariationIdParamsSchema = resolver(v.string())
export const SnapshotIdParamsSchema = resolver(v.pipe(v.string(), v.description('The snapshot id')))
export const EventIdParamsSchema = resolver(v.pipe(v.string(), v.description('The event id')))
export const AutoPublishParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description('Publish the resulting revision immediately instead of leaving it as a draft.'),
  ),
)
export const DraftVersionParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.description(
      "Remove the rule from this existing draft revision instead of live. Required when the rule hasn't been published yet — omitting it targets the live revision, which has nothing to remove.",
    ),
  ),
)
export const IncludeArchivedParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description(
      'Whether to include archived metrics. Defaults to `true`. Pass `false` to return only non-archived metrics.',
    ),
  ),
)
export const TypeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description('Filter by comma-separated experiment types (feature, visualChange, redirect)'),
  ),
)
export const StartDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description('Only include experiments that have a phase which ended on or after this date'),
  ),
)
export const EndDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description('Only include experiments that have a phase which ended on or before this date'),
  ),
)
export const PropertyParamsSchema = resolver(
  v.pipe(v.string(), v.description('The attribute property')),
)
export const WithProxyParamsSchema = resolver(v.string())
export const MultiOrgParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(
  v.pipe(v.string(), v.description('The key of the requested sdkConnection')),
)
export const SdkConnectionIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('Restrict results to revisions of a single SDK Connection.')),
)
export const WebhookIdParamsSchema = resolver(
  v.pipe(v.string(), v.description("The webhook's id in this revision")),
)
export const DataSourceIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('The id of the data source')),
)
export const IncludeExperimentParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    v.description('Include the associated experiment in payload'),
  ),
)
export const VisualChangeIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('Specify a specific visual change')),
)
export const SavedGroupIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      'Restrict results to revisions for a single saved group. When omitted, returns revisions across every saved group the caller can read.',
    ),
  ),
)
export const EffectiveParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    v.description(
      "When true, includes fields inherited across the lineage (the family's accumulated schema). When false (default), returns only this config's own fields.",
    ),
  ),
)
export const SourceParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      'Render using a previously-captured source projection (its named types). Only affects the typed-code formats (`typescript`/`protobuf`/`python`/`go`/`rust`); ignored if the source has no projection.',
    ),
  ),
)
export const SearchParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description('Search string to search organization names, owner emails, and external ids by'),
  ),
)
export const FactTableIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('Specify a specific fact table')),
)
export const IdTypeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      'Only return runs for this id type. When omitted, runs for all id types are returned.',
    ),
  ),
)
export const RunIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('The id of the aggregated table run (e.g. aftr_...)')),
)
export const DeleteMissingParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    v.description(
      'Whether to delete code references that are no longer present in the submitted data',
    ),
  ),
)
export const UserNameParamsSchema = resolver(v.pipe(v.string(), v.description('Name of the user.')))
export const UserEmailParamsSchema = resolver(
  v.pipe(v.string(), v.description('Email address of the user.')),
)
export const GlobalRoleParamsSchema = resolver(
  v.pipe(v.string(), v.description('Name of the global role')),
)
export const WaitParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 30 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(30),
    ),
    v.description('Seconds to wait for a decision before responding, up to 30'),
  ),
)
export const TableIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('The id of the information schema table')),
)
export const EnvironmentParamsSchema = resolver(v.string())
export const ProjectParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    v.description('Comma-separated Project ids. Matches ramps on Feature Flags in any of them.'),
  ),
)
export const FeatureParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    v.description('Comma-separated Feature Flag ids.'),
  ),
)
export const CustomFieldsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
      const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
        const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
        return name === undefined ? acc : { ...acc, [name]: value }
      }, {})
      return Object.keys(out).length > 0 ? out : input
    }),
    v.record(
      v.string(),
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    v.description(
      'Custom field values, as `customFields[<key>]=<value>`. Comma-separate several values for one key.',
    ),
  ),
)
export const ReasonParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description("Used when the body has no `reason`, for tools whose payload can't be changed."),
  ),
)
export const EntityTypeParamsSchema = resolver(
  v.picklist([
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
  ]),
)
export const EntityIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('Omit for every entity of this type')),
)
export const BeforeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      "Only return entries older than this date-time. To page back, pass the previous page's `nextCursor` instead.",
    ),
  ),
)
export const EventsParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description(
      'Comma-separated exact event names, e.g. "feature.updated". Wildcards like "feature.*" are not supported.',
    ),
  ),
)
export const AfterParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Only events at or after this time'),
  ),
)
export const IndexParamsSchema = resolver(v.string())
export const DeleteMembersParamsSchema = resolver(
  v.pipe(v.string(), v.description("When 'true', enables deleting a team that contains members")),
)
export const CacheParamsSchema = resolver(
  v.pipe(
    v.picklist(['preferred', 'required', 'never']),
    v.description(
      'Controls cache behavior for this exploration: `preferred` (default) returns a cached result if one exists, otherwise runs a new query; `never` always runs a new query, ignoring any cached results; `required` only returns a cached result, if none exists returns exploration: null with a message',
    ),
  ),
)
export const QueryParamsSchema = resolver(v.optional(v.pipe(v.string(), v.maxCodePoints(200)), ''))
export const SkipParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      '0',
    ),
    v.metadata({ default: 0 }),
  ),
)
export const MetricIdsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    v.minLength(1),
    v.maxLength(20),
  ),
)
export const StageParamsSchema = resolver(
  v.picklist(['draft', 'running', 'analysis-period', 'stopped']),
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
    Location: { description: 'The confirmation to poll', schema: resolver(v.string()) },
    'Retry-After': {
      description: 'Seconds to wait before polling',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
  },
  content: { 'application/json': { schema: resolver(ConfirmationHeldSchema) } },
}
