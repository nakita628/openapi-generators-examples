import { t } from 'elysia'

export const ScheduleRuleSchema = t.Object(
  {
    enabled: t.Boolean({
      description: 'Whether the rule should be enabled or disabled at the specified timestamp.',
    }),
    timestamp: t.Union([t.Date(), t.Null()], {
      description: 'ISO timestamp when the rule should activate.',
    }),
  },
  { additionalProperties: false },
)

export const FeatureForceRuleSchema = t.Intersect([
  t.Object(
    {
      description: t.String({ maxLength: 10000 }),
      condition: t.Optional(t.String()),
      id: t.String(),
      enabled: t.Boolean(),
      scheduleRules: t.Optional(
        t.Array(ScheduleRuleSchema, {
          description:
            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
          deprecated: true,
        }),
      ),
      scheduleType: t.Optional(
        t.UnionEnum(['none', 'schedule', 'ramp'], {
          description:
            'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          default: undefined,
        }),
      ),
      rampScheduleId: t.Optional(
        t.String({
          description:
            'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
        }),
      ),
      savedGroupTargeting: t.Optional(
        t.Array(
          t.Object(
            {
              matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
              savedGroups: t.Array(t.String()),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      prerequisites: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.String({ description: 'Feature ID of the prerequisite' }),
              condition: t.String(),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      allProjects: t.Optional(
        t.Boolean({
          description:
            'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
        }),
      ),
      projects: t.Optional(
        t.Array(t.String(), {
          description:
            'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
    },
  ),
  t.Object(
    {
      type: t.Literal('force'),
      value: t.String(),
      sparse: t.Optional(
        t.Boolean({
          description:
            "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const FeatureRolloutRuleSchema = t.Intersect([
  t.Object(
    {
      description: t.String({ maxLength: 10000 }),
      condition: t.Optional(t.String()),
      id: t.String(),
      enabled: t.Boolean(),
      scheduleRules: t.Optional(
        t.Array(ScheduleRuleSchema, {
          description:
            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
          deprecated: true,
        }),
      ),
      scheduleType: t.Optional(
        t.UnionEnum(['none', 'schedule', 'ramp'], {
          description:
            'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          default: undefined,
        }),
      ),
      rampScheduleId: t.Optional(
        t.String({
          description:
            'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
        }),
      ),
      savedGroupTargeting: t.Optional(
        t.Array(
          t.Object(
            {
              matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
              savedGroups: t.Array(t.String()),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      prerequisites: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.String({ description: 'Feature ID of the prerequisite' }),
              condition: t.String(),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      allProjects: t.Optional(
        t.Boolean({
          description:
            'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
        }),
      ),
      projects: t.Optional(
        t.Array(t.String(), {
          description:
            'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
    },
  ),
  t.Object(
    {
      type: t.Literal('rollout'),
      value: t.String(),
      sparse: t.Optional(
        t.Boolean({
          description:
            "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
        }),
      ),
      coverage: t.Number({ minimum: 0, maximum: 1 }),
      hashAttribute: t.String(),
      fallbackAttribute: t.Optional(
        t.String({
          description:
            'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
        }),
      ),
      seed: t.Optional(
        t.String({ description: 'Optional seed for the hash function; defaults to the rule id' }),
      ),
      hashVersion: t.Optional(
        t.Union([t.Literal(1), t.Literal(2)], {
          description:
            'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const FeatureExperimentRuleSchema = t.Intersect([
  t.Object(
    {
      description: t.String({ maxLength: 10000 }),
      condition: t.Optional(t.String()),
      id: t.String(),
      enabled: t.Boolean(),
      scheduleRules: t.Optional(
        t.Array(ScheduleRuleSchema, {
          description:
            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
          deprecated: true,
        }),
      ),
      scheduleType: t.Optional(
        t.UnionEnum(['none', 'schedule', 'ramp'], {
          description:
            'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          default: undefined,
        }),
      ),
      rampScheduleId: t.Optional(
        t.String({
          description:
            'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
        }),
      ),
      savedGroupTargeting: t.Optional(
        t.Array(
          t.Object(
            {
              matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
              savedGroups: t.Array(t.String()),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      prerequisites: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.String({ description: 'Feature ID of the prerequisite' }),
              condition: t.String(),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      allProjects: t.Optional(
        t.Boolean({
          description:
            'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
        }),
      ),
      projects: t.Optional(
        t.Array(t.String(), {
          description:
            'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
    },
  ),
  t.Object(
    {
      type: t.Literal('experiment'),
      trackingKey: t.Optional(t.String()),
      hashAttribute: t.Optional(t.String()),
      fallbackAttribute: t.Optional(t.String()),
      disableStickyBucketing: t.Optional(t.Boolean()),
      bucketVersion: t.Optional(t.Number()),
      minBucketVersion: t.Optional(t.Number()),
      namespace: t.Optional(
        t.Object(
          {
            enabled: t.Boolean(),
            name: t.String(),
            range: t.Array(t.Number(), { minItems: 2, maxItems: 2 }),
          },
          { additionalProperties: false },
        ),
      ),
      coverage: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
      value: t.Optional(
        t.Array(
          t.Object(
            { value: t.String(), weight: t.Number(), name: t.Optional(t.String()) },
            { additionalProperties: false },
          ),
          { description: 'Variation values with weights' },
        ),
      ),
    },
    { additionalProperties: false },
  ),
])

export const FeatureExperimentRefRuleSchema = t.Intersect([
  t.Object(
    {
      description: t.String({ maxLength: 10000 }),
      condition: t.Optional(t.String()),
      id: t.String(),
      enabled: t.Boolean(),
      scheduleRules: t.Optional(
        t.Array(ScheduleRuleSchema, {
          description:
            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
          deprecated: true,
        }),
      ),
      scheduleType: t.Optional(
        t.UnionEnum(['none', 'schedule', 'ramp'], {
          description:
            'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          default: undefined,
        }),
      ),
      rampScheduleId: t.Optional(
        t.String({
          description:
            'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
        }),
      ),
      savedGroupTargeting: t.Optional(
        t.Array(
          t.Object(
            {
              matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
              savedGroups: t.Array(t.String()),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      prerequisites: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.String({ description: 'Feature ID of the prerequisite' }),
              condition: t.String(),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      allProjects: t.Optional(
        t.Boolean({
          description:
            'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
        }),
      ),
      projects: t.Optional(
        t.Array(t.String(), {
          description:
            'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
    },
  ),
  t.Object(
    {
      type: t.Literal('experiment-ref'),
      variations: t.Array(
        t.Object({ value: t.String(), variationId: t.String() }, { additionalProperties: false }),
      ),
      experimentId: t.String(),
      sparse: t.Optional(
        t.Boolean({
          description:
            "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
        }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const FeatureContextualBanditRefRuleSchema = t.Intersect([
  t.Object(
    {
      description: t.String({ maxLength: 10000 }),
      condition: t.Optional(t.String()),
      id: t.String(),
      enabled: t.Boolean(),
      scheduleRules: t.Optional(
        t.Array(ScheduleRuleSchema, {
          description:
            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
          deprecated: true,
        }),
      ),
      scheduleType: t.Optional(
        t.UnionEnum(['none', 'schedule', 'ramp'], {
          description:
            'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          default: undefined,
        }),
      ),
      rampScheduleId: t.Optional(
        t.String({
          description:
            'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
        }),
      ),
      savedGroupTargeting: t.Optional(
        t.Array(
          t.Object(
            {
              matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
              savedGroups: t.Array(t.String()),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      prerequisites: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.String({ description: 'Feature ID of the prerequisite' }),
              condition: t.String(),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      allProjects: t.Optional(
        t.Boolean({
          description:
            'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
        }),
      ),
      projects: t.Optional(
        t.Array(t.String(), {
          description:
            'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
    },
  ),
  t.Object(
    {
      type: t.Literal('contextual-bandit-ref'),
      variations: t.Array(
        t.Object({ value: t.String(), variationId: t.String() }, { additionalProperties: false }),
      ),
      contextualBanditId: t.String(),
    },
    { additionalProperties: false },
  ),
])

export const FeatureSafeRolloutRuleSchema = t.Intersect([
  t.Object(
    {
      description: t.String({ maxLength: 10000 }),
      condition: t.Optional(t.String()),
      id: t.String(),
      enabled: t.Boolean(),
      scheduleRules: t.Optional(
        t.Array(ScheduleRuleSchema, {
          description:
            'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
          deprecated: true,
        }),
      ),
      scheduleType: t.Optional(
        t.UnionEnum(['none', 'schedule', 'ramp'], {
          description:
            'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          default: undefined,
        }),
      ),
      rampScheduleId: t.Optional(
        t.String({
          description:
            'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
        }),
      ),
      savedGroupTargeting: t.Optional(
        t.Array(
          t.Object(
            {
              matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
              savedGroups: t.Array(t.String()),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      prerequisites: t.Optional(
        t.Array(
          t.Object(
            {
              id: t.String({ description: 'Feature ID of the prerequisite' }),
              condition: t.String(),
            },
            { additionalProperties: false },
          ),
        ),
      ),
      allProjects: t.Optional(
        t.Boolean({
          description:
            'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
        }),
      ),
      projects: t.Optional(
        t.Array(t.String(), {
          description:
            'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
    },
  ),
  t.Object(
    {
      type: t.Literal('safe-rollout'),
      controlValue: t.String(),
      variationValue: t.String(),
      seed: t.Optional(t.String()),
      hashAttribute: t.Optional(t.String()),
      trackingKey: t.Optional(t.String()),
      safeRolloutId: t.Optional(t.String()),
      status: t.Optional(
        t.UnionEnum(['running', 'released', 'rolled-back', 'stopped'], { default: undefined }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const FeatureRuleV1Schema = t.Union([
  FeatureForceRuleSchema,
  FeatureRolloutRuleSchema,
  FeatureExperimentRuleSchema,
  FeatureExperimentRefRuleSchema,
  FeatureContextualBanditRefRuleSchema,
  FeatureSafeRolloutRuleSchema,
])

export const FeatureEnvironmentV1Schema = t.Object(
  {
    enabled: t.Boolean(),
    defaultValue: t.String(),
    rules: t.Array(FeatureRuleV1Schema),
    definition: t.Optional(
      t.String({
        description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
      }),
    ),
    draft: t.Optional(
      t.Object(
        {
          enabled: t.Boolean(),
          defaultValue: t.String(),
          rules: t.Array(FeatureRuleV1Schema),
          definition: t.Optional(
            t.String({
              description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const FeatureV1Schema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    archived: t.Boolean(),
    description: t.String({ maxLength: 10000 }),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    project: t.String(),
    targetingAllProjects: t.Optional(t.Boolean()),
    targetingProjects: t.Optional(t.Array(t.String())),
    valueType: t.UnionEnum(['boolean', 'string', 'number', 'json'], { default: undefined }),
    defaultValue: t.String(),
    baseConfig: t.Optional(
      t.Union([
        t.String({
          description:
            'Key of the config backing this flag ("Config mode"), or null. The config supplies the base JSON and schema. The internal `@config:` directive is scrubbed from values; `@const:` references are preserved. (v2 additionally exposes per-rule config fields.)',
        }),
        t.Null(),
      ]),
    ),
    defaultValueConfig: t.Optional(
      t.Union([
        t.String({
          description:
            "Config within `baseConfig`'s family that the default value resolves to (a descendant), or null when the default uses `baseConfig` directly.",
        }),
        t.Null(),
      ]),
    ),
    tags: t.Array(t.String()),
    environments: t.Record(t.String(), FeatureEnvironmentV1Schema),
    prerequisites: t.Optional(
      t.Array(t.String(), { description: 'Feature IDs. Each feature must evaluate to `true`' }),
    ),
    revision: t.Object(
      {
        id: t.Optional(t.String({ description: "Stable id of the feature's live revision." })),
        version: t.Integer({ maximum: 9007199254740991 }),
        comment: t.String(),
        date: t.Date(),
        createdBy: t.String(),
        publishedBy: t.String(),
      },
      { additionalProperties: false },
    ),
    customFields: t.Optional(t.Record(t.String(), t.Unknown())),
    holdout: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.String({ description: 'Holdout ID' }),
            value: t.String({
              description: 'The feature value assigned to users in the holdout treatment group',
            }),
          },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PaginationFieldsSchema = t.Object(
  {
    limit: t.Integer({ maximum: 9007199254740991 }),
    offset: t.Integer({ maximum: 9007199254740991 }),
    count: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
    hasMore: t.Boolean(),
    nextOffset: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  },
  { additionalProperties: false },
)

export const FeatureRevisionV1Schema = t.Object(
  {
    id: t.String({
      description:
        'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
    }),
    featureId: t.String({ description: 'The feature this revision belongs to' }),
    baseVersion: t.Integer({ maximum: 9007199254740991 }),
    version: t.Integer({ maximum: 9007199254740991 }),
    comment: t.String(),
    date: t.Date(),
    status: t.String(),
    createdBy: t.Optional(t.String()),
    publishedBy: t.Optional(t.String()),
    defaultValue: t.Optional(
      t.String({ description: 'The default value at the time this revision was created' }),
    ),
    rules: t.Record(t.String(), t.Array(FeatureRuleV1Schema)),
    definitions: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
        }),
      ),
    ),
    environmentsEnabled: t.Optional(
      t.Record(t.String(), t.Boolean(), {
        description:
          'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
      }),
    ),
    envPrerequisites: t.Optional(
      t.Record(
        t.String(),
        t.Array(
          t.Object(
            { id: t.String({ description: 'Feature ID' }), condition: t.String() },
            { additionalProperties: false },
          ),
        ),
        {
          description:
            'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        },
      ),
    ),
    prerequisites: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ description: 'Feature ID' }), condition: t.String() },
          { additionalProperties: false },
        ),
        {
          description:
            'Feature-level prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 10000 })),
          owner: t.Optional(
            t.String({
              description:
                'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
            }),
          ),
          project: t.Optional(t.String()),
          tags: t.Optional(t.Array(t.String())),
          neverStale: t.Optional(t.Boolean()),
          valueType: t.Optional(t.String()),
          jsonSchema: t.Optional(
            t.Object(
              {
                schemaType: t.Optional(t.UnionEnum(['schema', 'simple'], { default: undefined })),
                schema: t.Optional(t.String()),
                simple: t.Optional(t.Record(t.String(), t.Unknown())),
                date: t.Optional(t.Date()),
                enabled: t.Optional(t.Boolean()),
              },
              { additionalProperties: false },
            ),
          ),
          customFields: t.Optional(t.Record(t.String(), t.Unknown())),
          baseConfig: t.Optional(t.Union([t.String(), t.Null()])),
        },
        {
          additionalProperties: false,
          description:
            'Metadata fields captured in this revision (only present when metadata gating is enabled)',
        },
      ),
    ),
    rampActions: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              mode: t.Literal('create'),
              name: t.Optional(t.String()),
              environment: t.Optional(t.Union([t.String(), t.Null()])),
              templateId: t.Optional(t.String()),
              startActions: t.Optional(
                t.Array(
                  t.Object(
                    {
                      targetType: t.Optional(t.Literal('feature-rule')),
                      targetId: t.Optional(t.String()),
                      patch: t.Object(
                        {
                          ruleId: t.Optional(t.String()),
                          coverage: t.Optional(
                            t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: t.Optional(t.Union([t.String(), t.Null()])),
                          savedGroups: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  {
                                    match: t.UnionEnum(['all', 'none', 'any'], {
                                      default: undefined,
                                    }),
                                    ids: t.Array(t.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          prerequisites: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  { id: t.String(), condition: t.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                          force: t.Optional(t.Unknown()),
                          enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          hashAttribute: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          seed: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          hashVersion: t.Optional(
                            t.Union([t.Union([t.Literal(1), t.Literal(2)]), t.Null()], {
                              description:
                                'Hash algorithm version for a promoted force rule. Defaults to 2.',
                            }),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              steps: t.Optional(
                t.Array(
                  t.Object(
                    {
                      interval: t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()]),
                      actions: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              targetType: t.Optional(t.Literal('feature-rule')),
                              targetId: t.Optional(t.String()),
                              patch: t.Object(
                                {
                                  ruleId: t.Optional(t.String()),
                                  coverage: t.Optional(
                                    t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                                      description:
                                        'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                    }),
                                  ),
                                  condition: t.Optional(t.Union([t.String(), t.Null()])),
                                  savedGroups: t.Optional(
                                    t.Union([
                                      t.Array(
                                        t.Object(
                                          {
                                            match: t.UnionEnum(['all', 'none', 'any'], {
                                              default: undefined,
                                            }),
                                            ids: t.Array(t.String()),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      t.Null(),
                                    ]),
                                  ),
                                  prerequisites: t.Optional(
                                    t.Union([
                                      t.Array(
                                        t.Object(
                                          { id: t.String(), condition: t.String() },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      t.Null(),
                                    ]),
                                  ),
                                  allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                                  environments: t.Optional(
                                    t.Union([t.Array(t.String()), t.Null()]),
                                  ),
                                  force: t.Optional(t.Unknown()),
                                  enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                                },
                                { additionalProperties: false },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      approvalNotes: t.Optional(t.Union([t.String(), t.Null()])),
                      monitored: t.Optional(t.Boolean()),
                      holdConditions: t.Optional(
                        t.Object(
                          {
                            minSampleSize: t.Optional(
                              t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
                            ),
                            requiresApproval: t.Optional(t.Boolean()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              endActions: t.Optional(
                t.Array(
                  t.Object(
                    {
                      targetType: t.Optional(t.Literal('feature-rule')),
                      targetId: t.Optional(t.String()),
                      patch: t.Object(
                        {
                          ruleId: t.Optional(t.String()),
                          coverage: t.Optional(
                            t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: t.Optional(t.Union([t.String(), t.Null()])),
                          savedGroups: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  {
                                    match: t.UnionEnum(['all', 'none', 'any'], {
                                      default: undefined,
                                    }),
                                    ids: t.Array(t.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          prerequisites: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  { id: t.String(), condition: t.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                          force: t.Optional(t.Unknown()),
                          enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              startDate: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                }),
              ),
              cutoffDate: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                }),
              ),
              ruleId: t.String(),
              monitoringConfig: t.Optional(
                t.Object(
                  {
                    datasourceId: t.String(),
                    guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
                    signalMetricIds: t.Optional(t.Array(t.String())),
                    updateScheduleMinutes: t.Optional(
                      t.Union([t.Number({ minimum: 10 }), t.Null()]),
                    ),
                    monitoringMode: t.Optional(
                      t.UnionEnum(['auto', 'manual'], { default: undefined }),
                    ),
                    autoUpdate: t.Optional(t.Boolean()),
                    srmAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    noTrafficAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    noTrafficGracePeriodHours: t.Optional(
                      t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()], {
                        description:
                          'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      }),
                    ),
                    multipleExposureAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    exposureQuery: t.Object(
                      {
                        id: t.String({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: t.Union([
                          t.String({
                            description:
                              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                          }),
                          t.Null(),
                        ]),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on.',
                      },
                    ),
                    exposureQueryId: t.String({
                      description: 'Deprecated: use `exposureQuery`.',
                      deprecated: true,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              lockdownConfig: t.Optional(
                t.Object(
                  { mode: t.UnionEnum(['none', 'locked'], { default: undefined }) },
                  { additionalProperties: false },
                ),
              ),
              requiresStartApproval: t.Optional(t.Union([t.Boolean(), t.Null()])),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              name: t.Optional(t.String()),
              environment: t.Optional(t.Union([t.String(), t.Null()])),
              templateId: t.Optional(t.String()),
              startActions: t.Optional(
                t.Array(
                  t.Object(
                    {
                      targetType: t.Optional(t.Literal('feature-rule')),
                      targetId: t.Optional(t.String()),
                      patch: t.Object(
                        {
                          ruleId: t.Optional(t.String()),
                          coverage: t.Optional(
                            t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: t.Optional(t.Union([t.String(), t.Null()])),
                          savedGroups: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  {
                                    match: t.UnionEnum(['all', 'none', 'any'], {
                                      default: undefined,
                                    }),
                                    ids: t.Array(t.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          prerequisites: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  { id: t.String(), condition: t.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                          force: t.Optional(t.Unknown()),
                          enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          hashAttribute: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          seed: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          hashVersion: t.Optional(
                            t.Union([t.Union([t.Literal(1), t.Literal(2)]), t.Null()], {
                              description:
                                'Hash algorithm version for a promoted force rule. Defaults to 2.',
                            }),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              steps: t.Optional(
                t.Array(
                  t.Object(
                    {
                      interval: t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()]),
                      actions: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              targetType: t.Optional(t.Literal('feature-rule')),
                              targetId: t.Optional(t.String()),
                              patch: t.Object(
                                {
                                  ruleId: t.Optional(t.String()),
                                  coverage: t.Optional(
                                    t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                                      description:
                                        'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                    }),
                                  ),
                                  condition: t.Optional(t.Union([t.String(), t.Null()])),
                                  savedGroups: t.Optional(
                                    t.Union([
                                      t.Array(
                                        t.Object(
                                          {
                                            match: t.UnionEnum(['all', 'none', 'any'], {
                                              default: undefined,
                                            }),
                                            ids: t.Array(t.String()),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      t.Null(),
                                    ]),
                                  ),
                                  prerequisites: t.Optional(
                                    t.Union([
                                      t.Array(
                                        t.Object(
                                          { id: t.String(), condition: t.String() },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      t.Null(),
                                    ]),
                                  ),
                                  allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                                  environments: t.Optional(
                                    t.Union([t.Array(t.String()), t.Null()]),
                                  ),
                                  force: t.Optional(t.Unknown()),
                                  enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                                },
                                { additionalProperties: false },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      approvalNotes: t.Optional(t.Union([t.String(), t.Null()])),
                      monitored: t.Optional(t.Boolean()),
                      holdConditions: t.Optional(
                        t.Object(
                          {
                            minSampleSize: t.Optional(
                              t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
                            ),
                            requiresApproval: t.Optional(t.Boolean()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              endActions: t.Optional(
                t.Array(
                  t.Object(
                    {
                      targetType: t.Optional(t.Literal('feature-rule')),
                      targetId: t.Optional(t.String()),
                      patch: t.Object(
                        {
                          ruleId: t.Optional(t.String()),
                          coverage: t.Optional(
                            t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: t.Optional(t.Union([t.String(), t.Null()])),
                          savedGroups: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  {
                                    match: t.UnionEnum(['all', 'none', 'any'], {
                                      default: undefined,
                                    }),
                                    ids: t.Array(t.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          prerequisites: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  { id: t.String(), condition: t.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                          force: t.Optional(t.Unknown()),
                          enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              startDate: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                }),
              ),
              cutoffDate: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                }),
              ),
              ruleId: t.String(),
              monitoringConfig: t.Optional(
                t.Object(
                  {
                    datasourceId: t.String(),
                    guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
                    signalMetricIds: t.Optional(t.Array(t.String())),
                    updateScheduleMinutes: t.Optional(
                      t.Union([t.Number({ minimum: 10 }), t.Null()]),
                    ),
                    monitoringMode: t.Optional(
                      t.UnionEnum(['auto', 'manual'], { default: undefined }),
                    ),
                    autoUpdate: t.Optional(t.Boolean()),
                    srmAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    noTrafficAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    noTrafficGracePeriodHours: t.Optional(
                      t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()], {
                        description:
                          'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      }),
                    ),
                    multipleExposureAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    exposureQuery: t.Object(
                      {
                        id: t.String({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: t.Union([
                          t.String({
                            description:
                              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                          }),
                          t.Null(),
                        ]),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on.',
                      },
                    ),
                    exposureQueryId: t.String({
                      description: 'Deprecated: use `exposureQuery`.',
                      deprecated: true,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              lockdownConfig: t.Optional(
                t.Object(
                  { mode: t.UnionEnum(['none', 'locked'], { default: undefined }) },
                  { additionalProperties: false },
                ),
              ),
              requiresStartApproval: t.Optional(t.Union([t.Boolean(), t.Null()])),
              mode: t.Literal('update'),
              rampScheduleId: t.String(),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              mode: t.Literal('detach'),
              rampScheduleId: t.String(),
              ruleId: t.String(),
              deleteScheduleWhenEmpty: t.Optional(t.Boolean()),
            },
            { additionalProperties: false },
          ),
        ]),
        {
          description:
            'Pending ramp schedule actions that will be applied when this draft is published',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const FeatureWithRevisionsV1Schema = t.Intersect([
  FeatureV1Schema,
  t.Object(
    { revisions: t.Optional(t.Array(FeatureRevisionV1Schema)) },
    { additionalProperties: false },
  ),
])

export const FeatureBaseRuleSchema = t.Object(
  {
    description: t.String({ maxLength: 10000 }),
    condition: t.Optional(t.String()),
    id: t.String(),
    enabled: t.Boolean(),
    scheduleRules: t.Optional(
      t.Array(ScheduleRuleSchema, {
        description:
          'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
        deprecated: true,
      }),
    ),
    scheduleType: t.Optional(
      t.UnionEnum(['none', 'schedule', 'ramp'], {
        description:
          'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
        default: undefined,
      }),
    ),
    rampScheduleId: t.Optional(
      t.String({
        description:
          'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
      }),
    ),
    savedGroupTargeting: t.Optional(
      t.Array(
        t.Object(
          {
            matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
            savedGroups: t.Array(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ description: 'Feature ID of the prerequisite' }),
            condition: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    allProjects: t.Optional(
      t.Boolean({
        description:
          'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
      }),
    ),
    projects: t.Optional(
      t.Array(t.String(), {
        description:
          'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FeatureRuleV2Schema = t.Intersect([
  t.Union([
    t.Intersect([
      FeatureForceRuleSchema,
      t.Object(
        {
          config: t.Optional(
            t.Union([
              t.String({
                description:
                  'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ]),
    t.Intersect([
      FeatureRolloutRuleSchema,
      t.Object(
        {
          config: t.Optional(
            t.Union([
              t.String({
                description:
                  'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ]),
    FeatureExperimentRuleSchema,
    t.Intersect([
      FeatureBaseRuleSchema,
      t.Object(
        {
          type: t.Literal('experiment-ref'),
          variations: t.Array(
            t.Object(
              {
                value: t.String(),
                variationId: t.String(),
                config: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          experimentId: t.String(),
          sparse: t.Optional(
            t.Boolean({
              description:
                "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ]),
    t.Intersect([
      FeatureBaseRuleSchema,
      t.Object(
        {
          type: t.Literal('contextual-bandit-ref'),
          variations: t.Array(
            t.Object(
              {
                value: t.String(),
                variationId: t.String(),
                config: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          contextualBanditId: t.String(),
        },
        { additionalProperties: false },
      ),
    ]),
    FeatureSafeRolloutRuleSchema,
  ]),
  t.Object(
    {
      allEnvironments: t.Boolean({
        description:
          'When true the rule applies to all environments. When false only the environments listed in `environments` receive the rule.',
      }),
      environments: t.Optional(
        t.Array(t.String(), {
          description:
            'The environment IDs this rule is active in. Populated when `allEnvironments` is false.',
        }),
      ),
      pendingRamp: t.Optional(
        t.UnionEnum(['create', 'detach'], {
          description:
            'Present on draft revisions only. "create" means a ramp schedule will be created for this rule on publish. "detach" means an existing live ramp schedule will be removed on publish. Use PUT/DELETE .../rules/{ruleId}/ramp-schedule to modify.',
          default: undefined,
        }),
      ),
    },
    { additionalProperties: false },
  ),
])

export const FeatureEnvironmentV2Schema = t.Object(
  {
    enabled: t.Boolean(),
    defaultValue: t.String(),
    definition: t.Optional(
      t.String({
        description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
      }),
    ),
  },
  { additionalProperties: false },
)

export const EventUserSchema = t.Object(
  {
    type: t.UnionEnum(['dashboard', 'api_key', 'system'], {
      description:
        '`dashboard` (signed-in member), `api_key` (API key or personal access token) or `system`',
      default: undefined,
    }),
    id: t.Optional(
      t.String({ description: "The member's user ID. Absent for an organization API key" }),
    ),
    apiKey: t.Optional(
      t.String({ description: "The API key's ID, when the action came through one" }),
    ),
    name: t.Optional(
      t.String({ description: "The member's name, or the organization API key's name" }),
    ),
    email: t.Optional(
      t.String({ description: "The member's email. Absent for an organization API key" }),
    ),
    requestedBy: t.Optional(
      t.Object(
        { id: t.String(), name: t.String(), email: t.String() },
        {
          additionalProperties: false,
          description: 'The member named with `X-GrowthBook-Requested-By`',
        },
      ),
    ),
    assumedRole: t.Optional(
      t.Boolean({ description: "Whether the key assumed the named member's role" }),
    ),
  },
  { additionalProperties: false, description: 'Who performed an action' },
)

export const FeatureRevisionSummarySchema = t.Object(
  {
    id: t.Optional(t.String({ description: "Stable id of the feature's live revision." })),
    version: t.Integer({ maximum: 9007199254740991 }),
    comment: t.String(),
    date: t.Date(),
    createdBy: t.Optional(EventUserSchema),
    publishedBy: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const FeatureV2Schema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    archived: t.Boolean(),
    description: t.String({ maxLength: 10000 }),
    owner: t.String({
      description:
        'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
    }),
    project: t.String(),
    targetingAllProjects: t.Optional(t.Boolean()),
    targetingProjects: t.Optional(t.Array(t.String())),
    valueType: t.UnionEnum(['boolean', 'string', 'number', 'json'], { default: undefined }),
    defaultValue: t.String(),
    baseConfig: t.Optional(
      t.Union([
        t.String({
          description:
            'Key of the config backing this flag ("Config mode"). Requires `valueType: "json"` and a live config. The config supplies the base JSON and schema; `defaultValue` and rule values are override patches on top. null or omitted for a plain flag.',
        }),
        t.Null(),
      ]),
    ),
    defaultValueConfig: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
        }),
        t.Null(),
      ]),
    ),
    tags: t.Array(t.String()),
    rules: t.Array(FeatureRuleV2Schema, {
      description:
        'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
    }),
    environments: t.Record(t.String(), FeatureEnvironmentV2Schema, {
      description:
        'Per-environment enabled state and SDK payload. Rules are on the top-level `rules` field.',
    }),
    prerequisites: t.Optional(
      t.Array(t.String(), { description: 'Feature IDs. Each feature must evaluate to `true`' }),
    ),
    revision: FeatureRevisionSummarySchema,
    customFields: t.Optional(t.Record(t.String(), t.Unknown())),
    holdout: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.String({ description: 'Holdout ID' }),
            value: t.String({
              description: 'The feature value assigned to users in the holdout treatment group',
            }),
          },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const FeatureRevisionV2Schema = t.Object(
  {
    id: t.String({
      description:
        'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
    }),
    featureId: t.String({ description: 'The feature this revision belongs to' }),
    baseVersion: t.Integer({ maximum: 9007199254740991 }),
    version: t.Integer({ maximum: 9007199254740991 }),
    comment: t.String(),
    date: t.Date(),
    status: t.String(),
    createdBy: t.Optional(EventUserSchema),
    publishedBy: t.Optional(EventUserSchema),
    defaultValue: t.Optional(
      t.String({
        description:
          'The default value at the time this revision was created. When the feature is in Config mode, this is the JSON override patch merged on top of the config (its own keys win); otherwise it is the full value.',
      }),
    ),
    defaultValueConfig: t.Optional(
      t.Union([
        t.String({
          description:
            "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
        }),
        t.Null(),
      ]),
    ),
    rules: t.Array(FeatureRuleV2Schema, {
      description:
        'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
    }),
    definitions: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
        }),
      ),
    ),
    environmentsEnabled: t.Optional(
      t.Record(t.String(), t.Boolean(), {
        description:
          'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
      }),
    ),
    envPrerequisites: t.Optional(
      t.Record(
        t.String(),
        t.Array(
          t.Object(
            { id: t.String({ description: 'Feature ID of the prerequisite boolean flag' }) },
            { additionalProperties: false },
          ),
        ),
        {
          description:
            'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
        },
      ),
    ),
    prerequisites: t.Optional(
      t.Array(
        t.Object(
          { id: t.String({ description: 'Feature ID of the prerequisite boolean flag' }) },
          { additionalProperties: false },
        ),
        {
          description:
            'Feature-level prerequisites captured in this revision. Each entry is a boolean flag ID that must evaluate to true for this flag to be active for a given user.',
        },
      ),
    ),
    metadata: t.Optional(
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 10000 })),
          owner: t.Optional(
            t.String({
              description:
                'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
            }),
          ),
          project: t.Optional(t.String()),
          tags: t.Optional(t.Array(t.String())),
          neverStale: t.Optional(t.Boolean()),
          valueType: t.Optional(t.String()),
          jsonSchema: t.Optional(
            t.Object(
              {
                schemaType: t.Optional(t.UnionEnum(['schema', 'simple'], { default: undefined })),
                schema: t.Optional(t.String()),
                simple: t.Optional(t.Record(t.String(), t.Unknown())),
                date: t.Optional(t.Date()),
                enabled: t.Optional(t.Boolean()),
              },
              { additionalProperties: false },
            ),
          ),
          customFields: t.Optional(t.Record(t.String(), t.Unknown())),
          baseConfig: t.Optional(t.Union([t.String(), t.Null()])),
        },
        {
          additionalProperties: false,
          description:
            'Metadata fields captured in this revision (only present when metadata gating is enabled)',
        },
      ),
    ),
    rampActions: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              mode: t.Literal('create'),
              name: t.Optional(t.String()),
              environment: t.Optional(t.Union([t.String(), t.Null()])),
              templateId: t.Optional(t.String()),
              startActions: t.Optional(
                t.Array(
                  t.Object(
                    {
                      targetType: t.Optional(t.Literal('feature-rule')),
                      targetId: t.Optional(t.String()),
                      patch: t.Object(
                        {
                          ruleId: t.Optional(t.String()),
                          coverage: t.Optional(
                            t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: t.Optional(t.Union([t.String(), t.Null()])),
                          savedGroups: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  {
                                    match: t.UnionEnum(['all', 'none', 'any'], {
                                      default: undefined,
                                    }),
                                    ids: t.Array(t.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          prerequisites: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  { id: t.String(), condition: t.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                          force: t.Optional(t.Unknown()),
                          enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          hashAttribute: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          seed: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          hashVersion: t.Optional(
                            t.Union([t.Union([t.Literal(1), t.Literal(2)]), t.Null()], {
                              description:
                                'Hash algorithm version for a promoted force rule. Defaults to 2.',
                            }),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              steps: t.Optional(
                t.Array(
                  t.Object(
                    {
                      interval: t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()]),
                      actions: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              targetType: t.Optional(t.Literal('feature-rule')),
                              targetId: t.Optional(t.String()),
                              patch: t.Object(
                                {
                                  ruleId: t.Optional(t.String()),
                                  coverage: t.Optional(
                                    t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                                      description:
                                        'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                    }),
                                  ),
                                  condition: t.Optional(t.Union([t.String(), t.Null()])),
                                  savedGroups: t.Optional(
                                    t.Union([
                                      t.Array(
                                        t.Object(
                                          {
                                            match: t.UnionEnum(['all', 'none', 'any'], {
                                              default: undefined,
                                            }),
                                            ids: t.Array(t.String()),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      t.Null(),
                                    ]),
                                  ),
                                  prerequisites: t.Optional(
                                    t.Union([
                                      t.Array(
                                        t.Object(
                                          { id: t.String(), condition: t.String() },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      t.Null(),
                                    ]),
                                  ),
                                  allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                                  environments: t.Optional(
                                    t.Union([t.Array(t.String()), t.Null()]),
                                  ),
                                  force: t.Optional(t.Unknown()),
                                  enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                                },
                                { additionalProperties: false },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      approvalNotes: t.Optional(t.Union([t.String(), t.Null()])),
                      monitored: t.Optional(t.Boolean()),
                      holdConditions: t.Optional(
                        t.Object(
                          {
                            minSampleSize: t.Optional(
                              t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
                            ),
                            requiresApproval: t.Optional(t.Boolean()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              endActions: t.Optional(
                t.Array(
                  t.Object(
                    {
                      targetType: t.Optional(t.Literal('feature-rule')),
                      targetId: t.Optional(t.String()),
                      patch: t.Object(
                        {
                          ruleId: t.Optional(t.String()),
                          coverage: t.Optional(
                            t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: t.Optional(t.Union([t.String(), t.Null()])),
                          savedGroups: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  {
                                    match: t.UnionEnum(['all', 'none', 'any'], {
                                      default: undefined,
                                    }),
                                    ids: t.Array(t.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          prerequisites: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  { id: t.String(), condition: t.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                          force: t.Optional(t.Unknown()),
                          enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              startDate: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                }),
              ),
              cutoffDate: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                }),
              ),
              ruleId: t.String(),
              monitoringConfig: t.Optional(
                t.Object(
                  {
                    datasourceId: t.String(),
                    guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
                    signalMetricIds: t.Optional(t.Array(t.String())),
                    updateScheduleMinutes: t.Optional(
                      t.Union([t.Number({ minimum: 10 }), t.Null()]),
                    ),
                    monitoringMode: t.Optional(
                      t.UnionEnum(['auto', 'manual'], { default: undefined }),
                    ),
                    autoUpdate: t.Optional(t.Boolean()),
                    srmAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    noTrafficAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    noTrafficGracePeriodHours: t.Optional(
                      t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()], {
                        description:
                          'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      }),
                    ),
                    multipleExposureAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    exposureQuery: t.Object(
                      {
                        id: t.String({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: t.Union([
                          t.String({
                            description:
                              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                          }),
                          t.Null(),
                        ]),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on.',
                      },
                    ),
                    exposureQueryId: t.String({
                      description: 'Deprecated: use `exposureQuery`.',
                      deprecated: true,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              lockdownConfig: t.Optional(
                t.Object(
                  { mode: t.UnionEnum(['none', 'locked'], { default: undefined }) },
                  { additionalProperties: false },
                ),
              ),
              requiresStartApproval: t.Optional(t.Union([t.Boolean(), t.Null()])),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              name: t.Optional(t.String()),
              environment: t.Optional(t.Union([t.String(), t.Null()])),
              templateId: t.Optional(t.String()),
              startActions: t.Optional(
                t.Array(
                  t.Object(
                    {
                      targetType: t.Optional(t.Literal('feature-rule')),
                      targetId: t.Optional(t.String()),
                      patch: t.Object(
                        {
                          ruleId: t.Optional(t.String()),
                          coverage: t.Optional(
                            t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: t.Optional(t.Union([t.String(), t.Null()])),
                          savedGroups: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  {
                                    match: t.UnionEnum(['all', 'none', 'any'], {
                                      default: undefined,
                                    }),
                                    ids: t.Array(t.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          prerequisites: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  { id: t.String(), condition: t.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                          force: t.Optional(t.Unknown()),
                          enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          hashAttribute: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          seed: t.Optional(
                            t.Union([
                              t.String({
                                description:
                                  'Hash seed for a promoted force rule. Defaults to the rule id.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          hashVersion: t.Optional(
                            t.Union([t.Union([t.Literal(1), t.Literal(2)]), t.Null()], {
                              description:
                                'Hash algorithm version for a promoted force rule. Defaults to 2.',
                            }),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              steps: t.Optional(
                t.Array(
                  t.Object(
                    {
                      interval: t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()]),
                      actions: t.Optional(
                        t.Array(
                          t.Object(
                            {
                              targetType: t.Optional(t.Literal('feature-rule')),
                              targetId: t.Optional(t.String()),
                              patch: t.Object(
                                {
                                  ruleId: t.Optional(t.String()),
                                  coverage: t.Optional(
                                    t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                                      description:
                                        'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                                    }),
                                  ),
                                  condition: t.Optional(t.Union([t.String(), t.Null()])),
                                  savedGroups: t.Optional(
                                    t.Union([
                                      t.Array(
                                        t.Object(
                                          {
                                            match: t.UnionEnum(['all', 'none', 'any'], {
                                              default: undefined,
                                            }),
                                            ids: t.Array(t.String()),
                                          },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      t.Null(),
                                    ]),
                                  ),
                                  prerequisites: t.Optional(
                                    t.Union([
                                      t.Array(
                                        t.Object(
                                          { id: t.String(), condition: t.String() },
                                          { additionalProperties: false },
                                        ),
                                      ),
                                      t.Null(),
                                    ]),
                                  ),
                                  allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                                  environments: t.Optional(
                                    t.Union([t.Array(t.String()), t.Null()]),
                                  ),
                                  force: t.Optional(t.Unknown()),
                                  enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                                },
                                { additionalProperties: false },
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      approvalNotes: t.Optional(t.Union([t.String(), t.Null()])),
                      monitored: t.Optional(t.Boolean()),
                      holdConditions: t.Optional(
                        t.Object(
                          {
                            minSampleSize: t.Optional(
                              t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
                            ),
                            requiresApproval: t.Optional(t.Boolean()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              endActions: t.Optional(
                t.Array(
                  t.Object(
                    {
                      targetType: t.Optional(t.Literal('feature-rule')),
                      targetId: t.Optional(t.String()),
                      patch: t.Object(
                        {
                          ruleId: t.Optional(t.String()),
                          coverage: t.Optional(
                            t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            }),
                          ),
                          condition: t.Optional(t.Union([t.String(), t.Null()])),
                          savedGroups: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  {
                                    match: t.UnionEnum(['all', 'none', 'any'], {
                                      default: undefined,
                                    }),
                                    ids: t.Array(t.String()),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          prerequisites: t.Optional(
                            t.Union([
                              t.Array(
                                t.Object(
                                  { id: t.String(), condition: t.String() },
                                  { additionalProperties: false },
                                ),
                              ),
                              t.Null(),
                            ]),
                          ),
                          allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                          environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                          force: t.Optional(t.Unknown()),
                          enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              startDate: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
                }),
              ),
              cutoffDate: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description:
                    'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
                }),
              ),
              ruleId: t.String(),
              monitoringConfig: t.Optional(
                t.Object(
                  {
                    datasourceId: t.String(),
                    guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
                    signalMetricIds: t.Optional(t.Array(t.String())),
                    updateScheduleMinutes: t.Optional(
                      t.Union([t.Number({ minimum: 10 }), t.Null()]),
                    ),
                    monitoringMode: t.Optional(
                      t.UnionEnum(['auto', 'manual'], { default: undefined }),
                    ),
                    autoUpdate: t.Optional(t.Boolean()),
                    srmAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    noTrafficAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    noTrafficGracePeriodHours: t.Optional(
                      t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()], {
                        description:
                          'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                      }),
                    ),
                    multipleExposureAction: t.Optional(
                      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
                    ),
                    exposureQuery: t.Object(
                      {
                        id: t.String({
                          description: "The ID of one of the data source's assignment queries.",
                        }),
                        identifierType: t.Union([
                          t.String({
                            description:
                              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                          }),
                          t.Null(),
                        ]),
                      },
                      {
                        additionalProperties: false,
                        description:
                          'The assignment query, grouping its ID with the identifier type analyzed on.',
                      },
                    ),
                    exposureQueryId: t.String({
                      description: 'Deprecated: use `exposureQuery`.',
                      deprecated: true,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ),
              lockdownConfig: t.Optional(
                t.Object(
                  { mode: t.UnionEnum(['none', 'locked'], { default: undefined }) },
                  { additionalProperties: false },
                ),
              ),
              requiresStartApproval: t.Optional(t.Union([t.Boolean(), t.Null()])),
              mode: t.Literal('update'),
              rampScheduleId: t.String(),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              mode: t.Literal('detach'),
              rampScheduleId: t.String(),
              ruleId: t.String(),
              deleteScheduleWhenEmpty: t.Optional(t.Boolean()),
            },
            { additionalProperties: false },
          ),
        ]),
        {
          description:
            'Pending ramp schedule actions that will be applied when this draft is published',
        },
      ),
    ),
    autoPublishOnApproval: t.Optional(
      t.Boolean({
        description:
          'When true, the revision is armed to publish automatically once governance allows (immediately on approval, or on `scheduledPublishAt` if set).',
      }),
    ),
    scheduledPublishAt: t.Optional(
      t.Union([t.Date(), t.Null()], {
        description:
          'Target date for a deferred (scheduled) publish. Null/absent means publish as soon as approved.',
      }),
    ),
    scheduledPublishLockEdits: t.Optional(
      t.Boolean({
        description:
          'When true, content edits to this draft are frozen while the schedule is pending (rebasing is still allowed).',
      }),
    ),
    scheduledPublishLockOthers: t.Optional(
      t.Boolean({
        description:
          'When true, publishing other drafts of this feature is blocked while the schedule is pending.',
      }),
    ),
    scheduledPublishBypassApproval: t.Optional(
      t.Boolean({
        description:
          'Whether the schedule was created for an unapproved draft by a caller with Bypass draft approvals access. This kind of schedule cannot be edited; cancel it and create a new schedule instead. Anyone with Publish access can cancel it.',
      }),
    ),
    scheduledPublishLastError: t.Optional(
      t.String({
        description:
          'Set when a due scheduled publish keeps failing (e.g. still awaiting approval, merge conflict). Indicates the schedule is stuck and retrying.',
      }),
    ),
    autoPublishEnabledBy: t.Optional(
      t.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: t.Optional(EventUserSchema),
    scheduledPublishAttempts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'How many times the poller has tried to publish this revision. Read with `scheduledPublishGaveUpAt` to tell a schedule that is still retrying from one that has been parked.',
      }),
    ),
    scheduledPublishGaveUpAt: t.Optional(
      t.Date({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    reviews: t.Optional(
      t.Array(
        t.Object(
          {
            userId: t.String({
              description:
                "Who reviewed: a member's user ID, or an API key's ID when it reviewed as itself",
            }),
            user: t.Optional(EventUserSchema),
            status: t.UnionEnum(
              ['approved', 'changes-requested', 'approved-stale', 'changes-requested-stale'],
              { default: undefined },
            ),
            timestamp: t.Date(),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Reviewer verdicts for the current review cycle (one entry per reviewer). Verdicts flip to their -stale variants when draft content changes after submission; the list is cleared when a new review cycle starts. Absent on revisions that predate this field.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const FeatureWithRevisionsV2Schema = t.Intersect([
  FeatureV2Schema,
  t.Object(
    { revisions: t.Optional(t.Array(FeatureRevisionV2Schema)) },
    { additionalProperties: false },
  ),
])

export const TargetingRuleSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' }),
    ),
    enabled: t.Optional(t.Boolean()),
    condition: t.Optional(t.String()),
    savedGroups: t.Optional(
      t.Array(
        t.Object(
          {
            match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
            ids: t.Array(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: t.Optional(
      t.Array(t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false })),
    ),
    allEnvironments: t.Optional(
      t.Boolean({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      }),
    ),
    environments: t.Optional(
      t.Array(t.String(), {
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['force', 'rollout'], {
        description:
          'Use "force" for a standard targeting rule, or "rollout" for a percentage rollout (coverage < 1). Defaults to "force". Both are functionally equivalent; a force rule with coverage < 1 behaves as a rollout.',
        default: undefined,
      }),
    ),
    value: t.String({ description: 'The value to serve when this rule matches.' }),
    config: t.Optional(
      t.Union([
        t.String({
          description:
            'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
        }),
        t.Null(),
      ]),
    ),
    sparse: t.Optional(
      t.Boolean({
        description:
          "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
      }),
    ),
    coverage: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 1,
        description:
          'Percentage of users to include (0–1). Defaults to 1. When less than 1, hashAttribute is required.',
      }),
    ),
    hashAttribute: t.Optional(
      t.String({
        description: 'Attribute to hash on for consistent assignment. Required when coverage < 1.',
      }),
    ),
    fallbackAttribute: t.Optional(
      t.String({
        description:
          'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
      }),
    ),
    seed: t.Optional(t.String()),
    hashVersion: t.Optional(
      t.Union([t.Literal(1), t.Literal(2)], {
        description:
          'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A targeting rule that serves a specific value to users matching the conditions. Set coverage < 1 for a percentage rollout.',
  },
)

export const ExperimentRuleSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' }),
    ),
    enabled: t.Optional(t.Boolean()),
    condition: t.Optional(t.String()),
    savedGroups: t.Optional(
      t.Array(
        t.Object(
          {
            match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
            ids: t.Array(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: t.Optional(
      t.Array(t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false })),
    ),
    allEnvironments: t.Optional(
      t.Boolean({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      }),
    ),
    environments: t.Optional(
      t.Array(t.String(), {
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      }),
    ),
    type: t.Literal('experiment-ref', {
      description: 'Must be "experiment-ref" for an experiment rule.',
    }),
    experimentId: t.String({ description: 'ID of the linked experiment.' }),
    variations: t.Array(
      t.Object(
        {
          variationId: t.Optional(t.String()),
          value: t.String(),
          config: t.Optional(
            t.Union([
              t.String({
                description:
                  'Key of a config to back this variation value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    sparse: t.Optional(
      t.Boolean({
        description:
          "JSON features only. When true, each variation value is a partial object merged onto the feature's default value instead of replacing it.",
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'An experiment rule that links a feature value to an existing experiment.',
  },
)

export const SafeRolloutRuleSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' }),
    ),
    enabled: t.Optional(t.Boolean()),
    condition: t.Optional(t.String()),
    savedGroups: t.Optional(
      t.Array(
        t.Object(
          {
            match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
            ids: t.Array(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: t.Optional(
      t.Array(t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false })),
    ),
    allEnvironments: t.Optional(
      t.Boolean({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      }),
    ),
    environments: t.Optional(
      t.Array(t.String(), {
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      }),
    ),
    type: t.Literal('safe-rollout', {
      description: 'Must be "safe-rollout" for a safe rollout rule.',
    }),
    controlValue: t.String(),
    variationValue: t.String(),
    hashAttribute: t.String(),
    trackingKey: t.Optional(t.String()),
    seed: t.Optional(t.String()),
    safeRolloutFields: t.Object(
      {
        datasourceId: t.String(),
        exposureQuery: t.Optional(
          t.Object(
            {
              id: t.String({
                description: "The ID of one of the data source's assignment queries.",
              }),
              identifierType: t.Optional(
                t.Union([
                  t.String({
                    description:
                      "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
            },
          ),
        ),
        exposureQueryId: t.Optional(
          t.String({
            description:
              'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
            deprecated: true,
          }),
        ),
        guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
        maxDuration: t.Object(
          {
            amount: t.Number({ exclusiveMinimum: 0 }),
            unit: t.UnionEnum(['weeks', 'days', 'hours', 'minutes'], { default: undefined }),
          },
          { additionalProperties: false },
        ),
        autoRollback: t.Optional(t.Boolean()),
        rampUpSchedule: t.Optional(
          t.Object(
            {
              enabled: t.Boolean(),
              steps: t.Optional(
                t.Array(
                  t.Object(
                    { percent: t.Number({ minimum: 0, maximum: 1 }) },
                    { additionalProperties: false },
                  ),
                  { minItems: 1 },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { additionalProperties: false },
    ),
  },
  {
    additionalProperties: false,
    description:
      'A safe rollout rule with automated guardrail monitoring and optional auto-rollback.',
  },
)

export const ArchetypeSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.String(),
    dateUpdated: t.String(),
    name: t.String(),
    description: t.Optional(t.String({ maxLength: 10000 })),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    isPublic: t.Boolean(),
    attributes: t.Record(t.String(), t.Unknown(), {
      description: 'The attributes to set when using this Archetype',
    }),
    projects: t.Optional(t.Array(t.String())),
    environments: t.Optional(
      t.Array(t.String(), {
        description:
          'Limit this Archetype to specific environments. Omit or leave empty to apply to all environments.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LookbackOverrideSchema = t.Object(
  {
    type: t.UnionEnum(['date', 'window'], { default: undefined }),
    value: t.Union(
      [
        t.Number({
          description:
            'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
        }),
        t.Date({
          description:
            'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
        }),
      ],
      {
        description:
          'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
      },
    ),
    valueUnit: t.Optional(
      t.UnionEnum(['minutes', 'hours', 'days', 'weeks'], {
        description: 'Used when type is "window". Defaults to "days".',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Controls the lookback override for the experiment. For type "window", value must be a non-negative number and valueUnit is required.',
  },
)

export const ExperimentDecisionFrameworkSettingsSchema = t.Object(
  {
    decisionCriteriaId: t.Optional(t.String()),
    decisionFrameworkMetricOverrides: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ description: 'ID of the metric to override settings for.' }),
            targetMDE: t.Optional(
              t.Number({
                exclusiveMinimum: 0,
                description:
                  'The target relative MDE to use for the metric, expressed as proportions (e.g. use 0.1 for 10%). Must be greater than 0.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Controls the decision framework and metric overrides for the experiment. Replaces the entire stored object on update (does not patch individual fields).',
  },
)

export const ExperimentMetricOverrideEntrySchema = t.Object(
  {
    id: t.String({ description: 'ID of the metric to override settings for.' }),
    windowType: t.Optional(t.UnionEnum(['conversion', 'lookback', ''], { default: undefined })),
    windowHours: t.Optional(t.Number()),
    delayHours: t.Optional(t.Number()),
    properPriorOverride: t.Optional(
      t.Boolean({
        description:
          'Must be true for the override to take effect. If true, the other proper prior settings in this object will be used if present.',
      }),
    ),
    properPriorEnabled: t.Optional(t.Boolean()),
    properPriorMean: t.Optional(t.Number()),
    properPriorStdDev: t.Optional(t.Number()),
    regressionAdjustmentOverride: t.Optional(
      t.Boolean({
        description:
          'Must be true for the override to take effect. If true, the other regression adjustment settings in this object will be used if present.',
      }),
    ),
    regressionAdjustmentEnabled: t.Optional(t.Boolean()),
    regressionAdjustmentDays: t.Optional(t.Number()),
  },
  {
    additionalProperties: false,
    description:
      'Per-metric analysis overrides stored on the experiment (matches internal metricOverrides).',
  },
)

export const ExperimentMetricSchema = t.Object(
  {
    metricId: t.String(),
    overrides: t.Object(
      {
        delayHours: t.Optional(t.Number()),
        windowHours: t.Optional(t.Number()),
        window: t.Optional(t.UnionEnum(['conversion', 'lookback', ''], { default: undefined })),
        properPriorOverride: t.Optional(t.Boolean()),
        properPriorEnabled: t.Optional(t.Boolean()),
        properPriorMean: t.Optional(t.Number()),
        properPriorStdDev: t.Optional(t.Number()),
        regressionAdjustmentOverride: t.Optional(t.Boolean()),
        regressionAdjustmentEnabled: t.Optional(t.Boolean()),
        regressionAdjustmentDays: t.Optional(t.Number()),
        winRiskThreshold: t.Optional(
          t.Number({ description: 'No longer used. Never returned.', deprecated: true }),
        ),
        loseRiskThreshold: t.Optional(
          t.Number({ description: 'No longer used. Never returned.', deprecated: true }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const ExperimentAnalysisSettingsSchema = t.Object(
  {
    datasourceId: t.String(),
    assignmentQuery: t.Object(
      {
        id: t.String({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: t.Union([
          t.String({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
          t.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      },
    ),
    assignmentQueryId: t.String({
      description: 'Deprecated: use `assignmentQuery`.',
      deprecated: true,
    }),
    isClusterExperiment: t.Optional(
      t.Boolean({
        description:
          "Whether this is a cluster-randomized experiment (randomized on the assignment query's identifier type, analyzed on clusterSubUnitIdentifier).",
      }),
    ),
    clusterSubUnitIdentifier: t.Optional(
      t.String({
        description:
          'For cluster experiments, the nested sub-unit identifier type analyzed within each cluster (e.g. user_id).',
      }),
    ),
    experimentId: t.String(),
    segmentId: t.String(),
    queryFilter: t.String(),
    inProgressConversions: t.UnionEnum(['include', 'exclude'], { default: undefined }),
    attributionModel: t.UnionEnum(['firstExposure', 'experimentDuration', 'lookbackOverride'], {
      description:
        'Setting attribution model to `"experimentDuration"` is the same as selecting "Ignore Conversion Windows" for the Conversion Window Override. Setting it to `"lookbackOverride"` requires a `lookbackOverride` object to be provided.',
      default: undefined,
    }),
    lookbackOverride: t.Optional(LookbackOverrideSchema),
    statsEngine: t.UnionEnum(['bayesian', 'frequentist'], { default: undefined }),
    regressionAdjustmentEnabled: t.Optional(t.Boolean()),
    sequentialTestingEnabled: t.Optional(t.Boolean()),
    sequentialTestingTuningParameter: t.Optional(t.Number()),
    postStratificationEnabled: t.Optional(
      t.Union(
        [t.Boolean({ description: 'When null, the organization default is used.' }), t.Null()],
        { description: 'When null, the organization default is used.' },
      ),
    ),
    decisionFrameworkSettings: t.Optional(ExperimentDecisionFrameworkSettingsSchema),
    metricOverrides: t.Optional(
      t.Array(ExperimentMetricOverrideEntrySchema, {
        description:
          'Per-metric analysis overrides; also reflected in goals/secondaryMetrics/guardrails overrides when applicable. On create/update, this replaces the entire stored array (it does not patch individual entries).',
      }),
    ),
    goals: t.Array(ExperimentMetricSchema),
    secondaryMetrics: t.Array(ExperimentMetricSchema),
    guardrails: t.Array(ExperimentMetricSchema),
    activationMetric: t.Optional(ExperimentMetricSchema),
  },
  { additionalProperties: false },
)

export const ScheduledStopPlanSchema = t.Object(
  {
    mode: t.UnionEnum(['notify', 'auto-ship', 'force-ship', 'stop'], { default: undefined }),
    tiebreakerMetricId: t.Optional(t.String()),
    fallback: t.Optional(
      t.UnionEnum(['notify', 'force-ship'], {
        description:
          'What to do at the scheduled end when there is no clear winner. Required when `mode` is `"auto-ship"`; ignored for other modes.',
        default: undefined,
      }),
    ),
    fallbackVariationId: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description:
      'What happens at the scheduled end date. `notify` keeps the experiment running and just notifies (soft). `auto-ship` (requires the Decision Framework) ships the winning variation and stops; multi-winner ties break on `tiebreakerMetricId` (higher lift); with no clear winner, `fallback` either keeps running (`notify`) or ships `fallbackVariationId`. `force-ship` stops and rolls out `fallbackVariationId`. `stop` is a hard deadline that stops with no rollout. For `force-ship` and `stop`, the Decision Framework verdict (won/lost/inconclusive) is recorded as metadata when available.',
  },
)

export const ExperimentSchema = t.Object(
  {
    id: t.String(),
    trackingKey: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    type: t.UnionEnum(['standard', 'multi-armed-bandit', 'holdout'], { default: undefined }),
    project: t.String(),
    hypothesis: t.String(),
    description: t.String({ maxLength: 10000 }),
    tags: t.Array(t.String()),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    archived: t.Boolean(),
    status: t.String(),
    autoRefresh: t.Boolean(),
    hashAttribute: t.String(),
    fallbackAttribute: t.Optional(t.String()),
    hashVersion: t.Union([t.Literal(1), t.Literal(2)]),
    disableStickyBucketing: t.Optional(t.Boolean()),
    bucketVersion: t.Optional(t.Number()),
    minBucketVersion: t.Optional(t.Number()),
    variations: t.Array(
      t.Object(
        {
          variationId: t.String(),
          key: t.String(),
          name: t.String(),
          description: t.String({ maxLength: 10000 }),
          screenshots: t.Array(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    phases: t.Array(
      t.Object(
        {
          name: t.String(),
          dateStarted: t.String(),
          dateEnded: t.String(),
          reasonForStopping: t.String(),
          seed: t.String(),
          coverage: t.Number(),
          trafficSplit: t.Array(
            t.Object(
              { variationId: t.String(), weight: t.Number() },
              { additionalProperties: false },
            ),
          ),
          namespace: t.Optional(
            t.Object(
              {
                namespaceId: t.String(),
                enabled: t.Optional(t.Boolean()),
                range: t.Optional(t.Array(t.Number(), { minItems: 2, maxItems: 2 })),
                ranges: t.Optional(t.Array(t.Tuple([t.Number(), t.Number()]))),
              },
              { additionalProperties: false },
            ),
          ),
          targetingCondition: t.String(),
          prerequisites: t.Optional(
            t.Array(
              t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false }),
            ),
          ),
          savedGroupTargeting: t.Optional(
            t.Array(
              t.Object(
                {
                  matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                  savedGroups: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    settings: ExperimentAnalysisSettingsSchema,
    resultSummary: t.Optional(
      t.Object(
        {
          status: t.String(),
          winner: t.String(),
          conclusions: t.String(),
          releasedVariationId: t.String(),
          excludeFromPayload: t.Boolean(),
        },
        { additionalProperties: false },
      ),
    ),
    shareLevel: t.Optional(t.UnionEnum(['public', 'organization'], { default: undefined })),
    publicUrl: t.Optional(t.String()),
    banditScheduleValue: t.Optional(t.Number()),
    banditScheduleUnit: t.Optional(t.UnionEnum(['days', 'hours'], { default: undefined })),
    banditBurnInValue: t.Optional(t.Number()),
    banditBurnInUnit: t.Optional(t.UnionEnum(['days', 'hours'], { default: undefined })),
    banditConversionWindowValue: t.Optional(t.Number()),
    banditConversionWindowUnit: t.Optional(t.UnionEnum(['days', 'hours'], { default: undefined })),
    linkedFeatures: t.Optional(t.Array(t.String())),
    attributeScopeAllProjects: t.Optional(t.Boolean()),
    hasVisualChangesets: t.Optional(t.Boolean()),
    hasURLRedirects: t.Optional(t.Boolean()),
    customFields: t.Optional(t.Record(t.String(), t.Unknown())),
    customMetricSlices: t.Optional(
      t.Array(
        t.Object(
          {
            slices: t.Array(
              t.Object(
                { column: t.String(), levels: t.Array(t.String()) },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Custom slices that apply to ALL applicable metrics in the experiment' },
      ),
    ),
    precomputedUnitDimensionIds: t.Optional(t.Array(t.String(), { maxItems: 3 })),
    defaultDashboardId: t.Optional(
      t.String({ description: 'ID of the default dashboard for this experiment.' }),
    ),
    templateId: t.Optional(t.String()),
    statusUpdateSchedule: t.Optional(
      t.Union([
        t.Object(
          {
            startAt: t.Optional(
              t.Date({
                description:
                  'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
              }),
            ),
            stopAt: t.Optional(
              t.Date({
                description:
                  'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
              }),
            ),
            stopAfter: t.Optional(
              t.Object(
                {
                  value: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
                  unit: t.UnionEnum(['hours', 'days'], { default: undefined }),
                },
                {
                  additionalProperties: false,
                  description:
                    "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
                },
              ),
            ),
            scheduledStopPlan: t.Optional(ScheduledStopPlanSchema),
          },
          {
            additionalProperties: false,
            description:
              'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
          },
        ),
        t.Null(),
      ]),
    ),
    nextScheduledStatusUpdate: t.Optional(
      t.Union([
        t.Object(
          { type: t.UnionEnum(['start', 'stop'], { default: undefined }), date: t.Date() },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ExperimentResultsSchema = t.Object(
  {
    id: t.String(),
    dateUpdated: t.String(),
    experimentId: t.String(),
    phase: t.String(),
    dateStart: t.String(),
    dateEnd: t.String(),
    dimension: t.Object(
      {
        type: t.String(),
        id: t.Optional(t.String()),
        dimensions: t.Optional(
          t.Array(
            t.Object(
              { type: t.String(), id: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
        ),
      },
      { additionalProperties: false },
    ),
    settings: ExperimentAnalysisSettingsSchema,
    queryIds: t.Array(t.String()),
    health: t.Optional(
      t.Object(
        {
          srm: t.Union(
            [
              t.Object(
                {
                  pValue: t.Number({ description: 'Sample ratio mismatch p-value.' }),
                  status: t.UnionEnum(['healthy', 'unhealthy', 'not-enough-traffic'], {
                    description:
                      "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                    default: undefined,
                  }),
                  threshold: t.Number({
                    description:
                      "The organization's SRM p-value threshold. The check is `unhealthy` when `pValue` is below it.",
                  }),
                  totalUnits: t.Union([
                    t.Number({
                      description:
                        'Units the p-value was computed on: clusters for cluster experiments, otherwise the randomization unit.',
                    }),
                    t.Null(),
                  ]),
                  variationUnits: t.Union([t.Array(t.Number()), t.Null()], {
                    description: "Units per variation, in the experiment's variation order.",
                  }),
                },
                { additionalProperties: false },
              ),
              t.Null(),
            ],
            {
              description:
                'Sample ratio mismatch check for the experiment as a whole. It comes from the traffic query, or from the overall result when that query did not run or failed. null when neither is available, for example on some dimension breakdowns.',
            },
          ),
          multipleExposures: t.Union(
            [
              t.Object(
                {
                  count: t.Number({
                    description:
                      'Units exposed to more than one variation. They are excluded from the analysis.',
                  }),
                  totalUnits: t.Number({ description: 'Units `percent` is measured against.' }),
                  percent: t.Number({
                    description: '`count` divided by `totalUnits`, as a fraction from 0 to 1.',
                  }),
                  status: t.UnionEnum(['healthy', 'unhealthy', 'not-enough-traffic'], {
                    description:
                      "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                    default: undefined,
                  }),
                  threshold: t.Number({
                    description:
                      "The organization's threshold, as a fraction from 0 to 1. The check is `unhealthy` when `percent` reaches or exceeds it.",
                  }),
                },
                { additionalProperties: false },
              ),
              t.Null(),
            ],
            {
              description:
                'Multiple exposures check. For cluster experiments it counts sub-units. null when the snapshot has no unit total to measure against, for example on dimension breakdowns whose traffic query did not run or failed.',
            },
          ),
          unknownVariations: t.Array(t.String(), {
            description:
              "Variation IDs found in the exposure data that match none of the experiment's variations. A non-empty list usually means the tracked variation IDs are misconfigured.",
          }),
          power: t.Union(
            [
              t.Object(
                {
                  isLowPowered: t.Boolean({
                    description:
                      'Whether the experiment is unlikely to detect its target effect by the end of its planned run.',
                  }),
                  additionalDaysNeeded: t.Union([
                    t.Number({
                      description:
                        'Estimated extra days needed to reach the target power. null when the experiment is not expected to reach it at the current traffic.',
                    }),
                    t.Null(),
                  ]),
                },
                { additionalProperties: false },
              ),
              t.Null(),
            ],
            {
              description:
                'Mid-experiment power estimate. null when the snapshot did not compute one or the calculation failed.',
            },
          ),
          covariateImbalance: t.Union(
            [
              t.Object(
                {
                  isImbalanced: t.Boolean({
                    description:
                      "Whether variations already differed on the experiment's metrics before exposure (pre-exposure bias).",
                  }),
                  numGoalMetricsImbalanced: t.Number(),
                  numGuardrailMetricsImbalanced: t.Number(),
                  numSecondaryMetricsImbalanced: t.Number(),
                },
                { additionalProperties: false },
              ),
              t.Null(),
            ],
            { description: 'Pre-exposure bias check. null when the snapshot did not compute one.' },
          ),
          cluster: t.Optional(
            t.Object(
              {
                mixedAssignment: t.Union([
                  t.Object(
                    {
                      totalClusters: t.Number(),
                      mixedClusters: t.Number({
                        description: 'Clusters whose sub-units saw more than one variation.',
                      }),
                      percent: t.Number(),
                      status: t.UnionEnum(['healthy', 'unhealthy', 'not-enough-traffic'], {
                        description:
                          "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                        default: undefined,
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  t.Null(),
                ]),
                unitsInMultipleClusters: t.Union([
                  t.Object(
                    {
                      totalUnits: t.Number(),
                      multiClusterUnits: t.Number({
                        description: 'Sub-units that appear in more than one cluster.',
                      }),
                      percent: t.Number(),
                      status: t.UnionEnum(['healthy', 'unhealthy', 'not-enough-traffic'], {
                        description:
                          "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                        default: undefined,
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  t.Null(),
                ]),
                reliability: t.Union(
                  [
                    t.Object(
                      {
                        status: t.UnionEnum(['healthy', 'unhealthy'], { default: undefined }),
                        minClustersPerVariation: t.Number({
                          description: 'Recommended minimum number of clusters per variation.',
                        }),
                        maxClusterShare: t.Number({
                          description:
                            'Share of sub-units, as a fraction from 0 to 1, that no single cluster should reach.',
                        }),
                        tooFewClusters: t.Union(
                          [
                            t.Object(
                              {
                                variationIndex: t.Number(),
                                variationKey: t.String(),
                                variationId: t.Optional(t.String()),
                                clusters: t.Number(),
                              },
                              { additionalProperties: false },
                            ),
                            t.Null(),
                          ],
                          {
                            description:
                              'The variation with the fewest clusters, when it has fewer than `minClustersPerVariation`. `variationIndex` and `variationKey` come from the snapshot; `variationId` is the current variation with that key, omitted when none matches.',
                          },
                        ),
                        oversizedCluster: t.Union(
                          [
                            t.Object(
                              {
                                id: t.String(),
                                percent: t.Number({
                                  description:
                                    "The cluster's share of sub-units, as a fraction from 0 to 1.",
                                }),
                              },
                              { additionalProperties: false },
                            ),
                            t.Null(),
                          ],
                          {
                            description:
                              'The largest cluster, when its share reaches `maxClusterShare`.',
                          },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Null(),
                  ],
                  {
                    description:
                      'Whether there are enough clusters, evenly sized enough, to trust the results. `unhealthy` when either `tooFewClusters` or `oversizedCluster` is set. The app shows it as a warning on the results; it is not part of `enhancedStatus.decision`. null when the snapshot has no cluster counts.',
                  },
                ),
              },
              {
                additionalProperties: false,
                description: 'Cluster experiment checks. Omitted for other experiments.',
              },
            ),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Health checks for the snapshot as a whole, with the same verdicts the app shows. They are not broken down by dimension value.',
        },
      ),
    ),
    results: t.Array(
      t.Object(
        {
          dimension: t.String(),
          totalUsers: t.Number(),
          checks: t.Object(
            {
              srm: t.Number({
                description:
                  "Sample ratio mismatch p-value for this row's units. `health.srm` is the experiment-wide check with a verdict; the two can differ slightly as this comes from the metric query and the other comes from the traffic query. If they disagree, rely on the `health.srm` value.",
              }),
            },
            { additionalProperties: false },
          ),
          metrics: t.Array(
            t.Object(
              {
                metricId: t.String(),
                metricName: t.Optional(t.String()),
                variations: t.Array(
                  t.Object(
                    {
                      variationId: t.String(),
                      variationName: t.Optional(t.String()),
                      users: t.Optional(t.Number()),
                      analyses: t.Array(
                        t.Object(
                          {
                            engine: t.UnionEnum(['bayesian', 'frequentist'], {
                              default: undefined,
                            }),
                            numerator: t.Number(),
                            denominator: t.Number(),
                            mean: t.Number(),
                            stddev: t.Number(),
                            percentChange: t.Number(),
                            effectStandardError: t.Number({
                              description:
                                'Standard error of the estimated effect (`percentChange`).',
                            }),
                            ciLow: t.Number(),
                            ciHigh: t.Number(),
                            pValue: t.Optional(t.Number()),
                            risk: t.Optional(t.Number()),
                            chanceToBeatControl: t.Optional(t.Number()),
                            errorMessage: t.Optional(t.String()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ExperimentWithEnhancedStatusSchema = t.Object(
  {
    id: t.String(),
    trackingKey: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    type: t.UnionEnum(['standard', 'multi-armed-bandit', 'holdout'], { default: undefined }),
    project: t.String(),
    hypothesis: t.String(),
    description: t.String({ maxLength: 10000 }),
    tags: t.Array(t.String()),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    archived: t.Boolean(),
    status: t.String(),
    autoRefresh: t.Boolean(),
    hashAttribute: t.String(),
    fallbackAttribute: t.Optional(t.String()),
    hashVersion: t.Union([t.Literal(1), t.Literal(2)]),
    disableStickyBucketing: t.Optional(t.Boolean()),
    bucketVersion: t.Optional(t.Number()),
    minBucketVersion: t.Optional(t.Number()),
    variations: t.Array(
      t.Object(
        {
          variationId: t.String(),
          key: t.String(),
          name: t.String(),
          description: t.String({ maxLength: 10000 }),
          screenshots: t.Array(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    phases: t.Array(
      t.Object(
        {
          name: t.String(),
          dateStarted: t.String(),
          dateEnded: t.String(),
          reasonForStopping: t.String(),
          seed: t.String(),
          coverage: t.Number(),
          trafficSplit: t.Array(
            t.Object(
              { variationId: t.String(), weight: t.Number() },
              { additionalProperties: false },
            ),
          ),
          namespace: t.Optional(
            t.Object(
              {
                namespaceId: t.String(),
                enabled: t.Optional(t.Boolean()),
                range: t.Optional(t.Array(t.Number(), { minItems: 2, maxItems: 2 })),
                ranges: t.Optional(t.Array(t.Tuple([t.Number(), t.Number()]))),
              },
              { additionalProperties: false },
            ),
          ),
          targetingCondition: t.String(),
          prerequisites: t.Optional(
            t.Array(
              t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false }),
            ),
          ),
          savedGroupTargeting: t.Optional(
            t.Array(
              t.Object(
                {
                  matchType: t.UnionEnum(['all', 'any', 'none'], { default: undefined }),
                  savedGroups: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    settings: ExperimentAnalysisSettingsSchema,
    resultSummary: t.Optional(
      t.Object(
        {
          status: t.String(),
          winner: t.String(),
          conclusions: t.String(),
          releasedVariationId: t.String(),
          excludeFromPayload: t.Boolean(),
        },
        { additionalProperties: false },
      ),
    ),
    shareLevel: t.Optional(t.UnionEnum(['public', 'organization'], { default: undefined })),
    publicUrl: t.Optional(t.String()),
    banditScheduleValue: t.Optional(t.Number()),
    banditScheduleUnit: t.Optional(t.UnionEnum(['days', 'hours'], { default: undefined })),
    banditBurnInValue: t.Optional(t.Number()),
    banditBurnInUnit: t.Optional(t.UnionEnum(['days', 'hours'], { default: undefined })),
    banditConversionWindowValue: t.Optional(t.Number()),
    banditConversionWindowUnit: t.Optional(t.UnionEnum(['days', 'hours'], { default: undefined })),
    linkedFeatures: t.Optional(t.Array(t.String())),
    attributeScopeAllProjects: t.Optional(t.Boolean()),
    hasVisualChangesets: t.Optional(t.Boolean()),
    hasURLRedirects: t.Optional(t.Boolean()),
    customFields: t.Optional(t.Record(t.String(), t.Unknown())),
    customMetricSlices: t.Optional(
      t.Array(
        t.Object(
          {
            slices: t.Array(
              t.Object(
                { column: t.String(), levels: t.Array(t.String()) },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Custom slices that apply to ALL applicable metrics in the experiment' },
      ),
    ),
    precomputedUnitDimensionIds: t.Optional(t.Array(t.String(), { maxItems: 3 })),
    defaultDashboardId: t.Optional(
      t.String({ description: 'ID of the default dashboard for this experiment.' }),
    ),
    templateId: t.Optional(t.String()),
    statusUpdateSchedule: t.Optional(
      t.Union([
        t.Object(
          {
            startAt: t.Optional(
              t.Date({
                description:
                  'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
              }),
            ),
            stopAt: t.Optional(
              t.Date({
                description:
                  'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
              }),
            ),
            stopAfter: t.Optional(
              t.Object(
                {
                  value: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
                  unit: t.UnionEnum(['hours', 'days'], { default: undefined }),
                },
                {
                  additionalProperties: false,
                  description:
                    "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
                },
              ),
            ),
            scheduledStopPlan: t.Optional(ScheduledStopPlanSchema),
          },
          {
            additionalProperties: false,
            description:
              'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
          },
        ),
        t.Null(),
      ]),
    ),
    nextScheduledStatusUpdate: t.Optional(
      t.Union([
        t.Object(
          { type: t.UnionEnum(['start', 'stop'], { default: undefined }), date: t.Date() },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
    enhancedStatus: t.Optional(
      t.Object(
        {
          status: t.UnionEnum(['Running', 'Stopped', 'Draft', 'Scheduled', 'Archived'], {
            default: undefined,
          }),
          detailedStatus: t.Optional(t.String()),
          needsAttention: t.Optional(
            t.Boolean({
              description: 'Whether the app flags this experiment as needing attention.',
            }),
          ),
          decision: t.Optional(
            t.Object(
              {
                category: t.UnionEnum(['ready-for-action', 'has-issue', 'collecting-data'], {
                  description:
                    'What `status` asks of you. `ready-for-action`: the results are ready to act on (`ship-now`, `rollback-now`, `ready-for-review`, `scheduled-end-review`). `has-issue`: something needs fixing before the results can be trusted (`unhealthy`, `data-incomplete`, `no-data`). `collecting-data`: keep the experiment running (`days-left`, `before-min-duration`).',
                  default: undefined,
                }),
                status: t.UnionEnum(
                  [
                    'ship-now',
                    'rollback-now',
                    'ready-for-review',
                    'scheduled-end-review',
                    'days-left',
                    'before-min-duration',
                    'no-data',
                    'unhealthy',
                    'data-incomplete',
                  ],
                  {
                    description:
                      '`ship-now`, `rollback-now` and `ready-for-review` are recommendations from the Experiment Decision Framework and are only rendered if the Decision Framework is enabled for your organization. `unhealthy` means a health check is failing (see `healthIssues`). `data-incomplete` means some metrics could not be computed (see `erroredMetricIds`). `days-left` and `before-min-duration` mean the experiment should keep running. `scheduled-end-review` means the scheduled end date passed without a recommendation.',
                    default: undefined,
                  },
                ),
                reason: t.Optional(
                  t.String({ description: 'Explanation of the status, as shown in the app.' }),
                ),
                daysLeft: t.Optional(
                  t.Union([
                    t.Number({
                      description:
                        'Days until the scheduled end date or, without one, until the experiment is expected to reach its target power. Set when `status` is `days-left`. null when the experiment is not expected to reach its target power at the current traffic.',
                    }),
                    t.Null(),
                  ]),
                ),
                variations: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        variationId: t.String(),
                        action: t.Union(
                          [
                            t.UnionEnum(['ship', 'rollback', 'review'], { default: undefined }),
                            t.Null(),
                          ],
                          {
                            description:
                              'Action the decision criteria reached for this variation. null when no rule applied.',
                          },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    {
                      description:
                        'Variations the recommendation applies to. Set for `ship-now`, `rollback-now` and `ready-for-review`.',
                    },
                  ),
                ),
                healthIssues: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'sample-ratio-mismatch',
                        'multiple-exposures',
                        'low-power',
                        'covariate-imbalance',
                        'mixed-cluster-assignment',
                        'units-in-multiple-clusters',
                      ],
                      { default: undefined },
                    ),
                    {
                      description:
                        'What is wrong with the experiment. Set when `status` is `unhealthy`. The results endpoint has the numbers behind each one under `result.health`: `sample-ratio-mismatch` in `srm`, `multiple-exposures` in `multipleExposures`, `low-power` in `power`, `covariate-imbalance` in `covariateImbalance`, `mixed-cluster-assignment` in `cluster.mixedAssignment` and `units-in-multiple-clusters` in `cluster.unitsInMultipleClusters`.',
                    },
                  ),
                ),
                erroredMetricIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Metrics that could not be computed. Set when `status` is `data-incomplete`.',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'The decision behind `detailedStatus` for a running experiment, based on the latest successful standard snapshot of the latest phase. Omitted when there is nothing to report yet.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const VisualChangesetSchema = t.Object(
  {
    id: t.Optional(t.String()),
    urlPatterns: t.Array(
      t.Object(
        {
          include: t.Optional(t.Boolean()),
          type: t.UnionEnum(['simple', 'regex'], { default: undefined }),
          pattern: t.String(),
        },
        { additionalProperties: false },
      ),
    ),
    editorUrl: t.String(),
    experiment: t.Optional(t.String()),
    contextualBandit: t.Optional(t.String()),
    visualChanges: t.Array(
      t.Object(
        {
          id: t.Optional(t.String()),
          description: t.Optional(t.String()),
          css: t.Optional(t.String()),
          js: t.Optional(t.String()),
          variation: t.String(),
          domMutations: t.Array(
            t.Object(
              {
                selector: t.String(),
                action: t.UnionEnum(['append', 'set', 'remove'], { default: undefined }),
                attribute: t.String(),
                value: t.Optional(t.String()),
                parentSelector: t.Optional(t.String()),
                insertBeforeSelector: t.Optional(t.String()),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const MetricSchema = t.Object(
  {
    id: t.String(),
    managedBy: t.UnionEnum(['', 'api', 'config', 'admin'], {
      description:
        'Where this metric must be managed from. If not set (empty string), it can be managed from anywhere.',
      default: undefined,
    }),
    dateCreated: t.String(),
    dateUpdated: t.String(),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: t.String(),
    name: t.String(),
    description: t.String({ maxLength: 10000 }),
    type: t.UnionEnum(['binomial', 'count', 'duration', 'revenue'], { default: undefined }),
    tags: t.Array(t.String()),
    projects: t.Array(t.String()),
    archived: t.Boolean(),
    behavior: t.Object(
      {
        goal: t.UnionEnum(['increase', 'decrease'], { default: undefined }),
        cappingSettings: t.Optional(
          t.Object(
            {
              type: t.UnionEnum(['none', 'absolute', 'percentile'], { default: undefined }),
              value: t.Optional(
                t.Number({
                  description:
                    'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
                }),
              ),
              ignoreZeros: t.Optional(
                t.Boolean({
                  description:
                    'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
                }),
              ),
            },
            { additionalProperties: false, description: 'Controls how outliers are handled' },
          ),
        ),
        cap: t.Optional(t.Number({ deprecated: true })),
        capping: t.Optional(
          t.Union([t.UnionEnum(['absolute', 'percentile'], { default: undefined }), t.Null()], {
            deprecated: true,
          }),
        ),
        capValue: t.Optional(t.Number({ deprecated: true })),
        windowSettings: t.Object(
          {
            type: t.UnionEnum(['none', 'conversion', 'lookback'], { default: undefined }),
            delayValue: t.Optional(
              t.Number({
                description: 'Wait this long after experiment exposure before counting conversions',
              }),
            ),
            delayUnit: t.Optional(
              t.UnionEnum(['minutes', 'hours', 'days', 'weeks'], { default: undefined }),
            ),
            windowValue: t.Optional(t.Number()),
            windowUnit: t.Optional(
              t.UnionEnum(['minutes', 'hours', 'days', 'weeks'], { default: undefined }),
            ),
          },
          {
            additionalProperties: false,
            description: 'Controls the conversion window for the metric',
          },
        ),
        priorSettings: t.Optional(
          t.Object(
            {
              override: t.Boolean({
                description:
                  'If false, the organization default settings will be used instead of the other settings in this object',
              }),
              proper: t.Boolean({
                description:
                  'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
              }),
              mean: t.Number({
                description:
                  'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
              }),
              stddev: t.Number({
                exclusiveMinimum: 0,
                description:
                  'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
              }),
            },
            {
              additionalProperties: false,
              description: 'Controls the bayesian prior for the metric.',
            },
          ),
        ),
        conversionWindowStart: t.Optional(t.Number({ deprecated: true })),
        conversionWindowEnd: t.Optional(t.Number({ deprecated: true })),
        riskThresholdSuccess: t.Number({
          description: 'No longer used. Always the default value.',
          deprecated: true,
        }),
        riskThresholdDanger: t.Number({
          description: 'No longer used. Always the default value.',
          deprecated: true,
        }),
        minPercentChange: t.Number(),
        maxPercentChange: t.Number(),
        minSampleSize: t.Number(),
        targetMDE: t.Number(),
      },
      { additionalProperties: false },
    ),
    sql: t.Optional(
      t.Object(
        {
          identifierTypes: t.Array(t.String()),
          conversionSQL: t.String(),
          userAggregationSQL: t.String(),
          denominatorMetricId: t.String(),
        },
        { additionalProperties: false },
      ),
    ),
    sqlBuilder: t.Optional(
      t.Object(
        {
          identifierTypeColumns: t.Array(
            t.Object(
              { identifierType: t.String(), columnName: t.String() },
              { additionalProperties: false },
            ),
          ),
          tableName: t.String(),
          valueColumnName: t.String(),
          timestampColumnName: t.String(),
          conditions: t.Array(
            t.Object(
              { column: t.String(), operator: t.String(), value: t.String() },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    mixpanel: t.Optional(
      t.Object(
        {
          eventName: t.String(),
          eventValue: t.String(),
          userAggregation: t.String(),
          conditions: t.Array(
            t.Object(
              { property: t.String(), operator: t.String(), value: t.String() },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const MetricUsageSchema = t.Object(
  {
    metricId: t.String({ description: 'The metric ID' }),
    error: t.Optional(
      t.String({
        description:
          'Set when the metric does not exist or the caller has no permission to read it.',
      }),
    ),
    experiments: t.Optional(
      t.Array(
        t.Object(
          {
            experimentId: t.String({ description: 'The experiment ID' }),
            experimentStatus: t.UnionEnum(['draft', 'running', 'stopped'], {
              description: 'The current status of the experiment',
              default: undefined,
            }),
            lastSnapshotAttempt: t.Union([t.Date(), t.Null()], {
              description: 'The last time a snapshot was attempted for this experiment',
            }),
          },
          { additionalProperties: false },
        ),
        { description: 'List of experiments using this metric' },
      ),
    ),
    lastSnapshotAttempt: t.Optional(
      t.Union([t.Date(), t.Null()], {
        description: 'The most recent snapshot attempt across all experiments using this metric',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SegmentSchema = t.Object(
  {
    id: t.String(),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: t.String(),
    identifierType: t.String(),
    name: t.String(),
    description: t.Optional(t.String({ maxLength: 10000 })),
    query: t.Optional(t.String()),
    dateCreated: t.String(),
    dateUpdated: t.String(),
    managedBy: t.Optional(
      t.UnionEnum(['', 'api', 'config'], {
        description:
          'Where this segment must be managed from. If not set (empty string), it can be managed from anywhere.',
        default: undefined,
      }),
    ),
    type: t.Optional(t.UnionEnum(['SQL', 'FACT'], { default: undefined })),
    factTableId: t.Optional(t.String()),
    filters: t.Optional(t.Array(t.String())),
    projects: t.Optional(t.Array(t.String())),
  },
  { additionalProperties: false },
)

export const DimensionSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.String(),
    dateUpdated: t.String(),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: t.String(),
    identifierType: t.String(),
    name: t.String(),
    description: t.Optional(t.String({ maxLength: 10000 })),
    query: t.String(),
    timing: t.Optional(
      t.UnionEnum(['none', 'rowTimestamp', 'validityRange'], {
        description:
          "What the query returns and how the value at a unit's first exposure is resolved. `none` (default): one value per unit, resolved with MAX(value). `rowTimestamp`: timestamped rows; the query also returns a `timestamp` column and the latest row at or before first exposure is used. `validityRange`: validity ranges; the query also returns `start_timestamp` and `end_timestamp` (NULL = still valid) columns and the row valid at first exposure is used. Only supported for SQL Data Sources.",
        default: undefined,
      }),
    ),
    nullLabel: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'Label used in experiment results for units with no dimension value. Leave empty to use the default null label.',
      }),
    ),
    managedBy: t.Optional(
      t.UnionEnum(['', 'api', 'config'], {
        description:
          'Where this dimension must be managed from. If not set (empty string), it can be managed from anywhere.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const ProjectSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    description: t.Optional(t.String({ maxLength: 10000 })),
    publicId: t.Optional(
      t.String({
        description:
          'URL-safe slug used in SDK payload metadata. Auto-generated from name if not provided.',
      }),
    ),
    restrictAccess: t.Optional(
      t.Boolean({
        description:
          'When true, only members with an explicit role on this Project (directly or via a team) can access it. Members with the manageTeam permission retain access.',
      }),
    ),
    allowTargeting: t.Optional(
      t.Boolean({
        description:
          'Whether Feature Flags owned by other Projects may add this Project to their Targeting Projects. Defaults to true. Turning it off blocks new targeting (and All Projects); existing targeting is kept.',
      }),
    ),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    settings: t.Optional(
      t.Object(
        {
          statsEngine: t.Optional(t.String()),
          confidenceLevel: t.Optional(t.Number()),
          pValueThreshold: t.Optional(t.Number()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const EnvironmentSchema = t.Object(
  {
    id: t.String(),
    description: t.String(),
    toggleOnList: t.Boolean(),
    defaultState: t.Boolean(),
    projects: t.Array(t.String()),
    parent: t.Optional(t.String()),
    isProduction: t.Boolean(),
  },
  { additionalProperties: false },
)

export const AttributeSchema = t.Object(
  {
    property: t.String(),
    datatype: t.UnionEnum(
      [
        'boolean',
        'string',
        'number',
        'secureString',
        'enum',
        'string[]',
        'number[]',
        'secureString[]',
      ],
      { default: undefined },
    ),
    description: t.Optional(t.String()),
    hashAttribute: t.Optional(t.Boolean()),
    archived: t.Optional(t.Boolean()),
    enum: t.Optional(
      t.String({
        description:
          "Comma-separated list of allowed values. Required for the 'enum' datatype. For array datatypes (string[], number[], secureString[]) it optionally restricts the list to these values. Ignored for all other datatypes.",
      }),
    ),
    format: t.Optional(
      t.UnionEnum(['', 'version', 'date', 'isoCountryCode'], { default: undefined }),
    ),
    projects: t.Optional(t.Array(t.String())),
    tags: t.Optional(t.Array(t.String())),
    customFields: t.Optional(t.Record(t.String(), t.String())),
  },
  { additionalProperties: false },
)

export const SdkConnectionSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    organization: t.String(),
    languages: t.Array(t.String()),
    sdkVersion: t.Optional(t.String()),
    environment: t.String(),
    project: t.String({
      description:
        "Use 'projects' instead. This is only for backwards compatibility and contains the first project only.",
    }),
    projects: t.Optional(t.Array(t.String())),
    encryptPayload: t.Boolean(),
    encryptionKey: t.String(),
    includeVisualExperiments: t.Optional(t.Boolean()),
    includeDraftExperiments: t.Optional(t.Boolean()),
    includeDraftExperimentRefs: t.Optional(
      t.Boolean({
        description:
          'When true, experiment-ref rules linked to draft experiments are included in feature definitions. Off by default.',
      }),
    ),
    includeExperimentNames: t.Optional(t.Boolean()),
    includeRedirectExperiments: t.Optional(t.Boolean()),
    allowCustomJs: t.Optional(t.Boolean()),
    allowCrossOriginRedirects: t.Optional(t.Boolean()),
    includeRuleIds: t.Optional(t.Boolean()),
    includeProjectIdInMetadata: t.Optional(t.Boolean()),
    includeCustomFieldsInMetadata: t.Optional(t.Boolean()),
    allowedCustomFieldsInMetadata: t.Optional(t.Array(t.String())),
    includeTagsInMetadata: t.Optional(t.Boolean()),
    includeExperimentScheduleInMetadata: t.Optional(t.Boolean()),
    tracesEnabled: t.Optional(
      t.Boolean({
        description:
          'Send SDK evaluation traces to GrowthBook. Only available to organizations with tracing enabled.',
      }),
    ),
    key: t.String(),
    proxyEnabled: t.Boolean(),
    proxyHost: t.String(),
    proxySigningKey: t.String(),
    sseEnabled: t.Optional(t.Boolean()),
    hashSecureAttributes: t.Optional(t.Boolean()),
    remoteEvalEnabled: t.Optional(t.Boolean()),
    savedGroupReferencesEnabled: t.Optional(
      t.Boolean({ description: 'Deprecated. Use `savedGroupFormat`.' }),
    ),
    savedGroupFormat: t.Optional(
      t.UnionEnum(['inline', 'referencesV1', 'referencesV2'], {
        description:
          "How Saved Groups are written into this connection's payload. `referencesV2` needs an SDK version that supports it; the payload steps down to `referencesV1` if not.",
        default: undefined,
      }),
    ),
    includeReferencedPrerequisites: t.Optional(t.Boolean()),
    archived: t.Optional(
      t.Boolean({
        description:
          'An archived connection serves no payload. A connection must be archived before it can be deleted.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SdkConnectionRevisionReviewSchema = t.Object(
  {
    id: t.String(),
    userId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    decision: t.UnionEnum(['approve', 'request-changes', 'comment'], { default: undefined }),
    comment: t.Optional(t.String()),
    stale: t.Optional(
      t.Boolean({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      }),
    ),
    dateCreated: t.Date(),
    user: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const SdkConnectionRevisionActivityLogEntrySchema = t.Object(
  {
    id: t.String(),
    userId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    action: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    proposedChangesSnapshot: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            { op: t.Literal('add'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
            { additionalProperties: false },
          ),
          t.Object(
            { op: t.Literal('remove'), path: t.String({ pattern: '^\\/[^/]+$' }) },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('replace'),
              path: t.String({ pattern: '^\\/[^/]+$' }),
              value: t.Unknown(),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('move'),
              from: t.String({ pattern: '^\\/[^/]+$' }),
              path: t.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('copy'),
              from: t.String({ pattern: '^\\/[^/]+$' }),
              path: t.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('test'),
              path: t.String({ pattern: '^\\/[^/]+$' }),
              value: t.Unknown(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    targetSnapshot: t.Optional(t.Unknown()),
    dateCreated: t.Date(),
    user: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const SdkConnectionRevisionSettingsSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    eventTracker: t.Optional(t.String()),
    languages: t.Array(t.String()),
    sdkVersion: t.Optional(t.String()),
    environment: t.String(),
    projects: t.Array(t.String()),
    encryptPayload: t.Boolean(),
    hashSecureAttributes: t.Optional(t.Boolean()),
    includeVisualExperiments: t.Optional(t.Boolean()),
    includeDraftExperiments: t.Optional(t.Boolean()),
    includeDraftExperimentRefs: t.Optional(t.Boolean()),
    includeExperimentNames: t.Optional(t.Boolean()),
    includeRedirectExperiments: t.Optional(t.Boolean()),
    allowCustomJs: t.Optional(t.Boolean()),
    allowCrossOriginRedirects: t.Optional(t.Boolean()),
    includeRuleIds: t.Optional(t.Boolean()),
    includeProjectIdInMetadata: t.Optional(t.Boolean()),
    includeCustomFieldsInMetadata: t.Optional(t.Boolean()),
    allowedCustomFieldsInMetadata: t.Optional(t.Array(t.String())),
    includeTagsInMetadata: t.Optional(t.Boolean()),
    includeExperimentScheduleInMetadata: t.Optional(t.Boolean()),
    remoteEvalEnabled: t.Optional(t.Boolean()),
    tracesEnabled: t.Optional(t.Boolean()),
    savedGroupReferencesEnabled: t.Optional(t.Boolean()),
    savedGroupFormat: t.Optional(
      t.UnionEnum(['inline', 'referencesV1', 'referencesV2'], { default: undefined }),
    ),
    includeReferencedPrerequisites: t.Optional(t.Boolean()),
    proxyEnabled: t.Optional(t.Boolean()),
    proxyHost: t.Optional(t.String()),
    archived: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const SdkConnectionRevisionWebhookSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    endpoint: t.String(),
    httpMethod: t.UnionEnum(['GET', 'PUT', 'POST', 'DELETE', 'PURGE', 'PATCH'], {
      default: undefined,
    }),
    headers: t.Optional(
      t.String({
        description:
          'JSON-encoded object of extra headers. Only returned by the read endpoints, to callers who can edit the webhook.',
      }),
    ),
    payloadFormat: t.Optional(
      t.UnionEnum(
        [
          'standard',
          'standard-no-payload',
          'sdkPayload',
          'edgeConfig',
          'edgeConfigUnescaped',
          'vercelNativeIntegration',
          'none',
        ],
        { default: undefined },
      ),
    ),
    payloadKey: t.Optional(t.String()),
    timeoutSeconds: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const SdkConnectionRevisionSchema = t.Object(
  {
    id: t.String(),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    status: t.UnionEnum(
      ['draft', 'pending-review', 'approved', 'changes-requested', 'merged', 'discarded'],
      { default: undefined },
    ),
    authorId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    author: t.Optional(EventUserSchema),
    contributors: t.Optional(t.Array(t.String())),
    revertedFrom: t.Optional(t.String()),
    reviews: t.Array(SdkConnectionRevisionReviewSchema),
    activityLog: t.Array(SdkConnectionRevisionActivityLogEntrySchema),
    autoPublishOnApproval: t.Optional(
      t.Boolean({ description: 'Publish automatically the moment this revision is approved.' }),
    ),
    autoPublishEnabledBy: t.Optional(
      t.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: t.Optional(EventUserSchema),
    scheduledPublishAt: t.Optional(
      t.Date({
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      }),
    ),
    scheduledPublishLockEdits: t.Optional(
      t.Boolean({ description: 'Content edits to this revision are frozen until it fires.' }),
    ),
    scheduledPublishLockOthers: t.Optional(
      t.Boolean({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      }),
    ),
    scheduledPublishBypassApproval: t.Optional(
      t.Boolean({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      }),
    ),
    scheduledPublishAttempts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How many times the poller has tried to publish this revision.',
      }),
    ),
    scheduledPublishLastError: t.Optional(
      t.String({ description: 'Why the most recent deferred-publish attempt failed.' }),
    ),
    scheduledPublishGaveUpAt: t.Optional(
      t.Date({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    resolution: t.Optional(
      t.Object(
        {
          action: t.UnionEnum(['merged', 'discarded'], { default: undefined }),
          userId: t.String({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
          user: t.Optional(EventUserSchema),
          dateCreated: t.Date(),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    baseSdkConnection: SdkConnectionRevisionSettingsSchema,
    proposedSdkConnection: SdkConnectionRevisionSettingsSchema,
    baseSdkWebhooks: t.Array(SdkConnectionRevisionWebhookSchema, {
      description: 'The webhooks when the revision was created',
    }),
    proposedSdkWebhooks: t.Array(SdkConnectionRevisionWebhookSchema, {
      description: "The webhooks with this revision's changes applied",
    }),
    proposedChanges: t.Array(
      t.Union([
        t.Object(
          { op: t.Literal('add'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
          { additionalProperties: false },
        ),
        t.Object(
          { op: t.Literal('remove'), path: t.String({ pattern: '^\\/[^/]+$' }) },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('replace'),
            path: t.String({ pattern: '^\\/[^/]+$' }),
            value: t.Unknown(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('move'),
            from: t.String({ pattern: '^\\/[^/]+$' }),
            path: t.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('copy'),
            from: t.String({ pattern: '^\\/[^/]+$' }),
            path: t.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          { op: t.Literal('test'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
          { additionalProperties: false },
        ),
      ]),
      {
        description:
          'The raw JSON Patch ops. Most callers can read the `proposed*` fields instead.',
      },
    ),
  },
  { additionalProperties: false },
)

export const DataSourceSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    type: t.String(),
    name: t.String(),
    description: t.String({ maxLength: 10000 }),
    projectIds: t.Array(t.String()),
    eventTracker: t.String(),
    identifierTypes: t.Array(
      t.Object(
        { id: t.String(), description: t.String({ maxLength: 10000 }) },
        { additionalProperties: false },
      ),
    ),
    assignmentQueries: t.Array(
      t.Object(
        {
          id: t.String(),
          name: t.String(),
          description: t.String({ maxLength: 10000 }),
          identifierTypes: t.Array(t.String()),
          identifierType: t.String({ deprecated: true }),
          sql: t.String(),
          includesNameColumns: t.Boolean(),
          dimensionColumns: t.Array(t.String()),
          projects: t.Array(t.String()),
          columnMapping: t.Optional(
            t.Object(
              {
                experimentIdColumn: t.Optional(t.String()),
                variationIdColumn: t.Optional(t.String()),
                timestampColumn: t.Optional(t.String()),
                userIdColumns: t.Optional(
                  t.Record(t.String(), t.String(), {
                    description: 'Column for each identifier type, keyed by type',
                  }),
                ),
                experimentNameColumn: t.Optional(t.String()),
                variationNameColumn: t.Optional(t.String()),
              },
              {
                additionalProperties: false,
                description:
                  "The column `sql` returns for each role, where it isn't the canonical name (`experiment_id`, `variation_id`, `timestamp`, `experiment_name`, `variation_name`, or the identifier type's own name). Roles not listed use the canonical name.",
              },
            ),
          ),
          error: t.Optional(
            t.String({ description: 'Why the last validation of this query failed' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    identifierJoinQueries: t.Array(
      t.Object(
        { identifierTypes: t.Array(t.String()), sql: t.String() },
        { additionalProperties: false },
      ),
    ),
    mixpanelSettings: t.Optional(
      t.Object(
        {
          viewedExperimentEventName: t.String(),
          experimentIdProperty: t.String(),
          variationIdProperty: t.String(),
          extraUserIdProperty: t.String(),
        },
        { additionalProperties: false },
      ),
    ),
    pipelineSettings: t.Optional(
      t.Object(
        {
          allowWriting: t.Boolean({
            description: 'Let GrowthBook write temporary tables to speed up analysis',
          }),
          mode: t.UnionEnum(['ephemeral', 'incremental'], { default: undefined }),
          writeDatabase: t.Optional(t.String()),
          writeDataset: t.String({ description: 'Schema (or dataset) to write tables to' }),
          unitsTableRetentionHours: t.Number({ exclusiveMinimum: 0 }),
          unitsTableDeletion: t.Optional(t.Boolean()),
          includedExperimentIds: t.Optional(t.Array(t.String())),
          excludedExperimentIds: t.Optional(t.Array(t.String())),
          incrementalOptInExperimentIds: t.Optional(t.Array(t.String())),
        },
        { additionalProperties: false },
      ),
    ),
    maxConcurrentQueries: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    queryCacheTTLMins: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const PostgresConnectionSchema = t.Object(
  {
    type: t.Literal('postgres'),
    host: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    database: t.String(),
    user: t.String(),
    password: t.String(),
    defaultSchema: t.Optional(t.String()),
    ssl: t.Optional(t.Boolean()),
    caCert: t.Optional(t.String()),
    clientCert: t.Optional(t.String()),
    clientKey: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const RedshiftConnectionSchema = t.Object(
  {
    type: t.Literal('redshift'),
    host: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    database: t.String(),
    user: t.String(),
    password: t.String(),
    defaultSchema: t.Optional(t.String()),
    ssl: t.Optional(t.Boolean()),
    caCert: t.Optional(t.String()),
    clientCert: t.Optional(t.String()),
    clientKey: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const VerticaConnectionSchema = t.Object(
  {
    type: t.Literal('vertica'),
    host: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    database: t.String(),
    user: t.String(),
    password: t.String(),
    defaultSchema: t.Optional(t.String()),
    ssl: t.Optional(t.Boolean()),
    caCert: t.Optional(t.String()),
    clientCert: t.Optional(t.String()),
    clientKey: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const MysqlConnectionSchema = t.Object(
  {
    type: t.Literal('mysql'),
    host: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    database: t.String(),
    user: t.String(),
    password: t.String(),
    ssl: t.Optional(t.Boolean()),
    caCert: t.Optional(t.String()),
    clientCert: t.Optional(t.String()),
    clientKey: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const MssqlConnectionSchema = t.Object(
  {
    type: t.Literal('mssql'),
    server: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    database: t.String(),
    user: t.String(),
    password: t.String(),
    defaultSchema: t.Optional(t.String()),
    requestTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    options: t.Optional(
      t.Object(
        { encrypt: t.Optional(t.Boolean()), trustServerCertificate: t.Optional(t.Boolean()) },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const SnowflakeConnectionSchema = t.Object(
  {
    type: t.Literal('snowflake'),
    account: t.String(),
    accessUrl: t.Optional(t.String()),
    username: t.String(),
    password: t.Optional(t.String({ description: 'For `password` auth' })),
    database: t.String(),
    schema: t.String(),
    role: t.Optional(t.String()),
    warehouse: t.Optional(t.String()),
    authMethod: t.Optional(
      t.UnionEnum(['password', 'key-pair', 'workload-identity'], { default: undefined }),
    ),
    privateKey: t.Optional(t.String()),
    privateKeyPassword: t.Optional(t.String()),
    workloadIdentityProvider: t.Optional(
      t.UnionEnum(['AWS', 'AZURE', 'GCP'], { default: undefined }),
    ),
  },
  { additionalProperties: false },
)

export const BigQueryConnectionSchema = t.Object(
  {
    type: t.Literal('bigquery'),
    authType: t.Optional(
      t.UnionEnum(['auto', 'json'], {
        description: "`auto` uses the server's own credentials: self-hosted only",
        default: undefined,
      }),
    ),
    projectId: t.Optional(t.String()),
    clientEmail: t.Optional(t.String()),
    privateKey: t.Optional(t.String()),
    apiEndpoint: t.Optional(t.String()),
    reservation: t.Optional(t.String()),
    defaultProject: t.String(),
    defaultDataset: t.String(),
  },
  { additionalProperties: false },
)

export const AthenaConnectionSchema = t.Object(
  {
    type: t.Literal('athena'),
    authType: t.Optional(
      t.UnionEnum(['auto', 'accessKey', 'assumeRole'], {
        description: "`auto` uses the server's own credentials: self-hosted only",
        default: undefined,
      }),
    ),
    accessKeyId: t.Optional(t.String()),
    secretAccessKey: t.Optional(t.String()),
    assumeRoleARN: t.Optional(t.String()),
    roleSessionName: t.Optional(t.String()),
    durationSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    externalId: t.Optional(t.String()),
    region: t.String(),
    database: t.Optional(t.String()),
    bucketUri: t.String(),
    workGroup: t.Optional(t.String()),
    catalog: t.Optional(t.String()),
    resultReuseMaxAgeInMinutes: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const PrestoConnectionSchema = t.Object(
  {
    type: t.Literal('presto'),
    engine: t.UnionEnum(['presto', 'trino'], { default: undefined }),
    authType: t.Optional(
      t.UnionEnum(['basicAuth', 'none', 'customAuth', 'kerberos'], { default: undefined }),
    ),
    host: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    user: t.Optional(t.String({ description: 'Presto only' })),
    trinoUser: t.Optional(t.String({ description: 'Trino only' })),
    username: t.Optional(t.String({ description: 'For basicAuth' })),
    password: t.Optional(t.String({ description: 'For basicAuth' })),
    customAuth: t.Optional(t.String()),
    kerberosServicePrincipal: t.Optional(t.String()),
    kerberosClientPrincipal: t.Optional(t.String()),
    kerberosUser: t.Optional(t.String()),
    source: t.Optional(t.String()),
    catalog: t.String(),
    schema: t.String(),
    requestTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ssl: t.Optional(t.Boolean()),
    caCert: t.Optional(t.String()),
    clientCert: t.Optional(t.String()),
    clientKey: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const DatabricksConnectionSchema = t.Object(
  {
    type: t.Literal('databricks'),
    authType: t.UnionEnum(['pat', 'oauth-m2m'], { default: undefined }),
    token: t.Optional(t.String({ description: 'For pat' })),
    oauthClientId: t.Optional(t.String({ description: 'For oauth-m2m' })),
    oauthClientSecret: t.Optional(t.String({ description: 'For oauth-m2m' })),
    host: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    path: t.String(),
    catalog: t.String(),
  },
  { additionalProperties: false },
)

export const ClickHouseConnectionSchema = t.Object(
  {
    type: t.Literal('clickhouse'),
    url: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    username: t.Optional(t.String()),
    password: t.String(),
    database: t.String(),
    maxExecutionTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ssl: t.Optional(t.Boolean()),
    caCert: t.Optional(t.String()),
    clientCert: t.Optional(t.String()),
    clientKey: t.Optional(t.String()),
    caCertPath: t.Optional(t.String()),
    clientCertPath: t.Optional(t.String()),
    clientKeyPath: t.Optional(t.String()),
    clientCertChainPath: t.Optional(
      t.String({
        description:
          'The `*Path` fields read PEM files on the GrowthBook server: self-hosted with a single organization only',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MixpanelConnectionSchema = t.Object(
  {
    type: t.Literal('mixpanel'),
    username: t.String(),
    secret: t.String(),
    projectId: t.String(),
    server: t.Optional(t.UnionEnum(['standard', 'eu'], { default: undefined })),
  },
  { additionalProperties: false },
)

export const AdobeExperiencePlatformQueryServiceConnectionSchema = t.Object(
  {
    type: t.Literal('adobe_experience_platform_query_service'),
    host: t.String(),
    port: t.Integer({ maximum: 9007199254740991 }),
    database: t.String(),
    username: t.String(),
    technicalAccountId: t.String(),
    credential: t.String(),
  },
  { additionalProperties: false },
)

export const InformationSchemaSchema = t.Object(
  {
    id: t.String(),
    datasourceId: t.String(),
    status: t.UnionEnum(['PENDING', 'COMPLETE'], { default: undefined }),
    error: t.Optional(
      t.Object(
        {
          errorType: t.UnionEnum(['generic', 'not_supported', 'missing_params'], {
            default: undefined,
          }),
          message: t.String(),
        },
        { additionalProperties: false },
      ),
    ),
    databases: t.Array(
      t.Object(
        {
          databaseName: t.String(),
          path: t.Optional(t.String()),
          dateCreated: t.Date(),
          dateUpdated: t.Date(),
          schemas: t.Array(
            t.Object(
              {
                schemaName: t.String(),
                path: t.Optional(t.String()),
                dateCreated: t.Date(),
                dateUpdated: t.Date(),
                tables: t.Array(
                  t.Object(
                    {
                      tableName: t.String(),
                      path: t.Optional(t.String()),
                      id: t.String(),
                      numOfColumns: t.Number(),
                      dateCreated: t.Date(),
                      dateUpdated: t.Date(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
  },
  { additionalProperties: false },
)

export const VisualEditorCbExperimentStubSchema = t.Object(
  {
    id: t.String(),
    trackingKey: t.String(),
    name: t.String(),
    status: t.String(),
    project: t.String(),
    hashAttribute: t.String(),
    hashVersion: t.Literal(2),
    type: t.Literal('contextual-bandit'),
    variations: t.Array(
      t.Object(
        {
          variationId: t.String(),
          key: t.String(),
          name: t.String(),
          description: t.String(),
          status: t.Optional(
            t.UnionEnum(['active', 'pending', 'deactivated'], { default: undefined }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const SavedGroupSchema = t.Object(
  {
    id: t.String(),
    type: t.UnionEnum(['condition', 'list', 'remote'], { default: undefined }),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    owner: t.Optional(
      t.String({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    condition: t.Optional(
      t.String({
        description: "When type = 'condition', this is the JSON-encoded condition for the group",
      }),
    ),
    attributeKey: t.Optional(
      t.String({
        description:
          "When type = 'list' or 'remote', this is the attribute key the group is based on",
      }),
    ),
    values: t.Optional(
      t.Array(t.String(), {
        description: "When type = 'list', this is the list of values for the attribute key",
      }),
    ),
    description: t.Optional(t.String({ maxLength: 10000 })),
    projects: t.Optional(t.Array(t.String())),
    archived: t.Optional(t.Boolean()),
    useEmptyListGroup: t.Optional(t.Boolean()),
    currentUploadVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "When type = 'remote', the version of the upload the group uses. Absent when it uses none.",
      }),
    ),
    currentUpload: t.Optional(
      t.Union(
        [
          t.Object(
            {
              version: t.Integer({ maximum: 9007199254740991 }),
              dateCreated: t.Date(),
              numeric: t.Boolean({
                description:
                  "Whether the group's attribute is a number. Loaders store number IDs in their shortest form, String(Number(id)).",
              }),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ],
        {
          description:
            "When type = 'remote', the upload whose IDs the group uses, or null if it has none. Loaders load this version.",
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const SavedGroupRevisionReviewSchema = t.Object(
  {
    id: t.String(),
    userId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    decision: t.UnionEnum(['approve', 'request-changes', 'comment'], { default: undefined }),
    comment: t.Optional(t.String()),
    stale: t.Optional(
      t.Boolean({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      }),
    ),
    dateCreated: t.Date(),
    user: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const SavedGroupRevisionActivityLogEntrySchema = t.Object(
  {
    id: t.String(),
    userId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    action: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    proposedChangesSnapshot: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            { op: t.Literal('add'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
            { additionalProperties: false },
          ),
          t.Object(
            { op: t.Literal('remove'), path: t.String({ pattern: '^\\/[^/]+$' }) },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('replace'),
              path: t.String({ pattern: '^\\/[^/]+$' }),
              value: t.Unknown(),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('move'),
              from: t.String({ pattern: '^\\/[^/]+$' }),
              path: t.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('copy'),
              from: t.String({ pattern: '^\\/[^/]+$' }),
              path: t.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('test'),
              path: t.String({ pattern: '^\\/[^/]+$' }),
              value: t.Unknown(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    targetSnapshot: t.Optional(t.Unknown()),
    dateCreated: t.Date(),
    user: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const SavedGroupRevisionSchema = t.Object(
  {
    id: t.String(),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    status: t.UnionEnum(
      ['draft', 'pending-review', 'approved', 'changes-requested', 'merged', 'discarded'],
      { default: undefined },
    ),
    authorId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    author: t.Optional(EventUserSchema),
    authorEmail: t.Optional(t.String()),
    contributors: t.Optional(t.Array(t.String())),
    revertedFrom: t.Optional(t.String()),
    reviews: t.Array(SavedGroupRevisionReviewSchema),
    activityLog: t.Array(SavedGroupRevisionActivityLogEntrySchema),
    autoPublishOnApproval: t.Optional(
      t.Boolean({ description: 'Publish automatically the moment this revision is approved.' }),
    ),
    autoPublishEnabledBy: t.Optional(
      t.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: t.Optional(EventUserSchema),
    scheduledPublishAt: t.Optional(
      t.Date({
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      }),
    ),
    scheduledPublishLockEdits: t.Optional(
      t.Boolean({ description: 'Content edits to this revision are frozen until it fires.' }),
    ),
    scheduledPublishLockOthers: t.Optional(
      t.Boolean({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      }),
    ),
    scheduledPublishBypassApproval: t.Optional(
      t.Boolean({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      }),
    ),
    scheduledPublishAttempts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How many times the poller has tried to publish this revision.',
      }),
    ),
    scheduledPublishLastError: t.Optional(
      t.String({ description: 'Why the most recent deferred-publish attempt failed.' }),
    ),
    scheduledPublishGaveUpAt: t.Optional(
      t.Date({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    resolution: t.Optional(
      t.Object(
        {
          action: t.UnionEnum(['merged', 'discarded'], { default: undefined }),
          userId: t.String({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
          user: t.Optional(EventUserSchema),
          dateCreated: t.Date(),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    baseSavedGroup: SavedGroupSchema,
    proposedSavedGroup: SavedGroupSchema,
    proposedChanges: t.Array(
      t.Union([
        t.Object(
          { op: t.Literal('add'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
          { additionalProperties: false },
        ),
        t.Object(
          { op: t.Literal('remove'), path: t.String({ pattern: '^\\/[^/]+$' }) },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('replace'),
            path: t.String({ pattern: '^\\/[^/]+$' }),
            value: t.Unknown(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('move'),
            from: t.String({ pattern: '^\\/[^/]+$' }),
            path: t.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('copy'),
            from: t.String({ pattern: '^\\/[^/]+$' }),
            path: t.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          { op: t.Literal('test'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SavedGroupReferenceResourceSchema = t.Object(
  { id: t.String(), name: t.Optional(t.String()), project: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const SavedGroupReferencesSchema = t.Object(
  {
    features: t.Array(SavedGroupReferenceResourceSchema),
    experiments: t.Array(
      t.Object(
        {
          id: t.String(),
          name: t.Optional(t.String()),
          project: t.Optional(t.String()),
          projects: t.Optional(t.Array(t.String())),
        },
        { additionalProperties: false },
      ),
    ),
    contextualBandits: t.Array(SavedGroupReferenceResourceSchema),
    interleavings: t.Array(SavedGroupReferenceResourceSchema),
    savedGroups: t.Array(
      t.Object(
        {
          id: t.String(),
          groupName: t.Optional(t.String()),
          projects: t.Optional(t.Array(t.String())),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const SavedGroupUploadSchema = t.Object(
  {
    savedGroupId: t.String(),
    version: t.Integer({ maximum: 9007199254740991 }),
    fileName: t.Union([
      t.String({ description: "The uploaded file's original name, if it was given" }),
      t.Null(),
    ]),
    size: t.Integer({ maximum: 9007199254740991, description: 'File size in bytes' }),
    sha256: t.Union([
      t.String({
        description:
          "Hex SHA-256 of the file, set once it's validated. Null if it isn't validated yet, or wasn't read in full.",
      }),
      t.Null(),
    ]),
    dateCreated: t.Date(),
    createdBy: t.String({
      description:
        'Who uploaded it: a user ID, or an API key ID (`key_…`) for a key acting as itself',
    }),
    status: t.Union(
      [
        t.Object({ type: t.Literal('pending') }, { additionalProperties: false }),
        t.Object(
          {
            type: t.Literal('valid'),
            idCount: t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description: 'IDs in the file, before removing duplicates',
            }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            type: t.Literal('invalid'),
            invalidLineCount: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            errors: t.Array(t.String({ maxLength: 500 }), {
              maxItems: 10,
              description: 'The first problems found in the file',
            }),
          },
          { additionalProperties: false },
        ),
      ],
      {
        description:
          '`pending` until GrowthBook has checked the whole file. Loaders only see `valid` uploads.',
      },
    ),
    loads: t.Array(
      t.Object(
        {
          storeId: t.String({
            minLength: 1,
            maxLength: 100,
            description:
              "The data store's ID, such as `redis-us-east`, set in the loader's config. Loaders sharing a store (such as one Redis) use the same ID. Shown in the UI.",
          }),
          status: t.Union(
            [
              t.Object({ type: t.Literal('loading') }, { additionalProperties: false }),
              t.Object(
                {
                  type: t.Literal('loaded'),
                  rowCount: t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    description: 'Unique IDs loaded',
                  }),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  type: t.Literal('invalid'),
                  invalidLineCount: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  errors: t.Array(t.String({ maxLength: 500 }), {
                    maxItems: 10,
                    description: 'The first problems found in the file',
                  }),
                },
                {
                  additionalProperties: false,
                  description:
                    'The file has problems, so the store kept serving the previous upload',
                },
              ),
              t.Object(
                {
                  type: t.Literal('failed'),
                  error: t.String({
                    maxLength: 2000,
                    description: 'A problem in the data store, not the file',
                  }),
                },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                'Loaders validate the file while loading it, so each store reports its own result.',
            },
          ),
          dateUpdated: t.Date(),
        },
        { additionalProperties: false },
      ),
      { description: "Each data store's latest report on loading this upload" },
    ),
  },
  { additionalProperties: false },
)

export const ConstantSchema = t.Object(
  {
    id: t.String(),
    key: t.String({ description: 'Stable reference handle; used as `@const:key` in values' }),
    name: t.String(),
    type: t.UnionEnum(['string', 'json'], { default: undefined }),
    owner: t.Optional(
      t.String({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The default value (raw string for `string` constants, JSON-encoded for `json` constants)',
      }),
    ),
    environmentValues: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Per-environment value overrides (environment id → value). Falls back to `value` when an environment is absent.',
      }),
    ),
    description: t.Optional(t.String({ maxLength: 10000 })),
    project: t.Optional(
      t.String({ description: 'The project this constant belongs to (empty = all projects)' }),
    ),
    archived: t.Optional(t.Boolean()),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
  },
  { additionalProperties: false },
)

export const ConstantRevisionReviewSchema = t.Object(
  {
    id: t.String(),
    userId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    decision: t.UnionEnum(['approve', 'request-changes', 'comment'], { default: undefined }),
    comment: t.Optional(t.String()),
    stale: t.Optional(
      t.Boolean({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      }),
    ),
    dateCreated: t.Date(),
    user: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const ConstantRevisionActivityLogEntrySchema = t.Object(
  {
    id: t.String(),
    userId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    action: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    proposedChangesSnapshot: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            { op: t.Literal('add'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
            { additionalProperties: false },
          ),
          t.Object(
            { op: t.Literal('remove'), path: t.String({ pattern: '^\\/[^/]+$' }) },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('replace'),
              path: t.String({ pattern: '^\\/[^/]+$' }),
              value: t.Unknown(),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('move'),
              from: t.String({ pattern: '^\\/[^/]+$' }),
              path: t.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('copy'),
              from: t.String({ pattern: '^\\/[^/]+$' }),
              path: t.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('test'),
              path: t.String({ pattern: '^\\/[^/]+$' }),
              value: t.Unknown(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    targetSnapshot: t.Optional(t.Unknown()),
    dateCreated: t.Date(),
    user: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const ConstantRevisionSchema = t.Object(
  {
    id: t.String(),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    status: t.UnionEnum(
      ['draft', 'pending-review', 'approved', 'changes-requested', 'merged', 'discarded'],
      { default: undefined },
    ),
    authorId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    author: t.Optional(EventUserSchema),
    authorEmail: t.Optional(t.String()),
    contributors: t.Optional(t.Array(t.String())),
    revertedFrom: t.Optional(t.String()),
    reviews: t.Array(ConstantRevisionReviewSchema),
    activityLog: t.Array(ConstantRevisionActivityLogEntrySchema),
    autoPublishOnApproval: t.Optional(
      t.Boolean({ description: 'Publish automatically the moment this revision is approved.' }),
    ),
    autoPublishEnabledBy: t.Optional(
      t.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: t.Optional(EventUserSchema),
    scheduledPublishAt: t.Optional(
      t.Date({
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      }),
    ),
    scheduledPublishLockEdits: t.Optional(
      t.Boolean({ description: 'Content edits to this revision are frozen until it fires.' }),
    ),
    scheduledPublishLockOthers: t.Optional(
      t.Boolean({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      }),
    ),
    scheduledPublishBypassApproval: t.Optional(
      t.Boolean({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      }),
    ),
    scheduledPublishAttempts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How many times the poller has tried to publish this revision.',
      }),
    ),
    scheduledPublishLastError: t.Optional(
      t.String({ description: 'Why the most recent deferred-publish attempt failed.' }),
    ),
    scheduledPublishGaveUpAt: t.Optional(
      t.Date({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    resolution: t.Optional(
      t.Object(
        {
          action: t.UnionEnum(['merged', 'discarded'], { default: undefined }),
          userId: t.String({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
          user: t.Optional(EventUserSchema),
          dateCreated: t.Date(),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    baseConstant: ConstantSchema,
    proposedConstant: ConstantSchema,
    proposedChanges: t.Array(
      t.Union([
        t.Object(
          { op: t.Literal('add'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
          { additionalProperties: false },
        ),
        t.Object(
          { op: t.Literal('remove'), path: t.String({ pattern: '^\\/[^/]+$' }) },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('replace'),
            path: t.String({ pattern: '^\\/[^/]+$' }),
            value: t.Unknown(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('move'),
            from: t.String({ pattern: '^\\/[^/]+$' }),
            path: t.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('copy'),
            from: t.String({ pattern: '^\\/[^/]+$' }),
            path: t.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          { op: t.Literal('test'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ConstantReferencesSchema = t.Object(
  {
    features: t.Array(
      t.Object(
        { id: t.String(), name: t.Optional(t.String()), project: t.Optional(t.String()) },
        { additionalProperties: false },
      ),
    ),
    constants: t.Array(
      t.Object(
        { id: t.String(), key: t.String(), name: t.String(), project: t.Optional(t.String()) },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ConfigSchema = t.Object(
  {
    id: t.String(),
    key: t.String({ description: 'Stable reference handle; used as `@config:key` in values' }),
    name: t.String(),
    owner: t.Optional(
      t.String({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'The `key` of the config this one inherits from (lineage parent — the primary spine). Synthesized into `$extends` at resolution time and never stored in `value`.',
      }),
    ),
    extends: t.Optional(
      t.Array(t.String(), {
        description:
          "Additional composition bases (config `key`s) layered on top of `parent`, in precedence order (later overrides earlier; all override `parent`; this config's own keys win last). Like `parent`, set via this field — never via a `@config:` entry in `value`.",
      }),
    ),
    value: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "This config's own base value as a JSON object (its declared fields only — inherited fields are layered in at resolution time, not stored here). Per-environment/project variants are expressed via `scopedOverrides`, not here.",
      }),
    ),
    scopedOverrides: t.Optional(
      t.Array(
        t.Object(
          {
            config: t.String({
              description:
                'The `key` of the flavor config (a child config) whose value patches this config when the scope matches.',
            }),
            environments: t.Optional(
              t.Array(t.String(), {
                description:
                  'Environment ids this entry applies to. Empty/omitted = any environment.',
              }),
            ),
            projects: t.Optional(
              t.Array(t.String(), {
                description: 'Project ids this entry applies to. Empty/omitted = any project.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        {
          description:
            "Ordered, first-match-wins environment/project-scoped variant selection. Each entry points at a flavor config (a child config, by `key`) whose value is deep-merged onto this config's resolved value when the (environment, project) scope matches — resolved at build time, per layer. This is how you create an environment-scoped override (as opposed to a plain child config): make a child config for the override value, then add it here with its scope. Send the complete list to replace it; an empty array clears all overrides. Entries must reference existing configs, may not reference this config itself, and may not be unreachable (fully subsumed by an earlier entry).",
        },
      ),
    ),
    scopedConfig: t.Optional(
      t.Object(
        {
          parent: t.String({ description: 'The base config this one is a scoped override of.' }),
          environments: t.Optional(
            t.Array(t.String(), {
              description:
                'Environments this override applies to (empty/absent = every environment).',
            }),
          ),
          projects: t.Optional(
            t.Array(t.String(), {
              description: 'Projects this override applies to (empty/absent = every project).',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Present ONLY when this config is an environment/project-scoped override (a "flavor") of another config. Its value is a patch that applies solely within the listed environments/projects, layered onto `parent` at resolution — it is NOT a standalone config. A plain config (including an ordinary child that just inherits from a `parent`) omits this field entirely. Read-only: create/change the relationship via the parent config\'s `scopedOverrides`, never by setting this directly.',
        },
      ),
    ),
    description: t.Optional(t.String({ maxLength: 10000 })),
    project: t.Optional(
      t.String({ description: 'The project this config belongs to (empty = all projects)' }),
    ),
    archived: t.Optional(t.Boolean()),
    schema: t.Optional(
      t.Object(
        {
          type: t.Literal('json-schema'),
          value: t.Record(t.String(), t.Unknown(), {
            description: 'A JSON Schema document (an object).',
          }),
        },
        {
          additionalProperties: false,
          description:
            "This config's own field definitions as a JSON Schema document (its contribution to the family's effective schema). Inherited fields are owned by ancestors and are not repeated here.",
        },
      ),
    ),
    extensible: t.Optional(
      t.Boolean({
        description:
          "Whether this config family permits extra keys beyond the declared fields (child configs, feature rules, ad-hoc overrides). Only the root config's flag applies. Absent = inherit the org default.",
      }),
    ),
    invariants: t.Optional(
      t.Array(
        t.Object(
          {
            name: t.String({ maxLength: 128, description: 'Unique name for the rule.' }),
            rule: t.Record(t.String(), t.Unknown(), {
              description:
                "A mongo condition (mongrule) boolean expression over the config's fields.",
            }),
            message: t.String({
              maxLength: 10000,
              description: 'Human-readable error shown when the rule is violated.',
            }),
          },
          { additionalProperties: false },
        ),
        {
          description:
            "Cross-field validation rules (relational checks JSON Schema can't express, e.g. implications or comparing two fields), evaluated against the resolved value at publish.",
        },
      ),
    ),
    locked: t.Optional(
      t.Boolean({
        description:
          'Whether this Config is locked to a published revision. Drafts can still be created and edited while locked, but no change can be published until a user with Bypass draft approvals access unlocks it.',
      }),
    ),
    experimentGuard: t.Optional(
      t.Boolean({
        description:
          'Whether the experiment guard is enabled. When enabled, publishing a value used by a running experiment returns a warning that must be acknowledged with `ignoreWarnings: true`. Disabling the guard requires Bypass draft approvals access.',
      }),
    ),
    lockedRevision: t.Optional(
      t.Object(
        { id: t.String(), version: t.Number() },
        {
          additionalProperties: false,
          description:
            'The pinned published revision (present only when `locked`). Fetch it via `GET /configs-revisions/:key/:version` for a value guaranteed not to disappear or mutate — use it to pin reproducible builds.',
        },
      ),
    ),
    lockedBy: t.Optional(
      t.String({
        description:
          "Who locked the config: a member's user ID, or an API key's ID when it acted as itself",
      }),
    ),
    dateLocked: t.Optional(t.Date({ description: 'When the config was locked (when `locked`).' })),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
  },
  { additionalProperties: false },
)

export const ConfigSchemaSourceSchema = t.Union([
  t.Object(
    {
      type: t.Literal('json-schema'),
      value: t.Record(t.String(), t.Unknown(), {
        description: 'A JSON Schema document (an object).',
      }),
    },
    { additionalProperties: false },
  ),
  t.Object(
    {
      type: t.Literal('typescript'),
      value: t.String({ description: 'TypeScript source — an interface or object type.' }),
    },
    { additionalProperties: false },
  ),
  t.Object(
    {
      type: t.Literal('protobuf'),
      value: t.String({ description: 'Protobuf (proto3) source — a `message` definition.' }),
    },
    { additionalProperties: false },
  ),
  t.Object(
    {
      type: t.Literal('python'),
      value: t.String({ description: 'Python source — a Pydantic `BaseModel` class.' }),
    },
    { additionalProperties: false },
  ),
  t.Object(
    {
      type: t.Literal('go'),
      value: t.String({ description: 'Go source — a `struct` definition.' }),
    },
    { additionalProperties: false },
  ),
  t.Object(
    {
      type: t.Literal('rust'),
      value: t.String({ description: 'Rust source — a serde `struct` definition.' }),
    },
    { additionalProperties: false },
  ),
])

export const ConfigSchemaWarningSchema = t.Object(
  {
    code: t.UnionEnum(
      [
        'dropped-declaration',
        'non-object-root',
        'unresolved-type',
        'unsupported-member',
        'redundant-declaration',
        'undeclared-rule-field',
        'inferred-field',
      ],
      { default: undefined },
    ),
    message: t.String(),
    path: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ConfigRevisionReviewSchema = t.Object(
  {
    id: t.String(),
    userId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    decision: t.UnionEnum(['approve', 'request-changes', 'comment'], { default: undefined }),
    comment: t.Optional(t.String()),
    stale: t.Optional(
      t.Boolean({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      }),
    ),
    dateCreated: t.Date(),
    user: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const ConfigRevisionActivityLogEntrySchema = t.Object(
  {
    id: t.String(),
    userId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    action: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    proposedChangesSnapshot: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            { op: t.Literal('add'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
            { additionalProperties: false },
          ),
          t.Object(
            { op: t.Literal('remove'), path: t.String({ pattern: '^\\/[^/]+$' }) },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('replace'),
              path: t.String({ pattern: '^\\/[^/]+$' }),
              value: t.Unknown(),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('move'),
              from: t.String({ pattern: '^\\/[^/]+$' }),
              path: t.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('copy'),
              from: t.String({ pattern: '^\\/[^/]+$' }),
              path: t.String({ pattern: '^\\/[^/]+$' }),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              op: t.Literal('test'),
              path: t.String({ pattern: '^\\/[^/]+$' }),
              value: t.Unknown(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    targetSnapshot: t.Optional(t.Unknown()),
    dateCreated: t.Date(),
    user: t.Optional(EventUserSchema),
  },
  { additionalProperties: false },
)

export const ConfigRevisionSchema = t.Object(
  {
    id: t.String(),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    status: t.UnionEnum(
      ['draft', 'pending-review', 'approved', 'changes-requested', 'merged', 'discarded'],
      { default: undefined },
    ),
    authorId: t.String({
      description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
    }),
    author: t.Optional(EventUserSchema),
    authorEmail: t.Optional(t.String()),
    contributors: t.Optional(t.Array(t.String())),
    revertedFrom: t.Optional(t.String()),
    reviews: t.Array(ConfigRevisionReviewSchema),
    activityLog: t.Array(ConfigRevisionActivityLogEntrySchema),
    autoPublishOnApproval: t.Optional(
      t.Boolean({ description: 'Publish automatically the moment this revision is approved.' }),
    ),
    autoPublishEnabledBy: t.Optional(
      t.String({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      }),
    ),
    autoPublishEnabledByUser: t.Optional(EventUserSchema),
    scheduledPublishAt: t.Optional(
      t.Date({
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      }),
    ),
    scheduledPublishLockEdits: t.Optional(
      t.Boolean({ description: 'Content edits to this revision are frozen until it fires.' }),
    ),
    scheduledPublishLockOthers: t.Optional(
      t.Boolean({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      }),
    ),
    scheduledPublishBypassApproval: t.Optional(
      t.Boolean({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      }),
    ),
    scheduledPublishAttempts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'How many times the poller has tried to publish this revision.',
      }),
    ),
    scheduledPublishLastError: t.Optional(
      t.String({ description: 'Why the most recent deferred-publish attempt failed.' }),
    ),
    scheduledPublishGaveUpAt: t.Optional(
      t.Date({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      }),
    ),
    resolution: t.Optional(
      t.Object(
        {
          action: t.UnionEnum(['merged', 'discarded'], { default: undefined }),
          userId: t.String({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
          user: t.Optional(EventUserSchema),
          dateCreated: t.Date(),
        },
        { additionalProperties: false },
      ),
    ),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    baseConfig: ConfigSchema,
    proposedConfig: ConfigSchema,
    proposedChanges: t.Array(
      t.Union([
        t.Object(
          { op: t.Literal('add'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
          { additionalProperties: false },
        ),
        t.Object(
          { op: t.Literal('remove'), path: t.String({ pattern: '^\\/[^/]+$' }) },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('replace'),
            path: t.String({ pattern: '^\\/[^/]+$' }),
            value: t.Unknown(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('move'),
            from: t.String({ pattern: '^\\/[^/]+$' }),
            path: t.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            op: t.Literal('copy'),
            from: t.String({ pattern: '^\\/[^/]+$' }),
            path: t.String({ pattern: '^\\/[^/]+$' }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          { op: t.Literal('test'), path: t.String({ pattern: '^\\/[^/]+$' }), value: t.Unknown() },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ConfigReferencesSchema = t.Object(
  {
    features: t.Array(
      t.Object(
        { id: t.String(), name: t.Optional(t.String()), project: t.Optional(t.String()) },
        { additionalProperties: false },
      ),
    ),
    constants: t.Array(
      t.Object(
        {
          id: t.String(),
          key: t.String(),
          name: t.String(),
          project: t.Optional(t.String()),
          isConfig: t.Optional(t.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ConfigKeyUsageSchema = t.Object(
  {
    familyKeys: t.Array(t.String()),
    implementations: t.Array(
      t.Object(
        {
          featureId: t.String(),
          project: t.Optional(t.String()),
          location: t.UnionEnum(['defaultValue', 'rule'], { default: undefined }),
          ruleType: t.Optional(t.String()),
          ruleId: t.Optional(t.String()),
          experimentId: t.Optional(t.String()),
          experimentName: t.Optional(t.String()),
          experimentStatus: t.Optional(t.String()),
          variationId: t.Optional(t.String()),
          configKey: t.String(),
          relation: t.Optional(
            t.UnionEnum(['self', 'ancestor', 'descendant', 'other'], { default: undefined }),
          ),
          keys: t.Array(t.String()),
          state: t.UnionEnum(['live', 'draft'], { default: undefined }),
          revisionVersion: t.Optional(t.Number()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ConfigLineageSchema = t.Object(
  {
    root: t.String({ description: 'The key of the family root (the topmost ancestor).' }),
    target: t.String({ description: "The requested config's key." }),
    ancestors: t.Array(t.String(), {
      description: "The target's ancestor keys, root-first, ending at its immediate parent.",
    }),
    descendants: t.Array(t.String(), {
      description: 'Keys of every config that descends from the target.',
    }),
    nodes: t.Array(
      t.Object(
        {
          key: t.String(),
          name: t.String(),
          parent: t.Union([
            t.String({
              description: "The lineage parent's key (tree spine), or null for the family root.",
            }),
            t.Null(),
          ]),
          extends: t.Optional(
            t.Array(t.String(), {
              description:
                'Additional composition bases (mixin config keys) layered on top of `parent`. The tree shape follows `parent`/`depth`; these express composition beyond the parent/child spine.',
            }),
          ),
          project: t.Optional(t.String()),
          archived: t.Boolean(),
          depth: t.Integer({
            maximum: 9007199254740991,
            description: 'Distance from the family root along the `parent` spine (root is 0).',
          }),
          isTarget: t.Boolean({ description: 'True for the requested config.' }),
          incompatibleFields: t.Optional(
            t.Array(t.String(), {
              description:
                'Own value keys whose value no longer conforms to the effective (inherited) field type and must be fixed. Empty when all conform.',
            }),
          ),
          orphanedFields: t.Optional(
            t.Array(t.String(), {
              description:
                "Own value keys the schema doesn't declare, for example because an ancestor removed the field. They're still served, but nothing checks them, and validation rules see them as null. When the base Config doesn't allow extra fields, publishing this Config fails until they're removed or added to a schema.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Every config in the family (root plus all descendants), breadth-first.' },
    ),
  },
  { additionalProperties: false },
)

export const ConfigSchemaVerifySchema = t.Object(
  {
    inSync: t.Boolean({
      description:
        "True when the supplied schema is canonically identical to the config's stored schema.",
    }),
    fingerprint: t.String({ description: "Canonical fingerprint of the config's stored schema." }),
    incomingFingerprint: t.String({ description: 'Canonical fingerprint of the supplied schema.' }),
    drift: t.Optional(
      t.Object(
        {
          contract: t.Array(
            t.Object(
              {
                key: t.String(),
                change: t.UnionEnum(['added', 'removed', 'changed'], { default: undefined }),
              },
              { additionalProperties: false },
            ),
            {
              description:
                'Changes that alter what validates (type/enum/required/nullable/bounds/structure, or an added/removed field).',
            },
          ),
          docs: t.Array(
            t.Object(
              {
                key: t.String(),
                change: t.UnionEnum(['added', 'removed', 'changed'], { default: undefined }),
              },
              { additionalProperties: false },
            ),
            { description: 'Description-only changes (no effect on validation).' },
          ),
        },
        { additionalProperties: false, description: 'Present only when `inSync` is false.' },
      ),
    ),
    ancestorOwnedFields: t.Optional(
      t.Array(
        t.Object(
          {
            key: t.String(),
            ownedBy: t.String({ description: 'Key of the ancestor config that owns the field.' }),
            identical: t.Boolean({
              description:
                "True when the supplied definition matches the ancestor's contract — a save would strip it harmlessly (with a warning). False means a save would be rejected.",
            }),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Supplied fields an ancestor config already owns ("base wins"). Subtract these from `drift.contract` adds when round-tripping a full effective schema.',
        },
      ),
    ),
    warnings: t.Optional(t.Array(ConfigSchemaWarningSchema)),
  },
  { additionalProperties: false },
)

export const ConfigSchemaExportSchema = t.Object(
  {
    schema: ConfigSchemaSourceSchema,
    effective: t.Boolean({
      description:
        "True when the schema includes inherited fields accumulated across the lineage; false when it is only this config's own fields.",
    }),
    additionalProperties: t.Boolean({
      description: 'Whether the config family permits extra keys.',
    }),
  },
  { additionalProperties: false },
)

export const FeatureRevisionRefSchema = t.Object(
  {
    entityType: t.Literal('feature'),
    id: t.String({ description: 'Feature Flag id.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'Revision version to publish.' }),
  },
  { additionalProperties: false },
)

export const SavedGroupRevisionRefSchema = t.Object(
  {
    entityType: t.Literal('saved-group'),
    id: t.String({ description: 'Saved Group id.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'Revision version to publish.' }),
  },
  { additionalProperties: false },
)

export const ConfigRevisionRefSchema = t.Object(
  {
    entityType: t.Literal('config'),
    key: t.String({ description: 'Config key.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'Revision version to publish.' }),
  },
  { additionalProperties: false },
)

export const ConstantRevisionRefSchema = t.Object(
  {
    entityType: t.Literal('constant'),
    key: t.String({ description: 'Constant key.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'Revision version to publish.' }),
  },
  { additionalProperties: false },
)

export const SdkConnectionRevisionRefSchema = t.Object(
  {
    entityType: t.Literal('sdk-connection'),
    id: t.String({ description: 'SDK Connection id.' }),
    version: t.Integer({ maximum: 9007199254740991, description: 'Revision version to publish.' }),
  },
  { additionalProperties: false },
)

export const RevisionIdRefSchema = t.Object(
  {
    entityType: t.UnionEnum(['feature', 'saved-group', 'config', 'constant', 'sdk-connection'], {
      default: undefined,
    }),
    revisionId: t.String({
      description:
        'A revision id from this API or the revision webhooks (`rev_…` / `frev_…`). Alternative to identifier + version.',
    }),
  },
  { additionalProperties: false },
)

export const CustomHookSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    hook: t.UnionEnum(
      [
        'validateFeature',
        'validateFeatureRevision',
        'validateConfig',
        'validateConfigRevision',
        'validateExperiment',
        'validateSdkConnection',
        'validateSdkConnectionRevision',
      ],
      {
        description: 'Which save/publish event runs the hook (and which entity type it validates)',
        default: undefined,
      },
    ),
    code: t.String({
      description:
        'JavaScript function body executed in the sandbox. Throw an Error to block the save; call `addWarning(msg)` for a soft warning.',
    }),
    enabled: t.Boolean(),
    projects: t.Array(t.String(), {
      description:
        'Project ids the hook applies to (empty = all projects). Always empty for entity-scoped hooks.',
    }),
    entityType: t.Optional(
      t.UnionEnum(['feature', 'config', 'experiment', 'sdkConnection'], {
        description: 'Set (with entityId) to scope the hook to a single resource.',
        default: undefined,
      }),
    ),
    entityId: t.Optional(
      t.String({
        description:
          'The scoped resource: a feature id, an experiment id, an SDK Connection id, or a config key. A config-scoped hook always runs for that config and every config that inherits from it (via parent/extends, transitively).',
      }),
    ),
    incrementalChangesOnly: t.Optional(
      t.Boolean({
        description:
          'When true, errors/warnings that already existed before the change being validated are suppressed',
      }),
    ),
    lastSuccess: t.Optional(t.Date()),
    lastFailure: t.Optional(t.Date()),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
  },
  { additionalProperties: false },
)

export const OrganizationSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'The Growthbook unique identifier for the organization' }),
    ),
    externalId: t.Optional(
      t.String({
        description: 'An optional identifier that you use within your company for the organization',
      }),
    ),
    dateCreated: t.Optional(t.Date({ description: 'The date the organization was created' })),
    name: t.Optional(t.String({ description: 'The name of the organization' })),
    ownerEmail: t.Optional(
      t.String({ description: 'The email address of the organization owner' }),
    ),
  },
  { additionalProperties: false },
)

export const FactTableColumnSchema = t.Object(
  {
    column: t.String({ description: 'The actual column name in the database/SQL query' }),
    datatype: t.UnionEnum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''], {
      description:
        "The column's data type (can be an override of the warehouse-reported datatype, for JSON string columns for example).",
      default: undefined,
    }),
    dataTypeFromWarehouse: t.ReadonlyOptional(
      t.UnionEnum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''], {
        description: 'The warehouse-reported datatype.',
        readOnly: true,
        default: undefined,
      }),
    ),
    numberFormat: t.Optional(
      t.UnionEnum(
        ['', 'currency', 'time:seconds', 'time:milliseconds', 'memory:bytes', 'memory:kilobytes'],
        { default: undefined },
      ),
    ),
    jsonFields: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            datatype: t.Optional(
              t.UnionEnum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''], {
                default: undefined,
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'For JSON columns, defines the structure of nested fields' },
      ),
    ),
    name: t.Optional(
      t.String({
        description: 'Display name for the column (can be different from the actual column name)',
      }),
    ),
    description: t.Optional(
      t.String({ maxLength: 10000, description: 'What the column contains.' }),
    ),
    alwaysInlineFilter: t.Optional(
      t.Boolean({
        description: 'Whether this column should always be included as an inline filter in queries',
        default: false,
      }),
    ),
    conditionalInlineFilters: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
      }),
    ),
    deleted: t.Optional(t.Boolean({ default: false })),
    isAutoSliceColumn: t.Optional(
      t.Boolean({
        description:
          'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
        default: false,
      }),
    ),
    autoSlices: t.Optional(
      t.Array(t.String(), {
        description: 'Specific slices to automatically analyze for this column.',
      }),
    ),
    lockedAutoSlices: t.Optional(
      t.Array(t.String(), {
        description:
          "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
      }),
    ),
    isVirtual: t.Optional(
      t.Boolean({
        description:
          "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
        default: false,
      }),
    ),
    sql: t.Optional(
      t.String({
        description:
          'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
      }),
    ),
    topValues: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The most common values for this column, sampled from the warehouse to populate filter pickers and auto slices. Read-only.',
        readOnly: true,
      }),
    ),
    topValuesDate: t.ReadonlyOptional(
      t.Date({ description: 'When topValues was last refreshed for this column.', readOnly: true }),
    ),
    dateCreated: t.ReadonlyOptional(t.Date({ readOnly: true })),
    dateUpdated: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const FactTableSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    description: t.String({ maxLength: 10000 }),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    projects: t.Array(t.String()),
    tags: t.Array(t.String()),
    datasource: t.String(),
    userIdTypes: t.Array(t.String()),
    userIdColumns: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Maps an identifier type to the column holding it, for SQL that does not alias its columns to the identifier type names, e.g. `{"user_id": "userId"}`. May also be a single-level field path into a JSON column (`properties.userId`). Unmapped types use the identifier type name as the column name.',
      }),
    ),
    aggregatedFactTableSettings: t.Optional(
      t.Object(
        {
          idTypes: t.Array(t.String()),
          updateTime: t.Object(
            { time: t.String(), timezone: t.String() },
            { additionalProperties: false },
          ),
          lookbackWindow: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
          restateChunkDays: t.Optional(t.Integer({ minimum: 1, maximum: 7 })),
        },
        {
          additionalProperties: false,
          description:
            'Settings for maintaining shared daily aggregated tables (a subset of userIdTypes plus the daily update time and restate lookback window) used to speed up CUPED. Requires the data pipeline (pipeline-mode) feature.',
        },
      ),
    ),
    sql: t.String(),
    timestampColumn: t.Optional(
      t.String({
        description:
          'The column holding the event timestamp. Must be a date column on this fact table. Defaults to "timestamp" when unset.',
      }),
    ),
    eventName: t.Optional(
      t.String({ description: 'The event name used in SQL template variables' }),
    ),
    columns: t.Optional(
      t.Array(FactTableColumnSchema, {
        description: 'Array of column definitions for this fact table',
      }),
    ),
    columnsError: t.ReadonlyOptional(
      t.Union([
        t.String({
          description: 'Error message if there was an issue parsing the SQL schema',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    columnRefreshPending: t.Optional(
      t.Boolean({
        description:
          "True while the fact table's column schema is being detected in the background. While true, `columns` may be empty or incomplete and metrics referencing not-yet-detected columns cannot be created.",
      }),
    ),
    archived: t.Optional(t.Boolean()),
    autoSliceUpdatesEnabled: t.Optional(
      t.Boolean({
        description:
          "Whether Auto Slice values for this fact table's columns are refreshed automatically in the background.",
      }),
    ),
    managedBy: t.UnionEnum(['', 'api', 'admin', 'dbt'], {
      description:
        'Where this fact table must be managed from. If not set (empty string), it can be managed from anywhere.',
      default: undefined,
    }),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
  },
  { additionalProperties: false },
)

export const FactTableColumnInputSchema = t.Object(
  {
    column: t.String({ description: 'The actual column name in the database/SQL query' }),
    datatype: t.Optional(
      t.UnionEnum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''], {
        description:
          'The column\'s data type. Omit (or send "") to have it auto-detected from the SQL.',
        default: undefined,
      }),
    ),
    numberFormat: t.Optional(
      t.UnionEnum(
        ['', 'currency', 'time:seconds', 'time:milliseconds', 'memory:bytes', 'memory:kilobytes'],
        { default: undefined },
      ),
    ),
    jsonFields: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            datatype: t.Optional(
              t.UnionEnum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''], {
                default: undefined,
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'For JSON columns, defines the structure of nested fields' },
      ),
    ),
    name: t.Optional(
      t.String({
        description: 'Display name for the column (can be different from the actual column name)',
      }),
    ),
    description: t.Optional(
      t.String({ maxLength: 10000, description: 'What the column contains.' }),
    ),
    alwaysInlineFilter: t.Optional(
      t.Boolean({
        description: 'Whether this column should always be included as an inline filter in queries',
        default: false,
      }),
    ),
    conditionalInlineFilters: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
      }),
    ),
    deleted: t.Optional(t.Boolean({ default: false })),
    isAutoSliceColumn: t.Optional(
      t.Boolean({
        description:
          'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
        default: false,
      }),
    ),
    autoSlices: t.Optional(
      t.Array(t.String(), {
        description: 'Specific slices to automatically analyze for this column.',
      }),
    ),
    lockedAutoSlices: t.Optional(
      t.Array(t.String(), {
        description:
          "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
      }),
    ),
    isVirtual: t.Optional(
      t.Boolean({
        description:
          "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
        default: false,
      }),
    ),
    sql: t.Optional(
      t.String({
        description:
          'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FactTableFilterSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    description: t.String({ maxLength: 10000 }),
    value: t.String(),
    managedBy: t.UnionEnum(['', 'api'], {
      description:
        'Where this fact table filter must be managed from. If not set (empty string), it can be managed from anywhere.',
      default: undefined,
    }),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
  },
  { additionalProperties: false },
)

export const AggregatedFactTableSchema = t.Object(
  {
    idType: t.String({ description: 'The id type this aggregated table is keyed by' }),
    status: t.UnionEnum(['running', 'error', 'pending', 'active'], {
      description:
        'Materialization status: `pending` (not yet built), `running` (a refresh is in progress), `active` (materialized and queryable), or `error` (the last run failed).',
      default: undefined,
    }),
    tableFullName: t.Union([
      t.String({
        description: 'Fully-qualified warehouse table name, or null if it has not been created yet',
      }),
      t.Null(),
    ]),
    firstEventDate: t.Union([t.Date(), t.Null()], {
      description: 'Earliest event date covered by the materialized data',
    }),
    lastEventDate: t.Union([t.Date(), t.Null()], {
      description: 'Latest event date covered by the materialized data',
    }),
    lastMaxTimestamp: t.Union([t.Date(), t.Null()], {
      description:
        'Event-time high-water mark; the next incremental refresh appends events after this timestamp',
    }),
    lastError: t.Union([
      t.String({ description: 'Error message from the last failed run, if any' }),
      t.Null(),
    ]),
    dateUpdated: t.Union([t.Date(), t.Null()], {
      description: 'When the aggregation metadata was last updated',
    }),
    pendingRestate: t.Boolean({
      description:
        'Whether the next run will be forced to drop and rebuild the table instead of appending incrementally',
    }),
    pendingRestateReason: t.Union(
      [t.UnionEnum(['incomplete-write', 'schema-drift'], { default: undefined }), t.Null()],
      { description: 'Why a restate is pending, if `pendingRestate` is true' },
    ),
  },
  { additionalProperties: false },
)

export const AggregatedTableRefreshTriggerSchema = t.Object(
  {
    idType: t.String({ description: 'The id type this refresh targets' }),
    runId: t.Union([
      t.String({
        description:
          'The id of the run, set when status is started or failed and null when skipped.',
      }),
      t.Null(),
    ]),
    status: t.UnionEnum(['started', 'failed', 'skipped'], {
      description: 'Whether a refresh was started, failed to be created, or was skipped',
      default: undefined,
    }),
    reason: t.Union(
      [
        t.UnionEnum(
          [
            'already-in-progress',
            'datasource-not-found',
            'pipeline-not-configured',
            'unsupported-datasource',
            'no-eligible-metrics',
          ],
          { default: undefined },
        ),
        t.Null(),
      ],
      { description: 'Why the refresh was skipped, when status is skipped.' },
    ),
    error: t.Union([
      t.String({ description: 'The error message when status is failed; null otherwise.' }),
      t.Null(),
    ]),
  },
  { additionalProperties: false },
)

export const AggregatedTableRunSummarySchema = t.Object(
  {
    id: t.String({ description: 'The run id (e.g. aftr_...)' }),
    idType: t.String({ description: 'The id type this run materialized' }),
    mode: t.UnionEnum(['incremental', 'restate'], {
      description: 'Whether this run appended new data or rebuilt the table',
      default: undefined,
    }),
    status: t.UnionEnum(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded'], {
      description: 'Overall run status derived from its warehouse queries',
      default: undefined,
    }),
    runStarted: t.Union([t.Date(), t.Null()], { description: 'When query execution began' }),
    dateCreated: t.Date({ description: 'When the run record was created' }),
    finishedAt: t.Union([t.Date(), t.Null()], {
      description: 'When the run finished, or null if still in progress',
    }),
    error: t.Union([t.String({ description: 'Error message when the run failed' }), t.Null()]),
    queryIds: t.Array(t.String(), {
      description:
        'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
    }),
  },
  { additionalProperties: false },
)

export const AggregatedTableRunSchema = t.Object(
  {
    id: t.String({ description: 'The run id (e.g. aftr_...)' }),
    idType: t.String({ description: 'The id type this run materialized' }),
    mode: t.UnionEnum(['incremental', 'restate'], {
      description: 'Whether this run appended new data or rebuilt the table',
      default: undefined,
    }),
    status: t.UnionEnum(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded'], {
      description: 'Overall run status derived from its warehouse queries',
      default: undefined,
    }),
    runStarted: t.Union([t.Date(), t.Null()], { description: 'When query execution began' }),
    dateCreated: t.Date({ description: 'When the run record was created' }),
    finishedAt: t.Union([t.Date(), t.Null()], {
      description: 'When the run finished, or null if still in progress',
    }),
    error: t.Union([t.String({ description: 'Error message when the run failed' }), t.Null()]),
    queryIds: t.Array(t.String(), {
      description:
        'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
    }),
    factTableId: t.String(),
    datasourceId: t.String(),
    result: t.Union(
      [
        t.Object(
          {
            lastMaxTimestamp: t.Union([t.Date(), t.Null()]),
            firstEventDate: t.Union([t.Date(), t.Null()]),
            lastEventDate: t.Union([t.Date(), t.Null()]),
          },
          { additionalProperties: false },
        ),
        t.Null(),
      ],
      { description: 'Coverage written on success, or null while running/failed' },
    ),
  },
  { additionalProperties: false },
)

export const FactMetricSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    description: t.String({ maxLength: 10000 }),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    projects: t.Array(t.String()),
    tags: t.Array(t.String()),
    datasource: t.String(),
    metricType: t.UnionEnum(
      [
        'proportion',
        'retention',
        'mean',
        'quantile',
        'ratio',
        'dailyParticipation',
        'funnel',
        'compound',
      ],
      { default: undefined },
    ),
    numerator: t.Optional(
      t.Object(
        {
          factTableId: t.String(),
          column: t.String(),
          aggregation: t.Optional(
            t.UnionEnum(['sum', 'max', 'count distinct', 'hll merge', 'kll merge'], {
              default: undefined,
            }),
          ),
          filters: t.Optional(
            t.Array(t.String(), {
              description: 'Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.',
              deprecated: true,
            }),
          ),
          inlineFilters: t.Optional(
            t.Record(t.String(), t.Array(t.String()), {
              description:
                'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
              deprecated: true,
            }),
          ),
          rowFilters: t.Optional(
            t.Array(
              t.Object(
                {
                  operator: t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                  values: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                    }),
                  ),
                  column: t.Optional(
                    t.String({
                      description: 'Required for all operators except sql_expr and saved_filter.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              { description: 'Filters to apply to the rows of the fact table before aggregation.' },
            ),
          ),
          aggregateFilterColumn: t.Optional(
            t.String({
              description:
                "Column to use to filter users after aggregation. Either '$$count' of rows or the name of a numeric column that will be summed by user. Must specify `aggregateFilter` if using this. Only can be used with 'retention' and 'proportion' metrics.",
            }),
          ),
          aggregateFilter: t.Optional(
            t.String({
              description:
                "Simple comparison operator and value to apply after aggregation (e.g. '= 10' or '>= 1'). Requires `aggregateFilterColumn`.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    denominator: t.Optional(
      t.Object(
        {
          factTableId: t.String(),
          column: t.String(),
          filters: t.Optional(
            t.Array(t.String(), {
              description: 'Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.',
              deprecated: true,
            }),
          ),
          inlineFilters: t.Optional(
            t.Record(t.String(), t.Array(t.String()), {
              description:
                'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
              deprecated: true,
            }),
          ),
          rowFilters: t.Optional(
            t.Array(
              t.Object(
                {
                  operator: t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                  values: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                    }),
                  ),
                  column: t.Optional(
                    t.String({
                      description: 'Required for all operators except sql_expr and saved_filter.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              { description: 'Filters to apply to the rows of the fact table before aggregation.' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    inverse: t.Boolean({
      description: 'Set to true for things like Bounce Rate, where you want the metric to decrease',
    }),
    quantileSettings: t.Optional(
      t.Object(
        {
          type: t.UnionEnum(['event', 'unit'], {
            description: 'Whether the quantile is over unit aggregations or raw event values',
            default: undefined,
          }),
          ignoreZeros: t.Boolean({
            description: 'If true, zero values will be ignored when calculating the quantile',
          }),
          quantile: t.Number({
            minimum: 0.001,
            maximum: 0.999,
            multipleOf: 0.001,
            description: 'The quantile value (from 0.001 to 0.999)',
          }),
          quantileEventCountColumn: t.Optional(
            t.String({
              description:
                "Optional override for the source-column name used to recover per-row event counts when numerator.aggregation is 'kll merge'. Defaults to '<numerator.column>_n_events'. Only valid for event-quantile metrics with a 'kll merge' numerator.",
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Controls the settings for quantile metrics (mandatory if metricType is "quantile")',
        },
      ),
    ),
    funnelSettings: t.Optional(
      t.Object(
        {
          steps: t.Array(
            t.Object(
              {
                name: t.String({ description: 'Display name for the funnel step' }),
                factTableId: t.String({
                  description: 'The fact table this step draws events from',
                }),
                rowFilters: t.Array(
                  t.Object(
                    {
                      operator: t.UnionEnum(
                        [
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
                        ],
                        { default: undefined },
                      ),
                      values: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                        }),
                      ),
                      column: t.Optional(
                        t.String({
                          description:
                            'Required for all operators except sql_expr and saved_filter.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { description: 'Filters that decide whether an event row counts as this step' },
                ),
                optional: t.Boolean({
                  description:
                    'When true, this step still counts for its own conversion but does not anchor later steps. Later steps window off the nearest prior required step (or exposure, for experiment funnel metrics, when every prior step is optional).',
                }),
                conversionWindow: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        unit: t.UnionEnum(['weeks', 'days', 'hours', 'minutes'], {
                          default: undefined,
                        }),
                        value: t.Number({ exclusiveMinimum: 0 }),
                      },
                      {
                        additionalProperties: false,
                        description:
                          "Bounds how long after the nearest prior required step (or exposure, for the first step / after only-optional priors of an experiment funnel metric) this step's event can occur.",
                      },
                    ),
                    t.Null(),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 2,
              maxItems: 20,
              description: 'Ordered list of funnel steps. Minimum 2 steps required.',
            },
          ),
          ordering: t.Optional(
            t.UnionEnum(['sequential', 'strict', 'unordered'], {
              description: "Step ordering mode. Only 'sequential' is supported in v1.",
              default: undefined,
            }),
          ),
          concurrencyWindowSeconds: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description:
                'Out-of-order tolerance between adjacent steps in seconds. Defaults to 0.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'Funnel metric settings (required when metricType is "funnel")',
        },
      ),
    ),
    compoundSettings: t.Optional(
      t.Object(
        {
          components: t.Array(
            t.Object(
              {
                factTableId: t.String({
                  description: 'The fact table this component draws events from',
                }),
                rowFilters: t.Array(
                  t.Object(
                    {
                      operator: t.UnionEnum(
                        [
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
                        ],
                        { default: undefined },
                      ),
                      values: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                        }),
                      ),
                      column: t.Optional(
                        t.String({
                          description:
                            'Required for all operators except sql_expr and saved_filter.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  {
                    description:
                      'Filters that decide whether an event row counts for this component',
                  },
                ),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 2,
              maxItems: 20,
              description:
                'A unit passes when it has at least one matching event for every component, in any order. Minimum 2 components required.',
            },
          ),
        },
        {
          additionalProperties: false,
          description: 'Compound metric settings (required when metricType is "compound")',
        },
      ),
    ),
    cappingSettings: t.Object(
      {
        type: t.UnionEnum(['none', 'absolute', 'percentile'], { default: undefined }),
        value: t.Optional(
          t.Number({
            description:
              'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
          }),
        ),
        ignoreZeros: t.Optional(
          t.Boolean({
            description:
              'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
          }),
        ),
      },
      { additionalProperties: false, description: 'Controls how outliers are handled' },
    ),
    lowerCappingSettings: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.UnionEnum(['none', 'absolute', 'percentile'], { default: undefined }),
            value: t.Optional(
              t.Number({
                description:
                  'When type is absolute, this is the lower bound. When type is percentile, this is the lower percentile (from 0.0 to 1.0).',
              }),
            ),
            ignoreZeros: t.Optional(
              t.Boolean({
                description:
                  'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
              }),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Independent lower-tail capping settings. Configured separately from the upper tail, so the type can differ.',
          },
        ),
        t.Null(),
      ]),
    ),
    windowSettings: t.Object(
      {
        type: t.UnionEnum(['none', 'conversion', 'lookback'], { default: undefined }),
        delayValue: t.Optional(
          t.Number({
            description: 'Wait this long after experiment exposure before counting conversions.',
          }),
        ),
        delayUnit: t.Optional(
          t.UnionEnum(['minutes', 'hours', 'days', 'weeks'], { default: undefined }),
        ),
        windowValue: t.Optional(t.Number()),
        windowUnit: t.Optional(
          t.UnionEnum(['minutes', 'hours', 'days', 'weeks'], { default: undefined }),
        ),
      },
      { additionalProperties: false, description: 'Controls the conversion window for the metric' },
    ),
    priorSettings: t.Object(
      {
        override: t.Boolean({
          description:
            'If false, the organization default settings will be used instead of the other settings in this object',
        }),
        proper: t.Boolean({
          description:
            'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
        }),
        mean: t.Number({
          description:
            'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
        }),
        stddev: t.Number({
          description:
            'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
        }),
      },
      { additionalProperties: false, description: 'Controls the bayesian prior for the metric' },
    ),
    regressionAdjustmentSettings: t.Object(
      {
        override: t.Boolean({
          description: 'If false, the organization default settings will be used',
        }),
        enabled: t.Optional(
          t.Boolean({
            description: 'Controls whether or not regression adjustment is applied to the metric',
          }),
        ),
        days: t.Optional(
          t.Number({
            description: 'Number of pre-exposure days to use for the regression adjustment',
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'Controls the regression adjustment (CUPED) settings for the metric',
      },
    ),
    riskThresholdSuccess: t.Number({
      description: 'No longer used. Always the default value.',
      deprecated: true,
    }),
    riskThresholdDanger: t.Number({
      description: 'No longer used. Always the default value.',
      deprecated: true,
    }),
    displayAsPercentage: t.Optional(
      t.Boolean({
        description:
          'If true and the metric is a ratio metric, variation means will be displayed as a percentage',
      }),
    ),
    minPercentChange: t.Number(),
    maxPercentChange: t.Number(),
    minSampleSize: t.Number(),
    targetMDE: t.Number(),
    managedBy: t.UnionEnum(['', 'api', 'admin', 'dbt'], {
      description:
        'Where this fact metric must be managed from. If not set (empty string), it can be managed from anywhere.',
      default: undefined,
    }),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    archived: t.Optional(t.Boolean()),
    metricAutoSlices: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of slice column names that will be automatically included in metric analysis. This is an enterprise feature.',
      }),
    ),
    replaces: t.Optional(
      t.Array(t.String(), {
        description:
          'Ids of older metrics (legacy or fact) that this metric supersedes, for example the legacy metric it was migrated from. Informational only - GrowthBook uses it to link the old and new definitions in the UI and to keep showing results from a snapshot that was created before an experiment switched to this metric.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MetricAnalysisSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the created metric analysis' }),
    status: t.String({
      description: 'The status of the analysis (e.g., "running", "completed", "error")',
    }),
    settings: t.Optional(t.Record(t.String(), t.Unknown())),
  },
  { additionalProperties: false },
)

export const BulkImportErrorSchema = t.Object(
  {
    resourceType: t.UnionEnum(['factTable', 'factTableFilter', 'factMetric'], {
      default: undefined,
    }),
    id: t.String(),
    message: t.String(),
  },
  { additionalProperties: false },
)

export const CodeRefSchema = t.Object(
  {
    organization: t.String({ description: 'The organization name' }),
    dateUpdated: t.Date({ description: 'When the code references were last updated' }),
    feature: t.String({ description: 'Feature identifier' }),
    repo: t.String({ description: 'Repository name' }),
    branch: t.String({ description: 'Branch name' }),
    platform: t.Optional(
      t.UnionEnum(['github', 'gitlab', 'bitbucket'], {
        description: 'Source control platform',
        default: undefined,
      }),
    ),
    refs: t.Array(
      t.Object(
        {
          filePath: t.String({ description: 'Path to the file containing the reference' }),
          startingLineNumber: t.Integer({
            maximum: 9007199254740991,
            description: 'Line number where the reference starts',
          }),
          lines: t.String({ description: 'The code lines containing the reference' }),
          flagKey: t.String({ description: 'The feature flag key referenced' }),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const MemberSchema = t.Object(
  {
    id: t.String(),
    name: t.Optional(t.String()),
    email: t.String(),
    globalRole: t.String(),
    environments: t.Optional(t.Array(t.String())),
    limitAccessByEnvironment: t.Optional(t.Boolean()),
    additionalRoles: t.Optional(
      t.Array(
        t.Object(
          {
            role: t.String(),
            environments: t.Array(t.String()),
            limitAccessByEnvironment: t.Optional(t.Boolean()),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
        },
      ),
    ),
    managedByIdp: t.Optional(
      t.Boolean({
        description:
          'Whether the member is provisioned and managed by an identity provider (SCIM).',
      }),
    ),
    managedbyIdp: t.Optional(
      t.Boolean({ description: 'Deprecated: use `managedByIdp`.', deprecated: true }),
    ),
    teams: t.Optional(t.Array(t.String())),
    projectRoles: t.Optional(
      t.Array(
        t.Object(
          {
            project: t.String(),
            role: t.String(),
            limitAccessByEnvironment: t.Boolean(),
            environments: t.Array(t.String()),
            additionalRoles: t.Optional(
              t.Array(
                t.Object(
                  {
                    role: t.String(),
                    environments: t.Array(t.String()),
                    limitAccessByEnvironment: t.Optional(t.Boolean()),
                  },
                  { additionalProperties: false },
                ),
                {
                  description:
                    'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    lastLoginDate: t.Optional(t.Date()),
    dateCreated: t.Optional(t.Date()),
    dateUpdated: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const QuerySchema = t.Object(
  {
    id: t.String(),
    organization: t.String(),
    datasource: t.String(),
    language: t.String(),
    query: t.String(),
    queryType: t.String(),
    createdAt: t.String(),
    startedAt: t.String(),
    finishedAt: t.Union([t.String(), t.Null()]),
    status: t.UnionEnum(['running', 'queued', 'failed', 'partially-succeeded', 'succeeded'], {
      default: undefined,
    }),
    error: t.Union([t.String({ description: 'Why the query failed' }), t.Null()]),
    externalId: t.String(),
    dependencies: t.Array(t.String()),
    runAtEnd: t.Boolean(),
  },
  { additionalProperties: false },
)

export const RequireReviewRuleSchema = t.Object(
  {
    requireReviewOn: t.Optional(t.Boolean()),
    projects: t.Optional(t.Array(t.String())),
    resetReviewOnChange: t.Optional(t.Boolean()),
    environments: t.Optional(t.Array(t.String())),
    featureRequireEnvironmentReview: t.Optional(t.Boolean()),
    featureRequireMetadataReview: t.Optional(t.Boolean()),
    blockSelfApproval: t.Optional(t.Boolean()),
    autopublishOnApproval: t.Optional(t.Boolean()),
    requiredApproverTeams: t.Optional(t.Array(t.String())),
  },
  { additionalProperties: false },
)

export const SavedGroupApprovalRuleSchema = t.Object(
  {
    required: t.Boolean(),
    projects: t.Optional(t.Array(t.String())),
    resetReviewOnChange: t.Optional(t.Boolean()),
    requireMetadataReview: t.Optional(t.Boolean()),
    blockSelfApproval: t.Optional(t.Boolean()),
    autopublishOnApproval: t.Optional(t.Boolean()),
    requiredApproverTeams: t.Optional(t.Array(t.String())),
  },
  { additionalProperties: false },
)

export const SdkConnectionApprovalRuleSchema = t.Object(
  {
    required: t.Boolean(),
    projects: t.Optional(t.Array(t.String())),
    resetReviewOnChange: t.Optional(t.Boolean()),
    requireMetadataReview: t.Optional(t.Boolean()),
    blockSelfApproval: t.Optional(t.Boolean()),
    autopublishOnApproval: t.Optional(t.Boolean()),
    requiredApproverTeams: t.Optional(t.Array(t.String())),
    environments: t.Optional(
      t.Array(t.String(), {
        description:
          'Environment IDs this rule applies to. Omitted or empty means every environment. Unlike the other fields, a Project rule does not inherit this from the all-Projects rule.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TargetingReviewRuleSchema = t.Object(
  {
    projects: t.Array(t.String(), {
      description:
        'Targeting Project IDs this rule applies to. An empty list is the organization-wide default.',
    }),
    mode: t.UnionEnum(['strict', 'loose'], {
      description:
        "`strict`: a Feature Flag delivered into these Targeting Projects must also satisfy their approval requirements, and a Targeting Project with a rule of its own must be approved by one of its reviewers. `loose`: only the flag's primary project governs approvals.",
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const SettingsSchema = t.Object(
  {
    confidenceLevel: t.Number(),
    northStar: t.Union([
      t.Object(
        { title: t.Optional(t.String()), metricIds: t.Optional(t.Array(t.String())) },
        { additionalProperties: false },
      ),
      t.Null(),
    ]),
    metricDefaults: t.Object(
      {
        priorSettings: t.Optional(
          t.Object(
            { override: t.Boolean(), proper: t.Boolean(), mean: t.Number(), stddev: t.Number() },
            { additionalProperties: false },
          ),
        ),
        minimumSampleSize: t.Optional(t.Number()),
        maxPercentageChange: t.Optional(t.Number()),
        minPercentageChange: t.Optional(t.Number()),
        targetMDE: t.Optional(t.Number()),
      },
      { additionalProperties: false },
    ),
    pastExperimentsMinLength: t.Number(),
    metricAnalysisDays: t.Number(),
    updateSchedule: t.Union([
      t.Object(
        {
          type: t.Optional(t.UnionEnum(['cron', 'never', 'stale'], { default: undefined })),
          cron: t.Optional(t.Union([t.String(), t.Null()])),
          hours: t.Optional(t.Union([t.Number(), t.Null()])),
          analysisEndDateMode: t.Optional(
            t.UnionEnum(['runTime', 'lag', 'fixedTime'], { default: undefined }),
          ),
          analysisEndDateLagHours: t.Optional(t.Union([t.Number(), t.Null()])),
          analysisEndDateTime: t.Optional(
            t.Union([t.String({ pattern: '^([01]\\d|2[0-3]):[0-5]\\d$' }), t.Null()]),
          ),
        },
        { additionalProperties: false },
      ),
      t.Null(),
    ]),
    multipleExposureMinPercent: t.Number(),
    defaultRole: t.Object(
      {
        role: t.Optional(t.String()),
        limitAccessByEnvironment: t.Optional(t.Boolean()),
        environments: t.Optional(t.Array(t.String())),
      },
      { additionalProperties: false },
    ),
    statsEngine: t.String(),
    pValueThreshold: t.Number(),
    regressionAdjustmentEnabled: t.Boolean(),
    regressionAdjustmentDays: t.Number(),
    sequentialTestingEnabled: t.Boolean(),
    sequentialTestingTuningParameter: t.Number(),
    attributionModel: t.UnionEnum(['firstExposure', 'experimentDuration', 'lookbackOverride'], {
      default: undefined,
    }),
    targetMDE: t.Number(),
    delayHours: t.Number(),
    windowType: t.String(),
    windowHours: t.Number(),
    winRisk: t.Number({
      description: 'No longer used. Always the default value.',
      deprecated: true,
    }),
    loseRisk: t.Number({
      description: 'No longer used. Always the default value.',
      deprecated: true,
    }),
    secureAttributeSalt: t.String(),
    killswitchConfirmation: t.Boolean(),
    requireReviews: t.Array(RequireReviewRuleSchema),
    approvalFlows: t.Object(
      {
        savedGroups: t.Array(SavedGroupApprovalRuleSchema),
        sdkConnections: t.Array(SdkConnectionApprovalRuleSchema),
      },
      { additionalProperties: false },
    ),
    targetingReviewMode: t.Optional(t.Array(TargetingReviewRuleSchema)),
    restApiBypassesReviews: t.Optional(t.Boolean()),
    requireRebaseBeforePublish: t.Optional(t.Boolean()),
    revertsBypassApproval: t.Optional(t.Boolean()),
    maxConcurrentDrafts: t.Optional(t.Number()),
    featureKeyExample: t.String(),
    featureRegexValidator: t.String(),
    sparseJSONRulesByDefault: t.Optional(t.Boolean()),
    banditScheduleValue: t.Number(),
    banditScheduleUnit: t.UnionEnum(['hours', 'days'], { default: undefined }),
    banditBurnInValue: t.Number(),
    banditBurnInUnit: t.UnionEnum(['hours', 'days'], { default: undefined }),
    banditPeriodWeighting: t.Optional(t.Boolean()),
    experimentMinLengthDays: t.Number(),
    experimentMaxLengthDays: t.Optional(t.Union([t.Number(), t.Null()])),
    preferredEnvironment: t.Optional(t.Union([t.String(), t.Null()])),
    maxMetricSliceLevels: t.Optional(t.Number()),
    topValuesLookbackValue: t.Optional(t.Number()),
    topValuesLookbackUnit: t.Optional(t.Literal('days')),
  },
  { additionalProperties: false },
)

export const RequireReviewRuleInputSchema = t.Object(
  {
    requireReviewOn: t.Boolean(),
    projects: t.Optional(t.Array(t.String())),
    resetReviewOnChange: t.Optional(t.Boolean()),
    environments: t.Optional(t.Array(t.String())),
    featureRequireEnvironmentReview: t.Optional(t.Boolean()),
    featureRequireMetadataReview: t.Optional(t.Boolean()),
    blockSelfApproval: t.Optional(t.Boolean()),
    autopublishOnApproval: t.Optional(t.Boolean()),
    requiredApproverTeams: t.Optional(t.Array(t.String())),
  },
  { additionalProperties: false },
)

export const ConfirmationSchema = t.Object(
  {
    id: t.String(),
    status: t.UnionEnum(['pending', 'running', 'completed', 'rejected', 'expired'], {
      default: undefined,
    }),
    actions: t.Array(
      t.Object(
        {
          action: t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          environments: t.Array(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    summary: t.String(),
    url: t.String(),
    expiresAt: t.String(),
    response: t.Union([
      t.Object(
        { status: t.Number(), body: t.Optional(t.Unknown()) },
        { additionalProperties: false },
      ),
      t.Null(),
    ]),
    note: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false },
)

export const InformationSchemaTableSchema = t.Object(
  {
    id: t.String(),
    datasourceId: t.String(),
    informationSchemaId: t.String(),
    tableName: t.String(),
    tableSchema: t.String(),
    databaseName: t.String(),
    columns: t.Array(
      t.Object({ columnName: t.String(), dataType: t.String() }, { additionalProperties: false }),
    ),
    refreshMS: t.Number(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
  },
  { additionalProperties: false },
)

export const RampScheduleSchema = t.Object(
  {
    id: t.String({ description: 'Unique identifier (rs_ prefix)' }),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    entityType: t.Literal('feature'),
    entityId: t.String(),
    targets: t.Array(
      t.Object(
        {
          id: t.String(),
          entityType: t.Literal('feature'),
          entityId: t.String(),
          ruleId: t.Optional(t.Union([t.String(), t.Null()])),
          environment: t.Optional(
            t.Union([
              t.String({
                description:
                  'Legacy disambiguator used alongside `ruleId` for pre-v2 ramps. May be null on newer targets.',
                deprecated: true,
              }),
              t.Null(),
            ]),
          ),
          status: t.UnionEnum(['pending-join', 'active'], { default: undefined }),
          activatingRevisionVersion: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Feature revision version that activates this ramp; cleared once published',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Controlled entity references' },
    ),
    startActions: t.Optional(
      t.Array(
        t.Object(
          {
            targetType: t.Literal('feature-rule'),
            targetId: t.String(),
            patch: t.Object(
              {
                ruleId: t.String(),
                coverage: t.Optional(
                  t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                    description:
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  }),
                ),
                condition: t.Optional(t.Union([t.String(), t.Null()])),
                savedGroups: t.Optional(
                  t.Union([
                    t.Array(
                      t.Object(
                        {
                          match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                          ids: t.Array(t.String()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    t.Null(),
                  ]),
                ),
                prerequisites: t.Optional(
                  t.Union([
                    t.Array(
                      t.Object(
                        { id: t.String(), condition: t.String() },
                        { additionalProperties: false },
                      ),
                    ),
                    t.Null(),
                  ]),
                ),
                allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                force: t.Optional(t.Unknown()),
                enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                hashAttribute: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                    }),
                    t.Null(),
                  ]),
                ),
                seed: t.Optional(
                  t.Union([
                    t.String({
                      description: 'Hash seed for a promoted force rule. Defaults to the rule id.',
                    }),
                    t.Null(),
                  ]),
                ),
                hashVersion: t.Optional(
                  t.Union([t.Union([t.Literal(1), t.Literal(2)]), t.Null()], {
                    description: 'Hash algorithm version for a promoted force rule. Defaults to 2.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Actions that restore controlled rules to their pre-ramp state. Applied when rolling back or jumping to start, and the base every step accumulates on; the only place a plan can set hashAttribute, seed or hashVersion.',
        },
      ),
    ),
    steps: t.Array(
      t.Object(
        {
          interval: t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()], {
            description:
              "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
          }),
          approvalNotes: t.Optional(t.Union([t.String(), t.Null()])),
          monitored: t.Optional(
            t.Boolean({
              description:
                'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
            }),
          ),
          holdConditions: t.Optional(
            t.Object(
              {
                minSampleSize: t.Optional(
                  t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
                ),
                requiresApproval: t.Optional(t.Boolean()),
              },
              { additionalProperties: false },
            ),
          ),
          actions: t.Array(
            t.Object(
              {
                targetType: t.Literal('feature-rule'),
                targetId: t.String(),
                patch: t.Object(
                  {
                    ruleId: t.String(),
                    coverage: t.Optional(
                      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      }),
                    ),
                    condition: t.Optional(t.Union([t.String(), t.Null()])),
                    savedGroups: t.Optional(
                      t.Union([
                        t.Array(
                          t.Object(
                            {
                              match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                              ids: t.Array(t.String()),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        t.Null(),
                      ]),
                    ),
                    prerequisites: t.Optional(
                      t.Union([
                        t.Array(
                          t.Object(
                            { id: t.String(), condition: t.String() },
                            { additionalProperties: false },
                          ),
                        ),
                        t.Null(),
                      ]),
                    ),
                    allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                    environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                    force: t.Optional(t.Unknown()),
                    enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Ordered ramp steps' },
    ),
    endActions: t.Optional(
      t.Array(
        t.Object(
          {
            targetType: t.Literal('feature-rule'),
            targetId: t.String(),
            patch: t.Object(
              {
                ruleId: t.String(),
                coverage: t.Optional(
                  t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                    description:
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  }),
                ),
                condition: t.Optional(t.Union([t.String(), t.Null()])),
                savedGroups: t.Optional(
                  t.Union([
                    t.Array(
                      t.Object(
                        {
                          match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                          ids: t.Array(t.String()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    t.Null(),
                  ]),
                ),
                prerequisites: t.Optional(
                  t.Union([
                    t.Array(
                      t.Object(
                        { id: t.String(), condition: t.String() },
                        { additionalProperties: false },
                      ),
                    ),
                    t.Null(),
                  ]),
                ),
                allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                force: t.Optional(t.Unknown()),
                enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Actions applied on top of all step patches when the ramp completes. Represents the final desired rule state.',
        },
      ),
    ),
    startDate: t.Optional(
      t.Union([t.Date(), t.Null()], {
        description:
          'When the ramp fires. Absent/null means immediately on publish; set to a future datetime to delay start and keep the rule disabled until that time.',
      }),
    ),
    cutoffDate: t.Optional(
      t.Union([t.Date(), t.Null()], {
        description:
          'Rule-level kill date. When reached, the ramp is completed and the rule is disabled (enabled=false). Use for time-boxed rules that must stop serving on a fixed date regardless of ramp progress. Set to null to clear.',
      }),
    ),
    requiresStartApproval: t.Optional(
      t.Boolean({
        description:
          "When true, the ramp holds at step -1 with its rule disabled (zero traffic) until a human approves the start via /actions/approve-step. Composes with startDate ('hold until approved, then arm for that date').",
      }),
    ),
    startApprovedAt: t.Optional(
      t.Union([t.Date(), t.Null()], {
        description:
          "When the current launch's start was approved. Cleared on every return to step -1 (publish, rollback), re-arming the approval gate.",
      }),
    ),
    status: t.UnionEnum(['pending', 'ready', 'running', 'paused', 'completed', 'rolled-back'], {
      default: undefined,
    }),
    currentStepIndex: t.Integer({
      minimum: -1,
      maximum: 9007199254740991,
      description: 'Index of current step; -1 = not yet started',
    }),
    startedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    phaseStartedAt: t.Optional(
      t.Union([t.Date(), t.Null()], {
        description:
          'Anchor for cumulative interval timing; resets after each approval gate is satisfied',
      }),
    ),
    pausedAt: t.Optional(t.Union([t.Date(), t.Null()])),
    nextStepAt: t.Union([t.Date(), t.Null()], {
      description:
        "When the current step's time gate elapses; null for steps with no interval (pure approval gates) and terminal states",
    }),
    nextProcessAt: t.Optional(t.Union([t.Date(), t.Null()])),
    elapsedMs: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Milliseconds since startedAt (computed at response time, not stored)',
        }),
        t.Null(),
      ]),
    ),
    lockdownConfig: t.Optional(
      t.Object(
        { mode: t.UnionEnum(['none', 'locked'], { default: undefined }) },
        { additionalProperties: false },
      ),
    ),
    monitoringConfig: t.Optional(
      t.Union([
        t.Object(
          {
            datasourceId: t.String(),
            guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
            signalMetricIds: t.Optional(t.Array(t.String())),
            updateScheduleMinutes: t.Optional(t.Union([t.Number({ minimum: 10 }), t.Null()])),
            monitoringMode: t.Optional(t.UnionEnum(['auto', 'manual'], { default: undefined })),
            autoUpdate: t.Optional(t.Boolean()),
            srmAction: t.Optional(
              t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
            ),
            noTrafficAction: t.Optional(
              t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
            ),
            noTrafficGracePeriodHours: t.Optional(
              t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()], {
                description:
                  'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
              }),
            ),
            multipleExposureAction: t.Optional(
              t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
            ),
            exposureQuery: t.Object(
              {
                id: t.String({
                  description: "The ID of one of the data source's assignment queries.",
                }),
                identifierType: t.Union([
                  t.String({
                    description:
                      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                  }),
                  t.Null(),
                ]),
              },
              {
                additionalProperties: false,
                description:
                  'The assignment query, grouping its ID with the identifier type analyzed on.',
              },
            ),
            exposureQueryId: t.String({
              description: 'Deprecated: use `exposureQuery`.',
              deprecated: true,
            }),
          },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
    experimentHealthAction: t.Optional(
      t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
    ),
    currentStepEnteredAt: t.Optional(t.Union([t.Date(), t.Null()])),
    stepApproval: t.Optional(
      t.Union(
        [
          t.Object(
            {
              stepIndex: t.Integer({
                maximum: 9007199254740991,
                description: 'Index of the step that was approved.',
              }),
              approvedAt: t.Date({ description: 'When the approval was granted.' }),
              approvedBy: t.String({
                description:
                  "Who approved: the approver's user ID, or the API key's ID when a key approved as itself.",
              }),
              approvedByUser: t.Optional(EventUserSchema),
              context: t.UnionEnum(['ui', 'api'], {
                description: 'Surface through which the approval was granted.',
                default: undefined,
              }),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ],
        {
          description:
            'Approval record for the current step. Valid only while `stepApproval.stepIndex === currentStepIndex`.',
        },
      ),
    ),
    awaitingApproval: t.Boolean({
      description:
        "Computed at read time: whether a human approval is the gate blocking the schedule right now — either the start-approval gate (`requiresStartApproval` before step 0) or the current step's `holdConditions.requiresApproval` once its time hold (if any) has elapsed. Paused schedules report `false` (the pause is the blocking gate). For monitored steps the approve-step endpoint may still reject an approval until analysis-based gates clear.",
    }),
    monitoringStartDate: t.Optional(
      t.Union([t.Date(), t.Null()], {
        description:
          'When the monitored section most recently started (first monitored step entered). Used for no-traffic grace period gating.',
      }),
    ),
    lastRollbackAt: t.Optional(t.Union([t.Date(), t.Null()])),
    lastRollbackReason: t.Optional(t.Union([t.String(), t.Null()])),
    stepFailure: t.Optional(
      t.Union(
        [
          t.Object(
            {
              attempts: t.Integer({
                maximum: 9007199254740991,
                description: 'Failed attempts since the last clean pass.',
              }),
              lastError: t.String({ description: "The most recent attempt's error." }),
              retryAt: t.Date({ description: 'When the scheduler makes the next attempt.' }),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ],
        {
          description:
            'Set while the scheduler is retrying a failed step. The schedule holds at its current step and pauses once the retries run out. Use `/actions/retry` to make the next attempt now.',
        },
      ),
    ),
    monitoringStatus: t.Optional(
      t.Union(
        [
          t.Object(
            {
              safeRolloutId: t.Optional(t.Union([t.String(), t.Null()])),
              monitoringMode: t.UnionEnum(['auto', 'manual'], {
                description:
                  'User-selected monitoring mode. `auto` schedules snapshots automatically; `manual` requires clicking Update.',
                default: undefined,
              }),
              autoUpdate: t.Boolean({
                description:
                  'Legacy alias for auto-update behavior. Prefer `monitoringMode` (`auto` means true, `manual` means false).',
              }),
              effectiveAutoUpdate: t.Boolean({
                description:
                  'Computed runtime flag. True only when monitoring mode is auto and schedule state allows automatic snapshot scheduling.',
              }),
              blockedReason: t.Optional(
                t.Union([
                  t.String({
                    description:
                      'When `effectiveAutoUpdate` is false, this describes the computed reason auto-updates are currently blocked.',
                  }),
                  t.Null(),
                ]),
              ),
              nextSnapshotAt: t.Optional(
                t.Union([t.Date(), t.Null()], {
                  description: 'When the next automatic snapshot query will run',
                }),
              ),
              currentStepMonitored: t.Boolean({
                description: 'Whether the step at currentStepIndex has monitoring enabled',
              }),
            },
            { additionalProperties: false },
          ),
          t.Null(),
        ],
        { description: 'Read-only monitoring status. Present when monitoringConfig is set.' },
      ),
    ),
  },
  { additionalProperties: false },
)

export const MatchedRampScheduleSchema = t.Object(
  {
    id: t.String(),
    featureId: t.String(),
    result: t.UnionEnum(['applied', 'skipped'], { default: undefined }),
    message: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ReportSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.String(),
    dateUpdated: t.String(),
    title: t.String(),
    description: t.String(),
    type: t.UnionEnum(['experiment-snapshot', 'experiment'], {
      description:
        'Report type. `experiment-snapshot` is the current shape and is what `POST /reports` always creates. `experiment` is a deprecated legacy shape that is read-only through this API; it cannot be created or refreshed and is preserved only for backward compatibility when reading reports created before the new shape existed.',
      default: undefined,
    }),
    status: t.Optional(
      t.UnionEnum(['published', 'private'], {
        description:
          'UI lifecycle marker. Note: this does NOT control public shareability — see `shareLevel` for visibility controls.',
        default: undefined,
      }),
    ),
    shareLevel: t.Optional(
      t.UnionEnum(['public', 'organization', 'private'], {
        description:
          "Visibility of the report. `private` (default) restricts access to the report's owner. `organization` makes it visible to all members of the organization in the GrowthBook UI. `public` additionally exposes it via a shareable URL (returned as `shareUrl`); anyone with the URL can view it without authentication.",
        default: undefined,
      }),
    ),
    shareUrl: t.Optional(
      t.String({
        description:
          'Public URL for viewing the report. Only present when `shareLevel` is `public`.',
      }),
    ),
    experimentId: t.Optional(t.String()),
    owner: t.Optional(
      t.String({
        description:
          'The userId of the report owner. Absent for reports created before owner attribution existed.',
      }),
    ),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    snapshotId: t.Optional(
      t.String({ description: 'Snapshot ID (experiment-snapshot type only)' }),
    ),
    snapshotStatus: t.Optional(
      t.UnionEnum(['queued', 'running', 'success', 'error'], {
        description: 'Status of the latest snapshot (poll this after refresh)',
        default: undefined,
      }),
    ),
    snapshotError: t.Optional(t.String({ description: 'Error message if snapshot failed' })),
    analysisSettings: t.Optional(
      t.Object(
        {
          statsEngine: t.Optional(t.UnionEnum(['bayesian', 'frequentist'], { default: undefined })),
          goalMetrics: t.Optional(t.Array(t.String())),
          secondaryMetrics: t.Optional(t.Array(t.String())),
          guardrailMetrics: t.Optional(t.Array(t.String())),
          activationMetric: t.Optional(t.String()),
          metricOverrides: t.Optional(
            t.Array(
              t.Object(
                {
                  id: t.String(),
                  windowType: t.Optional(
                    t.UnionEnum(['conversion', 'lookback', ''], { default: undefined }),
                  ),
                  windowHours: t.Optional(t.Number()),
                  delayHours: t.Optional(t.Number()),
                  properPriorOverride: t.Optional(t.Boolean()),
                  properPriorEnabled: t.Optional(t.Boolean()),
                  properPriorMean: t.Optional(t.Number()),
                  properPriorStdDev: t.Optional(t.Number({ exclusiveMinimum: 0 })),
                  regressionAdjustmentOverride: t.Optional(t.Boolean()),
                  regressionAdjustmentEnabled: t.Optional(t.Boolean()),
                  regressionAdjustmentDays: t.Optional(t.Number()),
                  winRisk: t.Optional(
                    t.Number({
                      description: 'No longer used. Accepted and ignored.',
                      deprecated: true,
                    }),
                  ),
                  loseRisk: t.Optional(
                    t.Number({
                      description: 'No longer used. Accepted and ignored.',
                      deprecated: true,
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              { description: 'Per-metric window, prior, and regression-adjustment overrides' },
            ),
          ),
          customMetricSlices: t.Optional(
            t.Array(
              t.Object(
                {
                  slices: t.Array(
                    t.Object(
                      { column: t.String(), levels: t.Array(t.String()) },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
              { description: 'Custom metric slice definitions' },
            ),
          ),
          dimension: t.Optional(t.String()),
          differenceType: t.Optional(
            t.UnionEnum(['relative', 'absolute', 'scaled'], {
              description:
                'How lifts are expressed in results: `relative` (% change), `absolute` (raw difference), or `scaled` (scaled impact)',
              default: undefined,
            }),
          ),
          dateStarted: t.Optional(t.Date()),
          dateEnded: t.Optional(t.Date()),
          regressionAdjustmentEnabled: t.Optional(t.Boolean()),
          sequentialTestingEnabled: t.Optional(t.Boolean()),
          sequentialTestingTuningParameter: t.Optional(
            t.Number({ description: 'Tuning parameter for sequential testing (frequentist only)' }),
          ),
          attributionModel: t.Optional(
            t.UnionEnum(['firstExposure', 'experimentDuration', 'lookbackOverride'], {
              description:
                'Metric conversion window attribution model: `firstExposure`, `experimentDuration`, or `lookbackOverride`',
              default: undefined,
            }),
          ),
          lookbackOverride: t.Optional(
            t.Union(
              [
                t.Object(
                  { type: t.Literal('date'), value: t.Unknown() },
                  { additionalProperties: false },
                ),
                t.Object(
                  {
                    type: t.Literal('window'),
                    value: t.Number({ minimum: 0 }),
                    valueUnit: t.UnionEnum(['minutes', 'hours', 'days', 'weeks'], {
                      default: undefined,
                    }),
                  },
                  { additionalProperties: false },
                ),
              ],
              { description: 'Lookback window used when `attributionModel` is `lookbackOverride`' },
            ),
          ),
          trackingKey: t.Optional(
            t.String({ description: 'Tracking key used to identify experiment exposures' }),
          ),
          exposureQuery: t.Optional(
            t.Object(
              {
                id: t.String({
                  description: "The ID of one of the data source's assignment queries.",
                }),
                identifierType: t.Union([
                  t.String({
                    description:
                      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                  }),
                  t.Null(),
                ]),
              },
              {
                additionalProperties: false,
                description:
                  'The assignment query, grouping its ID with the identifier type analyzed on.',
              },
            ),
          ),
          exposureQueryId: t.Optional(
            t.String({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
          ),
          segment: t.Optional(t.String({ description: 'Segment ID to filter users by' })),
          queryFilter: t.Optional(
            t.String({ description: 'Raw SQL WHERE clause added to the exposure query' }),
          ),
          skipPartialData: t.Optional(
            t.Boolean({
              description:
                'When true, exclude users who have not completed the full conversion window',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    experimentMetadata: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.UnionEnum(['standard', 'multi-armed-bandit', 'holdout'], {
              description: 'Experiment type',
              default: undefined,
            }),
          ),
          variations: t.Optional(
            t.Array(
              t.Object(
                {
                  id: t.String(),
                  name: t.String(),
                  key: t.String(),
                  weight: t.Number({ description: 'Traffic weight (0–1)' }),
                },
                { additionalProperties: false },
              ),
              {
                description:
                  'Variation metadata with current traffic weights — use to label result columns',
              },
            ),
          ),
          phases: t.Optional(
            t.Array(
              t.Object(
                {
                  name: t.Optional(t.String()),
                  dateStarted: t.Optional(t.String()),
                  dateEnded: t.Optional(t.String()),
                  coverage: t.Optional(t.Number({ description: 'Traffic coverage (0–1)' })),
                },
                { additionalProperties: false },
              ),
              { description: 'Experiment phases' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    results: t.Optional(ExperimentResultsSchema),
  },
  { additionalProperties: false },
)

export const NamespaceSchema = t.Object(
  {
    id: t.String({
      description: "The unique internal identifier for the namespace (e.g. 'ns-abc123').",
    }),
    displayName: t.String({ description: 'Human-readable display name.' }),
    description: t.String(),
    status: t.UnionEnum(['active', 'inactive'], { default: undefined }),
    format: t.UnionEnum(['legacy', 'multiRange'], {
      description:
        "Namespace format. 'multiRange' supports multiple ranges per experiment and a configurable hash attribute.",
      default: undefined,
    }),
    hashAttribute: t.Optional(
      t.String({
        description:
          'The user attribute used to assign bucket membership. Only present on multiRange namespaces.',
      }),
    ),
    seed: t.Optional(
      t.String({
        description:
          'The seed used for bucket hashing. Changing this re-randomizes which traffic is eligible for which experiment. Use the rotateSeed endpoint to change it.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NamespaceExperimentMemberSchema = t.Object(
  {
    id: t.String({ description: 'The internal experiment ID.' }),
    name: t.String({ description: 'Display name of the experiment.' }),
    trackingKey: t.String({ description: 'The experiment tracking key used by the SDK.' }),
    status: t.UnionEnum(['draft', 'running', 'stopped'], {
      description: 'The current status of the experiment.',
      default: undefined,
    }),
    ranges: t.Array(t.Tuple([t.Number(), t.Number()]), {
      description:
        'The ranges claimed within this namespace, as [start, end] pairs between 0 and 1.',
    }),
  },
  { additionalProperties: false },
)

export const EventWebhookSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    url: t.String(),
    enabled: t.Boolean(),
    events: t.Array(t.String(), {
      description:
        'Event names or wildcards such as "feature.*", or "*" for every event. A `datadog` webhook sends only the events it supports.',
    }),
    projects: t.Array(t.String()),
    tags: t.Array(t.String()),
    environments: t.Array(t.String()),
    payloadType: t.UnionEnum(['raw', 'json', 'slack', 'discord', 'datadog'], {
      default: undefined,
    }),
    method: t.UnionEnum(['POST', 'PUT', 'PATCH'], { default: undefined }),
    headers: t.Optional(t.Record(t.String(), t.String(), { description: 'Only returned by GET' })),
    timeoutSeconds: t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
      description:
        'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
    }),
    datadog: t.Optional(
      t.Object(
        {
          service: t.Optional(
            t.String({
              description:
                "The Datadog service the changes are sent to. The webhook's Projects, tags and environments choose which changes those are.",
            }),
          ),
        },
        { additionalProperties: false, description: 'Settings for the `datadog` payload type.' },
      ),
    ),
    signingKey: t.Optional(
      t.String({
        description: 'Used to verify the signature header on each request. Only returned by GET.',
      }),
    ),
    lastRunAt: t.Union([t.Date(), t.Null()]),
    lastState: t.UnionEnum(['none', 'success', 'error'], { default: undefined }),
    lastResponseBody: t.Union([t.String(), t.Null()]),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
  },
  { additionalProperties: false },
)

export const EventWebhookLogSchema = t.Object(
  {
    id: t.String(),
    event: t.Optional(t.String()),
    url: t.Optional(t.String()),
    method: t.Optional(t.UnionEnum(['POST', 'PUT', 'PATCH'], { default: undefined })),
    result: t.UnionEnum(['success', 'error'], { default: undefined }),
    responseCode: t.Union([t.Number(), t.Null()]),
    responseBody: t.Union([t.String(), t.Null()]),
    payload: t.Record(t.String(), t.Unknown()),
    dateCreated: t.Date(),
  },
  { additionalProperties: false },
)

export const AuditSchema = t.Object(
  {
    id: t.String(),
    event: t.String({ description: 'e.g. "feature.update"' }),
    entity: t.Object(
      { object: t.String(), id: t.String(), name: t.Optional(t.String()) },
      { additionalProperties: false },
    ),
    parent: t.Optional(
      t.Object({ object: t.String(), id: t.String() }, { additionalProperties: false }),
    ),
    user: t.Object(
      {
        id: t.Optional(t.String()),
        email: t.Optional(t.String()),
        name: t.Optional(t.String()),
        apiKey: t.Optional(t.String({ description: 'Id of the API key that made the change' })),
        requestedBy: t.Optional(
          t.Object(
            { id: t.String(), name: t.String(), email: t.String() },
            {
              additionalProperties: false,
              description: 'The member named with `X-GrowthBook-Requested-By`',
            },
          ),
        ),
        assumedRole: t.Optional(
          t.Boolean({ description: "Whether the key assumed the named member's role" }),
        ),
        system: t.Optional(t.Boolean()),
      },
      {
        additionalProperties: false,
        description: 'Who made the change: a member, an API key, or the system',
      },
    ),
    reason: t.Optional(t.String()),
    details: t.Optional(
      t.String({ description: 'JSON-encoded, usually `pre`, `post` and `context`' }),
    ),
    dateCreated: t.Date(),
  },
  { additionalProperties: false },
)

export const EventSchema = t.Object(
  {
    id: t.String(),
    event: t.String({ description: 'e.g. "feature.updated"' }),
    version: t.Optional(t.Number({ description: 'Absent on legacy events' })),
    data: t.Record(t.String(), t.Unknown(), {
      description: 'The same payload event webhooks receive',
    }),
    dateCreated: t.Date(),
  },
  { additionalProperties: false },
)

export const ExplorationPopulationSchema = t.Object(
  {
    populationId: t.String({ description: 'ID of the saved Population' }),
    unit: t.String({
      description:
        "Identifier type that defines population membership. Every metric's unit must match it, and the Population must support it.",
    }),
  },
  { additionalProperties: false },
)

export const DashboardSchema = t.Object(
  {
    id: t.String(),
    uid: t.String(),
    organization: t.String(),
    experimentId: t.Optional(t.String()),
    isDefault: t.Boolean(),
    isDeleted: t.Boolean(),
    userId: t.String(),
    editLevel: t.UnionEnum(['published', 'private'], { default: undefined }),
    shareLevel: t.UnionEnum(['published', 'private'], { default: undefined }),
    enableAutoUpdates: t.Boolean(),
    updateSchedule: t.Optional(
      t.Union([
        t.Object({ type: t.Literal('stale'), hours: t.Number() }, { additionalProperties: false }),
        t.Object({ type: t.Literal('cron'), cron: t.String() }, { additionalProperties: false }),
      ]),
    ),
    title: t.String(),
    globalControls: t.Optional(
      t.Object(
        {
          dateRange: t.Optional(
            t.Object(
              {
                predefined: t.UnionEnum(
                  [
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ],
                  { default: undefined },
                ),
                lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                lookbackUnit: t.Optional(
                  t.Union([
                    t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                    t.Null(),
                  ]),
                ),
                startDate: t.Optional(t.Union([t.String(), t.Null()])),
                endDate: t.Optional(t.Union([t.String(), t.Null()])),
              },
              { additionalProperties: false },
            ),
          ),
          dateGranularity: t.Optional(
            t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], { default: undefined }),
          ),
          projects: t.Optional(t.Array(t.String())),
          experimentSearchString: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
    comparison: t.Optional(
      t.Object(
        {
          enabled: t.Boolean(),
          mode: t.Optional(
            t.UnionEnum(
              [
                'previousPeriod',
                'previousPeriodMatchDayOfWeek',
                'previousYear',
                'previousYearMatchDayOfWeek',
                'custom',
              ],
              { default: undefined },
            ),
          ),
          previousTimeFrame: t.Optional(
            t.Object(
              {
                predefined: t.UnionEnum(
                  [
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ],
                  { default: undefined },
                ),
                lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                lookbackUnit: t.Optional(
                  t.Union([
                    t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                    t.Null(),
                  ]),
                ),
                startDate: t.Optional(t.Union([t.String(), t.Null()])),
                endDate: t.Optional(t.Union([t.String(), t.Null()])),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    grid: t.Optional(
      t.Object(
        {
          cols: t.Integer({ minimum: 1, maximum: 24, default: 24 }),
          rowHeight: t.Integer({ minimum: 8, maximum: 9007199254740991, default: 40 }),
        },
        { additionalProperties: false },
      ),
    ),
    projects: t.Optional(t.Array(t.String())),
    nextUpdate: t.Optional(t.Date()),
    lastUpdated: t.Optional(t.Date()),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    blocks: t.Array(
      t.Union([
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('metric-explorer'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            factMetricId: t.String(),
            visualizationType: t.UnionEnum(['histogram', 'bigNumber', 'timeseries'], {
              default: undefined,
            }),
            valueType: t.UnionEnum(['avg', 'sum'], { default: undefined }),
            metricAnalysisId: t.String(),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonMetricAnalysisId: t.Optional(t.String()),
            analysisSettings: t.Object(
              {
                userIdType: t.String(),
                lookbackDays: t.Number(),
                populationType: t.UnionEnum(
                  ['metric', 'factTable', 'exposureQuery', 'population', 'segment'],
                  { default: undefined },
                ),
                populationId: t.Union([t.String(), t.Null()]),
                additionalNumeratorFilters: t.Optional(t.Array(t.String())),
                additionalDenominatorFilters: t.Optional(t.Array(t.String())),
                startDate: t.String(),
                endDate: t.String(),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('markdown'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            content: t.String(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('experiment-metadata'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: t.String(),
            showDescription: t.Boolean(),
            showHypothesis: t.Boolean(),
            showVariationImages: t.Boolean(),
            variationIds: t.Optional(t.Array(t.String())),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('experiment-metric'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.String(),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: t.String(),
            metricIds: t.Array(t.String()),
            variationIds: t.Array(t.String()),
            baselineRow: t.Number(),
            differenceType: t.UnionEnum(['absolute', 'relative', 'scaled'], { default: undefined }),
            columnsFilter: t.Array(
              t.UnionEnum(
                [
                  'Metric & Variation Names',
                  'Baseline Average',
                  'Variation Averages',
                  'Chance to Win',
                  'CI Graph',
                  'Lift',
                ],
                { default: undefined },
              ),
            ),
            sliceTagsFilter: t.Array(t.String()),
            metricTagFilter: t.Array(t.String()),
            sortBy: t.Union([
              t.UnionEnum(['metrics', 'metricTags', 'significance', 'change'], {
                default: undefined,
              }),
              t.Null(),
            ]),
            sortDirection: t.Union([
              t.UnionEnum(['asc', 'desc'], { default: undefined }),
              t.Null(),
            ]),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('metric-experiments'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            metricId: t.String(),
            projects: t.Array(t.String()),
            experimentSearchString: t.String(),
            differenceType: t.UnionEnum(['absolute', 'relative', 'scaled'], { default: undefined }),
            bandits: t.Boolean(),
            startDateRange: t.Optional(
              t.Object(
                {
                  predefined: t.UnionEnum(
                    [
                      'today',
                      'yesterday',
                      'last7Days',
                      'last30Days',
                      'last90Days',
                      'last12Months',
                      'lastCalendarYear',
                      'customLookback',
                      'customDateRange',
                    ],
                    { default: undefined },
                  ),
                  lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                  lookbackUnit: t.Optional(
                    t.Union([
                      t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                      t.Null(),
                    ]),
                  ),
                  startDate: t.Optional(t.Union([t.String(), t.Null()])),
                  endDate: t.Optional(t.Union([t.String(), t.Null()])),
                },
                { additionalProperties: false },
              ),
            ),
            endDateRange: t.Optional(
              t.Object(
                {
                  predefined: t.UnionEnum(
                    [
                      'today',
                      'yesterday',
                      'last7Days',
                      'last30Days',
                      'last90Days',
                      'last12Months',
                      'lastCalendarYear',
                      'customLookback',
                      'customDateRange',
                    ],
                    { default: undefined },
                  ),
                  lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                  lookbackUnit: t.Optional(
                    t.Union([
                      t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                      t.Null(),
                    ]),
                  ),
                  startDate: t.Optional(t.Union([t.String(), t.Null()])),
                  endDate: t.Optional(t.Union([t.String(), t.Null()])),
                },
                { additionalProperties: false },
              ),
            ),
            columns: t.Optional(
              t.Array(
                t.Object({ id: t.String(), visible: t.Boolean() }, { additionalProperties: false }),
              ),
            ),
            globalControlSettings: t.Optional(
              t.Object(
                {
                  dateRange: t.Optional(t.Boolean()),
                  projects: t.Optional(t.Boolean()),
                  experimentSearchString: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('experiments-scaled-impact'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            dateRange: t.Object(
              {
                predefined: t.UnionEnum(
                  [
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ],
                  { default: undefined },
                ),
                lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                lookbackUnit: t.Optional(
                  t.Union([
                    t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                    t.Null(),
                  ]),
                ),
                startDate: t.Optional(t.Union([t.String(), t.Null()])),
                endDate: t.Optional(t.Union([t.String(), t.Null()])),
              },
              { additionalProperties: false },
            ),
            projects: t.Array(t.String()),
            experimentSearchString: t.Optional(t.String()),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            globalControlSettings: t.Optional(
              t.Object(
                {
                  dateRange: t.Optional(t.Boolean()),
                  projects: t.Optional(t.Boolean()),
                  experimentSearchString: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            metricId: t.String(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('experiments-win-rate'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            dateRange: t.Object(
              {
                predefined: t.UnionEnum(
                  [
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ],
                  { default: undefined },
                ),
                lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                lookbackUnit: t.Optional(
                  t.Union([
                    t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                    t.Null(),
                  ]),
                ),
                startDate: t.Optional(t.Union([t.String(), t.Null()])),
                endDate: t.Optional(t.Union([t.String(), t.Null()])),
              },
              { additionalProperties: false },
            ),
            projects: t.Array(t.String()),
            experimentSearchString: t.Optional(t.String()),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            globalControlSettings: t.Optional(
              t.Object(
                {
                  dateRange: t.Optional(t.Boolean()),
                  projects: t.Optional(t.Boolean()),
                  experimentSearchString: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            showProjectBreakdown: t.Boolean(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('experiments-status'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            dateRange: t.Object(
              {
                predefined: t.UnionEnum(
                  [
                    'today',
                    'yesterday',
                    'last7Days',
                    'last30Days',
                    'last90Days',
                    'last12Months',
                    'lastCalendarYear',
                    'customLookback',
                    'customDateRange',
                  ],
                  { default: undefined },
                ),
                lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                lookbackUnit: t.Optional(
                  t.Union([
                    t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                    t.Null(),
                  ]),
                ),
                startDate: t.Optional(t.Union([t.String(), t.Null()])),
                endDate: t.Optional(t.Union([t.String(), t.Null()])),
              },
              { additionalProperties: false },
            ),
            projects: t.Array(t.String()),
            experimentSearchString: t.Optional(t.String()),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            globalControlSettings: t.Optional(
              t.Object(
                {
                  dateRange: t.Optional(t.Boolean()),
                  projects: t.Optional(t.Boolean()),
                  experimentSearchString: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            dateGranularity: t.Optional(
              t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], { default: undefined }),
            ),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('experiment-dimension'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.String(),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: t.String(),
            dimensionId: t.String(),
            dimensionValues: t.Array(t.String()),
            metricIds: t.Array(t.String()),
            variationIds: t.Array(t.String()),
            baselineRow: t.Number(),
            differenceType: t.UnionEnum(['absolute', 'relative', 'scaled'], { default: undefined }),
            columnsFilter: t.Array(
              t.UnionEnum(
                [
                  'Metric & Variation Names',
                  'Baseline Average',
                  'Variation Averages',
                  'Chance to Win',
                  'CI Graph',
                  'Lift',
                ],
                { default: undefined },
              ),
            ),
            metricTagFilter: t.Array(t.String()),
            sortBy: t.Union([
              t.UnionEnum(['metrics', 'metricTags', 'significance', 'change'], {
                default: undefined,
              }),
              t.Null(),
            ]),
            sortDirection: t.Union([
              t.UnionEnum(['asc', 'desc'], { default: undefined }),
              t.Null(),
            ]),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('experiment-time-series'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.String(),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: t.String(),
            metricId: t.Optional(t.String()),
            metricIds: t.Array(t.String()),
            variationIds: t.Array(t.String()),
            differenceType: t.UnionEnum(['absolute', 'relative', 'scaled'], { default: undefined }),
            sliceTagsFilter: t.Array(t.String()),
            metricTagFilter: t.Array(t.String()),
            sortBy: t.Union([
              t.UnionEnum(['metrics', 'metricTags', 'significance', 'change'], {
                default: undefined,
              }),
              t.Null(),
            ]),
            sortDirection: t.Union([
              t.UnionEnum(['asc', 'desc'], { default: undefined }),
              t.Null(),
            ]),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('experiment-traffic'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            experimentId: t.String(),
            showTable: t.Boolean(),
            showTimeseries: t.Boolean(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('sql-explorer'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            savedQueryId: t.String(),
            dataVizConfigIndex: t.Optional(t.Number()),
            blockConfig: t.Array(t.String()),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('metric-exploration'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: t.String(),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: t.Optional(t.String()),
            globalControlSettings: t.Optional(
              t.Object({ dateRange: t.Optional(t.Boolean()) }, { additionalProperties: false }),
            ),
            config: t.Object(
              {
                datasource: t.String({ description: 'ID of the datasource to query' }),
                dimensions: t.Array(
                  t.Union([
                    t.Object(
                      {
                        dimensionType: t.Literal('date'),
                        column: t.Union([t.String(), t.Null()]),
                        dateGranularity: t.UnionEnum(
                          ['auto', 'hour', 'day', 'week', 'month', 'year'],
                          { default: undefined },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('dynamic'),
                        column: t.Union([t.String(), t.Null()]),
                        maxValues: t.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('static'),
                        column: t.String(),
                        values: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('slice'),
                        slices: t.Array(
                          t.Object(
                            {
                              name: t.String(),
                              filters: t.Array(
                                t.Object(
                                  {
                                    operator: t.UnionEnum(
                                      [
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
                                      ],
                                      { default: undefined },
                                    ),
                                    column: t.Optional(t.String()),
                                    values: t.Optional(t.Array(t.String())),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                ),
                chartType: t.UnionEnum(
                  [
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
                  ],
                  { default: undefined },
                ),
                dateRange: t.Object(
                  {
                    predefined: t.UnionEnum(
                      [
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ],
                      { default: undefined },
                    ),
                    lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                    lookbackUnit: t.Optional(
                      t.Union([
                        t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                        t.Null(),
                      ]),
                    ),
                    startDate: t.Optional(t.Union([t.String(), t.Null()])),
                    endDate: t.Optional(t.Union([t.String(), t.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: t.Optional(
                  t.UnionEnum(
                    ['total', 'per_unit', 'percent_of_population', 'per_population_member'],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                      default: undefined,
                    },
                  ),
                ),
                chartSettings: t.Optional(
                  t.Object(
                    {
                      categoryAxisLabel: t.Optional(t.String()),
                      valueAxisLabel: t.Optional(t.String()),
                      anchorYAxisToZero: t.Optional(
                        t.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: t.Optional(
                        t.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: t.Literal('metric'),
                dataset: t.Object(
                  {
                    type: t.Literal('metric'),
                    values: t.Array(
                      t.Object(
                        {
                          name: t.String(),
                          rowFilters: t.Array(
                            t.Object(
                              {
                                operator: t.UnionEnum(
                                  [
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
                                  ],
                                  { default: undefined },
                                ),
                                column: t.Optional(t.String()),
                                values: t.Optional(t.Array(t.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          type: t.Literal('metric'),
                          metricId: t.String(),
                          unit: t.Union([t.String(), t.Null()]),
                          denominatorUnit: t.Union([t.String(), t.Null()]),
                          showAs: t.Optional(
                            t.UnionEnum(
                              [
                                'total',
                                'per_unit',
                                'percent_of_population',
                                'per_population_member',
                              ],
                              {
                                description:
                                  "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                                default: undefined,
                              },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    population: t.Optional(ExplorationPopulationSchema),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('fact-table-exploration'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: t.String(),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: t.Optional(t.String()),
            globalControlSettings: t.Optional(
              t.Object({ dateRange: t.Optional(t.Boolean()) }, { additionalProperties: false }),
            ),
            config: t.Object(
              {
                datasource: t.String({ description: 'ID of the datasource to query' }),
                dimensions: t.Array(
                  t.Union([
                    t.Object(
                      {
                        dimensionType: t.Literal('date'),
                        column: t.Union([t.String(), t.Null()]),
                        dateGranularity: t.UnionEnum(
                          ['auto', 'hour', 'day', 'week', 'month', 'year'],
                          { default: undefined },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('dynamic'),
                        column: t.Union([t.String(), t.Null()]),
                        maxValues: t.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('static'),
                        column: t.String(),
                        values: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('slice'),
                        slices: t.Array(
                          t.Object(
                            {
                              name: t.String(),
                              filters: t.Array(
                                t.Object(
                                  {
                                    operator: t.UnionEnum(
                                      [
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
                                      ],
                                      { default: undefined },
                                    ),
                                    column: t.Optional(t.String()),
                                    values: t.Optional(t.Array(t.String())),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                ),
                chartType: t.UnionEnum(
                  [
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
                  ],
                  { default: undefined },
                ),
                dateRange: t.Object(
                  {
                    predefined: t.UnionEnum(
                      [
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ],
                      { default: undefined },
                    ),
                    lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                    lookbackUnit: t.Optional(
                      t.Union([
                        t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                        t.Null(),
                      ]),
                    ),
                    startDate: t.Optional(t.Union([t.String(), t.Null()])),
                    endDate: t.Optional(t.Union([t.String(), t.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: t.Optional(
                  t.UnionEnum(
                    ['total', 'per_unit', 'percent_of_population', 'per_population_member'],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                      default: undefined,
                    },
                  ),
                ),
                chartSettings: t.Optional(
                  t.Object(
                    {
                      categoryAxisLabel: t.Optional(t.String()),
                      valueAxisLabel: t.Optional(t.String()),
                      anchorYAxisToZero: t.Optional(
                        t.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: t.Optional(
                        t.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: t.Literal('fact_table'),
                dataset: t.Object(
                  {
                    type: t.Literal('fact_table'),
                    factTableId: t.Union([t.String(), t.Null()]),
                    values: t.Array(
                      t.Object(
                        {
                          name: t.String(),
                          rowFilters: t.Array(
                            t.Object(
                              {
                                operator: t.UnionEnum(
                                  [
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
                                  ],
                                  { default: undefined },
                                ),
                                column: t.Optional(t.String()),
                                values: t.Optional(t.Array(t.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          type: t.Literal('fact_table'),
                          valueType: t.UnionEnum(['unit_count', 'count', 'sum'], {
                            default: undefined,
                          }),
                          valueColumn: t.Union([t.String(), t.Null()]),
                          unit: t.Union([t.String(), t.Null()]),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('data-source-exploration'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: t.String(),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: t.Optional(t.String()),
            globalControlSettings: t.Optional(
              t.Object({ dateRange: t.Optional(t.Boolean()) }, { additionalProperties: false }),
            ),
            config: t.Object(
              {
                datasource: t.String({ description: 'ID of the datasource to query' }),
                dimensions: t.Array(
                  t.Union([
                    t.Object(
                      {
                        dimensionType: t.Literal('date'),
                        column: t.Union([t.String(), t.Null()]),
                        dateGranularity: t.UnionEnum(
                          ['auto', 'hour', 'day', 'week', 'month', 'year'],
                          { default: undefined },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('dynamic'),
                        column: t.Union([t.String(), t.Null()]),
                        maxValues: t.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('static'),
                        column: t.String(),
                        values: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('slice'),
                        slices: t.Array(
                          t.Object(
                            {
                              name: t.String(),
                              filters: t.Array(
                                t.Object(
                                  {
                                    operator: t.UnionEnum(
                                      [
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
                                      ],
                                      { default: undefined },
                                    ),
                                    column: t.Optional(t.String()),
                                    values: t.Optional(t.Array(t.String())),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                ),
                chartType: t.UnionEnum(
                  [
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
                  ],
                  { default: undefined },
                ),
                dateRange: t.Object(
                  {
                    predefined: t.UnionEnum(
                      [
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ],
                      { default: undefined },
                    ),
                    lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                    lookbackUnit: t.Optional(
                      t.Union([
                        t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                        t.Null(),
                      ]),
                    ),
                    startDate: t.Optional(t.Union([t.String(), t.Null()])),
                    endDate: t.Optional(t.Union([t.String(), t.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: t.Optional(
                  t.UnionEnum(
                    ['total', 'per_unit', 'percent_of_population', 'per_population_member'],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                      default: undefined,
                    },
                  ),
                ),
                chartSettings: t.Optional(
                  t.Object(
                    {
                      categoryAxisLabel: t.Optional(t.String()),
                      valueAxisLabel: t.Optional(t.String()),
                      anchorYAxisToZero: t.Optional(
                        t.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: t.Optional(
                        t.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: t.Literal('data_source'),
                dataset: t.Object(
                  {
                    type: t.Literal('data_source'),
                    table: t.String(),
                    path: t.String(),
                    timestampColumn: t.String(),
                    columnTypes: t.Record(
                      t.String(),
                      t.UnionEnum(['string', 'number', 'date', 'boolean', 'other'], {
                        default: undefined,
                      }),
                    ),
                    values: t.Array(
                      t.Object(
                        {
                          name: t.String(),
                          rowFilters: t.Array(
                            t.Object(
                              {
                                operator: t.UnionEnum(
                                  [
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
                                  ],
                                  { default: undefined },
                                ),
                                column: t.Optional(t.String()),
                                values: t.Optional(t.Array(t.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          type: t.Literal('data_source'),
                          valueType: t.UnionEnum(['unit_count', 'count', 'sum'], {
                            default: undefined,
                          }),
                          valueColumn: t.Union([t.String(), t.Null()]),
                          unit: t.Union([t.String(), t.Null()]),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('sql-exploration'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: t.String(),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: t.Optional(t.String()),
            globalControlSettings: t.Optional(
              t.Object({ dateRange: t.Optional(t.Boolean()) }, { additionalProperties: false }),
            ),
            config: t.Object(
              {
                datasource: t.String({ description: 'ID of the datasource to query' }),
                dimensions: t.Array(
                  t.Union([
                    t.Object(
                      {
                        dimensionType: t.Literal('date'),
                        column: t.Union([t.String(), t.Null()]),
                        dateGranularity: t.UnionEnum(
                          ['auto', 'hour', 'day', 'week', 'month', 'year'],
                          { default: undefined },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('dynamic'),
                        column: t.Union([t.String(), t.Null()]),
                        maxValues: t.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('static'),
                        column: t.String(),
                        values: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('slice'),
                        slices: t.Array(
                          t.Object(
                            {
                              name: t.String(),
                              filters: t.Array(
                                t.Object(
                                  {
                                    operator: t.UnionEnum(
                                      [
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
                                      ],
                                      { default: undefined },
                                    ),
                                    column: t.Optional(t.String()),
                                    values: t.Optional(t.Array(t.String())),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                ),
                chartType: t.UnionEnum(
                  [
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
                  ],
                  { default: undefined },
                ),
                dateRange: t.Object(
                  {
                    predefined: t.UnionEnum(
                      [
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ],
                      { default: undefined },
                    ),
                    lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                    lookbackUnit: t.Optional(
                      t.Union([
                        t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                        t.Null(),
                      ]),
                    ),
                    startDate: t.Optional(t.Union([t.String(), t.Null()])),
                    endDate: t.Optional(t.Union([t.String(), t.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: t.Optional(
                  t.UnionEnum(
                    ['total', 'per_unit', 'percent_of_population', 'per_population_member'],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                      default: undefined,
                    },
                  ),
                ),
                chartSettings: t.Optional(
                  t.Object(
                    {
                      categoryAxisLabel: t.Optional(t.String()),
                      valueAxisLabel: t.Optional(t.String()),
                      anchorYAxisToZero: t.Optional(
                        t.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: t.Optional(
                        t.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: t.Literal('sql'),
                dataset: t.Object(
                  {
                    type: t.Literal('sql'),
                    sql: t.String(),
                    timestampColumn: t.Union([t.String(), t.Null()]),
                    columnTypes: t.Record(
                      t.String(),
                      t.UnionEnum(['string', 'number', 'date', 'boolean', 'other'], {
                        default: undefined,
                      }),
                    ),
                    values: t.Array(
                      t.Object(
                        {
                          name: t.String(),
                          rowFilters: t.Array(
                            t.Object(
                              {
                                operator: t.UnionEnum(
                                  [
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
                                  ],
                                  { default: undefined },
                                ),
                                column: t.Optional(t.String()),
                                values: t.Optional(t.Array(t.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          type: t.Literal('sql'),
                          valueType: t.UnionEnum(['unit_count', 'count', 'sum'], {
                            default: undefined,
                          }),
                          valueColumn: t.Union([t.String(), t.Null()]),
                          unit: t.Union([t.String(), t.Null()]),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    hiddenColumns: t.Optional(t.Array(t.String())),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            organization: t.String(),
            id: t.String(),
            uid: t.String(),
            type: t.Literal('funnel-exploration'),
            title: t.String(),
            description: t.String(),
            snapshotId: t.Optional(t.String()),
            layout: t.Optional(
              t.Object(
                {
                  x: t.Integer({ minimum: 0, maximum: 23 }),
                  y: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  w: t.Integer({ minimum: 1, maximum: 24 }),
                  h: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
                  static: t.Optional(t.Boolean()),
                },
                { additionalProperties: false },
              ),
            ),
            explorerAnalysisId: t.String(),
            comparison: t.Optional(
              t.Object(
                {
                  enabled: t.Boolean(),
                  mode: t.Optional(
                    t.UnionEnum(
                      [
                        'previousPeriod',
                        'previousPeriodMatchDayOfWeek',
                        'previousYear',
                        'previousYearMatchDayOfWeek',
                        'custom',
                      ],
                      { default: undefined },
                    ),
                  ),
                  previousTimeFrame: t.Optional(
                    t.Object(
                      {
                        predefined: t.UnionEnum(
                          [
                            'today',
                            'yesterday',
                            'last7Days',
                            'last30Days',
                            'last90Days',
                            'last12Months',
                            'lastCalendarYear',
                            'customLookback',
                            'customDateRange',
                          ],
                          { default: undefined },
                        ),
                        lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                        lookbackUnit: t.Optional(
                          t.Union([
                            t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                            t.Null(),
                          ]),
                        ),
                        startDate: t.Optional(t.Union([t.String(), t.Null()])),
                        endDate: t.Optional(t.Union([t.String(), t.Null()])),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
            comparisonExplorerAnalysisId: t.Optional(t.String()),
            globalControlSettings: t.Optional(
              t.Object({ dateRange: t.Optional(t.Boolean()) }, { additionalProperties: false }),
            ),
            config: t.Object(
              {
                datasource: t.String({ description: 'ID of the datasource to query' }),
                dimensions: t.Array(
                  t.Union([
                    t.Object(
                      {
                        dimensionType: t.Literal('date'),
                        column: t.Union([t.String(), t.Null()]),
                        dateGranularity: t.UnionEnum(
                          ['auto', 'hour', 'day', 'week', 'month', 'year'],
                          { default: undefined },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('dynamic'),
                        column: t.Union([t.String(), t.Null()]),
                        maxValues: t.Number(),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('static'),
                        column: t.String(),
                        values: t.Array(t.String()),
                      },
                      { additionalProperties: false },
                    ),
                    t.Object(
                      {
                        dimensionType: t.Literal('slice'),
                        slices: t.Array(
                          t.Object(
                            {
                              name: t.String(),
                              filters: t.Array(
                                t.Object(
                                  {
                                    operator: t.UnionEnum(
                                      [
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
                                      ],
                                      { default: undefined },
                                    ),
                                    column: t.Optional(t.String()),
                                    values: t.Optional(t.Array(t.String())),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ]),
                ),
                chartType: t.UnionEnum(
                  [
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
                  ],
                  { default: undefined },
                ),
                dateRange: t.Object(
                  {
                    predefined: t.UnionEnum(
                      [
                        'today',
                        'yesterday',
                        'last7Days',
                        'last30Days',
                        'last90Days',
                        'last12Months',
                        'lastCalendarYear',
                        'customLookback',
                        'customDateRange',
                      ],
                      { default: undefined },
                    ),
                    lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
                    lookbackUnit: t.Optional(
                      t.Union([
                        t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                        t.Null(),
                      ]),
                    ),
                    startDate: t.Optional(t.Union([t.String(), t.Null()])),
                    endDate: t.Optional(t.Union([t.String(), t.Null()])),
                  },
                  { additionalProperties: false },
                ),
                showAs: t.Optional(
                  t.UnionEnum(
                    ['total', 'per_unit', 'percent_of_population', 'per_population_member'],
                    {
                      description: 'Deprecated: use `showAs` on each metric value.',
                      deprecated: true,
                      default: undefined,
                    },
                  ),
                ),
                chartSettings: t.Optional(
                  t.Object(
                    {
                      categoryAxisLabel: t.Optional(t.String()),
                      valueAxisLabel: t.Optional(t.String()),
                      anchorYAxisToZero: t.Optional(
                        t.Boolean({
                          description:
                            'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                        }),
                      ),
                      separateValueCharts: t.Optional(
                        t.Boolean({
                          description:
                            'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
                type: t.Literal('funnel'),
                dataset: t.Object(
                  {
                    type: t.Literal('funnel'),
                    unit: t.Union([t.String(), t.Null()]),
                    steps: t.Array(
                      t.Object(
                        {
                          name: t.String(),
                          factTableId: t.String(),
                          rowFilters: t.Array(
                            t.Object(
                              {
                                operator: t.UnionEnum(
                                  [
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
                                  ],
                                  { default: undefined },
                                ),
                                column: t.Optional(t.String()),
                                values: t.Optional(t.Array(t.String())),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                          optional: t.Boolean(),
                          conversionWindow: t.Optional(
                            t.Union([
                              t.Object(
                                {
                                  unit: t.UnionEnum(['weeks', 'days', 'hours', 'minutes'], {
                                    default: undefined,
                                  }),
                                  value: t.Number({ exclusiveMinimum: 0 }),
                                },
                                { additionalProperties: false },
                              ),
                              t.Null(),
                            ]),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      { maxItems: 20 },
                    ),
                    concurrencyWindowSeconds: t.Optional(
                      t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                    ),
                    yAxisScale: t.Optional(
                      t.UnionEnum(['count', 'percent'], { default: undefined }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
            linkedFunnelMetricId: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ContextualBanditSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    description: t.Optional(t.String()),
    project: t.Optional(t.String()),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    tags: t.Array(t.String()),
    archived: t.Boolean(),
    status: t.UnionEnum(['draft', 'running', 'stopped'], { default: undefined }),
    dateStarted: t.Optional(t.Date()),
    dateStopped: t.Optional(t.Date()),
    trackingKey: t.String(),
    hashAttribute: t.String(),
    variations: t.Array(
      t.Object(
        {
          id: t.String(),
          key: t.String(),
          name: t.String(),
          description: t.Optional(t.String()),
          status: t.Optional(t.UnionEnum(['active', 'pending'], { default: undefined })),
        },
        { additionalProperties: false },
      ),
    ),
    datasource: t.String(),
    contextualBanditQueryId: t.String(),
    coverage: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
    condition: t.Optional(t.String()),
    savedGroups: t.Optional(
      t.Array(
        t.Object(
          {
            match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
            ids: t.Array(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: t.Optional(
      t.Array(t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false })),
    ),
    seed: t.String(),
    variationWeights: t.Optional(
      t.Array(
        t.Object({ variationId: t.String(), weight: t.Number() }, { additionalProperties: false }),
      ),
    ),
    currentLeafWeights: t.Array(
      t.Object(
        {
          leafId: t.Integer({ maximum: 9007199254740991 }),
          condition: t.Record(t.String(), t.Unknown()),
          weights: t.Array(
            t.Object(
              { variationId: t.String(), weight: t.Number() },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    banditVersion: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    contextualAttributes: t.Array(t.String()),
    decisionMetric: t.Optional(t.String()),
    minUsersPerLeaf: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
    maxLeaves: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
    priorSampleSize: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    holdoutPercent: t.Number({ minimum: 0, maximum: 0.5 }),
    banditModelVersion: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    scheduleValue: t.Optional(t.Number()),
    scheduleUnit: t.Optional(t.UnionEnum(['days', 'hours'], { default: undefined })),
    burnInValue: t.Optional(t.Number()),
    burnInUnit: t.Optional(t.UnionEnum(['days', 'hours'], { default: undefined })),
    conversionWindowValue: t.Optional(t.Union([t.Number(), t.Null()])),
    conversionWindowUnit: t.Optional(
      t.Union([t.UnionEnum(['hours', 'days'], { default: undefined }), t.Null()]),
    ),
    stage: t.Optional(t.UnionEnum(['explore', 'exploit', 'paused'], { default: undefined })),
    stageDateStarted: t.Optional(t.Date()),
    analysisSummary: t.Optional(
      t.Object(
        {
          snapshotId: t.String(),
          health: t.Optional(
            t.Object(
              {
                srm: t.Union([t.Number(), t.Null()]),
                totalUsers: t.Number(),
                multipleExposures: t.Optional(t.Number()),
                variationIds: t.Optional(t.Array(t.String())),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    autoSnapshots: t.Optional(t.Boolean()),
    nextSnapshotAttempt: t.Optional(t.Date()),
    hasVisualChangesets: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ContextualBanditQuerySchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: t.String(),
    name: t.String(),
    description: t.Optional(t.String()),
    userIdType: t.String(),
    query: t.String(),
    targetingAttributeColumns: t.Array(t.String()),
  },
  { additionalProperties: false },
)

export const InterleavingExposureQuerySchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    datasourceId: t.String(),
    name: t.String({ minLength: 1 }),
    description: t.Optional(t.String()),
    userIdTypes: t.Array(t.String({ minLength: 1 }), { minItems: 1, maxItems: 1 }),
    query: t.String({ minLength: 1 }),
  },
  { additionalProperties: false },
)

export const InterleavingSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    description: t.Optional(t.String()),
    project: t.Optional(t.String()),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    tags: t.Array(t.String()),
    archived: t.Boolean(),
    status: t.UnionEnum(['draft', 'running', 'stopped'], { default: undefined }),
    dateStarted: t.Optional(t.Date()),
    dateStopped: t.Optional(t.Date()),
    key: t.String({ description: 'The key your code passes to `interleave()` as `key`' }),
    trackingKey: t.String({ description: 'The `experiment_id` recorded in exposures' }),
    hashAttribute: t.String(),
    seed: t.String(),
    variations: t.Object(
      {
        control: t.Object(
          {
            id: t.String(),
            key: t.String(),
            name: t.String(),
            description: t.Optional(t.String()),
            config: t.String({ description: "The ranker's config, as a JSON string" }),
          },
          { additionalProperties: false, description: 'The default ranker.' },
        ),
        treatment: t.Object(
          {
            id: t.String(),
            key: t.String(),
            name: t.String(),
            description: t.Optional(t.String()),
            config: t.String({ description: "The ranker's config, as a JSON string" }),
          },
          { additionalProperties: false, description: 'The ranker being tested against control.' },
        ),
      },
      { additionalProperties: false, description: 'Exactly two rankers, by role.' },
    ),
    jsonSchema: t.Union([
      t.Object(
        {
          schemaType: t.UnionEnum(['schema', 'simple'], { default: undefined }),
          schema: t.String(),
          simple: t.Object(
            {
              type: t.UnionEnum(['object', 'object[]', 'primitive', 'primitive[]'], {
                default: undefined,
              }),
              fields: t.Array(
                t.Object(
                  {
                    key: t.String({ maxLength: 64 }),
                    type: t.UnionEnum(['integer', 'float', 'string', 'boolean'], {
                      default: undefined,
                    }),
                    required: t.Boolean(),
                    default: t.String({ maxLength: 256 }),
                    description: t.String({ maxLength: 10000 }),
                    enum: t.Array(t.String({ maxLength: 256 }), { maxItems: 256 }),
                    min: t.Optional(t.Number()),
                    max: t.Optional(t.Number()),
                    nullable: t.Optional(t.Boolean()),
                    jsonSchema: t.Optional(t.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
              additionalProperties: t.Optional(t.Boolean()),
              invariants: t.Optional(
                t.Array(
                  t.Object(
                    {
                      name: t.String({ maxLength: 128 }),
                      rule: t.String(),
                      message: t.String({ maxLength: 10000 }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
            { additionalProperties: false },
          ),
          enabled: t.Boolean(),
          date: t.Date(),
        },
        { additionalProperties: false, description: "Validation schema for the rankers' configs" },
      ),
      t.Null(),
    ]),
    datasourceId: t.String(),
    interleavingExposureQueryId: t.String(),
    userIdType: t.String(),
    metrics: t.Array(
      t.Object(
        {
          id: t.String(),
          analyses: t.Array(
            t.Union([
              t.Object({ type: t.Literal('paired') }, { additionalProperties: false }),
              t.Object(
                { type: t.Literal('preference'), attribution: t.Literal('exposureCount') },
                { additionalProperties: false },
              ),
            ]),
            { minItems: 1 },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    coverage: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
    condition: t.Optional(t.String()),
    savedGroups: t.Optional(
      t.Array(
        t.Object(
          {
            match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
            ids: t.Array(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    prerequisites: t.Optional(
      t.Array(t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false })),
    ),
    environmentSettings: t.Record(
      t.String(),
      t.Object({ enabled: t.Boolean() }, { additionalProperties: false }),
    ),
    autoSnapshots: t.Optional(t.Boolean()),
    nextSnapshotAttempt: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const InterleavingSnapshotSchema = t.Object(
  {
    id: t.String(),
    interleavingId: t.String(),
    status: t.UnionEnum(['running', 'success', 'error'], { default: undefined }),
    error: t.Optional(t.String()),
    dateCreated: t.Date(),
    runStarted: t.Union([t.Date(), t.Null()]),
    settings: t.Object(
      {
        trackingKey: t.String(),
        datasourceId: t.String(),
        interleavingExposureQueryId: t.String(),
        userIdType: t.String(),
        variations: t.Object(
          {
            control: t.Object(
              { id: t.String(), key: t.String({ pattern: '\\S' }), name: t.String() },
              { additionalProperties: false },
            ),
            treatment: t.Object(
              { id: t.String(), key: t.String({ pattern: '\\S' }), name: t.String() },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        metrics: t.Array(
          t.Object(
            {
              id: t.String(),
              analyses: t.Array(
                t.Union([
                  t.Object({ type: t.Literal('paired') }, { additionalProperties: false }),
                  t.Object(
                    { type: t.Literal('preference'), attribution: t.Literal('exposureCount') },
                    { additionalProperties: false },
                  ),
                ]),
                { minItems: 1 },
              ),
            },
            { additionalProperties: false },
          ),
        ),
        pValueThreshold: t.Number(),
        startDate: t.Date(),
        endDate: t.Date(),
      },
      { additionalProperties: false },
    ),
    results: t.Optional(
      t.Array(
        t.Object(
          {
            metricId: t.String(),
            analysis: t.Union([
              t.Object({ type: t.Literal('paired') }, { additionalProperties: false }),
              t.Object(
                { type: t.Literal('preference'), attribution: t.Literal('exposureCount') },
                { additionalProperties: false },
              ),
            ]),
            users: t.Number(),
            denominator: t.Number(),
            control: t.Object(
              { value: t.Number(), cr: t.Number() },
              { additionalProperties: false },
            ),
            treatment: t.Object(
              { value: t.Number(), cr: t.Number() },
              { additionalProperties: false },
            ),
            test: t.Object(
              {
                method: t.UnionEnum(['paired_delta_t', 'exact_binomial_sign'], {
                  description:
                    'Which test produced this result. paired_delta_t: paired delta-method t-test on per-user credited rates (paired analysis). exact_binomial_sign: exact binomial sign test over non-tied users with a Clopper-Pearson interval (preference analysis).',
                  default: undefined,
                }),
                expected: t.Number(),
                ci: t.Tuple([t.Union([t.Number(), t.Null()]), t.Union([t.Number(), t.Null()])]),
                pValue: t.Union([t.Number(), t.Null()]),
                errorMessage: t.Union([t.String(), t.Null()]),
                pValueErrorMessage: t.Union([
                  t.UnionEnum(
                    [
                      'NUMERICAL_PVALUE_NOT_CONVERGED',
                      'ALPHA_GREATER_THAN_0.5_FOR_SEQUENTIAL_ONE_SIDED_TEST',
                    ],
                    { default: undefined },
                  ),
                  t.Null(),
                ]),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Present once status is success' },
      ),
    ),
    usersExposed: t.Optional(
      t.Number({
        description:
          'Distinct units in the exposure query. Absent on snapshots run before this was recorded.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const InterleavingSnapshotStatusSchema = t.Object(
  {
    id: t.String(),
    status: t.UnionEnum(['running', 'success', 'error'], { default: undefined }),
    error: t.Optional(t.String()),
    dateCreated: t.Date(),
    runStarted: t.Union([t.Date(), t.Null()]),
    queries: t.Array(
      t.Object(
        {
          query: t.String(),
          status: t.UnionEnum(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded'], {
            default: undefined,
          }),
          name: t.String(),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const CustomFieldSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    description: t.Optional(t.String()),
    placeholder: t.Optional(t.String()),
    defaultValue: t.Optional(
      t.Union([
        t.String(),
        t.Number(),
        t.Boolean(),
        t.Date(),
        t.Date(),
        t.Array(t.String()),
        t.Array(t.Number()),
        t.Array(t.Boolean()),
        t.Array(t.Date()),
        t.Array(t.Date()),
      ]),
    ),
    type: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    values: t.Optional(t.String()),
    creatable: t.Optional(t.Boolean()),
    required: t.Boolean(),
    creator: t.Optional(t.String()),
    projects: t.Optional(t.Array(t.String())),
    sections: t.Array(t.UnionEnum(['feature', 'experiment', 'attribute'], { default: undefined })),
    active: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MetricGroupSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    name: t.String(),
    description: t.String({ maxLength: 10000 }),
    tags: t.Array(t.String()),
    projects: t.Array(t.String()),
    metrics: t.Array(t.String()),
    datasource: t.String(),
    archived: t.Boolean(),
  },
  { additionalProperties: false },
)

export const TeamSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    createdBy: t.String(),
    description: t.String(),
    role: t.String(),
    limitAccessByEnvironment: t.Boolean(),
    environments: t.Array(t.String()),
    projectRoles: t.Optional(
      t.Array(
        t.Object(
          {
            role: t.String(),
            limitAccessByEnvironment: t.Boolean(),
            environments: t.Array(t.String()),
            teams: t.Optional(t.Array(t.String())),
            additionalRoles: t.Optional(
              t.Array(
                t.Object(
                  {
                    role: t.String(),
                    limitAccessByEnvironment: t.Boolean(),
                    environments: t.Array(t.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            project: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    members: t.Readonly(t.Array(t.String(), { readOnly: true })),
    managedByIdp: t.Boolean(),
    managedBy: t.Optional(
      t.Object(
        { type: t.Literal('vercel'), resourceId: t.String() },
        { additionalProperties: false },
      ),
    ),
    defaultProject: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ExperimentTemplateSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    project: t.Optional(t.String()),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    templateMetadata: t.Object(
      { name: t.String(), description: t.Optional(t.String({ maxLength: 10000 })) },
      { additionalProperties: false },
    ),
    type: t.Literal('standard'),
    hypothesis: t.Optional(t.String()),
    description: t.Optional(t.String({ maxLength: 10000 })),
    tags: t.Optional(t.Array(t.String())),
    customFields: t.Optional(t.Record(t.String(), t.String())),
    datasource: t.String(),
    exposureQuery: t.Object(
      {
        id: t.String({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: t.Union([
          t.String({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
          t.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      },
    ),
    exposureQueryId: t.String({
      description: 'Deprecated: use `exposureQuery`.',
      deprecated: true,
    }),
    isClusterExperiment: t.Optional(t.Boolean()),
    clusterSubUnitIdentifier: t.Optional(t.String()),
    hashAttribute: t.Optional(t.String()),
    fallbackAttribute: t.Optional(t.String()),
    disableStickyBucketing: t.Optional(t.Boolean()),
    goalMetrics: t.Optional(t.Array(t.String())),
    secondaryMetrics: t.Optional(t.Array(t.String())),
    guardrailMetrics: t.Optional(t.Array(t.String())),
    activationMetric: t.Optional(t.String()),
    statsEngine: t.UnionEnum(['bayesian', 'frequentist'], { default: undefined }),
    segment: t.Optional(t.String()),
    skipPartialData: t.Optional(t.Boolean()),
    targeting: t.Object(
      {
        coverage: t.Number({ minimum: 0, maximum: 1 }),
        savedGroups: t.Optional(
          t.Array(
            t.Object(
              {
                match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                ids: t.Array(t.String()),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        prerequisites: t.Optional(
          t.Array(
            t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false }),
          ),
        ),
        condition: t.String(),
      },
      { additionalProperties: false },
    ),
    customMetricSlices: t.Optional(
      t.Array(
        t.Object(
          {
            slices: t.Array(
              t.Object(
                { column: t.String(), levels: t.Array(t.String()) },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const AnalyticsExplorationSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    datasource: t.String(),
    status: t.UnionEnum(['running', 'success', 'error'], { default: undefined }),
    dateStart: t.String(),
    dateEnd: t.String(),
    error: t.Optional(t.Union([t.String(), t.Null()])),
    result: t.Object(
      {
        rows: t.Array(
          t.Object(
            {
              dimensions: t.Array(t.Union([t.String(), t.Null()])),
              values: t.Optional(
                t.Array(
                  t.Object(
                    {
                      metricId: t.String(),
                      numerator: t.Union([t.Number(), t.Null()]),
                      denominator: t.Union([t.Number(), t.Null()]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              populationCount: t.Optional(
                t.Number({
                  description:
                    "**Beta** — this field is new and may change in backwards-incompatible ways. Number of units in the dataset's population for this row. Only present when the request has a population; each value's numerator and denominator keep their usual meaning, limited to population members.",
                }),
              ),
              steps: t.Optional(
                t.Array(
                  t.Object(
                    {
                      count: t.Number(),
                      timeFromPrevSumHrs: t.Union([t.Number(), t.Null()]),
                      timeFromPrevSumSquaresHrs: t.Union([t.Number(), t.Null()]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              journey: t.Optional(
                t.Union([
                  t.Object(
                    {
                      kind: t.Literal('path'),
                      direction: t.UnionEnum(['forward', 'backward'], { default: undefined }),
                      levels: t.Array(t.String()),
                      count: t.Number(),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      kind: t.Literal('committed'),
                      direction: t.UnionEnum(['forward', 'backward'], { default: undefined }),
                      stepIndex: t.Number(),
                      value: t.String(),
                      count: t.Number(),
                    },
                    { additionalProperties: false },
                  ),
                ]),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        rawRows: t.Optional(t.Array(t.Record(t.String(), t.Unknown()))),
        truncated: t.Optional(t.Boolean()),
      },
      { additionalProperties: false },
    ),
    config: t.Union([
      t.Object(
        {
          datasource: t.String({ description: 'ID of the datasource to query' }),
          dimensions: t.Array(
            t.Union([
              t.Object(
                {
                  dimensionType: t.Literal('date'),
                  column: t.Union([t.String(), t.Null()]),
                  dateGranularity: t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], {
                    default: undefined,
                  }),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('dynamic'),
                  column: t.Union([t.String(), t.Null()]),
                  maxValues: t.Number(),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('static'),
                  column: t.String(),
                  values: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('slice'),
                  slices: t.Array(
                    t.Object(
                      {
                        name: t.String(),
                        filters: t.Array(
                          t.Object(
                            {
                              operator: t.UnionEnum(
                                [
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
                                ],
                                { default: undefined },
                              ),
                              column: t.Optional(t.String()),
                              values: t.Optional(t.Array(t.String())),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          chartType: t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          dateRange: t.Object(
            {
              predefined: t.UnionEnum(
                [
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ],
                { default: undefined },
              ),
              lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
              lookbackUnit: t.Optional(
                t.Union([
                  t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                  t.Null(),
                ]),
              ),
              startDate: t.Optional(t.Union([t.String(), t.Null()])),
              endDate: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: t.Optional(
            t.UnionEnum(['total', 'per_unit', 'percent_of_population', 'per_population_member'], {
              description: 'Deprecated: use `showAs` on each metric value.',
              deprecated: true,
              default: undefined,
            }),
          ),
          chartSettings: t.Optional(
            t.Object(
              {
                categoryAxisLabel: t.Optional(t.String()),
                valueAxisLabel: t.Optional(t.String()),
                anchorYAxisToZero: t.Optional(
                  t.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: t.Optional(
                  t.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: t.Literal('metric'),
          dataset: t.Object(
            {
              type: t.Literal('metric'),
              values: t.Array(
                t.Object(
                  {
                    name: t.String(),
                    rowFilters: t.Array(
                      t.Object(
                        {
                          operator: t.UnionEnum(
                            [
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
                            ],
                            { default: undefined },
                          ),
                          column: t.Optional(t.String()),
                          values: t.Optional(t.Array(t.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    type: t.Literal('metric'),
                    metricId: t.String(),
                    unit: t.Union([t.String(), t.Null()]),
                    denominatorUnit: t.Union([t.String(), t.Null()]),
                    showAs: t.Optional(
                      t.UnionEnum(
                        ['total', 'per_unit', 'percent_of_population', 'per_population_member'],
                        {
                          description:
                            "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                          default: undefined,
                        },
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
              population: t.Optional(ExplorationPopulationSchema),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          datasource: t.String({ description: 'ID of the datasource to query' }),
          dimensions: t.Array(
            t.Union([
              t.Object(
                {
                  dimensionType: t.Literal('date'),
                  column: t.Union([t.String(), t.Null()]),
                  dateGranularity: t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], {
                    default: undefined,
                  }),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('dynamic'),
                  column: t.Union([t.String(), t.Null()]),
                  maxValues: t.Number(),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('static'),
                  column: t.String(),
                  values: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('slice'),
                  slices: t.Array(
                    t.Object(
                      {
                        name: t.String(),
                        filters: t.Array(
                          t.Object(
                            {
                              operator: t.UnionEnum(
                                [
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
                                ],
                                { default: undefined },
                              ),
                              column: t.Optional(t.String()),
                              values: t.Optional(t.Array(t.String())),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          chartType: t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          dateRange: t.Object(
            {
              predefined: t.UnionEnum(
                [
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ],
                { default: undefined },
              ),
              lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
              lookbackUnit: t.Optional(
                t.Union([
                  t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                  t.Null(),
                ]),
              ),
              startDate: t.Optional(t.Union([t.String(), t.Null()])),
              endDate: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: t.Optional(
            t.UnionEnum(['total', 'per_unit', 'percent_of_population', 'per_population_member'], {
              description: 'Deprecated: use `showAs` on each metric value.',
              deprecated: true,
              default: undefined,
            }),
          ),
          chartSettings: t.Optional(
            t.Object(
              {
                categoryAxisLabel: t.Optional(t.String()),
                valueAxisLabel: t.Optional(t.String()),
                anchorYAxisToZero: t.Optional(
                  t.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: t.Optional(
                  t.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: t.Literal('fact_table'),
          dataset: t.Object(
            {
              type: t.Literal('fact_table'),
              factTableId: t.Union([t.String(), t.Null()]),
              values: t.Array(
                t.Object(
                  {
                    name: t.String(),
                    rowFilters: t.Array(
                      t.Object(
                        {
                          operator: t.UnionEnum(
                            [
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
                            ],
                            { default: undefined },
                          ),
                          column: t.Optional(t.String()),
                          values: t.Optional(t.Array(t.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    type: t.Literal('fact_table'),
                    valueType: t.UnionEnum(['unit_count', 'count', 'sum'], { default: undefined }),
                    valueColumn: t.Union([t.String(), t.Null()]),
                    unit: t.Union([t.String(), t.Null()]),
                  },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          datasource: t.String({ description: 'ID of the datasource to query' }),
          dimensions: t.Array(
            t.Union([
              t.Object(
                {
                  dimensionType: t.Literal('date'),
                  column: t.Union([t.String(), t.Null()]),
                  dateGranularity: t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], {
                    default: undefined,
                  }),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('dynamic'),
                  column: t.Union([t.String(), t.Null()]),
                  maxValues: t.Number(),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('static'),
                  column: t.String(),
                  values: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('slice'),
                  slices: t.Array(
                    t.Object(
                      {
                        name: t.String(),
                        filters: t.Array(
                          t.Object(
                            {
                              operator: t.UnionEnum(
                                [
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
                                ],
                                { default: undefined },
                              ),
                              column: t.Optional(t.String()),
                              values: t.Optional(t.Array(t.String())),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          chartType: t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          dateRange: t.Object(
            {
              predefined: t.UnionEnum(
                [
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ],
                { default: undefined },
              ),
              lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
              lookbackUnit: t.Optional(
                t.Union([
                  t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                  t.Null(),
                ]),
              ),
              startDate: t.Optional(t.Union([t.String(), t.Null()])),
              endDate: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: t.Optional(
            t.UnionEnum(['total', 'per_unit', 'percent_of_population', 'per_population_member'], {
              description: 'Deprecated: use `showAs` on each metric value.',
              deprecated: true,
              default: undefined,
            }),
          ),
          chartSettings: t.Optional(
            t.Object(
              {
                categoryAxisLabel: t.Optional(t.String()),
                valueAxisLabel: t.Optional(t.String()),
                anchorYAxisToZero: t.Optional(
                  t.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: t.Optional(
                  t.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: t.Literal('data_source'),
          dataset: t.Object(
            {
              type: t.Literal('data_source'),
              table: t.String(),
              path: t.String(),
              timestampColumn: t.String(),
              columnTypes: t.Record(
                t.String(),
                t.UnionEnum(['string', 'number', 'date', 'boolean', 'other'], {
                  default: undefined,
                }),
              ),
              values: t.Array(
                t.Object(
                  {
                    name: t.String(),
                    rowFilters: t.Array(
                      t.Object(
                        {
                          operator: t.UnionEnum(
                            [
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
                            ],
                            { default: undefined },
                          ),
                          column: t.Optional(t.String()),
                          values: t.Optional(t.Array(t.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    type: t.Literal('data_source'),
                    valueType: t.UnionEnum(['unit_count', 'count', 'sum'], { default: undefined }),
                    valueColumn: t.Union([t.String(), t.Null()]),
                    unit: t.Union([t.String(), t.Null()]),
                  },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          datasource: t.String({ description: 'ID of the datasource to query' }),
          dimensions: t.Array(
            t.Union([
              t.Object(
                {
                  dimensionType: t.Literal('date'),
                  column: t.Union([t.String(), t.Null()]),
                  dateGranularity: t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], {
                    default: undefined,
                  }),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('dynamic'),
                  column: t.Union([t.String(), t.Null()]),
                  maxValues: t.Number(),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('static'),
                  column: t.String(),
                  values: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('slice'),
                  slices: t.Array(
                    t.Object(
                      {
                        name: t.String(),
                        filters: t.Array(
                          t.Object(
                            {
                              operator: t.UnionEnum(
                                [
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
                                ],
                                { default: undefined },
                              ),
                              column: t.Optional(t.String()),
                              values: t.Optional(t.Array(t.String())),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          chartType: t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          dateRange: t.Object(
            {
              predefined: t.UnionEnum(
                [
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ],
                { default: undefined },
              ),
              lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
              lookbackUnit: t.Optional(
                t.Union([
                  t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                  t.Null(),
                ]),
              ),
              startDate: t.Optional(t.Union([t.String(), t.Null()])),
              endDate: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: t.Optional(
            t.UnionEnum(['total', 'per_unit', 'percent_of_population', 'per_population_member'], {
              description: 'Deprecated: use `showAs` on each metric value.',
              deprecated: true,
              default: undefined,
            }),
          ),
          chartSettings: t.Optional(
            t.Object(
              {
                categoryAxisLabel: t.Optional(t.String()),
                valueAxisLabel: t.Optional(t.String()),
                anchorYAxisToZero: t.Optional(
                  t.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: t.Optional(
                  t.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: t.Literal('sql'),
          dataset: t.Object(
            {
              type: t.Literal('sql'),
              sql: t.String(),
              timestampColumn: t.Union([t.String(), t.Null()]),
              columnTypes: t.Record(
                t.String(),
                t.UnionEnum(['string', 'number', 'date', 'boolean', 'other'], {
                  default: undefined,
                }),
              ),
              values: t.Array(
                t.Object(
                  {
                    name: t.String(),
                    rowFilters: t.Array(
                      t.Object(
                        {
                          operator: t.UnionEnum(
                            [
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
                            ],
                            { default: undefined },
                          ),
                          column: t.Optional(t.String()),
                          values: t.Optional(t.Array(t.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    type: t.Literal('sql'),
                    valueType: t.UnionEnum(['unit_count', 'count', 'sum'], { default: undefined }),
                    valueColumn: t.Union([t.String(), t.Null()]),
                    unit: t.Union([t.String(), t.Null()]),
                  },
                  { additionalProperties: false },
                ),
              ),
              hiddenColumns: t.Optional(t.Array(t.String())),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          datasource: t.String({ description: 'ID of the datasource to query' }),
          dimensions: t.Array(
            t.Union([
              t.Object(
                {
                  dimensionType: t.Literal('date'),
                  column: t.Union([t.String(), t.Null()]),
                  dateGranularity: t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], {
                    default: undefined,
                  }),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('dynamic'),
                  column: t.Union([t.String(), t.Null()]),
                  maxValues: t.Number(),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('static'),
                  column: t.String(),
                  values: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('slice'),
                  slices: t.Array(
                    t.Object(
                      {
                        name: t.String(),
                        filters: t.Array(
                          t.Object(
                            {
                              operator: t.UnionEnum(
                                [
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
                                ],
                                { default: undefined },
                              ),
                              column: t.Optional(t.String()),
                              values: t.Optional(t.Array(t.String())),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          chartType: t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          dateRange: t.Object(
            {
              predefined: t.UnionEnum(
                [
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ],
                { default: undefined },
              ),
              lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
              lookbackUnit: t.Optional(
                t.Union([
                  t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                  t.Null(),
                ]),
              ),
              startDate: t.Optional(t.Union([t.String(), t.Null()])),
              endDate: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: t.Optional(
            t.UnionEnum(['total', 'per_unit', 'percent_of_population', 'per_population_member'], {
              description: 'Deprecated: use `showAs` on each metric value.',
              deprecated: true,
              default: undefined,
            }),
          ),
          chartSettings: t.Optional(
            t.Object(
              {
                categoryAxisLabel: t.Optional(t.String()),
                valueAxisLabel: t.Optional(t.String()),
                anchorYAxisToZero: t.Optional(
                  t.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: t.Optional(
                  t.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: t.Literal('funnel'),
          dataset: t.Object(
            {
              type: t.Literal('funnel'),
              unit: t.Union([t.String(), t.Null()]),
              steps: t.Array(
                t.Object(
                  {
                    name: t.String(),
                    factTableId: t.String(),
                    rowFilters: t.Array(
                      t.Object(
                        {
                          operator: t.UnionEnum(
                            [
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
                            ],
                            { default: undefined },
                          ),
                          column: t.Optional(t.String()),
                          values: t.Optional(t.Array(t.String())),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    optional: t.Boolean(),
                    conversionWindow: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            unit: t.UnionEnum(['weeks', 'days', 'hours', 'minutes'], {
                              default: undefined,
                            }),
                            value: t.Number({ exclusiveMinimum: 0 }),
                          },
                          { additionalProperties: false },
                        ),
                        t.Null(),
                      ]),
                    ),
                  },
                  { additionalProperties: false },
                ),
                { maxItems: 20 },
              ),
              concurrencyWindowSeconds: t.Optional(
                t.Integer({ minimum: 0, maximum: 9007199254740991 }),
              ),
              yAxisScale: t.Optional(t.UnionEnum(['count', 'percent'], { default: undefined })),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          datasource: t.String({ description: 'ID of the datasource to query' }),
          dimensions: t.Array(
            t.Union([
              t.Object(
                {
                  dimensionType: t.Literal('date'),
                  column: t.Union([t.String(), t.Null()]),
                  dateGranularity: t.UnionEnum(['auto', 'hour', 'day', 'week', 'month', 'year'], {
                    default: undefined,
                  }),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('dynamic'),
                  column: t.Union([t.String(), t.Null()]),
                  maxValues: t.Number(),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('static'),
                  column: t.String(),
                  values: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
              t.Object(
                {
                  dimensionType: t.Literal('slice'),
                  slices: t.Array(
                    t.Object(
                      {
                        name: t.String(),
                        filters: t.Array(
                          t.Object(
                            {
                              operator: t.UnionEnum(
                                [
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
                                ],
                                { default: undefined },
                              ),
                              column: t.Optional(t.String()),
                              values: t.Optional(t.Array(t.String())),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
          ),
          chartType: t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          dateRange: t.Object(
            {
              predefined: t.UnionEnum(
                [
                  'today',
                  'yesterday',
                  'last7Days',
                  'last30Days',
                  'last90Days',
                  'last12Months',
                  'lastCalendarYear',
                  'customLookback',
                  'customDateRange',
                ],
                { default: undefined },
              ),
              lookbackValue: t.Optional(t.Union([t.Number(), t.Null()])),
              lookbackUnit: t.Optional(
                t.Union([
                  t.UnionEnum(['hour', 'day', 'week', 'month'], { default: undefined }),
                  t.Null(),
                ]),
              ),
              startDate: t.Optional(t.Union([t.String(), t.Null()])),
              endDate: t.Optional(t.Union([t.String(), t.Null()])),
            },
            { additionalProperties: false },
          ),
          showAs: t.Optional(
            t.UnionEnum(['total', 'per_unit', 'percent_of_population', 'per_population_member'], {
              description: 'Deprecated: use `showAs` on each metric value.',
              deprecated: true,
              default: undefined,
            }),
          ),
          chartSettings: t.Optional(
            t.Object(
              {
                categoryAxisLabel: t.Optional(t.String()),
                valueAxisLabel: t.Optional(t.String()),
                anchorYAxisToZero: t.Optional(
                  t.Boolean({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  }),
                ),
                separateValueCharts: t.Optional(
                  t.Boolean({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          type: t.Literal('journey'),
          dataset: t.Object(
            {
              type: t.Literal('journey'),
              factTableId: t.Union([t.String(), t.Null()]),
              unit: t.Union([t.String(), t.Null()]),
              stepColumns: t.Array(t.String(), { maxItems: 3 }),
              stepGroups: t.Optional(
                t.Array(
                  t.Object(
                    { column: t.String(), pattern: t.String() },
                    { additionalProperties: false },
                  ),
                  { maxItems: 25 },
                ),
              ),
              anchorStepValues: t.Union([t.Array(t.String()), t.Null()]),
              direction: t.UnionEnum(['forward', 'backward'], { default: undefined }),
              rowFilters: t.Array(
                t.Object(
                  {
                    operator: t.UnionEnum(
                      [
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
                      ],
                      { default: undefined },
                    ),
                    column: t.Optional(t.String()),
                    values: t.Optional(t.Array(t.String())),
                  },
                  { additionalProperties: false },
                ),
              ),
              path: t.Array(t.Object({ value: t.String() }, { additionalProperties: false }), {
                maxItems: 15,
              }),
              lookaheadDepth: t.Integer({ minimum: 1, maximum: 4 }),
              optionsPerStep: t.Array(t.Integer({ minimum: 2, maximum: 50 })),
              heightScale: t.Optional(
                t.UnionEnum(['relative', 'absolute'], { default: undefined }),
              ),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    ]),
  },
  { additionalProperties: false },
)

export const RampScheduleTemplateSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    steps: t.Array(
      t.Object(
        {
          interval: t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()], {
            description:
              "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
          }),
          approvalNotes: t.Optional(t.Union([t.String(), t.Null()])),
          monitored: t.Optional(
            t.Boolean({
              description:
                'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
            }),
          ),
          holdConditions: t.Optional(
            t.Object(
              {
                minSampleSize: t.Optional(
                  t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
                ),
                requiresApproval: t.Optional(t.Boolean()),
              },
              { additionalProperties: false },
            ),
          ),
          actions: t.Array(
            t.Object(
              {
                targetType: t.Literal('feature-rule'),
                targetId: t.String(),
                patch: t.Object(
                  {
                    ruleId: t.String(),
                    coverage: t.Optional(
                      t.Union([t.Number({ minimum: 0, maximum: 1 }), t.Null()], {
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      }),
                    ),
                    condition: t.Optional(t.Union([t.String(), t.Null()])),
                    savedGroups: t.Optional(
                      t.Union([
                        t.Array(
                          t.Object(
                            {
                              match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                              ids: t.Array(t.String()),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        t.Null(),
                      ]),
                    ),
                    prerequisites: t.Optional(
                      t.Union([
                        t.Array(
                          t.Object(
                            { id: t.String(), condition: t.String() },
                            { additionalProperties: false },
                          ),
                        ),
                        t.Null(),
                      ]),
                    ),
                    allEnvironments: t.Optional(t.Union([t.Boolean(), t.Null()])),
                    environments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                    enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
                    force: t.Optional(t.Unknown()),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    endPatch: t.Optional(
      t.Object(
        {
          coverage: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
          condition: t.Optional(t.String()),
          savedGroups: t.Optional(
            t.Array(
              t.Object(
                {
                  match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                  ids: t.Array(t.String()),
                },
                { additionalProperties: false },
              ),
            ),
          ),
          prerequisites: t.Optional(
            t.Array(
              t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false }),
            ),
          ),
          allEnvironments: t.Optional(t.Boolean()),
          environments: t.Optional(t.Array(t.String())),
        },
        { additionalProperties: false },
      ),
    ),
    official: t.Optional(t.Boolean()),
    monitoringConfig: t.Optional(
      t.Union([
        t.Object(
          {
            datasourceId: t.String(),
            guardrailMetricIds: t.Array(t.String(), { minItems: 1 }),
            signalMetricIds: t.Optional(t.Array(t.String())),
            updateScheduleMinutes: t.Optional(t.Union([t.Number({ minimum: 10 }), t.Null()])),
            monitoringMode: t.Optional(t.UnionEnum(['auto', 'manual'], { default: undefined })),
            autoUpdate: t.Optional(t.Boolean()),
            srmAction: t.Optional(
              t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
            ),
            noTrafficAction: t.Optional(
              t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
            ),
            noTrafficGracePeriodHours: t.Optional(
              t.Union([t.Number({ exclusiveMinimum: 0 }), t.Null()], {
                description:
                  'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
              }),
            ),
            multipleExposureAction: t.Optional(
              t.UnionEnum(['rollback', 'hold', 'warn'], { default: undefined }),
            ),
            exposureQuery: t.Object(
              {
                id: t.String({
                  description: "The ID of one of the data source's assignment queries.",
                }),
                identifierType: t.Union([
                  t.String({
                    description:
                      'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                  }),
                  t.Null(),
                ]),
              },
              {
                additionalProperties: false,
                description:
                  'The assignment query, grouping its ID with the identifier type analyzed on.',
              },
            ),
            exposureQueryId: t.String({
              description: 'Deprecated: use `exposureQuery`.',
              deprecated: true,
            }),
          },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
    lockdownConfig: t.Optional(
      t.Union([
        t.Object(
          { mode: t.UnionEnum(['none', 'locked'], { default: undefined }) },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
    order: t.Number({
      description: 'Manual display order within the org (read-only; managed via the app).',
    }),
  },
  { additionalProperties: false },
)

export const LearningSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    authors: t.Array(t.String()),
    title: t.String(),
    text: t.String(),
    tags: t.Array(t.String()),
    supportingExperimentIds: t.Array(t.String()),
    contradictingExperimentIds: t.Array(t.String()),
    projects: t.Array(t.String()),
    status: t.String(),
    source: t.UnionEnum(['ai', 'manual', 'api'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const HoldoutSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    description: t.String({ maxLength: 10000 }),
    projects: t.Array(t.String(), {
      description: 'Project IDs this Holdout applies to. An empty array means All Projects.',
    }),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    tags: t.Array(t.String()),
    archived: t.Boolean(),
    stage: t.UnionEnum(['draft', 'running', 'analysis-period', 'stopped'], {
      description:
        'Lifecycle stage of the Holdout. Use the start, start-analysis, and stop endpoints to move through the lifecycle.',
      default: undefined,
    }),
    trackingKey: t.String(),
    experimentId: t.String({
      description:
        "ID of the companion experiment that stores this Holdout's analysis. Use it with the experiment results endpoints (e.g. GET /experiments/{experimentId}/results). Pass phase=0 for results across the whole Holdout period, or phase=1 for results limited to the analysis period.",
    }),
    skipAsDefaultHoldout: t.Boolean({
      description:
        'When true, this Holdout is not selected automatically when creating Feature Flags or experiments in Projects assigned to the Holdout.',
    }),
    holdoutSize: t.Number({
      maximum: 0.5,
      exclusiveMinimum: 0,
      description:
        'Proportion of traffic placed in the holdout group (e.g. 0.05 for 5%). An equally sized comparison group is sampled from the remaining traffic for measurement, so 2× this value enters the holdout experiment in total. Must be greater than 0 and at most 0.5.',
    }),
    hashAttribute: t.String({ description: 'Attribute used to assign users to the Holdout.' }),
    targetingCondition: t.String({ description: 'Targeting condition as a JSON string.' }),
    savedGroupTargeting: t.Optional(
      t.Array(
        t.Object(
          {
            match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
            ids: t.Array(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    datasourceId: t.String(),
    assignmentQuery: t.Object(
      {
        id: t.String({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: t.Union([
          t.String({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
          t.Null(),
        ]),
      },
      {
        additionalProperties: false,
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      },
    ),
    assignmentQueryId: t.String({
      description: 'Deprecated: use `assignmentQuery`.',
      deprecated: true,
    }),
    goalMetrics: t.Array(t.String()),
    secondaryMetrics: t.Array(t.String()),
    statsEngine: t.Optional(
      t.UnionEnum(['bayesian', 'frequentist'], {
        description: 'Statistics engine used to analyze this Holdout.',
        default: undefined,
      }),
    ),
    variations: t.Array(
      t.Object(
        {
          variationId: t.String(),
          key: t.String(),
          name: t.String(),
          description: t.Optional(t.String({ maxLength: 10000 })),
        },
        { additionalProperties: false },
      ),
    ),
    environments: t.Record(
      t.String(),
      t.Object(
        {
          enabled: t.Boolean({ description: 'Whether the Holdout is active in this environment.' }),
        },
        { additionalProperties: false },
      ),
      {
        description:
          'Per-environment state, keyed by environment ID. Environments not present are disabled.',
      },
    ),
    linkedFeatures: t.Array(
      t.Object({ id: t.String(), dateAdded: t.Date() }, { additionalProperties: false }),
      {
        description:
          'Feature Flags held out by this Holdout. Manage these through the Feature Flag endpoints.',
      },
    ),
    linkedExperiments: t.Array(
      t.Object({ id: t.String(), dateAdded: t.Date() }, { additionalProperties: false }),
      {
        description:
          'Experiments held out by this Holdout. Manage these through the experiment endpoints.',
      },
    ),
    dateStarted: t.Optional(t.Date()),
    analysisStartDate: t.Optional(
      t.Date({ description: 'When the Holdout entered its analysis period.' }),
    ),
    dateStopped: t.Optional(t.Date()),
    statusUpdateSchedule: t.Optional(
      t.Union([
        t.Object(
          {
            startAt: t.Optional(
              t.Date({
                description:
                  'ISO datetime to move the Holdout from `draft` to `running`. Must be in the future while the Holdout is still a draft.',
              }),
            ),
            startAnalysisPeriodAt: t.Optional(
              t.Date({
                description:
                  'ISO datetime to move the Holdout from `running` to `analysis-period`. Requires `startAt` while the Holdout is still a draft.',
              }),
            ),
            stopAt: t.Optional(
              t.Date({
                description:
                  'ISO datetime to stop the Holdout. Requires `startAnalysisPeriodAt` unless the analysis period has already begun.',
              }),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Automatic stage transitions for the Holdout. Dates must be consecutive: `startAt` before `startAnalysisPeriodAt` before `stopAt`. Send `null` to delete the schedule.',
          },
        ),
        t.Null(),
      ]),
    ),
    nextScheduledStatusUpdate: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.UnionEnum(['start', 'startAnalysisPeriod', 'stop'], { default: undefined }),
            date: t.Date(),
          },
          {
            additionalProperties: false,
            description: 'The next stage transition that will run automatically.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AutoRunSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    source: t.UnionEnum(['cli-wizard', 'skill', 'eppo-import'], { default: undefined }),
    agent: t.Union([t.String(), t.Null()]),
    createdBy: t.Union([t.String({ description: 'Id of the user who ran the wizard' }), t.Null()]),
    metadata: t.Record(
      t.String(),
      t.Union([t.String({ maxLength: 500 }), t.Number(), t.Boolean(), t.Null()]),
      {
        description:
          'What the wizard learned about the environment it ran in — language, packageManager, framework, versions. Open by design; do not rely on any single key being present',
      },
    ),
    artifacts: t.Array(
      t.Object(
        {
          kind: t.UnionEnum(
            [
              'sdk-connection',
              'feature',
              'experiment',
              'attribute',
              'metric',
              'fact-table',
              'saved-group',
              'environment',
              'tag',
            ],
            { default: undefined },
          ),
          id: t.String(),
          label: t.String(),
          by: t.UnionEnum(['developer', 'growthbook'], { default: undefined }),
          detail: t.Union([t.String(), t.Null()]),
          externalId: t.Optional(
            t.Union([
              t.String({
                description: 'Id in the system this was imported from, when it was imported',
              }),
              t.Null(),
            ]),
          ),
          action: t.Optional(
            t.UnionEnum(['created', 'updated', 'existing', 'deleted', 'failed'], {
              description: 'What the run did to this object',
              default: undefined,
            }),
          ),
          dateCreated: t.Date(),
        },
        { additionalProperties: false },
      ),
    ),
    checks: t.Array(
      t.Object(
        { name: t.String({ maxLength: 100 }), ok: t.Boolean(), required: t.Boolean() },
        { additionalProperties: false },
      ),
    ),
    outcome: t.Union([
      t.UnionEnum(['completed', 'partial', 'failed'], { default: undefined }),
      t.Null(),
    ]),
    failureReason: t.Union([t.String(), t.Null()]),
    dateCompleted: t.Union([t.Date(), t.Null()]),
    url: t.String({
      description:
        "Absolute URL of the run's page in the app. Built server-side so callers never guess the app origin",
    }),
  },
  { additionalProperties: false },
)

export const PopulationSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    projects: t.Array(t.String()),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    name: t.String(),
    description: t.String(),
    datasource: t.String(),
    userIdTypes: t.Array(t.String()),
    steps: t.Array(
      t.Object(
        {
          source: t.Object(
            { type: t.Literal('factTable'), factTableId: t.String() },
            { additionalProperties: false },
          ),
          rowFilters: t.Array(
            t.Object(
              {
                operator: t.UnionEnum(
                  [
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
                  ],
                  { default: undefined },
                ),
                column: t.Optional(t.String()),
                values: t.Optional(t.Array(t.String())),
              },
              { additionalProperties: false },
            ),
          ),
          aggregateFilter: t.Optional(
            t.String({
              description:
                'Conditions on each unit\'s total within the queried date range, such as ">=3" or ">=3,<10". Requires aggregateFilterColumn',
            }),
          ),
          aggregateFilterColumn: t.Optional(
            t.String({
              description:
                'Numeric column to total, or "$$count" to count rows. Requires aggregateFilter',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const WebhookSecretSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    key: t.String(),
    description: t.Optional(t.String()),
    allowedOrigins: t.Optional(
      t.Array(t.String(), { description: 'Origins the secret may be sent to. Empty allows any.' }),
    ),
  },
  { additionalProperties: false },
)

export const SdkWebhookSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    name: t.String(),
    endpoint: t.String(),
    sdkConnections: t.Array(t.String()),
    httpMethod: t.UnionEnum(['GET', 'PUT', 'POST', 'DELETE', 'PURGE', 'PATCH'], {
      default: undefined,
    }),
    payloadFormat: t.UnionEnum(
      [
        'standard',
        'standard-no-payload',
        'sdkPayload',
        'edgeConfig',
        'edgeConfigUnescaped',
        'vercelNativeIntegration',
        'none',
      ],
      { default: undefined },
    ),
    payloadKey: t.Optional(t.String()),
    headers: t.Optional(
      t.String({
        description:
          'JSON-encoded object of extra headers. Only returned by GET, to callers who can edit the webhook.',
      }),
    ),
    signingKey: t.Optional(
      t.String({
        description:
          'Used to verify the signature header. Only returned by GET, to callers who can edit the webhook.',
      }),
    ),
    lastSuccess: t.Union([t.Date(), t.Null()]),
    error: t.String(),
    consecutiveFailures: t.Number(),
    disabled: t.Boolean({
      description: 'Set after repeated failures; changing the endpoint clears it',
    }),
    timeoutSeconds: t.Union([t.Integer({ minimum: 1, maximum: 9007199254740991 }), t.Null()], {
      description:
        'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
    }),
  },
  { additionalProperties: false },
)

export const ConfirmationHeldSchema = t.Object(
  { confirmation: ConfirmationSchema, message: t.String() },
  { additionalProperties: false },
)

export const ExperimentSnapshotSchema = t.Object(
  {
    id: t.String(),
    experiment: t.String(),
    status: t.UnionEnum(['queued', 'running', 'success', 'error'], {
      description:
        '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
      default: undefined,
    }),
    error: t.Optional(
      t.String({ description: 'Why the update failed. Present only when "status" is "error"' }),
    ),
    updateScope: t.UnionEnum(['all_metrics', 'new_metrics'], {
      description:
        '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const VisualChangeSchema = t.Object(
  {
    id: t.Optional(t.String()),
    description: t.Optional(t.String()),
    css: t.Optional(t.String()),
    js: t.Optional(t.String()),
    variation: t.String(),
    domMutations: t.Optional(
      t.Array(
        t.Object(
          {
            selector: t.String(),
            action: t.UnionEnum(['append', 'set', 'remove'], { default: undefined }),
            attribute: t.String(),
            value: t.Optional(t.String()),
            parentSelector: t.Optional(t.String()),
            insertBeforeSelector: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const FeatureDefinitionSchema = t.Object(
  {
    defaultValue: t.Union([
      t.String(),
      t.Number(),
      t.Array(t.Unknown()),
      t.Record(t.String(), t.Unknown()),
      t.Null(),
    ]),
    rules: t.Optional(
      t.Array(
        t.Object(
          {
            force: t.Optional(
              t.Union([
                t.String(),
                t.Number(),
                t.Array(t.Unknown()),
                t.Record(t.String(), t.Unknown()),
                t.Null(),
              ]),
            ),
            weights: t.Optional(t.Array(t.Number())),
            variations: t.Optional(
              t.Array(
                t.Union([
                  t.String(),
                  t.Number(),
                  t.Array(t.Unknown()),
                  t.Record(t.String(), t.Unknown()),
                  t.Null(),
                ]),
              ),
            ),
            hashAttribute: t.Optional(t.String()),
            namespace: t.Optional(
              t.Array(t.Union([t.Number(), t.String()]), { minItems: 3, maxItems: 3 }),
            ),
            key: t.Optional(t.String()),
            coverage: t.Optional(t.Number()),
            condition: t.Optional(t.Record(t.String(), t.Unknown())),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const ApiErrorConflictDetailsSchema = t.Object(
  { conflicts: t.Array(t.Unknown()) },
  { additionalProperties: false },
)

export const ApiErrorChecklistIncompleteDetailsSchema = t.Object(
  {
    remainingChecklistItems: t.Array(
      t.Object(
        {
          key: t.String(),
          required: t.Boolean(),
          status: t.UnionEnum(['complete', 'incomplete'], { default: undefined }),
          manual: t.Boolean(),
          reason: t.String(),
          hardBlock: t.Optional(t.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ApiErrorPendingDraftPublishFailedDetailsSchema = t.Object(
  {
    failedFeatureDrafts: t.Array(
      t.Object(
        {
          featureId: t.String(),
          revisionVersion: t.Number(),
          reason: t.UnionEnum(
            ['merge-conflict', 'needs-rebase', 'needs-approval', 'publish-error'],
            { default: undefined },
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ApiErrorInvalidStatusDetailsSchema = t.Object(
  { currentStatus: t.String(), expectedStatuses: t.Array(t.String()) },
  { additionalProperties: false },
)

export const ApiErrorRequiresFullRefreshDetailsSchema = t.Object(
  { reason: t.String() },
  { additionalProperties: false },
)

export const ApiErrorDimensionAlreadyUpToDateDetailsSchema = t.Object(
  { overallResultsAsOf: t.String() },
  { additionalProperties: false },
)

export const ApiErrorMetricsAlreadyUpToDateDetailsSchema = t.Object(
  { latestSnapshotId: t.String({ description: 'The snapshot of the latest Overall Results' }) },
  { additionalProperties: false },
)

export const ApiErrorSnapshotInProgressDetailsSchema = t.Object(
  {
    snapshotId: t.Optional(
      t.String({
        description:
          "The snapshot of the update. Poll it to know its status. Absent when it isn't known",
      }),
    ),
  },
  { additionalProperties: false },
)

export const ApiErrorNewMetricsUpdateUnavailableDetailsSchema = t.Object(
  {
    reason: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const ApiErrorInvalidTrackingKeyDetailsSchema = t.Object(
  { pattern: t.String(), example: t.String() },
  { additionalProperties: false },
)

export const ApiErrorChangesConflictDetailsSchema = t.Object(
  {
    fields: t.Array(t.String()),
    featureIds: t.Array(t.String()),
    urlRedirectIds: t.Array(t.String()),
    visualChangesetIds: t.Array(t.String()),
  },
  { additionalProperties: false },
)

export const ApiErrorUnscopedRuleDetailsSchema = t.Object(
  { ruleIds: t.Array(t.String()) },
  { additionalProperties: false },
)

export const ApiErrorCustomHookErrorDetailsSchema = t.Object(
  {
    hooks: t.Array(
      t.Object(
        {
          hookName: t.String(),
          rejected: t.Boolean(),
          message: t.String(),
          stack: t.Optional(t.String()),
          log: t.Optional(t.String()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const BypassedGatesSchema = t.Object(
  {
    type: t.String({
      description:
        'The gate that was bypassed (e.g. "approval-required", "stale-base", "schema-break").',
    }),
    outcome: t.Literal('bypassed'),
    via: t.UnionEnum(
      [
        'ignoreWarnings',
        'skipSchemaValidation',
        'skipHooks',
        'bypassApprovalPermission',
        'restApiBypassesReviews',
        'revertsBypassApproval',
        'skipChecklist',
      ],
      {
        description:
          "How the gate was bypassed. The value identifies a request field (`ignoreWarnings`, `skipSchemaValidation`, or `skipHooks`), the caller's permission (`bypassApprovalPermission`), or an organization setting (`restApiBypassesReviews`, or `revertsBypassApproval` on a revert).",
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const FeaturesSchema = t.Record(
  t.String(),
  t.Object(
    {
      featureId: t.String({ description: 'The feature key' }),
      isStale: t.Boolean({
        description:
          'Whether the feature is considered stale overall (all enabled environments are stale). Always false when neverStale is true.',
      }),
      staleReason: t.Union(
        [
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          t.Null(),
        ],
        {
          description:
            "Reason for the feature's stale or non-stale status. `never-stale` when stale detection is disabled. Non-stale reasons: `recently-updated`, `active-draft`, `has-dependents`, `temp-rollout` (a rule serves a recently stopped experiment's released variation). Stale reasons: `no-rules`, `rules-one-sided`, `abandoned-draft`, `toggled-off`, `old-temp-rollout` (the environment only serves the released variation of an experiment stopped more than 30 days ago). Null when non-stale with no single cause (see staleByEnv).\n",
        },
      ),
      neverStale: t.Boolean({
        description: 'When true the feature is permanently excluded from stale detection.',
      }),
      staleByEnv: t.Optional(
        t.Record(
          t.String(),
          t.Object(
            {
              isStale: t.Boolean({ description: 'Whether this environment is stale' }),
              reason: t.Union(
                [
                  t.UnionEnum(
                    [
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
                    ],
                    { default: undefined },
                  ),
                  t.Null(),
                ],
                { description: 'Reason for the stale status in this environment' },
              ),
              evaluatesTo: t.Optional(
                t.String({
                  description:
                    'The deterministic value this feature evaluates to in this environment. Uses the same raw string encoding as `feature.defaultValue`. Only present when the value is deterministic or the environment is toggled off.\n',
                }),
              ),
              tempRollout: t.Optional(
                t.UnionEnum(['temp-rollout', 'old-temp-rollout'], {
                  description:
                    "Present when a reachable rule still serves a stopped experiment's released variation (a temporary rollout that can be cleaned up). `old-temp-rollout` once the experiment has been stopped for more than 30 days.\n",
                  default: undefined,
                }),
              ),
            },
            { additionalProperties: false },
          ),
          {
            description:
              'Per-environment staleness breakdown, keyed by environment ID. Present when environments exist and neverStale is false.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  {
    description:
      'Map of feature ID to stale status. Only requested features that were found and readable are included.',
  },
)

export const ConflictsSchema = t.Object(
  {
    name: t.String(),
    key: t.String(),
    resolved: t.Boolean(),
    base: t.String(),
    live: t.String(),
    revision: t.String(),
  },
  { additionalProperties: false },
)

export const ResultSchema = t.Object(
  {
    defaultValue: t.Optional(t.String()),
    rules: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              description: t.String({ maxLength: 10000 }),
              condition: t.Optional(t.String()),
              id: t.String(),
              allEnvironments: t.Boolean(),
              environments: t.Optional(t.Array(t.String())),
              allProjects: t.Optional(t.Boolean()),
              projects: t.Optional(t.Array(t.String())),
              enabled: t.Optional(t.Boolean()),
              scheduleRules: t.Optional(
                t.Array(
                  t.Object(
                    { timestamp: t.Union([t.String(), t.Null()]), enabled: t.Boolean() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: t.Optional(
                t.Array(
                  t.Object(
                    {
                      match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                      ids: t.Array(t.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: t.Optional(
                t.Array(
                  t.Object(
                    { id: t.String(), condition: t.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: t.Optional(
                t.UnionEnum(['none', 'schedule', 'ramp'], { default: undefined }),
              ),
              type: t.Literal('force'),
              value: t.String(),
              sparse: t.Optional(t.Boolean()),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              description: t.String({ maxLength: 10000 }),
              condition: t.Optional(t.String()),
              id: t.String(),
              allEnvironments: t.Boolean(),
              environments: t.Optional(t.Array(t.String())),
              allProjects: t.Optional(t.Boolean()),
              projects: t.Optional(t.Array(t.String())),
              enabled: t.Optional(t.Boolean()),
              scheduleRules: t.Optional(
                t.Array(
                  t.Object(
                    { timestamp: t.Union([t.String(), t.Null()]), enabled: t.Boolean() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: t.Optional(
                t.Array(
                  t.Object(
                    {
                      match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                      ids: t.Array(t.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: t.Optional(
                t.Array(
                  t.Object(
                    { id: t.String(), condition: t.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: t.Optional(
                t.UnionEnum(['none', 'schedule', 'ramp'], { default: undefined }),
              ),
              type: t.Literal('rollout'),
              value: t.String(),
              sparse: t.Optional(t.Boolean()),
              coverage: t.Number(),
              hashAttribute: t.String(),
              fallbackAttribute: t.Optional(t.String()),
              seed: t.Optional(t.String()),
              hashVersion: t.Optional(t.Union([t.Literal(1), t.Literal(2)])),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              description: t.String({ maxLength: 10000 }),
              condition: t.Optional(t.String()),
              id: t.String(),
              allEnvironments: t.Boolean(),
              environments: t.Optional(t.Array(t.String())),
              allProjects: t.Optional(t.Boolean()),
              projects: t.Optional(t.Array(t.String())),
              enabled: t.Optional(t.Boolean()),
              scheduleRules: t.Optional(
                t.Array(
                  t.Object(
                    { timestamp: t.Union([t.String(), t.Null()]), enabled: t.Boolean() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: t.Optional(
                t.Array(
                  t.Object(
                    {
                      match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                      ids: t.Array(t.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: t.Optional(
                t.Array(
                  t.Object(
                    { id: t.String(), condition: t.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: t.Optional(
                t.UnionEnum(['none', 'schedule', 'ramp'], { default: undefined }),
              ),
              type: t.Literal('experiment'),
              experimentType: t.Optional(
                t.UnionEnum(['standard', 'multi-armed-bandit'], { default: undefined }),
              ),
              hypothesis: t.Optional(t.String()),
              trackingKey: t.String(),
              hashAttribute: t.String(),
              fallbackAttribute: t.Optional(t.String()),
              hashVersion: t.Optional(t.Number()),
              disableStickyBucketing: t.Optional(t.Boolean()),
              bucketVersion: t.Optional(t.Number()),
              minBucketVersion: t.Optional(t.Number()),
              namespace: t.Optional(
                t.Union([
                  t.Object(
                    {
                      enabled: t.Boolean(),
                      name: t.String(),
                      range: t.Tuple([t.Number(), t.Number()]),
                      format: t.Optional(t.Literal('legacy')),
                    },
                    { additionalProperties: false },
                  ),
                  t.Object(
                    {
                      enabled: t.Boolean(),
                      name: t.String(),
                      ranges: t.Array(t.Tuple([t.Number(), t.Number()])),
                      hashAttribute: t.Optional(t.String()),
                      hashVersion: t.Optional(t.Number()),
                      format: t.Literal('multiRange'),
                    },
                    { additionalProperties: false },
                  ),
                ]),
              ),
              coverage: t.Optional(t.Number()),
              datasource: t.Optional(t.String()),
              exposureQueryId: t.Optional(t.String()),
              goalMetrics: t.Optional(t.Array(t.String())),
              secondaryMetrics: t.Optional(t.Array(t.String())),
              guardrailMetrics: t.Optional(t.Array(t.String())),
              activationMetric: t.Optional(t.String()),
              segment: t.Optional(t.String()),
              skipPartialData: t.Optional(t.Boolean()),
              values: t.Array(
                t.Object(
                  { value: t.String(), weight: t.Number(), name: t.Optional(t.String()) },
                  { additionalProperties: false },
                ),
              ),
              regressionAdjustmentEnabled: t.Optional(t.Boolean()),
              sequentialTestingEnabled: t.Optional(t.Boolean()),
              sequentialTestingTuningParameter: t.Optional(t.Number()),
              statsEngine: t.Optional(
                t.UnionEnum(['bayesian', 'frequentist'], { default: undefined }),
              ),
              banditStage: t.Optional(
                t.UnionEnum(['explore', 'exploit', 'paused'], { default: undefined }),
              ),
              banditStageDateStarted: t.Optional(t.Unknown()),
              banditScheduleValue: t.Optional(t.Number()),
              banditScheduleUnit: t.Optional(
                t.UnionEnum(['hours', 'days'], { default: undefined }),
              ),
              banditBurnInValue: t.Optional(t.Number()),
              banditBurnInUnit: t.Optional(t.UnionEnum(['hours', 'days'], { default: undefined })),
              banditConversionWindowValue: t.Optional(t.Union([t.Number(), t.Null()])),
              banditConversionWindowUnit: t.Optional(
                t.Union([t.UnionEnum(['hours', 'days'], { default: undefined }), t.Null()]),
              ),
              templateId: t.Optional(t.String()),
              customFields: t.Optional(t.Record(t.String(), t.Unknown())),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              description: t.String({ maxLength: 10000 }),
              condition: t.Optional(t.String()),
              id: t.String(),
              allEnvironments: t.Boolean(),
              environments: t.Optional(t.Array(t.String())),
              allProjects: t.Optional(t.Boolean()),
              projects: t.Optional(t.Array(t.String())),
              enabled: t.Optional(t.Boolean()),
              scheduleRules: t.Optional(
                t.Array(
                  t.Object(
                    { timestamp: t.Union([t.String(), t.Null()]), enabled: t.Boolean() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: t.Optional(
                t.Array(
                  t.Object(
                    {
                      match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                      ids: t.Array(t.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: t.Optional(
                t.Array(
                  t.Object(
                    { id: t.String(), condition: t.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: t.Optional(
                t.UnionEnum(['none', 'schedule', 'ramp'], { default: undefined }),
              ),
              type: t.Literal('experiment-ref'),
              experimentId: t.String(),
              variations: t.Array(
                t.Object(
                  { variationId: t.String(), value: t.String() },
                  { additionalProperties: false },
                ),
              ),
              sparse: t.Optional(t.Boolean()),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              description: t.String({ maxLength: 10000 }),
              condition: t.Optional(t.String()),
              id: t.String(),
              allEnvironments: t.Boolean(),
              environments: t.Optional(t.Array(t.String())),
              allProjects: t.Optional(t.Boolean()),
              projects: t.Optional(t.Array(t.String())),
              enabled: t.Optional(t.Boolean()),
              scheduleRules: t.Optional(
                t.Array(
                  t.Object(
                    { timestamp: t.Union([t.String(), t.Null()]), enabled: t.Boolean() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: t.Optional(
                t.Array(
                  t.Object(
                    {
                      match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                      ids: t.Array(t.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: t.Optional(
                t.Array(
                  t.Object(
                    { id: t.String(), condition: t.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: t.Optional(
                t.UnionEnum(['none', 'schedule', 'ramp'], { default: undefined }),
              ),
              type: t.Literal('contextual-bandit-ref'),
              contextualBanditId: t.String(),
              variations: t.Array(
                t.Object(
                  { variationId: t.String(), value: t.String() },
                  { additionalProperties: false },
                ),
              ),
            },
            { additionalProperties: false },
          ),
          t.Object(
            {
              description: t.String({ maxLength: 10000 }),
              condition: t.Optional(t.String()),
              id: t.String(),
              allEnvironments: t.Boolean(),
              environments: t.Optional(t.Array(t.String())),
              allProjects: t.Optional(t.Boolean()),
              projects: t.Optional(t.Array(t.String())),
              enabled: t.Optional(t.Boolean()),
              scheduleRules: t.Optional(
                t.Array(
                  t.Object(
                    { timestamp: t.Union([t.String(), t.Null()]), enabled: t.Boolean() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              savedGroups: t.Optional(
                t.Array(
                  t.Object(
                    {
                      match: t.UnionEnum(['all', 'none', 'any'], { default: undefined }),
                      ids: t.Array(t.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
              prerequisites: t.Optional(
                t.Array(
                  t.Object(
                    { id: t.String(), condition: t.String() },
                    { additionalProperties: false },
                  ),
                ),
              ),
              scheduleType: t.Optional(
                t.UnionEnum(['none', 'schedule', 'ramp'], { default: undefined }),
              ),
              type: t.Literal('safe-rollout'),
              controlValue: t.String(),
              variationValue: t.String(),
              safeRolloutId: t.String(),
              status: t.UnionEnum(['running', 'rolled-back', 'released', 'stopped'], {
                default: 'running',
              }),
              hashAttribute: t.String(),
              seed: t.String(),
              trackingKey: t.String(),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    environmentsEnabled: t.Optional(t.Record(t.String(), t.Boolean())),
    prerequisites: t.Optional(
      t.Array(t.Object({ id: t.String(), condition: t.String() }, { additionalProperties: false })),
    ),
    archived: t.Optional(t.Boolean()),
    metadata: t.Optional(
      t.Object(
        { releaseType: t.Optional(t.String()), riskLevel: t.Optional(t.String()) },
        { additionalProperties: t.Unknown() },
      ),
    ),
    holdout: t.Optional(
      t.Union([
        t.Object({ id: t.String(), value: t.String() }, { additionalProperties: false }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const LogSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          "Log entry ID. Use a `Comment` entry's id with the PUT/DELETE log endpoints to edit or delete an owned comment. Absent on legacy entries stored inline on the revision.",
      }),
    ),
    action: t.String({
      description:
        'Entry type — content edits (e.g. "add rule", "edit defaultValue", "rebase"), review lifecycle events ("Review Requested", "Approved", "Requested Changes"), comments ("Comment"), or other audit events.',
    }),
    subject: t.String(),
    value: t.String({ description: 'JSON-encoded payload for the entry' }),
    timestamp: t.Date(),
    user: t.Union([EventUserSchema, t.Null()]),
  },
  { additionalProperties: false },
)

export const ChecklistItemsSchema = t.Object(
  {
    key: t.String(),
    required: t.Boolean(),
    status: t.UnionEnum(['complete', 'incomplete'], { default: undefined }),
    manual: t.Boolean(),
    reason: t.String(),
    hardBlock: t.Optional(
      t.Boolean({
        description:
          'When true, this item cannot be bypassed with `skipChecklist` — the experiment cannot be started until it is resolved.',
      }),
    ),
    featureId: t.Optional(t.String({ description: 'The linked Feature Flag the item is about.' })),
  },
  { additionalProperties: false },
)

export const GatesSchema = t.Object(
  {
    key: t.String({
      description:
        'The checklist item, or `rampLocked:<featureId>` for a linked Feature Flag a ramp locks.',
    }),
    type: t.String({
      description:
        'Gate kind: "checklist-item", "approval-required", "merge-conflict", "unrelated-draft-changes", "permission-denied" or "ramp-locked".',
    }),
    featureId: t.Optional(
      t.String({ description: 'The linked Feature Flag whose authority decides this gate.' }),
    ),
    severity: t.UnionEnum(['blocker', 'warning'], { default: undefined }),
    messages: t.Array(t.String()),
    override: t.Union([
      t.String({
        description: 'Request flag that gets past this gate on retry, if any (`skipChecklist`).',
      }),
      t.Null(),
    ]),
    requiresPermission: t.Union([
      t.String({
        description: "Permission on the linked Feature Flag's Project that bypasses this gate.",
      }),
      t.Null(),
    ]),
    resolution: t.Union(
      [
        t.Object(
          { action: t.String(), method: t.String(), path: t.String() },
          { additionalProperties: false },
        ),
        t.Null(),
      ],
      { description: 'A route that resolves the gate.' },
    ),
  },
  { additionalProperties: false },
)

export const PublishedFeatureDraftsSchema = t.Object(
  { featureId: t.String(), revisionVersion: t.Number() },
  { additionalProperties: false },
)

export const SnapshotSchema = t.Object(
  {
    id: t.String(),
    experiment: t.String(),
    status: t.UnionEnum(['queued', 'running', 'success', 'error'], {
      description:
        '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
      default: undefined,
    }),
    error: t.Optional(
      t.String({ description: 'Why the update failed. Present only when "status" is "error"' }),
    ),
    updateScope: t.UnionEnum(['all_metrics', 'new_metrics'], {
      description:
        '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ScreenshotSchema = t.Object(
  {
    path: t.String({ description: 'URL or path to the uploaded screenshot' }),
    description: t.String({ description: 'Description of the screenshot' }),
  },
  { additionalProperties: false },
)

export const ExperimentsSchema = t.Object(
  { id: t.String(), name: t.String() },
  { additionalProperties: false },
)

export const CurrentLeafWeightsSchema = t.Object(
  {
    leafId: t.Integer({ maximum: 9007199254740991 }),
    condition: t.Record(t.String(), t.Unknown()),
    weights: t.Array(
      t.Object({ variationId: t.String(), weight: t.Number() }, { additionalProperties: false }),
    ),
  },
  { additionalProperties: false },
)

export const SnapshotsSchema = t.Object(
  {
    id: t.String(),
    contextualBandit: t.String(),
    status: t.UnionEnum(['pending', 'running', 'success', 'error', 'partial'], {
      default: undefined,
    }),
    weightsWereUpdated: t.Optional(t.Boolean()),
    contextualBanditEventId: t.Optional(t.Union([t.String(), t.Null()])),
    error: t.Optional(t.String()),
    dateCreated: t.String(),
  },
  { additionalProperties: false },
)

export const EventsSchema = t.Object(
  {
    id: t.String(),
    contextualBandit: t.String(),
    snapshotId: t.String(),
    weightsWereUpdated: t.Boolean(),
    degreesOfFreedom: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    dateCreated: t.String(),
  },
  { additionalProperties: false },
)

export const ExperimentResults2Schema = t.Object(
  {
    experimentId: t.String(),
    experimentName: t.String(),
    status: t.String(),
    result: t.Optional(t.String({ description: 'Result of the experiment, set when stopped' })),
    date: t.String(),
    datasourceId: t.String(),
    variations: t.Array(
      t.Object(
        {
          variationId: t.String(),
          variationName: t.String(),
          users: t.Optional(t.Number()),
          value: t.Optional(t.Number()),
          mean: t.Optional(t.Number()),
          lift: t.Optional(
            t.Number({ description: 'Relative uplift mean for this variation, if available' }),
          ),
          effectStandardError: t.Optional(
            t.Number({ description: 'Standard error of `lift`, if available' }),
          ),
          ci: t.Optional(t.Tuple([t.Number(), t.Number()])),
          pValue: t.Optional(t.Number()),
          chanceToWin: t.Optional(t.Number()),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const TablesSchema = t.Object(
  { database: t.String(), schema: t.String(), table: t.String(), columnCount: t.Number() },
  { additionalProperties: false },
)

export const ResultsSchema = t.Object(
  {
    entityType: t.UnionEnum(['feature', 'saved-group', 'config', 'constant', 'sdk-connection'], {
      default: undefined,
    }),
    id: t.String({ description: 'The identifier used in the request.' }),
    version: t.Integer({ maximum: 9007199254740991 }),
    revisionId: t.String({ description: "The revision's id (`rev_…` or `frev_…`)." }),
    status: t.UnionEnum(['published', 'would-publish'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const SuppressedSchema = t.Object(
  { error: t.Optional(t.String()), warnings: t.Optional(t.Array(t.String())) },
  {
    additionalProperties: false,
    description:
      'Outcomes the previous state produced too, which Incremental Changes Only would hide on a real save',
  },
)

export const VersionsSchema = t.Object(
  {
    auditId: t.String({ description: 'Identifier for this version, used to revert to it' }),
    event: t.String({ description: 'The audit event that produced this version (create/update)' }),
    dateCreated: t.Date(),
    userName: t.Optional(t.String()),
    userEmail: t.Optional(t.String()),
    customHook: CustomHookSchema,
  },
  { additionalProperties: false },
)

export const UpdatedMemberSchema = t.Object(
  {
    id: t.String(),
    role: t.String(),
    environments: t.Array(t.String()),
    limitAccessByEnvironment: t.Boolean(),
    additionalRoles: t.Optional(
      t.Array(
        t.Object(
          {
            role: t.String(),
            environments: t.Array(t.String()),
            limitAccessByEnvironment: t.Optional(t.Boolean()),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
        },
      ),
    ),
    projectRoles: t.Optional(
      t.Array(
        t.Object(
          {
            project: t.String(),
            role: t.String(),
            limitAccessByEnvironment: t.Boolean(),
            environments: t.Array(t.String()),
            additionalRoles: t.Optional(
              t.Array(
                t.Object(
                  {
                    role: t.String(),
                    environments: t.Array(t.String()),
                    limitAccessByEnvironment: t.Optional(t.Boolean()),
                  },
                  { additionalProperties: false },
                ),
                {
                  description:
                    'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const ApprovalFlowsSchema = t.Object(
  {
    savedGroups: t.Array(SavedGroupApprovalRuleSchema),
    sdkConnections: t.Array(SdkConnectionApprovalRuleSchema),
  },
  { additionalProperties: false },
)

export const MonitoringSchema = t.Object(
  {
    enabled: t.Boolean(),
    monitoringMode: t.UnionEnum(['auto', 'manual'], { default: undefined }),
    autoUpdate: t.Boolean(),
    effectiveAutoUpdate: t.Boolean(),
    blockedReason: t.Optional(t.Union([t.String(), t.Null()])),
    currentStepMonitored: t.Boolean(),
    nextSnapshotAt: t.Optional(t.Union([t.String(), t.Null()])),
    safeRolloutId: t.Optional(
      t.Union([
        t.String({ description: 'Internal ID of the linked monitoring experiment.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const HealthSummarySchema = t.Object(
  {
    safeToAdvance: t.Boolean({
      description:
        "True only when every hold condition is cleared: the step interval has elapsed, any required approval has been granted, min sample size is met, and all monitored metrics are within bounds. Equivalent to `decision === 'advance'`.",
    }),
    decision: t.UnionEnum(['advance', 'hold', 'rollback', 'pause'], {
      description:
        'Current evaluator decision for the active step. Incorporates all hold conditions (timing, approval, min sample, metric health). When monitoring data is not yet available, the evaluator returns `hold` with a descriptive `decisionReason`.',
      default: undefined,
    }),
    decisionReason: t.Optional(
      t.String({ description: 'Human-readable reason for a hold, rollback, or pause decision.' }),
    ),
    signals: t.Array(
      t.UnionEnum(
        [
          'guardrail-failing',
          'signal-regression',
          'srm',
          'multiple-exposures',
          'no-traffic',
          'below-min-sample',
          'healthy',
          'awaiting-data',
        ],
        { default: undefined },
      ),
      {
        description:
          'All active health signals, not just the top-priority one. Useful for surfacing multiple concurrent issues (e.g. SRM + guardrail failing simultaneously). `healthy` is the sole entry when no issues are detected.',
      },
    ),
    snapshotAt: t.Optional(
      t.String({ description: 'ISO timestamp of the most recent successful analysis snapshot.' }),
    ),
    traffic: t.Optional(
      t.Object(
        {
          totalUsers: t.Number({ description: 'Total unique users across all variations.' }),
          variationUnits: t.Array(t.Number(), {
            description:
              'Per-variation user counts. Index 0 = baseline arm (users continuing to see the existing behavior — either the configured control value on a v1 safe rollout, or users passed through to subsequent rules / feature default on a v2 monitored ramp). Index 1 = treatment arm (users exposed to the new rollout value).',
          }),
          srm: t.Optional(
            t.Object(
              {
                pValue: t.Number({ description: 'SRM p-value from the traffic query.' }),
                status: t.UnionEnum(['ok', 'failing'], {
                  description:
                    '`failing` when p-value is below the org SRM threshold, indicating a traffic imbalance.',
                  default: undefined,
                }),
              },
              { additionalProperties: false },
            ),
          ),
          multipleExposures: t.Optional(
            t.Object(
              {
                count: t.Number({ description: 'Number of users exposed to both variations.' }),
                percent: t.Number({
                  description: 'Fraction of total users with multiple exposures (0–1).',
                }),
                status: t.UnionEnum(['ok', 'warning'], { default: undefined }),
              },
              { additionalProperties: false },
            ),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Traffic health from the latest snapshot. Absent when no snapshot has been taken yet.',
        },
      ),
    ),
    metrics: t.Record(
      t.String(),
      t.Object(
        {
          id: t.String({ description: 'Metric ID.' }),
          name: t.Optional(
            t.String({
              description:
                'Human-readable metric name. Absent if the metric definition has been deleted.',
            }),
          ),
          status: t.UnionEnum(['failing', 'within-bounds', 'not-enough-data'], {
            description:
              '`failing` = statistically significant regression; `within-bounds` = no significant harm detected; `not-enough-data` = insufficient data to evaluate.',
            default: undefined,
          }),
          role: t.UnionEnum(['guardrail', 'signal'], {
            description:
              'Whether this metric is a guardrail (triggers rollback on loss) or a signal (triggers hold on loss).',
            default: undefined,
          }),
          relativeLift: t.Optional(
            t.Number({
              description:
                'Expected relative lift of the treatment arm vs the baseline arm (e.g. 0.05 = +5%). See `traffic.variationUnits` for what each arm represents.',
            }),
          ),
          absoluteLift: t.Optional(
            t.Number({
              description:
                'Absolute difference in conversion rate between the treatment and baseline arms.',
            }),
          ),
          ciHarmBound: t.Optional(
            t.Number({
              description:
                'One-tailed CI bound in the direction of potential harm. For normal metrics (higher is better) this is the lower CI bound; for inverse metrics (lower is better, e.g. errors, latency) this is the upper CI bound. Values further from zero in the harmful direction indicate greater potential regression.',
            }),
          ),
          pValue: t.Optional(
            t.Number({
              description:
                'Two-sided p-value for the metric effect. Only present when the stats engine produces a frequentist result.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      {
        description:
          'Per-metric health keyed by metric ID. Only includes metrics configured as guardrails or signals on this schedule.',
      },
    ),
  },
  {
    additionalProperties: false,
    description:
      'Populated when monitoring is enabled and analysis data is available. Contains the current evaluator decision, aggregate traffic health, and per-metric status with effect sizes.',
  },
)

export const FeatureDraftPublishFailuresSchema = t.Object(
  { featureId: t.String(), revisionVersion: t.Number(), reason: t.String() },
  { additionalProperties: false },
)

export const ColumnsSchema = t.Object(
  { column: t.String(), name: t.String(), datatype: t.String() },
  { additionalProperties: false },
)

export const MetricsSchema = t.Object(
  { metricId: t.String(), metricType: t.String(), needsUnit: t.Boolean() },
  { additionalProperties: false },
)

export const ValuesSchema = t.Record(t.String(), t.Array(t.String()))

export const LearningsSchema = t.Object(
  {
    id: t.String(),
    dateCreated: t.Date(),
    dateUpdated: t.Date(),
    owner: t.String({
      description:
        'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
    }),
    ownerEmail: t.Optional(
      t.String({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      }),
    ),
    authors: t.Array(t.String()),
    title: t.String(),
    text: t.String(),
    tags: t.Array(t.String()),
    supportingExperimentIds: t.Array(t.String()),
    contradictingExperimentIds: t.Array(t.String()),
    projects: t.Array(t.String()),
    status: t.String(),
    source: t.UnionEnum(['ai', 'manual', 'api'], { default: undefined }),
    similarity: t.Number({ description: 'Cosine similarity of the learning to the query (0-1)' }),
  },
  { additionalProperties: false },
)
