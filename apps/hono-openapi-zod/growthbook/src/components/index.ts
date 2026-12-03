import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ScheduleRuleSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({
        description: 'Whether the rule should be enabled or disabled at the specified timestamp.',
      }),
    timestamp: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'ISO timestamp when the rule should activate.' }),
  })
  .meta({ ref: 'ScheduleRule' })

export type ScheduleRule = z.infer<typeof ScheduleRuleSchema>

export const FeatureForceRuleSchema = z
  .intersection(
    z
      .strictObject({
        description: z.string().max(10000),
        condition: z.string().exactOptional(),
        id: z.string(),
        enabled: z.boolean(),
        scheduleRules: z
          .array(ScheduleRuleSchema)
          .meta({
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          })
          .exactOptional(),
        scheduleType: z
          .enum(['none', 'schedule', 'ramp'])
          .meta({
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          })
          .exactOptional(),
        rampScheduleId: z
          .string()
          .meta({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          })
          .exactOptional(),
        savedGroupTargeting: z
          .array(
            z.strictObject({
              matchType: z.enum(['all', 'any', 'none']),
              savedGroups: z.array(z.string()),
            }),
          )
          .exactOptional(),
        prerequisites: z
          .array(
            z.strictObject({
              id: z.string().meta({ description: 'Feature ID of the prerequisite' }),
              condition: z.string(),
            }),
          )
          .exactOptional(),
        allProjects: z
          .boolean()
          .meta({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description:
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      }),
    z.strictObject({
      type: z.literal('force'),
      value: z.string(),
      sparse: z
        .boolean()
        .meta({
          description:
            "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'FeatureForceRule' })

export type FeatureForceRule = z.infer<typeof FeatureForceRuleSchema>

export const FeatureRolloutRuleSchema = z
  .intersection(
    z
      .strictObject({
        description: z.string().max(10000),
        condition: z.string().exactOptional(),
        id: z.string(),
        enabled: z.boolean(),
        scheduleRules: z
          .array(ScheduleRuleSchema)
          .meta({
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          })
          .exactOptional(),
        scheduleType: z
          .enum(['none', 'schedule', 'ramp'])
          .meta({
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          })
          .exactOptional(),
        rampScheduleId: z
          .string()
          .meta({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          })
          .exactOptional(),
        savedGroupTargeting: z
          .array(
            z.strictObject({
              matchType: z.enum(['all', 'any', 'none']),
              savedGroups: z.array(z.string()),
            }),
          )
          .exactOptional(),
        prerequisites: z
          .array(
            z.strictObject({
              id: z.string().meta({ description: 'Feature ID of the prerequisite' }),
              condition: z.string(),
            }),
          )
          .exactOptional(),
        allProjects: z
          .boolean()
          .meta({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description:
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      }),
    z.strictObject({
      type: z.literal('rollout'),
      value: z.string(),
      sparse: z
        .boolean()
        .meta({
          description:
            "JSON features only. When true, `value` is a partial object merged onto the feature's default value instead of replacing it.",
        })
        .exactOptional(),
      coverage: z.number().min(0).max(1),
      hashAttribute: z.string(),
      fallbackAttribute: z
        .string()
        .meta({
          description:
            'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
        })
        .exactOptional(),
      seed: z
        .string()
        .meta({ description: 'Optional seed for the hash function; defaults to the rule id' })
        .exactOptional(),
      hashVersion: z
        .union([z.literal(1), z.literal(2)])
        .meta({
          description:
            'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'FeatureRolloutRule' })

export type FeatureRolloutRule = z.infer<typeof FeatureRolloutRuleSchema>

export const FeatureExperimentRuleSchema = z
  .intersection(
    z
      .strictObject({
        description: z.string().max(10000),
        condition: z.string().exactOptional(),
        id: z.string(),
        enabled: z.boolean(),
        scheduleRules: z
          .array(ScheduleRuleSchema)
          .meta({
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          })
          .exactOptional(),
        scheduleType: z
          .enum(['none', 'schedule', 'ramp'])
          .meta({
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          })
          .exactOptional(),
        rampScheduleId: z
          .string()
          .meta({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          })
          .exactOptional(),
        savedGroupTargeting: z
          .array(
            z.strictObject({
              matchType: z.enum(['all', 'any', 'none']),
              savedGroups: z.array(z.string()),
            }),
          )
          .exactOptional(),
        prerequisites: z
          .array(
            z.strictObject({
              id: z.string().meta({ description: 'Feature ID of the prerequisite' }),
              condition: z.string(),
            }),
          )
          .exactOptional(),
        allProjects: z
          .boolean()
          .meta({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description:
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      }),
    z.strictObject({
      type: z.literal('experiment'),
      trackingKey: z.string().exactOptional(),
      hashAttribute: z.string().exactOptional(),
      fallbackAttribute: z.string().exactOptional(),
      disableStickyBucketing: z.boolean().exactOptional(),
      bucketVersion: z.number().exactOptional(),
      minBucketVersion: z.number().exactOptional(),
      namespace: z
        .strictObject({
          enabled: z.boolean(),
          name: z.string(),
          range: z.array(z.number()).length(2),
        })
        .exactOptional(),
      coverage: z.number().min(0).max(1).exactOptional(),
      value: z
        .array(
          z.strictObject({
            value: z.string(),
            weight: z.number(),
            name: z.string().exactOptional(),
          }),
        )
        .meta({ description: 'Variation values with weights' })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'FeatureExperimentRule' })

export type FeatureExperimentRule = z.infer<typeof FeatureExperimentRuleSchema>

export const FeatureExperimentRefRuleSchema = z
  .intersection(
    z
      .strictObject({
        description: z.string().max(10000),
        condition: z.string().exactOptional(),
        id: z.string(),
        enabled: z.boolean(),
        scheduleRules: z
          .array(ScheduleRuleSchema)
          .meta({
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          })
          .exactOptional(),
        scheduleType: z
          .enum(['none', 'schedule', 'ramp'])
          .meta({
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          })
          .exactOptional(),
        rampScheduleId: z
          .string()
          .meta({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          })
          .exactOptional(),
        savedGroupTargeting: z
          .array(
            z.strictObject({
              matchType: z.enum(['all', 'any', 'none']),
              savedGroups: z.array(z.string()),
            }),
          )
          .exactOptional(),
        prerequisites: z
          .array(
            z.strictObject({
              id: z.string().meta({ description: 'Feature ID of the prerequisite' }),
              condition: z.string(),
            }),
          )
          .exactOptional(),
        allProjects: z
          .boolean()
          .meta({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description:
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      }),
    z.strictObject({
      type: z.literal('experiment-ref'),
      variations: z.array(z.strictObject({ value: z.string(), variationId: z.string() })),
      experimentId: z.string(),
      sparse: z
        .boolean()
        .meta({
          description:
            "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'FeatureExperimentRefRule' })

export type FeatureExperimentRefRule = z.infer<typeof FeatureExperimentRefRuleSchema>

export const FeatureContextualBanditRefRuleSchema = z
  .intersection(
    z
      .strictObject({
        description: z.string().max(10000),
        condition: z.string().exactOptional(),
        id: z.string(),
        enabled: z.boolean(),
        scheduleRules: z
          .array(ScheduleRuleSchema)
          .meta({
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          })
          .exactOptional(),
        scheduleType: z
          .enum(['none', 'schedule', 'ramp'])
          .meta({
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          })
          .exactOptional(),
        rampScheduleId: z
          .string()
          .meta({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          })
          .exactOptional(),
        savedGroupTargeting: z
          .array(
            z.strictObject({
              matchType: z.enum(['all', 'any', 'none']),
              savedGroups: z.array(z.string()),
            }),
          )
          .exactOptional(),
        prerequisites: z
          .array(
            z.strictObject({
              id: z.string().meta({ description: 'Feature ID of the prerequisite' }),
              condition: z.string(),
            }),
          )
          .exactOptional(),
        allProjects: z
          .boolean()
          .meta({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description:
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      }),
    z.strictObject({
      type: z.literal('contextual-bandit-ref'),
      variations: z.array(z.strictObject({ value: z.string(), variationId: z.string() })),
      contextualBanditId: z.string(),
    }),
  )
  .meta({ ref: 'FeatureContextualBanditRefRule' })

export type FeatureContextualBanditRefRule = z.infer<typeof FeatureContextualBanditRefRuleSchema>

export const FeatureSafeRolloutRuleSchema = z
  .intersection(
    z
      .strictObject({
        description: z.string().max(10000),
        condition: z.string().exactOptional(),
        id: z.string(),
        enabled: z.boolean(),
        scheduleRules: z
          .array(ScheduleRuleSchema)
          .meta({
            description:
              'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
            deprecated: true,
          })
          .exactOptional(),
        scheduleType: z
          .enum(['none', 'schedule', 'ramp'])
          .meta({
            description:
              'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
          })
          .exactOptional(),
        rampScheduleId: z
          .string()
          .meta({
            description:
              'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
          })
          .exactOptional(),
        savedGroupTargeting: z
          .array(
            z.strictObject({
              matchType: z.enum(['all', 'any', 'none']),
              savedGroups: z.array(z.string()),
            }),
          )
          .exactOptional(),
        prerequisites: z
          .array(
            z.strictObject({
              id: z.string().meta({ description: 'Feature ID of the prerequisite' }),
              condition: z.string(),
            }),
          )
          .exactOptional(),
        allProjects: z
          .boolean()
          .meta({
            description:
              'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description:
              'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Common fields shared by all feature rule types. Specific rule types extend\nthis base with their own required properties (value, coverage, etc.).\n',
      }),
    z.strictObject({
      type: z.literal('safe-rollout'),
      controlValue: z.string(),
      variationValue: z.string(),
      seed: z.string().exactOptional(),
      hashAttribute: z.string().exactOptional(),
      trackingKey: z.string().exactOptional(),
      safeRolloutId: z.string().exactOptional(),
      status: z.enum(['running', 'released', 'rolled-back', 'stopped']).exactOptional(),
    }),
  )
  .meta({ ref: 'FeatureSafeRolloutRule' })

export type FeatureSafeRolloutRule = z.infer<typeof FeatureSafeRolloutRuleSchema>

export const FeatureRuleV1Schema = z
  .union([
    FeatureForceRuleSchema,
    FeatureRolloutRuleSchema,
    FeatureExperimentRuleSchema,
    FeatureExperimentRefRuleSchema,
    FeatureContextualBanditRefRuleSchema,
    FeatureSafeRolloutRuleSchema,
  ])
  .meta({ ref: 'FeatureRuleV1' })

export type FeatureRuleV1 = z.infer<typeof FeatureRuleV1Schema>

export const FeatureEnvironmentV1Schema = z
  .strictObject({
    enabled: z.boolean(),
    defaultValue: z.string(),
    rules: z.array(FeatureRuleV1Schema),
    definition: z
      .string()
      .meta({ description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)' })
      .exactOptional(),
    draft: z
      .strictObject({
        enabled: z.boolean(),
        defaultValue: z.string(),
        rules: z.array(FeatureRuleV1Schema),
        definition: z
          .string()
          .meta({
            description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'FeatureEnvironmentV1' })

export type FeatureEnvironmentV1 = z.infer<typeof FeatureEnvironmentV1Schema>

export const FeatureV1Schema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    archived: z.boolean(),
    description: z.string().max(10000),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    project: z.string(),
    targetingAllProjects: z.boolean().exactOptional(),
    targetingProjects: z.array(z.string()).exactOptional(),
    valueType: z.enum(['boolean', 'string', 'number', 'json']),
    defaultValue: z.string(),
    baseConfig: z
      .string()
      .nullable()
      .meta({
        description:
          'Key of the config backing this flag ("Config mode"), or null. The config supplies the base JSON and schema. The internal `@config:` directive is scrubbed from values; `@const:` references are preserved. (v2 additionally exposes per-rule config fields.)',
      })
      .exactOptional(),
    defaultValueConfig: z
      .string()
      .nullable()
      .meta({
        description:
          "Config within `baseConfig`'s family that the default value resolves to (a descendant), or null when the default uses `baseConfig` directly.",
      })
      .exactOptional(),
    tags: z.array(z.string()),
    environments: z.record(z.string(), FeatureEnvironmentV1Schema),
    prerequisites: z
      .array(z.string())
      .meta({ description: 'Feature IDs. Each feature must evaluate to `true`' })
      .exactOptional(),
    revision: z.strictObject({
      id: z
        .string()
        .meta({ description: "Stable id of the feature's live revision." })
        .exactOptional(),
      version: z.int(),
      comment: z.string(),
      date: z.iso.datetime({ offset: true }),
      createdBy: z.string(),
      publishedBy: z.string(),
    }),
    customFields: z.record(z.string(), z.any()).exactOptional(),
    holdout: z
      .union([
        z.strictObject({
          id: z.string().meta({ description: 'Holdout ID' }),
          value: z
            .string()
            .meta({
              description: 'The feature value assigned to users in the holdout treatment group',
            }),
        }),
        z.null(),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'FeatureV1' })

export type FeatureV1 = z.infer<typeof FeatureV1Schema>

export const PaginationFieldsSchema = z
  .strictObject({
    limit: z.int(),
    offset: z.int(),
    count: z.int(),
    total: z.int(),
    hasMore: z.boolean(),
    nextOffset: z.int().nullable(),
  })
  .meta({ ref: 'PaginationFields' })

export type PaginationFields = z.infer<typeof PaginationFieldsSchema>

export const FeatureRevisionV1Schema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
      }),
    featureId: z.string().meta({ description: 'The feature this revision belongs to' }),
    baseVersion: z.int(),
    version: z.int(),
    comment: z.string(),
    date: z.iso.datetime({ offset: true }),
    status: z.string(),
    createdBy: z.string().exactOptional(),
    publishedBy: z.string().exactOptional(),
    defaultValue: z
      .string()
      .meta({ description: 'The default value at the time this revision was created' })
      .exactOptional(),
    rules: z.record(z.string(), z.array(FeatureRuleV1Schema)),
    definitions: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
          }),
      )
      .exactOptional(),
    environmentsEnabled: z
      .record(z.string(), z.boolean())
      .meta({
        description:
          'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
      })
      .exactOptional(),
    envPrerequisites: z
      .record(
        z.string(),
        z.array(
          z.strictObject({
            id: z.string().meta({ description: 'Feature ID' }),
            condition: z.string(),
          }),
        ),
      )
      .meta({
        description:
          'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
      })
      .exactOptional(),
    prerequisites: z
      .array(
        z.strictObject({
          id: z.string().meta({ description: 'Feature ID' }),
          condition: z.string(),
        }),
      )
      .meta({
        description:
          'Feature-level prerequisites captured in this revision (only present when prerequisite gating is enabled)',
      })
      .exactOptional(),
    metadata: z
      .strictObject({
        description: z.string().max(10000).exactOptional(),
        owner: z
          .string()
          .meta({
            description:
              'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
          })
          .exactOptional(),
        project: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        neverStale: z.boolean().exactOptional(),
        valueType: z.string().exactOptional(),
        jsonSchema: z
          .strictObject({
            schemaType: z.enum(['schema', 'simple']).exactOptional(),
            schema: z.string().exactOptional(),
            simple: z.record(z.string(), z.any()).exactOptional(),
            date: z.iso.datetime({ offset: true }).exactOptional(),
            enabled: z.boolean().exactOptional(),
          })
          .exactOptional(),
        customFields: z.record(z.string(), z.any()).exactOptional(),
        baseConfig: z.string().nullable().exactOptional(),
      })
      .meta({
        description:
          'Metadata fields captured in this revision (only present when metadata gating is enabled)',
      })
      .exactOptional(),
    rampActions: z
      .array(
        z.xor([
          z.strictObject({
            mode: z.literal('create'),
            name: z.string().exactOptional(),
            environment: z.string().nullable().exactOptional(),
            templateId: z.string().exactOptional(),
            startActions: z
              .array(
                z.strictObject({
                  targetType: z.literal('feature-rule').exactOptional(),
                  targetId: z.string().exactOptional(),
                  patch: z.strictObject({
                    ruleId: z.string().exactOptional(),
                    coverage: z
                      .union([z.number().min(0).max(1), z.null()])
                      .meta({
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      })
                      .exactOptional(),
                    condition: z.string().nullable().exactOptional(),
                    savedGroups: z
                      .union([
                        z.array(
                          z.strictObject({
                            match: z.enum(['all', 'none', 'any']),
                            ids: z.array(z.string()),
                          }),
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    prerequisites: z
                      .union([
                        z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                        z.null(),
                      ])
                      .exactOptional(),
                    allEnvironments: z.boolean().nullable().exactOptional(),
                    environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                    force: z
                      .any()
                      .meta({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      })
                      .exactOptional(),
                    enabled: z.boolean().nullable().exactOptional(),
                    hashAttribute: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                      })
                      .exactOptional(),
                    seed: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Hash seed for a promoted force rule. Defaults to the rule id.',
                      })
                      .exactOptional(),
                    hashVersion: z
                      .union([z.union([z.literal(1), z.literal(2)]), z.null()])
                      .meta({
                        description:
                          'Hash algorithm version for a promoted force rule. Defaults to 2.',
                      })
                      .exactOptional(),
                  }),
                }),
              )
              .exactOptional(),
            steps: z
              .array(
                z.strictObject({
                  interval: z.union([z.number().gt(0), z.null()]),
                  actions: z
                    .array(
                      z.strictObject({
                        targetType: z.literal('feature-rule').exactOptional(),
                        targetId: z.string().exactOptional(),
                        patch: z.strictObject({
                          ruleId: z.string().exactOptional(),
                          coverage: z
                            .union([z.number().min(0).max(1), z.null()])
                            .meta({
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            })
                            .exactOptional(),
                          condition: z.string().nullable().exactOptional(),
                          savedGroups: z
                            .union([
                              z.array(
                                z.strictObject({
                                  match: z.enum(['all', 'none', 'any']),
                                  ids: z.array(z.string()),
                                }),
                              ),
                              z.null(),
                            ])
                            .exactOptional(),
                          prerequisites: z
                            .union([
                              z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                              z.null(),
                            ])
                            .exactOptional(),
                          allEnvironments: z.boolean().nullable().exactOptional(),
                          environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                          force: z
                            .any()
                            .meta({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            })
                            .exactOptional(),
                          enabled: z.boolean().nullable().exactOptional(),
                        }),
                      }),
                    )
                    .exactOptional(),
                  approvalNotes: z.string().nullable().exactOptional(),
                  monitored: z.boolean().exactOptional(),
                  holdConditions: z
                    .strictObject({
                      minSampleSize: z.int().gt(0).exactOptional(),
                      requiresApproval: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            endActions: z
              .array(
                z.strictObject({
                  targetType: z.literal('feature-rule').exactOptional(),
                  targetId: z.string().exactOptional(),
                  patch: z.strictObject({
                    ruleId: z.string().exactOptional(),
                    coverage: z
                      .union([z.number().min(0).max(1), z.null()])
                      .meta({
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      })
                      .exactOptional(),
                    condition: z.string().nullable().exactOptional(),
                    savedGroups: z
                      .union([
                        z.array(
                          z.strictObject({
                            match: z.enum(['all', 'none', 'any']),
                            ids: z.array(z.string()),
                          }),
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    prerequisites: z
                      .union([
                        z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                        z.null(),
                      ])
                      .exactOptional(),
                    allEnvironments: z.boolean().nullable().exactOptional(),
                    environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                    force: z
                      .any()
                      .meta({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      })
                      .exactOptional(),
                    enabled: z.boolean().nullable().exactOptional(),
                  }),
                }),
              )
              .exactOptional(),
            startDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
              })
              .exactOptional(),
            cutoffDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
              })
              .exactOptional(),
            ruleId: z.string(),
            monitoringConfig: z
              .strictObject({
                datasourceId: z.string(),
                guardrailMetricIds: z.array(z.string()).min(1),
                signalMetricIds: z.array(z.string()).exactOptional(),
                updateScheduleMinutes: z.union([z.number().min(10), z.null()]).exactOptional(),
                monitoringMode: z.enum(['auto', 'manual']).exactOptional(),
                autoUpdate: z.boolean().exactOptional(),
                srmAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                noTrafficAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                noTrafficGracePeriodHours: z
                  .union([z.number().gt(0), z.null()])
                  .meta({
                    description:
                      'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                  })
                  .exactOptional(),
                multipleExposureAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                exposureQuery: z
                  .strictObject({
                    id: z
                      .string()
                      .meta({
                        description: "The ID of one of the data source's assignment queries.",
                      }),
                    identifierType: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                      }),
                  })
                  .meta({
                    description:
                      'The assignment query, grouping its ID with the identifier type analyzed on.',
                  }),
                exposureQueryId: z
                  .string()
                  .meta({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
              })
              .exactOptional(),
            lockdownConfig: z.strictObject({ mode: z.enum(['none', 'locked']) }).exactOptional(),
            requiresStartApproval: z.boolean().nullable().exactOptional(),
          }),
          z.strictObject({
            name: z.string().exactOptional(),
            environment: z.string().nullable().exactOptional(),
            templateId: z.string().exactOptional(),
            startActions: z
              .array(
                z.strictObject({
                  targetType: z.literal('feature-rule').exactOptional(),
                  targetId: z.string().exactOptional(),
                  patch: z.strictObject({
                    ruleId: z.string().exactOptional(),
                    coverage: z
                      .union([z.number().min(0).max(1), z.null()])
                      .meta({
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      })
                      .exactOptional(),
                    condition: z.string().nullable().exactOptional(),
                    savedGroups: z
                      .union([
                        z.array(
                          z.strictObject({
                            match: z.enum(['all', 'none', 'any']),
                            ids: z.array(z.string()),
                          }),
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    prerequisites: z
                      .union([
                        z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                        z.null(),
                      ])
                      .exactOptional(),
                    allEnvironments: z.boolean().nullable().exactOptional(),
                    environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                    force: z
                      .any()
                      .meta({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      })
                      .exactOptional(),
                    enabled: z.boolean().nullable().exactOptional(),
                    hashAttribute: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                      })
                      .exactOptional(),
                    seed: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Hash seed for a promoted force rule. Defaults to the rule id.',
                      })
                      .exactOptional(),
                    hashVersion: z
                      .union([z.union([z.literal(1), z.literal(2)]), z.null()])
                      .meta({
                        description:
                          'Hash algorithm version for a promoted force rule. Defaults to 2.',
                      })
                      .exactOptional(),
                  }),
                }),
              )
              .exactOptional(),
            steps: z
              .array(
                z.strictObject({
                  interval: z.union([z.number().gt(0), z.null()]),
                  actions: z
                    .array(
                      z.strictObject({
                        targetType: z.literal('feature-rule').exactOptional(),
                        targetId: z.string().exactOptional(),
                        patch: z.strictObject({
                          ruleId: z.string().exactOptional(),
                          coverage: z
                            .union([z.number().min(0).max(1), z.null()])
                            .meta({
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            })
                            .exactOptional(),
                          condition: z.string().nullable().exactOptional(),
                          savedGroups: z
                            .union([
                              z.array(
                                z.strictObject({
                                  match: z.enum(['all', 'none', 'any']),
                                  ids: z.array(z.string()),
                                }),
                              ),
                              z.null(),
                            ])
                            .exactOptional(),
                          prerequisites: z
                            .union([
                              z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                              z.null(),
                            ])
                            .exactOptional(),
                          allEnvironments: z.boolean().nullable().exactOptional(),
                          environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                          force: z
                            .any()
                            .meta({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            })
                            .exactOptional(),
                          enabled: z.boolean().nullable().exactOptional(),
                        }),
                      }),
                    )
                    .exactOptional(),
                  approvalNotes: z.string().nullable().exactOptional(),
                  monitored: z.boolean().exactOptional(),
                  holdConditions: z
                    .strictObject({
                      minSampleSize: z.int().gt(0).exactOptional(),
                      requiresApproval: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            endActions: z
              .array(
                z.strictObject({
                  targetType: z.literal('feature-rule').exactOptional(),
                  targetId: z.string().exactOptional(),
                  patch: z.strictObject({
                    ruleId: z.string().exactOptional(),
                    coverage: z
                      .union([z.number().min(0).max(1), z.null()])
                      .meta({
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      })
                      .exactOptional(),
                    condition: z.string().nullable().exactOptional(),
                    savedGroups: z
                      .union([
                        z.array(
                          z.strictObject({
                            match: z.enum(['all', 'none', 'any']),
                            ids: z.array(z.string()),
                          }),
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    prerequisites: z
                      .union([
                        z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                        z.null(),
                      ])
                      .exactOptional(),
                    allEnvironments: z.boolean().nullable().exactOptional(),
                    environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                    force: z
                      .any()
                      .meta({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      })
                      .exactOptional(),
                    enabled: z.boolean().nullable().exactOptional(),
                  }),
                }),
              )
              .exactOptional(),
            startDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
              })
              .exactOptional(),
            cutoffDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
              })
              .exactOptional(),
            ruleId: z.string(),
            monitoringConfig: z
              .strictObject({
                datasourceId: z.string(),
                guardrailMetricIds: z.array(z.string()).min(1),
                signalMetricIds: z.array(z.string()).exactOptional(),
                updateScheduleMinutes: z.union([z.number().min(10), z.null()]).exactOptional(),
                monitoringMode: z.enum(['auto', 'manual']).exactOptional(),
                autoUpdate: z.boolean().exactOptional(),
                srmAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                noTrafficAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                noTrafficGracePeriodHours: z
                  .union([z.number().gt(0), z.null()])
                  .meta({
                    description:
                      'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                  })
                  .exactOptional(),
                multipleExposureAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                exposureQuery: z
                  .strictObject({
                    id: z
                      .string()
                      .meta({
                        description: "The ID of one of the data source's assignment queries.",
                      }),
                    identifierType: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                      }),
                  })
                  .meta({
                    description:
                      'The assignment query, grouping its ID with the identifier type analyzed on.',
                  }),
                exposureQueryId: z
                  .string()
                  .meta({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
              })
              .exactOptional(),
            lockdownConfig: z.strictObject({ mode: z.enum(['none', 'locked']) }).exactOptional(),
            requiresStartApproval: z.boolean().nullable().exactOptional(),
            mode: z.literal('update'),
            rampScheduleId: z.string(),
          }),
          z.strictObject({
            mode: z.literal('detach'),
            rampScheduleId: z.string(),
            ruleId: z.string(),
            deleteScheduleWhenEmpty: z.boolean().exactOptional(),
          }),
        ]),
      )
      .meta({
        description:
          'Pending ramp schedule actions that will be applied when this draft is published',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FeatureRevisionV1' })

export type FeatureRevisionV1 = z.infer<typeof FeatureRevisionV1Schema>

export const FeatureWithRevisionsV1Schema = z
  .intersection(
    FeatureV1Schema,
    z.strictObject({ revisions: z.array(FeatureRevisionV1Schema).exactOptional() }),
  )
  .meta({ ref: 'FeatureWithRevisionsV1' })

export type FeatureWithRevisionsV1 = z.infer<typeof FeatureWithRevisionsV1Schema>

export const FeatureBaseRuleSchema = z
  .strictObject({
    description: z.string().max(10000),
    condition: z.string().exactOptional(),
    id: z.string(),
    enabled: z.boolean(),
    scheduleRules: z
      .array(ScheduleRuleSchema)
      .meta({
        description:
          'Deprecated: use [PUT /features/{id}/revisions/{version}/rules/{ruleId}/ramp-schedule](#operation/putFeatureRevisionRuleRampScheduleV2) with no steps and a start or end date. Still accepted.',
        deprecated: true,
      })
      .exactOptional(),
    scheduleType: z
      .enum(['none', 'schedule', 'ramp'])
      .meta({
        description:
          'UI hint for which scheduling mode is active:\n- `none` – no schedule\n- `schedule` – simple time-based enable/disable via `scheduleRules`\n- `ramp` – multi-step ramp-up controlled by an associated RampSchedule document\n',
      })
      .exactOptional(),
    rampScheduleId: z
      .string()
      .meta({
        description:
          'ID of the active RampSchedule document controlling this rule. Present when `scheduleType` is `ramp` and a live schedule exists.',
      })
      .exactOptional(),
    savedGroupTargeting: z
      .array(
        z.strictObject({
          matchType: z.enum(['all', 'any', 'none']),
          savedGroups: z.array(z.string()),
        }),
      )
      .exactOptional(),
    prerequisites: z
      .array(
        z.strictObject({
          id: z.string().meta({ description: 'Feature ID of the prerequisite' }),
          condition: z.string(),
        }),
      )
      .exactOptional(),
    allProjects: z
      .boolean()
      .meta({
        description:
          'When true (the default) the rule applies to every project the feature is delivered to. When false the rule is limited to `projects`.',
      })
      .exactOptional(),
    projects: z
      .array(z.string())
      .meta({
        description:
          'Project IDs this rule is scoped to when `allProjects` is false. An empty array scopes the rule to no project.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FeatureBaseRule' })

export type FeatureBaseRule = z.infer<typeof FeatureBaseRuleSchema>

export const FeatureRuleV2Schema = z
  .intersection(
    z.union([
      z.intersection(
        FeatureForceRuleSchema,
        z.strictObject({
          config: z
            .string()
            .nullable()
            .meta({
              description:
                'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
            })
            .exactOptional(),
        }),
      ),
      z.intersection(
        FeatureRolloutRuleSchema,
        z.strictObject({
          config: z
            .string()
            .nullable()
            .meta({
              description:
                'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
            })
            .exactOptional(),
        }),
      ),
      FeatureExperimentRuleSchema,
      z.intersection(
        FeatureBaseRuleSchema,
        z.strictObject({
          type: z.literal('experiment-ref'),
          variations: z.array(
            z.strictObject({
              value: z.string(),
              variationId: z.string(),
              config: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                })
                .exactOptional(),
            }),
          ),
          experimentId: z.string(),
          sparse: z
            .boolean()
            .meta({
              description:
                "JSON features only. When true, each variation `value` is a partial object merged onto the feature's default value instead of replacing it.",
            })
            .exactOptional(),
        }),
      ),
      z.intersection(
        FeatureBaseRuleSchema,
        z.strictObject({
          type: z.literal('contextual-bandit-ref'),
          variations: z.array(
            z.strictObject({
              value: z.string(),
              variationId: z.string(),
              config: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Key of the config backing this value, or null when the value is not config-backed. The config supplies the base JSON (and its schema); the value is an override patch merged on top.',
                })
                .exactOptional(),
            }),
          ),
          contextualBanditId: z.string(),
        }),
      ),
      FeatureSafeRolloutRuleSchema,
    ]),
    z.strictObject({
      allEnvironments: z
        .boolean()
        .meta({
          description:
            'When true the rule applies to all environments. When false only the environments listed in `environments` receive the rule.',
        }),
      environments: z
        .array(z.string())
        .meta({
          description:
            'The environment IDs this rule is active in. Populated when `allEnvironments` is false.',
        })
        .exactOptional(),
      pendingRamp: z
        .enum(['create', 'detach'])
        .meta({
          description:
            'Present on draft revisions only. "create" means a ramp schedule will be created for this rule on publish. "detach" means an existing live ramp schedule will be removed on publish. Use PUT/DELETE .../rules/{ruleId}/ramp-schedule to modify.',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'FeatureRuleV2' })

export type FeatureRuleV2 = z.infer<typeof FeatureRuleV2Schema>

export const FeatureEnvironmentV2Schema = z
  .strictObject({
    enabled: z.boolean(),
    defaultValue: z.string(),
    definition: z
      .string()
      .meta({ description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)' })
      .exactOptional(),
  })
  .meta({ ref: 'FeatureEnvironmentV2' })

export type FeatureEnvironmentV2 = z.infer<typeof FeatureEnvironmentV2Schema>

export const EventUserSchema = z
  .strictObject({
    type: z
      .enum(['dashboard', 'api_key', 'system'])
      .meta({
        description:
          '`dashboard` (signed-in member), `api_key` (API key or personal access token) or `system`',
      }),
    id: z
      .string()
      .meta({ description: "The member's user ID. Absent for an organization API key" })
      .exactOptional(),
    apiKey: z
      .string()
      .meta({ description: "The API key's ID, when the action came through one" })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The member's name, or the organization API key's name" })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The member's email. Absent for an organization API key" })
      .exactOptional(),
    requestedBy: z
      .strictObject({ id: z.string(), name: z.string(), email: z.string() })
      .meta({ description: 'The member named with `X-GrowthBook-Requested-By`' })
      .exactOptional(),
    assumedRole: z
      .boolean()
      .meta({ description: "Whether the key assumed the named member's role" })
      .exactOptional(),
  })
  .meta({ description: 'Who performed an action' })
  .meta({ ref: 'EventUser' })

export type EventUser = z.infer<typeof EventUserSchema>

export const FeatureRevisionSummarySchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: "Stable id of the feature's live revision." })
      .exactOptional(),
    version: z.int(),
    comment: z.string(),
    date: z.iso.datetime({ offset: true }),
    createdBy: EventUserSchema.exactOptional(),
    publishedBy: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'FeatureRevisionSummary' })

export type FeatureRevisionSummary = z.infer<typeof FeatureRevisionSummarySchema>

export const FeatureV2Schema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    archived: z.boolean(),
    description: z.string().max(10000),
    owner: z
      .string()
      .meta({
        description:
          'The userId or email address of the owner. If an email address is provided, it will be used to look up the userId of the matching organization member. If an ID is provided, it will be validated as existing in the organization.',
      }),
    project: z.string(),
    targetingAllProjects: z.boolean().exactOptional(),
    targetingProjects: z.array(z.string()).exactOptional(),
    valueType: z.enum(['boolean', 'string', 'number', 'json']),
    defaultValue: z.string(),
    baseConfig: z
      .string()
      .nullable()
      .meta({
        description:
          'Key of the config backing this flag ("Config mode"). Requires `valueType: "json"` and a live config. The config supplies the base JSON and schema; `defaultValue` and rule values are override patches on top. null or omitted for a plain flag.',
      })
      .exactOptional(),
    defaultValueConfig: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
      })
      .exactOptional(),
    tags: z.array(z.string()),
    rules: z
      .array(FeatureRuleV2Schema)
      .meta({
        description:
          'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
      }),
    environments: z
      .record(z.string(), FeatureEnvironmentV2Schema)
      .meta({
        description:
          'Per-environment enabled state and SDK payload. Rules are on the top-level `rules` field.',
      }),
    prerequisites: z
      .array(z.string())
      .meta({ description: 'Feature IDs. Each feature must evaluate to `true`' })
      .exactOptional(),
    revision: FeatureRevisionSummarySchema,
    customFields: z.record(z.string(), z.any()).exactOptional(),
    holdout: z
      .union([
        z.strictObject({
          id: z.string().meta({ description: 'Holdout ID' }),
          value: z
            .string()
            .meta({
              description: 'The feature value assigned to users in the holdout treatment group',
            }),
        }),
        z.null(),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'FeatureV2' })

export type FeatureV2 = z.infer<typeof FeatureV2Schema>

export const FeatureRevisionV2Schema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          'Stable revision id. Newer revisions carry opaque ids; older ones a derived `frev_<version>_<featureId>` form. Both work wherever revision ids are accepted.',
      }),
    featureId: z.string().meta({ description: 'The feature this revision belongs to' }),
    baseVersion: z.int(),
    version: z.int(),
    comment: z.string(),
    date: z.iso.datetime({ offset: true }),
    status: z.string(),
    createdBy: EventUserSchema.exactOptional(),
    publishedBy: EventUserSchema.exactOptional(),
    defaultValue: z
      .string()
      .meta({
        description:
          'The default value at the time this revision was created. When the feature is in Config mode, this is the JSON override patch merged on top of the config (its own keys win); otherwise it is the full value.',
      })
      .exactOptional(),
    defaultValueConfig: z
      .string()
      .nullable()
      .meta({
        description:
          "Optional. A config within `baseConfig`'s family that the default value resolves to instead of `baseConfig` itself. null or omitted means the default is `baseConfig`. The default is exactly this config and carries no overrides of its own.",
      })
      .exactOptional(),
    rules: z
      .array(FeatureRuleV2Schema)
      .meta({
        description:
          'Unified rules array. Each rule carries its own environment scope via `allEnvironments` / `environments`.',
      }),
    definitions: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description: 'A JSON stringified [FeatureDefinition](#tag/FeatureDefinition_model)',
          }),
      )
      .exactOptional(),
    environmentsEnabled: z
      .record(z.string(), z.boolean())
      .meta({
        description:
          'Per-environment enabled state captured in this revision (only present when kill-switch gating is enabled)',
      })
      .exactOptional(),
    envPrerequisites: z
      .record(
        z.string(),
        z.array(
          z.strictObject({
            id: z.string().meta({ description: 'Feature ID of the prerequisite boolean flag' }),
          }),
        ),
      )
      .meta({
        description:
          'Per-environment prerequisites captured in this revision (only present when prerequisite gating is enabled)',
      })
      .exactOptional(),
    prerequisites: z
      .array(
        z.strictObject({
          id: z.string().meta({ description: 'Feature ID of the prerequisite boolean flag' }),
        }),
      )
      .meta({
        description:
          'Feature-level prerequisites captured in this revision. Each entry is a boolean flag ID that must evaluate to true for this flag to be active for a given user.',
      })
      .exactOptional(),
    metadata: z
      .strictObject({
        description: z.string().max(10000).exactOptional(),
        owner: z
          .string()
          .meta({
            description:
              'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
          })
          .exactOptional(),
        project: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        neverStale: z.boolean().exactOptional(),
        valueType: z.string().exactOptional(),
        jsonSchema: z
          .strictObject({
            schemaType: z.enum(['schema', 'simple']).exactOptional(),
            schema: z.string().exactOptional(),
            simple: z.record(z.string(), z.any()).exactOptional(),
            date: z.iso.datetime({ offset: true }).exactOptional(),
            enabled: z.boolean().exactOptional(),
          })
          .exactOptional(),
        customFields: z.record(z.string(), z.any()).exactOptional(),
        baseConfig: z.string().nullable().exactOptional(),
      })
      .meta({
        description:
          'Metadata fields captured in this revision (only present when metadata gating is enabled)',
      })
      .exactOptional(),
    rampActions: z
      .array(
        z.xor([
          z.strictObject({
            mode: z.literal('create'),
            name: z.string().exactOptional(),
            environment: z.string().nullable().exactOptional(),
            templateId: z.string().exactOptional(),
            startActions: z
              .array(
                z.strictObject({
                  targetType: z.literal('feature-rule').exactOptional(),
                  targetId: z.string().exactOptional(),
                  patch: z.strictObject({
                    ruleId: z.string().exactOptional(),
                    coverage: z
                      .union([z.number().min(0).max(1), z.null()])
                      .meta({
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      })
                      .exactOptional(),
                    condition: z.string().nullable().exactOptional(),
                    savedGroups: z
                      .union([
                        z.array(
                          z.strictObject({
                            match: z.enum(['all', 'none', 'any']),
                            ids: z.array(z.string()),
                          }),
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    prerequisites: z
                      .union([
                        z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                        z.null(),
                      ])
                      .exactOptional(),
                    allEnvironments: z.boolean().nullable().exactOptional(),
                    environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                    force: z
                      .any()
                      .meta({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      })
                      .exactOptional(),
                    enabled: z.boolean().nullable().exactOptional(),
                    hashAttribute: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                      })
                      .exactOptional(),
                    seed: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Hash seed for a promoted force rule. Defaults to the rule id.',
                      })
                      .exactOptional(),
                    hashVersion: z
                      .union([z.union([z.literal(1), z.literal(2)]), z.null()])
                      .meta({
                        description:
                          'Hash algorithm version for a promoted force rule. Defaults to 2.',
                      })
                      .exactOptional(),
                  }),
                }),
              )
              .exactOptional(),
            steps: z
              .array(
                z.strictObject({
                  interval: z.union([z.number().gt(0), z.null()]),
                  actions: z
                    .array(
                      z.strictObject({
                        targetType: z.literal('feature-rule').exactOptional(),
                        targetId: z.string().exactOptional(),
                        patch: z.strictObject({
                          ruleId: z.string().exactOptional(),
                          coverage: z
                            .union([z.number().min(0).max(1), z.null()])
                            .meta({
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            })
                            .exactOptional(),
                          condition: z.string().nullable().exactOptional(),
                          savedGroups: z
                            .union([
                              z.array(
                                z.strictObject({
                                  match: z.enum(['all', 'none', 'any']),
                                  ids: z.array(z.string()),
                                }),
                              ),
                              z.null(),
                            ])
                            .exactOptional(),
                          prerequisites: z
                            .union([
                              z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                              z.null(),
                            ])
                            .exactOptional(),
                          allEnvironments: z.boolean().nullable().exactOptional(),
                          environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                          force: z
                            .any()
                            .meta({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            })
                            .exactOptional(),
                          enabled: z.boolean().nullable().exactOptional(),
                        }),
                      }),
                    )
                    .exactOptional(),
                  approvalNotes: z.string().nullable().exactOptional(),
                  monitored: z.boolean().exactOptional(),
                  holdConditions: z
                    .strictObject({
                      minSampleSize: z.int().gt(0).exactOptional(),
                      requiresApproval: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            endActions: z
              .array(
                z.strictObject({
                  targetType: z.literal('feature-rule').exactOptional(),
                  targetId: z.string().exactOptional(),
                  patch: z.strictObject({
                    ruleId: z.string().exactOptional(),
                    coverage: z
                      .union([z.number().min(0).max(1), z.null()])
                      .meta({
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      })
                      .exactOptional(),
                    condition: z.string().nullable().exactOptional(),
                    savedGroups: z
                      .union([
                        z.array(
                          z.strictObject({
                            match: z.enum(['all', 'none', 'any']),
                            ids: z.array(z.string()),
                          }),
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    prerequisites: z
                      .union([
                        z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                        z.null(),
                      ])
                      .exactOptional(),
                    allEnvironments: z.boolean().nullable().exactOptional(),
                    environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                    force: z
                      .any()
                      .meta({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      })
                      .exactOptional(),
                    enabled: z.boolean().nullable().exactOptional(),
                  }),
                }),
              )
              .exactOptional(),
            startDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
              })
              .exactOptional(),
            cutoffDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
              })
              .exactOptional(),
            ruleId: z.string(),
            monitoringConfig: z
              .strictObject({
                datasourceId: z.string(),
                guardrailMetricIds: z.array(z.string()).min(1),
                signalMetricIds: z.array(z.string()).exactOptional(),
                updateScheduleMinutes: z.union([z.number().min(10), z.null()]).exactOptional(),
                monitoringMode: z.enum(['auto', 'manual']).exactOptional(),
                autoUpdate: z.boolean().exactOptional(),
                srmAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                noTrafficAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                noTrafficGracePeriodHours: z
                  .union([z.number().gt(0), z.null()])
                  .meta({
                    description:
                      'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                  })
                  .exactOptional(),
                multipleExposureAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                exposureQuery: z
                  .strictObject({
                    id: z
                      .string()
                      .meta({
                        description: "The ID of one of the data source's assignment queries.",
                      }),
                    identifierType: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                      }),
                  })
                  .meta({
                    description:
                      'The assignment query, grouping its ID with the identifier type analyzed on.',
                  }),
                exposureQueryId: z
                  .string()
                  .meta({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
              })
              .exactOptional(),
            lockdownConfig: z.strictObject({ mode: z.enum(['none', 'locked']) }).exactOptional(),
            requiresStartApproval: z.boolean().nullable().exactOptional(),
          }),
          z.strictObject({
            name: z.string().exactOptional(),
            environment: z.string().nullable().exactOptional(),
            templateId: z.string().exactOptional(),
            startActions: z
              .array(
                z.strictObject({
                  targetType: z.literal('feature-rule').exactOptional(),
                  targetId: z.string().exactOptional(),
                  patch: z.strictObject({
                    ruleId: z.string().exactOptional(),
                    coverage: z
                      .union([z.number().min(0).max(1), z.null()])
                      .meta({
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      })
                      .exactOptional(),
                    condition: z.string().nullable().exactOptional(),
                    savedGroups: z
                      .union([
                        z.array(
                          z.strictObject({
                            match: z.enum(['all', 'none', 'any']),
                            ids: z.array(z.string()),
                          }),
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    prerequisites: z
                      .union([
                        z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                        z.null(),
                      ])
                      .exactOptional(),
                    allEnvironments: z.boolean().nullable().exactOptional(),
                    environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                    force: z
                      .any()
                      .meta({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      })
                      .exactOptional(),
                    enabled: z.boolean().nullable().exactOptional(),
                    hashAttribute: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
                      })
                      .exactOptional(),
                    seed: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Hash seed for a promoted force rule. Defaults to the rule id.',
                      })
                      .exactOptional(),
                    hashVersion: z
                      .union([z.union([z.literal(1), z.literal(2)]), z.null()])
                      .meta({
                        description:
                          'Hash algorithm version for a promoted force rule. Defaults to 2.',
                      })
                      .exactOptional(),
                  }),
                }),
              )
              .exactOptional(),
            steps: z
              .array(
                z.strictObject({
                  interval: z.union([z.number().gt(0), z.null()]),
                  actions: z
                    .array(
                      z.strictObject({
                        targetType: z.literal('feature-rule').exactOptional(),
                        targetId: z.string().exactOptional(),
                        patch: z.strictObject({
                          ruleId: z.string().exactOptional(),
                          coverage: z
                            .union([z.number().min(0).max(1), z.null()])
                            .meta({
                              description:
                                'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                            })
                            .exactOptional(),
                          condition: z.string().nullable().exactOptional(),
                          savedGroups: z
                            .union([
                              z.array(
                                z.strictObject({
                                  match: z.enum(['all', 'none', 'any']),
                                  ids: z.array(z.string()),
                                }),
                              ),
                              z.null(),
                            ])
                            .exactOptional(),
                          prerequisites: z
                            .union([
                              z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                              z.null(),
                            ])
                            .exactOptional(),
                          allEnvironments: z.boolean().nullable().exactOptional(),
                          environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                          force: z
                            .any()
                            .meta({
                              description:
                                'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                            })
                            .exactOptional(),
                          enabled: z.boolean().nullable().exactOptional(),
                        }),
                      }),
                    )
                    .exactOptional(),
                  approvalNotes: z.string().nullable().exactOptional(),
                  monitored: z.boolean().exactOptional(),
                  holdConditions: z
                    .strictObject({
                      minSampleSize: z.int().gt(0).exactOptional(),
                      requiresApproval: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            endActions: z
              .array(
                z.strictObject({
                  targetType: z.literal('feature-rule').exactOptional(),
                  targetId: z.string().exactOptional(),
                  patch: z.strictObject({
                    ruleId: z.string().exactOptional(),
                    coverage: z
                      .union([z.number().min(0).max(1), z.null()])
                      .meta({
                        description:
                          'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                      })
                      .exactOptional(),
                    condition: z.string().nullable().exactOptional(),
                    savedGroups: z
                      .union([
                        z.array(
                          z.strictObject({
                            match: z.enum(['all', 'none', 'any']),
                            ids: z.array(z.string()),
                          }),
                        ),
                        z.null(),
                      ])
                      .exactOptional(),
                    prerequisites: z
                      .union([
                        z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                        z.null(),
                      ])
                      .exactOptional(),
                    allEnvironments: z.boolean().nullable().exactOptional(),
                    environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                    force: z
                      .any()
                      .meta({
                        description:
                          'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                      })
                      .exactOptional(),
                    enabled: z.boolean().nullable().exactOptional(),
                  }),
                }),
              )
              .exactOptional(),
            startDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-06-01T00:00:00Z". Absent or null means start immediately on publish.',
              })
              .exactOptional(),
            cutoffDate: z
              .union([z.iso.datetime({ offset: true }), z.null()])
              .meta({
                description:
                  'ISO 8601 date-time, e.g. "2025-07-01T00:00:00Z". The ramp ends at this time.',
              })
              .exactOptional(),
            ruleId: z.string(),
            monitoringConfig: z
              .strictObject({
                datasourceId: z.string(),
                guardrailMetricIds: z.array(z.string()).min(1),
                signalMetricIds: z.array(z.string()).exactOptional(),
                updateScheduleMinutes: z.union([z.number().min(10), z.null()]).exactOptional(),
                monitoringMode: z.enum(['auto', 'manual']).exactOptional(),
                autoUpdate: z.boolean().exactOptional(),
                srmAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                noTrafficAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                noTrafficGracePeriodHours: z
                  .union([z.number().gt(0), z.null()])
                  .meta({
                    description:
                      'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
                  })
                  .exactOptional(),
                multipleExposureAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
                exposureQuery: z
                  .strictObject({
                    id: z
                      .string()
                      .meta({
                        description: "The ID of one of the data source's assignment queries.",
                      }),
                    identifierType: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                      }),
                  })
                  .meta({
                    description:
                      'The assignment query, grouping its ID with the identifier type analyzed on.',
                  }),
                exposureQueryId: z
                  .string()
                  .meta({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
              })
              .exactOptional(),
            lockdownConfig: z.strictObject({ mode: z.enum(['none', 'locked']) }).exactOptional(),
            requiresStartApproval: z.boolean().nullable().exactOptional(),
            mode: z.literal('update'),
            rampScheduleId: z.string(),
          }),
          z.strictObject({
            mode: z.literal('detach'),
            rampScheduleId: z.string(),
            ruleId: z.string(),
            deleteScheduleWhenEmpty: z.boolean().exactOptional(),
          }),
        ]),
      )
      .meta({
        description:
          'Pending ramp schedule actions that will be applied when this draft is published',
      })
      .exactOptional(),
    autoPublishOnApproval: z
      .boolean()
      .meta({
        description:
          'When true, the revision is armed to publish automatically once governance allows (immediately on approval, or on `scheduledPublishAt` if set).',
      })
      .exactOptional(),
    scheduledPublishAt: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'Target date for a deferred (scheduled) publish. Null/absent means publish as soon as approved.',
      })
      .exactOptional(),
    scheduledPublishLockEdits: z
      .boolean()
      .meta({
        description:
          'When true, content edits to this draft are frozen while the schedule is pending (rebasing is still allowed).',
      })
      .exactOptional(),
    scheduledPublishLockOthers: z
      .boolean()
      .meta({
        description:
          'When true, publishing other drafts of this feature is blocked while the schedule is pending.',
      })
      .exactOptional(),
    scheduledPublishBypassApproval: z
      .boolean()
      .meta({
        description:
          'Whether the schedule was created for an unapproved draft by a caller with Bypass draft approvals access. This kind of schedule cannot be edited; cancel it and create a new schedule instead. Anyone with Publish access can cancel it.',
      })
      .exactOptional(),
    scheduledPublishLastError: z
      .string()
      .meta({
        description:
          'Set when a due scheduled publish keeps failing (e.g. still awaiting approval, merge conflict). Indicates the schedule is stuck and retrying.',
      })
      .exactOptional(),
    autoPublishEnabledBy: z
      .string()
      .meta({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      })
      .exactOptional(),
    autoPublishEnabledByUser: EventUserSchema.meta({
      description: "Who armed the deferred publish, with an API key's name",
    }).exactOptional(),
    scheduledPublishAttempts: z
      .int()
      .meta({
        description:
          'How many times the poller has tried to publish this revision. Read with `scheduledPublishGaveUpAt` to tell a schedule that is still retrying from one that has been parked.',
      })
      .exactOptional(),
    scheduledPublishGaveUpAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      })
      .exactOptional(),
    reviews: z
      .array(
        z.strictObject({
          userId: z
            .string()
            .meta({
              description:
                "Who reviewed: a member's user ID, or an API key's ID when it reviewed as itself",
            }),
          user: EventUserSchema.exactOptional(),
          status: z.enum([
            'approved',
            'changes-requested',
            'approved-stale',
            'changes-requested-stale',
          ]),
          timestamp: z.iso.datetime({ offset: true }),
        }),
      )
      .meta({
        description:
          'Reviewer verdicts for the current review cycle (one entry per reviewer). Verdicts flip to their -stale variants when draft content changes after submission; the list is cleared when a new review cycle starts. Absent on revisions that predate this field.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FeatureRevisionV2' })

export type FeatureRevisionV2 = z.infer<typeof FeatureRevisionV2Schema>

export const FeatureWithRevisionsV2Schema = z
  .intersection(
    FeatureV2Schema,
    z.strictObject({ revisions: z.array(FeatureRevisionV2Schema).exactOptional() }),
  )
  .meta({ ref: 'FeatureWithRevisionsV2' })

export type FeatureWithRevisionsV2 = z.infer<typeof FeatureWithRevisionsV2Schema>

export const TargetingRuleSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    condition: z.string().exactOptional(),
    savedGroups: z
      .array(z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }))
      .exactOptional(),
    prerequisites: z
      .array(z.strictObject({ id: z.string(), condition: z.string() }))
      .exactOptional(),
    allEnvironments: z
      .boolean()
      .meta({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      })
      .exactOptional(),
    environments: z
      .array(z.string())
      .meta({
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      })
      .exactOptional(),
    type: z
      .enum(['force', 'rollout'])
      .meta({
        description:
          'Use "force" for a standard targeting rule, or "rollout" for a percentage rollout (coverage < 1). Defaults to "force". Both are functionally equivalent; a force rule with coverage < 1 behaves as a rollout.',
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The value to serve when this rule matches.' }),
    config: z
      .string()
      .nullable()
      .meta({
        description:
          'Key of a config to back this value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
      })
      .exactOptional(),
    sparse: z
      .boolean()
      .meta({
        description:
          "JSON features only. When true, the rule value is a partial object merged onto the feature's default value instead of replacing it.",
      })
      .exactOptional(),
    coverage: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'Percentage of users to include (0–1). Defaults to 1. When less than 1, hashAttribute is required.',
      })
      .exactOptional(),
    hashAttribute: z
      .string()
      .meta({
        description: 'Attribute to hash on for consistent assignment. Required when coverage < 1.',
      })
      .exactOptional(),
    fallbackAttribute: z
      .string()
      .meta({
        description:
          'Used in place of `hashAttribute` when a user lacks it. Only SDKs with Sticky Bucketing enabled use it.',
      })
      .exactOptional(),
    seed: z.string().exactOptional(),
    hashVersion: z
      .union([z.literal(1), z.literal(2)])
      .meta({
        description:
          'Hash algorithm version for bucketing. Defaults to 2 (preferred) when not specified.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A targeting rule that serves a specific value to users matching the conditions. Set coverage < 1 for a percentage rollout.',
  })
  .meta({ ref: 'Targeting Rule' })

export type TargetingRule = z.infer<typeof TargetingRuleSchema>

export const ExperimentRuleSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    condition: z.string().exactOptional(),
    savedGroups: z
      .array(z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }))
      .exactOptional(),
    prerequisites: z
      .array(z.strictObject({ id: z.string(), condition: z.string() }))
      .exactOptional(),
    allEnvironments: z
      .boolean()
      .meta({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      })
      .exactOptional(),
    environments: z
      .array(z.string())
      .meta({
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      })
      .exactOptional(),
    type: z
      .literal('experiment-ref')
      .meta({ description: 'Must be "experiment-ref" for an experiment rule.' }),
    experimentId: z.string().meta({ description: 'ID of the linked experiment.' }),
    variations: z.array(
      z.strictObject({
        variationId: z.string().exactOptional(),
        value: z.string(),
        config: z
          .string()
          .nullable()
          .meta({
            description:
              'Key of a config to back this variation value. When set, `value` is a JSON override patch merged on top of the config; omit or null for a plain value.',
          })
          .exactOptional(),
      }),
    ),
    sparse: z
      .boolean()
      .meta({
        description:
          "JSON features only. When true, each variation value is a partial object merged onto the feature's default value instead of replacing it.",
      })
      .exactOptional(),
  })
  .meta({ description: 'An experiment rule that links a feature value to an existing experiment.' })
  .meta({ ref: 'Experiment Rule' })

export type ExperimentRule = z.infer<typeof ExperimentRuleSchema>

export const SafeRolloutRuleSchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'Short note on why the rule exists (e.g. `Beta testers only`).' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    condition: z.string().exactOptional(),
    savedGroups: z
      .array(z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }))
      .exactOptional(),
    prerequisites: z
      .array(z.strictObject({ id: z.string(), condition: z.string() }))
      .exactOptional(),
    allEnvironments: z
      .boolean()
      .meta({
        description:
          'When true the rule applies to all environments. Omit both scope fields to apply to all environments.',
      })
      .exactOptional(),
    environments: z
      .array(z.string())
      .meta({
        description:
          'Environment IDs the rule applies to. Ignored when allEnvironments is true; with allEnvironments false, an omitted or empty list scopes the rule to no environment.',
      })
      .exactOptional(),
    type: z
      .literal('safe-rollout')
      .meta({ description: 'Must be "safe-rollout" for a safe rollout rule.' }),
    controlValue: z.string(),
    variationValue: z.string(),
    hashAttribute: z.string(),
    trackingKey: z.string().exactOptional(),
    seed: z.string().exactOptional(),
    safeRolloutFields: z.strictObject({
      datasourceId: z.string(),
      exposureQuery: z
        .strictObject({
          id: z
            .string()
            .meta({ description: "The ID of one of the data source's assignment queries." }),
          identifierType: z
            .string()
            .nullable()
            .meta({
              description:
                "The identifier type to analyze on, which the query must declare. Required when selecting a different assignment query that declares several. Otherwise defaults to the current identifier type, or the query's only one. Null is treated as omitted, so a response's value can be sent back.",
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The assignment query, grouping its ID with the identifier type analyzed on. Mutually exclusive with the deprecated `exposureQueryId`.',
        })
        .exactOptional(),
      exposureQueryId: z
        .string()
        .meta({
          description:
            'Deprecated: use `exposureQuery`. Rejected when selecting a different assignment query that declares several identifier types; set `exposureQuery.identifierType` instead.',
          deprecated: true,
        })
        .exactOptional(),
      guardrailMetricIds: z.array(z.string()).min(1),
      maxDuration: z.strictObject({
        amount: z.number().gt(0),
        unit: z.enum(['weeks', 'days', 'hours', 'minutes']),
      }),
      autoRollback: z.boolean().exactOptional(),
      rampUpSchedule: z
        .strictObject({
          enabled: z.boolean(),
          steps: z
            .array(z.strictObject({ percent: z.number().min(0).max(1) }))
            .min(1)
            .exactOptional(),
        })
        .exactOptional(),
    }),
  })
  .meta({
    description:
      'A safe rollout rule with automated guardrail monitoring and optional auto-rollback.',
  })
  .meta({ ref: 'Safe Rollout Rule' })

export type SafeRolloutRule = z.infer<typeof SafeRolloutRuleSchema>

export const ArchetypeSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.string(),
    dateUpdated: z.string(),
    name: z.string(),
    description: z.string().max(10000).exactOptional(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    isPublic: z.boolean(),
    attributes: z
      .record(z.string(), z.any())
      .meta({ description: 'The attributes to set when using this Archetype' }),
    projects: z.array(z.string()).exactOptional(),
    environments: z
      .array(z.string())
      .meta({
        description:
          'Limit this Archetype to specific environments. Omit or leave empty to apply to all environments.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Archetype' })

export type Archetype = z.infer<typeof ArchetypeSchema>

export const LookbackOverrideSchema = z
  .strictObject({
    type: z.enum(['date', 'window']),
    value: z
      .union([
        z
          .number()
          .meta({
            description:
              'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
          }),
        z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
          }),
      ])
      .meta({
        description:
          'For "window" type - non-negative numeric value (e.g. 7 for 7 days). For "date" type a date string.',
      }),
    valueUnit: z
      .enum(['minutes', 'hours', 'days', 'weeks'])
      .meta({ description: 'Used when type is "window". Defaults to "days".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Controls the lookback override for the experiment. For type "window", value must be a non-negative number and valueUnit is required.',
  })
  .meta({ ref: 'LookbackOverride' })

export type LookbackOverride = z.infer<typeof LookbackOverrideSchema>

export const ExperimentDecisionFrameworkSettingsSchema = z
  .strictObject({
    decisionCriteriaId: z.string().exactOptional(),
    decisionFrameworkMetricOverrides: z
      .array(
        z.strictObject({
          id: z.string().meta({ description: 'ID of the metric to override settings for.' }),
          targetMDE: z
            .number()
            .gt(0)
            .meta({
              description:
                'The target relative MDE to use for the metric, expressed as proportions (e.g. use 0.1 for 10%). Must be greater than 0.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Controls the decision framework and metric overrides for the experiment. Replaces the entire stored object on update (does not patch individual fields).',
  })
  .meta({ ref: 'ExperimentDecisionFrameworkSettings' })

export type ExperimentDecisionFrameworkSettings = z.infer<
  typeof ExperimentDecisionFrameworkSettingsSchema
>

export const ExperimentMetricOverrideEntrySchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the metric to override settings for.' }),
    windowType: z.enum(['conversion', 'lookback', '']).exactOptional(),
    windowHours: z.number().exactOptional(),
    delayHours: z.number().exactOptional(),
    properPriorOverride: z
      .boolean()
      .meta({
        description:
          'Must be true for the override to take effect. If true, the other proper prior settings in this object will be used if present.',
      })
      .exactOptional(),
    properPriorEnabled: z.boolean().exactOptional(),
    properPriorMean: z.number().exactOptional(),
    properPriorStdDev: z.number().exactOptional(),
    regressionAdjustmentOverride: z
      .boolean()
      .meta({
        description:
          'Must be true for the override to take effect. If true, the other regression adjustment settings in this object will be used if present.',
      })
      .exactOptional(),
    regressionAdjustmentEnabled: z.boolean().exactOptional(),
    regressionAdjustmentDays: z.number().exactOptional(),
  })
  .meta({
    description:
      'Per-metric analysis overrides stored on the experiment (matches internal metricOverrides).',
  })
  .meta({ ref: 'ExperimentMetricOverrideEntry' })

export type ExperimentMetricOverrideEntry = z.infer<typeof ExperimentMetricOverrideEntrySchema>

export const ExperimentMetricSchema = z
  .strictObject({
    metricId: z.string(),
    overrides: z.strictObject({
      delayHours: z.number().exactOptional(),
      windowHours: z.number().exactOptional(),
      window: z.enum(['conversion', 'lookback', '']).exactOptional(),
      properPriorOverride: z.boolean().exactOptional(),
      properPriorEnabled: z.boolean().exactOptional(),
      properPriorMean: z.number().exactOptional(),
      properPriorStdDev: z.number().exactOptional(),
      regressionAdjustmentOverride: z.boolean().exactOptional(),
      regressionAdjustmentEnabled: z.boolean().exactOptional(),
      regressionAdjustmentDays: z.number().exactOptional(),
      winRiskThreshold: z
        .number()
        .meta({ description: 'No longer used. Never returned.', deprecated: true })
        .exactOptional(),
      loseRiskThreshold: z
        .number()
        .meta({ description: 'No longer used. Never returned.', deprecated: true })
        .exactOptional(),
    }),
  })
  .meta({ ref: 'ExperimentMetric' })

export type ExperimentMetric = z.infer<typeof ExperimentMetricSchema>

export const ExperimentAnalysisSettingsSchema = z
  .strictObject({
    datasourceId: z.string(),
    assignmentQuery: z
      .strictObject({
        id: z
          .string()
          .meta({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
      })
      .meta({
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      }),
    assignmentQueryId: z
      .string()
      .meta({ description: 'Deprecated: use `assignmentQuery`.', deprecated: true }),
    isClusterExperiment: z
      .boolean()
      .meta({
        description:
          "Whether this is a cluster-randomized experiment (randomized on the assignment query's identifier type, analyzed on clusterSubUnitIdentifier).",
      })
      .exactOptional(),
    clusterSubUnitIdentifier: z
      .string()
      .meta({
        description:
          'For cluster experiments, the nested sub-unit identifier type analyzed within each cluster (e.g. user_id).',
      })
      .exactOptional(),
    experimentId: z.string(),
    segmentId: z.string(),
    queryFilter: z.string(),
    inProgressConversions: z.enum(['include', 'exclude']),
    attributionModel: z
      .enum(['firstExposure', 'experimentDuration', 'lookbackOverride'])
      .meta({
        description:
          'Setting attribution model to `"experimentDuration"` is the same as selecting "Ignore Conversion Windows" for the Conversion Window Override. Setting it to `"lookbackOverride"` requires a `lookbackOverride` object to be provided.',
      }),
    lookbackOverride: LookbackOverrideSchema.exactOptional(),
    statsEngine: z.enum(['bayesian', 'frequentist']),
    regressionAdjustmentEnabled: z.boolean().exactOptional(),
    sequentialTestingEnabled: z.boolean().exactOptional(),
    sequentialTestingTuningParameter: z.number().exactOptional(),
    postStratificationEnabled: z
      .union([
        z.boolean().meta({ description: 'When null, the organization default is used.' }),
        z.null().meta({ description: 'When null, the organization default is used.' }),
      ])
      .meta({ description: 'When null, the organization default is used.' })
      .exactOptional(),
    decisionFrameworkSettings: ExperimentDecisionFrameworkSettingsSchema.meta({
      description:
        'Controls the decision framework and metric overrides for the experiment. Replaces the entire stored object on update (does not patch individual fields).',
    }).exactOptional(),
    metricOverrides: z
      .array(ExperimentMetricOverrideEntrySchema)
      .meta({
        description:
          'Per-metric analysis overrides; also reflected in goals/secondaryMetrics/guardrails overrides when applicable. On create/update, this replaces the entire stored array (it does not patch individual entries).',
      })
      .exactOptional(),
    goals: z.array(ExperimentMetricSchema),
    secondaryMetrics: z.array(ExperimentMetricSchema),
    guardrails: z.array(ExperimentMetricSchema),
    activationMetric: ExperimentMetricSchema.exactOptional(),
  })
  .meta({ ref: 'ExperimentAnalysisSettings' })

export type ExperimentAnalysisSettings = z.infer<typeof ExperimentAnalysisSettingsSchema>

export const ScheduledStopPlanSchema = z
  .strictObject({
    mode: z.enum(['notify', 'auto-ship', 'force-ship', 'stop']),
    tiebreakerMetricId: z.string().exactOptional(),
    fallback: z
      .enum(['notify', 'force-ship'])
      .meta({
        description:
          'What to do at the scheduled end when there is no clear winner. Required when `mode` is `"auto-ship"`; ignored for other modes.',
      })
      .exactOptional(),
    fallbackVariationId: z.string().exactOptional(),
  })
  .meta({
    description:
      'What happens at the scheduled end date. `notify` keeps the experiment running and just notifies (soft). `auto-ship` (requires the Decision Framework) ships the winning variation and stops; multi-winner ties break on `tiebreakerMetricId` (higher lift); with no clear winner, `fallback` either keeps running (`notify`) or ships `fallbackVariationId`. `force-ship` stops and rolls out `fallbackVariationId`. `stop` is a hard deadline that stops with no rollout. For `force-ship` and `stop`, the Decision Framework verdict (won/lost/inconclusive) is recorded as metadata when available.',
  })
  .meta({ ref: 'ScheduledStopPlan' })

export type ScheduledStopPlan = z.infer<typeof ScheduledStopPlanSchema>

export const ExperimentSchema = z
  .strictObject({
    id: z.string(),
    trackingKey: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    type: z.enum(['standard', 'multi-armed-bandit', 'holdout']),
    project: z.string(),
    hypothesis: z.string(),
    description: z.string().max(10000),
    tags: z.array(z.string()),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    archived: z.boolean(),
    status: z.string(),
    autoRefresh: z.boolean(),
    hashAttribute: z.string(),
    fallbackAttribute: z.string().exactOptional(),
    hashVersion: z.union([z.literal(1), z.literal(2)]),
    disableStickyBucketing: z.boolean().exactOptional(),
    bucketVersion: z.number().exactOptional(),
    minBucketVersion: z.number().exactOptional(),
    variations: z.array(
      z.strictObject({
        variationId: z.string(),
        key: z.string(),
        name: z.string(),
        description: z.string().max(10000),
        screenshots: z.array(z.string()),
      }),
    ),
    phases: z.array(
      z.strictObject({
        name: z.string(),
        dateStarted: z.string(),
        dateEnded: z.string(),
        reasonForStopping: z.string(),
        seed: z.string(),
        coverage: z.number(),
        trafficSplit: z.array(z.strictObject({ variationId: z.string(), weight: z.number() })),
        namespace: z
          .strictObject({
            namespaceId: z.string(),
            enabled: z.boolean().exactOptional(),
            range: z.array(z.number()).length(2).exactOptional(),
            ranges: z.array(z.tuple([z.number(), z.number()])).exactOptional(),
          })
          .exactOptional(),
        targetingCondition: z.string(),
        prerequisites: z
          .array(z.strictObject({ id: z.string(), condition: z.string() }))
          .exactOptional(),
        savedGroupTargeting: z
          .array(
            z.strictObject({
              matchType: z.enum(['all', 'any', 'none']),
              savedGroups: z.array(z.string()),
            }),
          )
          .exactOptional(),
      }),
    ),
    settings: ExperimentAnalysisSettingsSchema,
    resultSummary: z
      .strictObject({
        status: z.string(),
        winner: z.string(),
        conclusions: z.string(),
        releasedVariationId: z.string(),
        excludeFromPayload: z.boolean(),
      })
      .exactOptional(),
    shareLevel: z.enum(['public', 'organization']).exactOptional(),
    publicUrl: z.string().exactOptional(),
    banditScheduleValue: z.number().exactOptional(),
    banditScheduleUnit: z.enum(['days', 'hours']).exactOptional(),
    banditBurnInValue: z.number().exactOptional(),
    banditBurnInUnit: z.enum(['days', 'hours']).exactOptional(),
    banditConversionWindowValue: z.number().exactOptional(),
    banditConversionWindowUnit: z.enum(['days', 'hours']).exactOptional(),
    linkedFeatures: z.array(z.string()).exactOptional(),
    attributeScopeAllProjects: z.boolean().exactOptional(),
    hasVisualChangesets: z.boolean().exactOptional(),
    hasURLRedirects: z.boolean().exactOptional(),
    customFields: z.record(z.string(), z.any()).exactOptional(),
    customMetricSlices: z
      .array(
        z.strictObject({
          slices: z.array(z.strictObject({ column: z.string(), levels: z.array(z.string()) })),
        }),
      )
      .meta({ description: 'Custom slices that apply to ALL applicable metrics in the experiment' })
      .exactOptional(),
    precomputedUnitDimensionIds: z.array(z.string()).max(3).exactOptional(),
    defaultDashboardId: z
      .string()
      .meta({ description: 'ID of the default dashboard for this experiment.' })
      .exactOptional(),
    templateId: z.string().exactOptional(),
    statusUpdateSchedule: z
      .union([
        z
          .strictObject({
            startAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
              })
              .exactOptional(),
            stopAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
              })
              .exactOptional(),
            stopAfter: z
              .strictObject({ value: z.int().gt(0), unit: z.enum(['hours', 'days']) })
              .meta({
                description:
                  "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
              })
              .exactOptional(),
            scheduledStopPlan: ScheduledStopPlanSchema.meta({
              description:
                'End-of-experiment automation applied at the scheduled end. Required whenever a `stopAt` or `stopAfter` is set (any mode, including `notify`).',
            }).exactOptional(),
          })
          .meta({
            description:
              'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
          }),
        z.null(),
      ])
      .exactOptional(),
    nextScheduledStatusUpdate: z
      .union([
        z.strictObject({ type: z.enum(['start', 'stop']), date: z.iso.datetime({ offset: true }) }),
        z.null(),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'Experiment' })

export type Experiment = z.infer<typeof ExperimentSchema>

export const ExperimentResultsSchema = z
  .strictObject({
    id: z.string(),
    dateUpdated: z.string(),
    experimentId: z.string(),
    phase: z.string(),
    dateStart: z.string(),
    dateEnd: z.string(),
    dimension: z.strictObject({
      type: z.string(),
      id: z.string().exactOptional(),
      dimensions: z
        .array(z.strictObject({ type: z.string(), id: z.string().exactOptional() }))
        .exactOptional(),
    }),
    settings: ExperimentAnalysisSettingsSchema,
    queryIds: z.array(z.string()),
    health: z
      .strictObject({
        srm: z
          .union([
            z.strictObject({
              pValue: z.number().meta({ description: 'Sample ratio mismatch p-value.' }),
              status: z
                .enum(['healthy', 'unhealthy', 'not-enough-traffic'])
                .meta({
                  description:
                    "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                }),
              threshold: z
                .number()
                .meta({
                  description:
                    "The organization's SRM p-value threshold. The check is `unhealthy` when `pValue` is below it.",
                }),
              totalUnits: z
                .number()
                .nullable()
                .meta({
                  description:
                    'Units the p-value was computed on: clusters for cluster experiments, otherwise the randomization unit.',
                }),
              variationUnits: z
                .union([z.array(z.number()), z.null()])
                .meta({ description: "Units per variation, in the experiment's variation order." }),
            }),
            z.null(),
          ])
          .meta({
            description:
              'Sample ratio mismatch check for the experiment as a whole. It comes from the traffic query, or from the overall result when that query did not run or failed. null when neither is available, for example on some dimension breakdowns.',
          }),
        multipleExposures: z
          .union([
            z.strictObject({
              count: z
                .number()
                .meta({
                  description:
                    'Units exposed to more than one variation. They are excluded from the analysis.',
                }),
              totalUnits: z.number().meta({ description: 'Units `percent` is measured against.' }),
              percent: z
                .number()
                .meta({
                  description: '`count` divided by `totalUnits`, as a fraction from 0 to 1.',
                }),
              status: z
                .enum(['healthy', 'unhealthy', 'not-enough-traffic'])
                .meta({
                  description:
                    "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                }),
              threshold: z
                .number()
                .meta({
                  description:
                    "The organization's threshold, as a fraction from 0 to 1. The check is `unhealthy` when `percent` reaches or exceeds it.",
                }),
            }),
            z.null(),
          ])
          .meta({
            description:
              'Multiple exposures check. For cluster experiments it counts sub-units. null when the snapshot has no unit total to measure against, for example on dimension breakdowns whose traffic query did not run or failed.',
          }),
        unknownVariations: z
          .array(z.string())
          .meta({
            description:
              "Variation IDs found in the exposure data that match none of the experiment's variations. A non-empty list usually means the tracked variation IDs are misconfigured.",
          }),
        power: z
          .union([
            z.strictObject({
              isLowPowered: z
                .boolean()
                .meta({
                  description:
                    'Whether the experiment is unlikely to detect its target effect by the end of its planned run.',
                }),
              additionalDaysNeeded: z
                .number()
                .nullable()
                .meta({
                  description:
                    'Estimated extra days needed to reach the target power. null when the experiment is not expected to reach it at the current traffic.',
                }),
            }),
            z.null(),
          ])
          .meta({
            description:
              'Mid-experiment power estimate. null when the snapshot did not compute one or the calculation failed.',
          }),
        covariateImbalance: z
          .union([
            z.strictObject({
              isImbalanced: z
                .boolean()
                .meta({
                  description:
                    "Whether variations already differed on the experiment's metrics before exposure (pre-exposure bias).",
                }),
              numGoalMetricsImbalanced: z.number(),
              numGuardrailMetricsImbalanced: z.number(),
              numSecondaryMetricsImbalanced: z.number(),
            }),
            z.null(),
          ])
          .meta({
            description: 'Pre-exposure bias check. null when the snapshot did not compute one.',
          }),
        cluster: z
          .strictObject({
            mixedAssignment: z.union([
              z.strictObject({
                totalClusters: z.number(),
                mixedClusters: z
                  .number()
                  .meta({ description: 'Clusters whose sub-units saw more than one variation.' }),
                percent: z.number(),
                status: z
                  .enum(['healthy', 'unhealthy', 'not-enough-traffic'])
                  .meta({
                    description:
                      "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                  }),
              }),
              z.null(),
            ]),
            unitsInMultipleClusters: z.union([
              z.strictObject({
                totalUnits: z.number(),
                multiClusterUnits: z
                  .number()
                  .meta({ description: 'Sub-units that appear in more than one cluster.' }),
                percent: z.number(),
                status: z
                  .enum(['healthy', 'unhealthy', 'not-enough-traffic'])
                  .meta({
                    description:
                      "`unhealthy` when the check fails the organization's threshold. `not-enough-traffic` when there are too few units to judge.",
                  }),
              }),
              z.null(),
            ]),
            reliability: z
              .union([
                z.strictObject({
                  status: z.enum(['healthy', 'unhealthy']),
                  minClustersPerVariation: z
                    .number()
                    .meta({ description: 'Recommended minimum number of clusters per variation.' }),
                  maxClusterShare: z
                    .number()
                    .meta({
                      description:
                        'Share of sub-units, as a fraction from 0 to 1, that no single cluster should reach.',
                    }),
                  tooFewClusters: z
                    .union([
                      z.strictObject({
                        variationIndex: z.number(),
                        variationKey: z.string(),
                        variationId: z.string().exactOptional(),
                        clusters: z.number(),
                      }),
                      z.null(),
                    ])
                    .meta({
                      description:
                        'The variation with the fewest clusters, when it has fewer than `minClustersPerVariation`. `variationIndex` and `variationKey` come from the snapshot; `variationId` is the current variation with that key, omitted when none matches.',
                    }),
                  oversizedCluster: z
                    .union([
                      z.strictObject({
                        id: z.string(),
                        percent: z
                          .number()
                          .meta({
                            description:
                              "The cluster's share of sub-units, as a fraction from 0 to 1.",
                          }),
                      }),
                      z.null(),
                    ])
                    .meta({
                      description: 'The largest cluster, when its share reaches `maxClusterShare`.',
                    }),
                }),
                z.null(),
              ])
              .meta({
                description:
                  'Whether there are enough clusters, evenly sized enough, to trust the results. `unhealthy` when either `tooFewClusters` or `oversizedCluster` is set. The app shows it as a warning on the results; it is not part of `enhancedStatus.decision`. null when the snapshot has no cluster counts.',
              }),
          })
          .meta({ description: 'Cluster experiment checks. Omitted for other experiments.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Health checks for the snapshot as a whole, with the same verdicts the app shows. They are not broken down by dimension value.',
      })
      .exactOptional(),
    results: z.array(
      z.strictObject({
        dimension: z.string(),
        totalUsers: z.number(),
        checks: z.strictObject({
          srm: z
            .number()
            .meta({
              description:
                "Sample ratio mismatch p-value for this row's units. `health.srm` is the experiment-wide check with a verdict; the two can differ slightly as this comes from the metric query and the other comes from the traffic query. If they disagree, rely on the `health.srm` value.",
            }),
        }),
        metrics: z.array(
          z.strictObject({
            metricId: z.string(),
            metricName: z.string().exactOptional(),
            variations: z.array(
              z.strictObject({
                variationId: z.string(),
                variationName: z.string().exactOptional(),
                users: z.number().exactOptional(),
                analyses: z.array(
                  z.strictObject({
                    engine: z.enum(['bayesian', 'frequentist']),
                    numerator: z.number(),
                    denominator: z.number(),
                    mean: z.number(),
                    stddev: z.number(),
                    percentChange: z.number(),
                    effectStandardError: z
                      .number()
                      .meta({
                        description: 'Standard error of the estimated effect (`percentChange`).',
                      }),
                    ciLow: z.number(),
                    ciHigh: z.number(),
                    pValue: z.number().exactOptional(),
                    risk: z.number().exactOptional(),
                    chanceToBeatControl: z.number().exactOptional(),
                    errorMessage: z.string().exactOptional(),
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
  })
  .meta({ ref: 'ExperimentResults' })

export type ExperimentResults = z.infer<typeof ExperimentResultsSchema>

export const ExperimentWithEnhancedStatusSchema = z
  .strictObject({
    id: z.string(),
    trackingKey: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    type: z.enum(['standard', 'multi-armed-bandit', 'holdout']),
    project: z.string(),
    hypothesis: z.string(),
    description: z.string().max(10000),
    tags: z.array(z.string()),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    archived: z.boolean(),
    status: z.string(),
    autoRefresh: z.boolean(),
    hashAttribute: z.string(),
    fallbackAttribute: z.string().exactOptional(),
    hashVersion: z.union([z.literal(1), z.literal(2)]),
    disableStickyBucketing: z.boolean().exactOptional(),
    bucketVersion: z.number().exactOptional(),
    minBucketVersion: z.number().exactOptional(),
    variations: z.array(
      z.strictObject({
        variationId: z.string(),
        key: z.string(),
        name: z.string(),
        description: z.string().max(10000),
        screenshots: z.array(z.string()),
      }),
    ),
    phases: z.array(
      z.strictObject({
        name: z.string(),
        dateStarted: z.string(),
        dateEnded: z.string(),
        reasonForStopping: z.string(),
        seed: z.string(),
        coverage: z.number(),
        trafficSplit: z.array(z.strictObject({ variationId: z.string(), weight: z.number() })),
        namespace: z
          .strictObject({
            namespaceId: z.string(),
            enabled: z.boolean().exactOptional(),
            range: z.array(z.number()).length(2).exactOptional(),
            ranges: z.array(z.tuple([z.number(), z.number()])).exactOptional(),
          })
          .exactOptional(),
        targetingCondition: z.string(),
        prerequisites: z
          .array(z.strictObject({ id: z.string(), condition: z.string() }))
          .exactOptional(),
        savedGroupTargeting: z
          .array(
            z.strictObject({
              matchType: z.enum(['all', 'any', 'none']),
              savedGroups: z.array(z.string()),
            }),
          )
          .exactOptional(),
      }),
    ),
    settings: ExperimentAnalysisSettingsSchema,
    resultSummary: z
      .strictObject({
        status: z.string(),
        winner: z.string(),
        conclusions: z.string(),
        releasedVariationId: z.string(),
        excludeFromPayload: z.boolean(),
      })
      .exactOptional(),
    shareLevel: z.enum(['public', 'organization']).exactOptional(),
    publicUrl: z.string().exactOptional(),
    banditScheduleValue: z.number().exactOptional(),
    banditScheduleUnit: z.enum(['days', 'hours']).exactOptional(),
    banditBurnInValue: z.number().exactOptional(),
    banditBurnInUnit: z.enum(['days', 'hours']).exactOptional(),
    banditConversionWindowValue: z.number().exactOptional(),
    banditConversionWindowUnit: z.enum(['days', 'hours']).exactOptional(),
    linkedFeatures: z.array(z.string()).exactOptional(),
    attributeScopeAllProjects: z.boolean().exactOptional(),
    hasVisualChangesets: z.boolean().exactOptional(),
    hasURLRedirects: z.boolean().exactOptional(),
    customFields: z.record(z.string(), z.any()).exactOptional(),
    customMetricSlices: z
      .array(
        z.strictObject({
          slices: z.array(z.strictObject({ column: z.string(), levels: z.array(z.string()) })),
        }),
      )
      .meta({ description: 'Custom slices that apply to ALL applicable metrics in the experiment' })
      .exactOptional(),
    precomputedUnitDimensionIds: z.array(z.string()).max(3).exactOptional(),
    defaultDashboardId: z
      .string()
      .meta({ description: 'ID of the default dashboard for this experiment.' })
      .exactOptional(),
    templateId: z.string().exactOptional(),
    statusUpdateSchedule: z
      .union([
        z
          .strictObject({
            startAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'ISO datetime when the experiment should start. Must be in the future. Setting or clearing this field invalidates any existing staged start (`nextScheduledStatusUpdate`); call POST /experiments/{id}/start to stage the new schedule.',
              })
              .exactOptional(),
            stopAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'ISO datetime when the experiment should stop. Resolved from `stopAfter` at start when a relative end was set.',
              })
              .exactOptional(),
            stopAfter: z
              .strictObject({ value: z.int().gt(0), unit: z.enum(['hours', 'days']) })
              .meta({
                description:
                  "Relative end offset. Deferred: resolved to a concrete `stopAt` at the experiment's actual start (or off `dateStarted` when already running).",
              })
              .exactOptional(),
            scheduledStopPlan: ScheduledStopPlanSchema.meta({
              description:
                'End-of-experiment automation applied at the scheduled end. Required whenever a `stopAt` or `stopAfter` is set (any mode, including `notify`).',
            }).exactOptional(),
          })
          .meta({
            description:
              'Scheduled start/end for an experiment. All fields optional; the end may be an absolute `stopAt` or a deferred relative `stopAfter`, but not both.',
          }),
        z.null(),
      ])
      .exactOptional(),
    nextScheduledStatusUpdate: z
      .union([
        z.strictObject({ type: z.enum(['start', 'stop']), date: z.iso.datetime({ offset: true }) }),
        z.null(),
      ])
      .exactOptional(),
    enhancedStatus: z
      .strictObject({
        status: z.enum(['Running', 'Stopped', 'Draft', 'Scheduled', 'Archived']),
        detailedStatus: z.string().exactOptional(),
        needsAttention: z
          .boolean()
          .meta({ description: 'Whether the app flags this experiment as needing attention.' })
          .exactOptional(),
        decision: z
          .strictObject({
            category: z
              .enum(['ready-for-action', 'has-issue', 'collecting-data'])
              .meta({
                description:
                  'What `status` asks of you. `ready-for-action`: the results are ready to act on (`ship-now`, `rollback-now`, `ready-for-review`, `scheduled-end-review`). `has-issue`: something needs fixing before the results can be trusted (`unhealthy`, `data-incomplete`, `no-data`). `collecting-data`: keep the experiment running (`days-left`, `before-min-duration`).',
              }),
            status: z
              .enum([
                'ship-now',
                'rollback-now',
                'ready-for-review',
                'scheduled-end-review',
                'days-left',
                'before-min-duration',
                'no-data',
                'unhealthy',
                'data-incomplete',
              ])
              .meta({
                description:
                  '`ship-now`, `rollback-now` and `ready-for-review` are recommendations from the Experiment Decision Framework and are only rendered if the Decision Framework is enabled for your organization. `unhealthy` means a health check is failing (see `healthIssues`). `data-incomplete` means some metrics could not be computed (see `erroredMetricIds`). `days-left` and `before-min-duration` mean the experiment should keep running. `scheduled-end-review` means the scheduled end date passed without a recommendation.',
              }),
            reason: z
              .string()
              .meta({ description: 'Explanation of the status, as shown in the app.' })
              .exactOptional(),
            daysLeft: z
              .number()
              .nullable()
              .meta({
                description:
                  'Days until the scheduled end date or, without one, until the experiment is expected to reach its target power. Set when `status` is `days-left`. null when the experiment is not expected to reach its target power at the current traffic.',
              })
              .exactOptional(),
            variations: z
              .array(
                z.strictObject({
                  variationId: z.string(),
                  action: z
                    .union([z.enum(['ship', 'rollback', 'review']), z.null()])
                    .meta({
                      description:
                        'Action the decision criteria reached for this variation. null when no rule applied.',
                    }),
                }),
              )
              .meta({
                description:
                  'Variations the recommendation applies to. Set for `ship-now`, `rollback-now` and `ready-for-review`.',
              })
              .exactOptional(),
            healthIssues: z
              .array(
                z.enum([
                  'sample-ratio-mismatch',
                  'multiple-exposures',
                  'low-power',
                  'covariate-imbalance',
                  'mixed-cluster-assignment',
                  'units-in-multiple-clusters',
                ]),
              )
              .meta({
                description:
                  'What is wrong with the experiment. Set when `status` is `unhealthy`. The results endpoint has the numbers behind each one under `result.health`: `sample-ratio-mismatch` in `srm`, `multiple-exposures` in `multipleExposures`, `low-power` in `power`, `covariate-imbalance` in `covariateImbalance`, `mixed-cluster-assignment` in `cluster.mixedAssignment` and `units-in-multiple-clusters` in `cluster.unitsInMultipleClusters`.',
              })
              .exactOptional(),
            erroredMetricIds: z
              .array(z.string())
              .meta({
                description:
                  'Metrics that could not be computed. Set when `status` is `data-incomplete`.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The decision behind `detailedStatus` for a running experiment, based on the latest successful standard snapshot of the latest phase. Omitted when there is nothing to report yet.',
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExperimentWithEnhancedStatus' })

export type ExperimentWithEnhancedStatus = z.infer<typeof ExperimentWithEnhancedStatusSchema>

export const VisualChangesetSchema = z
  .strictObject({
    id: z.string().exactOptional(),
    urlPatterns: z.array(
      z.strictObject({
        include: z.boolean().exactOptional(),
        type: z.enum(['simple', 'regex']),
        pattern: z.string(),
      }),
    ),
    editorUrl: z.string(),
    experiment: z.string().exactOptional(),
    contextualBandit: z.string().exactOptional(),
    visualChanges: z.array(
      z.strictObject({
        id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        css: z.string().exactOptional(),
        js: z.string().exactOptional(),
        variation: z.string(),
        domMutations: z.array(
          z.strictObject({
            selector: z.string(),
            action: z.enum(['append', 'set', 'remove']),
            attribute: z.string(),
            value: z.string().exactOptional(),
            parentSelector: z.string().exactOptional(),
            insertBeforeSelector: z.string().exactOptional(),
          }),
        ),
      }),
    ),
  })
  .meta({ ref: 'VisualChangeset' })

export type VisualChangeset = z.infer<typeof VisualChangesetSchema>

export const MetricSchema = z
  .strictObject({
    id: z.string(),
    managedBy: z
      .enum(['', 'api', 'config', 'admin'])
      .meta({
        description:
          'Where this metric must be managed from. If not set (empty string), it can be managed from anywhere.',
      }),
    dateCreated: z.string(),
    dateUpdated: z.string(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    datasourceId: z.string(),
    name: z.string(),
    description: z.string().max(10000),
    type: z.enum(['binomial', 'count', 'duration', 'revenue']),
    tags: z.array(z.string()),
    projects: z.array(z.string()),
    archived: z.boolean(),
    behavior: z.strictObject({
      goal: z.enum(['increase', 'decrease']),
      cappingSettings: z
        .strictObject({
          type: z.enum(['none', 'absolute', 'percentile']),
          value: z
            .number()
            .meta({
              description:
                'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
            })
            .exactOptional(),
          ignoreZeros: z
            .boolean()
            .meta({
              description:
                'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Controls how outliers are handled' })
        .exactOptional(),
      cap: z.number().meta({ deprecated: true }).exactOptional(),
      capping: z
        .union([z.enum(['absolute', 'percentile']), z.null()])
        .meta({ deprecated: true })
        .exactOptional(),
      capValue: z.number().meta({ deprecated: true }).exactOptional(),
      windowSettings: z
        .strictObject({
          type: z.enum(['none', 'conversion', 'lookback']),
          delayValue: z
            .number()
            .meta({
              description: 'Wait this long after experiment exposure before counting conversions',
            })
            .exactOptional(),
          delayUnit: z.enum(['minutes', 'hours', 'days', 'weeks']).exactOptional(),
          windowValue: z.number().exactOptional(),
          windowUnit: z.enum(['minutes', 'hours', 'days', 'weeks']).exactOptional(),
        })
        .meta({ description: 'Controls the conversion window for the metric' }),
      priorSettings: z
        .strictObject({
          override: z
            .boolean()
            .meta({
              description:
                'If false, the organization default settings will be used instead of the other settings in this object',
            }),
          proper: z
            .boolean()
            .meta({
              description:
                'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
            }),
          mean: z
            .number()
            .meta({
              description:
                'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
            }),
          stddev: z
            .number()
            .gt(0)
            .meta({
              description:
                'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
            }),
        })
        .meta({ description: 'Controls the bayesian prior for the metric.' })
        .exactOptional(),
      conversionWindowStart: z.number().meta({ deprecated: true }).exactOptional(),
      conversionWindowEnd: z.number().meta({ deprecated: true }).exactOptional(),
      riskThresholdSuccess: z
        .number()
        .meta({ description: 'No longer used. Always the default value.', deprecated: true }),
      riskThresholdDanger: z
        .number()
        .meta({ description: 'No longer used. Always the default value.', deprecated: true }),
      minPercentChange: z.number(),
      maxPercentChange: z.number(),
      minSampleSize: z.number(),
      targetMDE: z.number(),
    }),
    sql: z
      .strictObject({
        identifierTypes: z.array(z.string()),
        conversionSQL: z.string(),
        userAggregationSQL: z.string(),
        denominatorMetricId: z.string(),
      })
      .exactOptional(),
    sqlBuilder: z
      .strictObject({
        identifierTypeColumns: z.array(
          z.strictObject({ identifierType: z.string(), columnName: z.string() }),
        ),
        tableName: z.string(),
        valueColumnName: z.string(),
        timestampColumnName: z.string(),
        conditions: z.array(
          z.strictObject({ column: z.string(), operator: z.string(), value: z.string() }),
        ),
      })
      .exactOptional(),
    mixpanel: z
      .strictObject({
        eventName: z.string(),
        eventValue: z.string(),
        userAggregation: z.string(),
        conditions: z.array(
          z.strictObject({ property: z.string(), operator: z.string(), value: z.string() }),
        ),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Metric' })

export type Metric = z.infer<typeof MetricSchema>

export const MetricUsageSchema = z
  .strictObject({
    metricId: z.string().meta({ description: 'The metric ID' }),
    error: z
      .string()
      .meta({
        description:
          'Set when the metric does not exist or the caller has no permission to read it.',
      })
      .exactOptional(),
    experiments: z
      .array(
        z.strictObject({
          experimentId: z.string().meta({ description: 'The experiment ID' }),
          experimentStatus: z
            .enum(['draft', 'running', 'stopped'])
            .meta({ description: 'The current status of the experiment' }),
          lastSnapshotAttempt: z
            .union([z.iso.datetime({ offset: true }), z.null()])
            .meta({ description: 'The last time a snapshot was attempted for this experiment' }),
        }),
      )
      .meta({ description: 'List of experiments using this metric' })
      .exactOptional(),
    lastSnapshotAttempt: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description: 'The most recent snapshot attempt across all experiments using this metric',
      })
      .exactOptional(),
  })
  .meta({ ref: 'MetricUsage' })

export type MetricUsage = z.infer<typeof MetricUsageSchema>

export const SegmentSchema = z
  .strictObject({
    id: z.string(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    datasourceId: z.string(),
    identifierType: z.string(),
    name: z.string(),
    description: z.string().max(10000).exactOptional(),
    query: z.string().exactOptional(),
    dateCreated: z.string(),
    dateUpdated: z.string(),
    managedBy: z
      .enum(['', 'api', 'config'])
      .meta({
        description:
          'Where this segment must be managed from. If not set (empty string), it can be managed from anywhere.',
      })
      .exactOptional(),
    type: z.enum(['SQL', 'FACT']).exactOptional(),
    factTableId: z.string().exactOptional(),
    filters: z.array(z.string()).exactOptional(),
    projects: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'Segment' })

export type Segment = z.infer<typeof SegmentSchema>

export const DimensionSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.string(),
    dateUpdated: z.string(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    datasourceId: z.string(),
    identifierType: z.string(),
    name: z.string(),
    description: z.string().max(10000).exactOptional(),
    query: z.string(),
    timing: z
      .enum(['none', 'rowTimestamp', 'validityRange'])
      .meta({
        description:
          "What the query returns and how the value at a unit's first exposure is resolved. `none` (default): one value per unit, resolved with MAX(value). `rowTimestamp`: timestamped rows; the query also returns a `timestamp` column and the latest row at or before first exposure is used. `validityRange`: validity ranges; the query also returns `start_timestamp` and `end_timestamp` (NULL = still valid) columns and the row valid at first exposure is used. Only supported for SQL Data Sources.",
      })
      .exactOptional(),
    nullLabel: z
      .string()
      .max(100)
      .meta({
        description:
          'Label used in experiment results for units with no dimension value. Leave empty to use the default null label.',
      })
      .exactOptional(),
    managedBy: z
      .enum(['', 'api', 'config'])
      .meta({
        description:
          'Where this dimension must be managed from. If not set (empty string), it can be managed from anywhere.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Dimension' })

export type Dimension = z.infer<typeof DimensionSchema>

export const ProjectSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    description: z.string().max(10000).exactOptional(),
    publicId: z
      .string()
      .meta({
        description:
          'URL-safe slug used in SDK payload metadata. Auto-generated from name if not provided.',
      })
      .exactOptional(),
    restrictAccess: z
      .boolean()
      .meta({
        description:
          'When true, only members with an explicit role on this Project (directly or via a team) can access it. Members with the manageTeam permission retain access.',
      })
      .exactOptional(),
    allowTargeting: z
      .boolean()
      .meta({
        description:
          'Whether Feature Flags owned by other Projects may add this Project to their Targeting Projects. Defaults to true. Turning it off blocks new targeting (and All Projects); existing targeting is kept.',
      })
      .exactOptional(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    settings: z
      .strictObject({
        statsEngine: z.string().exactOptional(),
        confidenceLevel: z.number().exactOptional(),
        pValueThreshold: z.number().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Project' })

export type Project = z.infer<typeof ProjectSchema>

export const EnvironmentSchema = z
  .strictObject({
    id: z.string(),
    description: z.string(),
    toggleOnList: z.boolean(),
    defaultState: z.boolean(),
    projects: z.array(z.string()),
    parent: z.string().exactOptional(),
    isProduction: z.boolean(),
  })
  .meta({ ref: 'Environment' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const AttributeSchema = z
  .strictObject({
    property: z.string(),
    datatype: z.enum([
      'boolean',
      'string',
      'number',
      'secureString',
      'enum',
      'string[]',
      'number[]',
      'secureString[]',
    ]),
    description: z.string().exactOptional(),
    hashAttribute: z.boolean().exactOptional(),
    archived: z.boolean().exactOptional(),
    enum: z
      .string()
      .meta({
        description:
          "Comma-separated list of allowed values. Required for the 'enum' datatype. For array datatypes (string[], number[], secureString[]) it optionally restricts the list to these values. Ignored for all other datatypes.",
      })
      .exactOptional(),
    format: z.enum(['', 'version', 'date', 'isoCountryCode']).exactOptional(),
    projects: z.array(z.string()).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    customFields: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({ ref: 'Attribute' })

export type Attribute = z.infer<typeof AttributeSchema>

export const SdkConnectionSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    organization: z.string(),
    languages: z.array(z.string()),
    sdkVersion: z.string().exactOptional(),
    environment: z.string(),
    project: z
      .string()
      .meta({
        description:
          "Use 'projects' instead. This is only for backwards compatibility and contains the first project only.",
      }),
    projects: z.array(z.string()).exactOptional(),
    encryptPayload: z.boolean(),
    encryptionKey: z.string(),
    includeVisualExperiments: z.boolean().exactOptional(),
    includeDraftExperiments: z.boolean().exactOptional(),
    includeDraftExperimentRefs: z
      .boolean()
      .meta({
        description:
          'When true, experiment-ref rules linked to draft experiments are included in feature definitions. Off by default.',
      })
      .exactOptional(),
    includeExperimentNames: z.boolean().exactOptional(),
    includeRedirectExperiments: z.boolean().exactOptional(),
    allowCustomJs: z.boolean().exactOptional(),
    allowCrossOriginRedirects: z.boolean().exactOptional(),
    includeRuleIds: z.boolean().exactOptional(),
    includeProjectIdInMetadata: z.boolean().exactOptional(),
    includeCustomFieldsInMetadata: z.boolean().exactOptional(),
    allowedCustomFieldsInMetadata: z.array(z.string()).exactOptional(),
    includeTagsInMetadata: z.boolean().exactOptional(),
    includeExperimentScheduleInMetadata: z.boolean().exactOptional(),
    tracesEnabled: z
      .boolean()
      .meta({
        description:
          'Send SDK evaluation traces to GrowthBook. Only available to organizations with tracing enabled.',
      })
      .exactOptional(),
    key: z.string(),
    proxyEnabled: z.boolean(),
    proxyHost: z.string(),
    proxySigningKey: z.string(),
    sseEnabled: z.boolean().exactOptional(),
    hashSecureAttributes: z.boolean().exactOptional(),
    remoteEvalEnabled: z.boolean().exactOptional(),
    savedGroupReferencesEnabled: z
      .boolean()
      .meta({ description: 'Deprecated. Use `savedGroupFormat`.' })
      .exactOptional(),
    savedGroupFormat: z
      .enum(['inline', 'referencesV1', 'referencesV2'])
      .meta({
        description:
          "How Saved Groups are written into this connection's payload. `referencesV2` needs an SDK version that supports it; the payload steps down to `referencesV1` if not.",
      })
      .exactOptional(),
    includeReferencedPrerequisites: z.boolean().exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'An archived connection serves no payload. A connection must be archived before it can be deleted.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SdkConnection' })

export type SdkConnection = z.infer<typeof SdkConnectionSchema>

export const SdkConnectionRevisionReviewSchema = z
  .strictObject({
    id: z.string(),
    userId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    decision: z.enum(['approve', 'request-changes', 'comment']),
    comment: z.string().exactOptional(),
    stale: z
      .boolean()
      .meta({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    user: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'SdkConnectionRevisionReview' })

export type SdkConnectionRevisionReview = z.infer<typeof SdkConnectionRevisionReviewSchema>

export const SdkConnectionRevisionActivityLogEntrySchema = z
  .strictObject({
    id: z.string(),
    userId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    action: z.enum([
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
    description: z.string().nullable().exactOptional(),
    proposedChangesSnapshot: z
      .array(
        z.xor([
          z.strictObject({
            op: z.literal('add'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({ op: z.literal('remove'), path: z.string().regex(/^\/[^\/]+$/) }),
          z.strictObject({
            op: z.literal('replace'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({
            op: z.literal('move'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('copy'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('test'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
        ]),
      )
      .exactOptional(),
    targetSnapshot: z.any().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    user: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'SdkConnectionRevisionActivityLogEntry' })

export type SdkConnectionRevisionActivityLogEntry = z.infer<
  typeof SdkConnectionRevisionActivityLogEntrySchema
>

export const SdkConnectionRevisionSettingsSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    eventTracker: z.string().exactOptional(),
    languages: z.array(z.string()),
    sdkVersion: z.string().exactOptional(),
    environment: z.string(),
    projects: z.array(z.string()),
    encryptPayload: z.boolean(),
    hashSecureAttributes: z.boolean().exactOptional(),
    includeVisualExperiments: z.boolean().exactOptional(),
    includeDraftExperiments: z.boolean().exactOptional(),
    includeDraftExperimentRefs: z.boolean().exactOptional(),
    includeExperimentNames: z.boolean().exactOptional(),
    includeRedirectExperiments: z.boolean().exactOptional(),
    allowCustomJs: z.boolean().exactOptional(),
    allowCrossOriginRedirects: z.boolean().exactOptional(),
    includeRuleIds: z.boolean().exactOptional(),
    includeProjectIdInMetadata: z.boolean().exactOptional(),
    includeCustomFieldsInMetadata: z.boolean().exactOptional(),
    allowedCustomFieldsInMetadata: z.array(z.string()).exactOptional(),
    includeTagsInMetadata: z.boolean().exactOptional(),
    includeExperimentScheduleInMetadata: z.boolean().exactOptional(),
    remoteEvalEnabled: z.boolean().exactOptional(),
    tracesEnabled: z.boolean().exactOptional(),
    savedGroupReferencesEnabled: z.boolean().exactOptional(),
    savedGroupFormat: z.enum(['inline', 'referencesV1', 'referencesV2']).exactOptional(),
    includeReferencedPrerequisites: z.boolean().exactOptional(),
    proxyEnabled: z.boolean().exactOptional(),
    proxyHost: z.string().exactOptional(),
    archived: z.boolean().exactOptional(),
  })
  .meta({ ref: 'SdkConnectionRevisionSettings' })

export type SdkConnectionRevisionSettings = z.infer<typeof SdkConnectionRevisionSettingsSchema>

export const SdkConnectionRevisionWebhookSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    endpoint: z.string(),
    httpMethod: z.enum(['GET', 'PUT', 'POST', 'DELETE', 'PURGE', 'PATCH']),
    headers: z
      .string()
      .meta({
        description:
          'JSON-encoded object of extra headers. Only returned by the read endpoints, to callers who can edit the webhook.',
      })
      .exactOptional(),
    payloadFormat: z
      .enum([
        'standard',
        'standard-no-payload',
        'sdkPayload',
        'edgeConfig',
        'edgeConfigUnescaped',
        'vercelNativeIntegration',
        'none',
      ])
      .exactOptional(),
    payloadKey: z.string().exactOptional(),
    timeoutSeconds: z.union([z.int().min(1), z.null()]).exactOptional(),
  })
  .meta({ ref: 'SdkConnectionRevisionWebhook' })

export type SdkConnectionRevisionWebhook = z.infer<typeof SdkConnectionRevisionWebhookSchema>

export const SdkConnectionRevisionSchema = z
  .strictObject({
    id: z.string(),
    version: z.int().exactOptional(),
    title: z.string().exactOptional(),
    status: z.enum([
      'draft',
      'pending-review',
      'approved',
      'changes-requested',
      'merged',
      'discarded',
    ]),
    authorId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    author: EventUserSchema.meta({
      description: "Who created the revision, with an API key's name",
    }).exactOptional(),
    contributors: z.array(z.string()).exactOptional(),
    revertedFrom: z.string().exactOptional(),
    reviews: z.array(SdkConnectionRevisionReviewSchema),
    activityLog: z.array(SdkConnectionRevisionActivityLogEntrySchema),
    autoPublishOnApproval: z
      .boolean()
      .meta({ description: 'Publish automatically the moment this revision is approved.' })
      .exactOptional(),
    autoPublishEnabledBy: z
      .string()
      .meta({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      })
      .exactOptional(),
    autoPublishEnabledByUser: EventUserSchema.meta({
      description: "Who armed the deferred publish, with an API key's name",
    }).exactOptional(),
    scheduledPublishAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      })
      .exactOptional(),
    scheduledPublishLockEdits: z
      .boolean()
      .meta({ description: 'Content edits to this revision are frozen until it fires.' })
      .exactOptional(),
    scheduledPublishLockOthers: z
      .boolean()
      .meta({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      })
      .exactOptional(),
    scheduledPublishBypassApproval: z
      .boolean()
      .meta({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      })
      .exactOptional(),
    scheduledPublishAttempts: z
      .int()
      .meta({ description: 'How many times the poller has tried to publish this revision.' })
      .exactOptional(),
    scheduledPublishLastError: z
      .string()
      .meta({ description: 'Why the most recent deferred-publish attempt failed.' })
      .exactOptional(),
    scheduledPublishGaveUpAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      })
      .exactOptional(),
    resolution: z
      .strictObject({
        action: z.enum(['merged', 'discarded']),
        userId: z
          .string()
          .meta({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
        user: EventUserSchema.exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }),
      })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    baseSdkConnection: SdkConnectionRevisionSettingsSchema.meta({
      description: 'The settings when the revision was created',
    }),
    proposedSdkConnection: SdkConnectionRevisionSettingsSchema.meta({
      description: "The settings with this revision's changes applied",
    }),
    baseSdkWebhooks: z
      .array(SdkConnectionRevisionWebhookSchema)
      .meta({ description: 'The webhooks when the revision was created' }),
    proposedSdkWebhooks: z
      .array(SdkConnectionRevisionWebhookSchema)
      .meta({ description: "The webhooks with this revision's changes applied" }),
    proposedChanges: z
      .array(
        z.xor([
          z.strictObject({
            op: z.literal('add'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({ op: z.literal('remove'), path: z.string().regex(/^\/[^\/]+$/) }),
          z.strictObject({
            op: z.literal('replace'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({
            op: z.literal('move'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('copy'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('test'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
        ]),
      )
      .meta({
        description:
          'The raw JSON Patch ops. Most callers can read the `proposed*` fields instead.',
      }),
  })
  .meta({ ref: 'SdkConnectionRevision' })

export type SdkConnectionRevision = z.infer<typeof SdkConnectionRevisionSchema>

export const DataSourceSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    type: z.string(),
    name: z.string(),
    description: z.string().max(10000),
    projectIds: z.array(z.string()),
    eventTracker: z.string(),
    identifierTypes: z.array(
      z.strictObject({ id: z.string(), description: z.string().max(10000) }),
    ),
    assignmentQueries: z.array(
      z.strictObject({
        id: z.string(),
        name: z.string(),
        description: z.string().max(10000),
        identifierTypes: z.array(z.string()),
        identifierType: z.string().meta({ deprecated: true }),
        sql: z.string(),
        includesNameColumns: z.boolean(),
        dimensionColumns: z.array(z.string()),
        projects: z.array(z.string()),
        columnMapping: z
          .strictObject({
            experimentIdColumn: z.string().exactOptional(),
            variationIdColumn: z.string().exactOptional(),
            timestampColumn: z.string().exactOptional(),
            userIdColumns: z
              .record(z.string(), z.string())
              .meta({ description: 'Column for each identifier type, keyed by type' })
              .exactOptional(),
            experimentNameColumn: z.string().exactOptional(),
            variationNameColumn: z.string().exactOptional(),
          })
          .meta({
            description:
              "The column `sql` returns for each role, where it isn't the canonical name (`experiment_id`, `variation_id`, `timestamp`, `experiment_name`, `variation_name`, or the identifier type's own name). Roles not listed use the canonical name.",
          })
          .exactOptional(),
        error: z
          .string()
          .meta({ description: 'Why the last validation of this query failed' })
          .exactOptional(),
      }),
    ),
    identifierJoinQueries: z.array(
      z.strictObject({ identifierTypes: z.array(z.string()), sql: z.string() }),
    ),
    mixpanelSettings: z
      .strictObject({
        viewedExperimentEventName: z.string(),
        experimentIdProperty: z.string(),
        variationIdProperty: z.string(),
        extraUserIdProperty: z.string(),
      })
      .exactOptional(),
    pipelineSettings: z
      .strictObject({
        allowWriting: z
          .boolean()
          .meta({ description: 'Let GrowthBook write temporary tables to speed up analysis' }),
        mode: z.enum(['ephemeral', 'incremental']),
        writeDatabase: z.string().exactOptional(),
        writeDataset: z.string().meta({ description: 'Schema (or dataset) to write tables to' }),
        unitsTableRetentionHours: z.number().gt(0),
        unitsTableDeletion: z.boolean().exactOptional(),
        includedExperimentIds: z.array(z.string()).exactOptional(),
        excludedExperimentIds: z.array(z.string()).exactOptional(),
        incrementalOptInExperimentIds: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    maxConcurrentQueries: z.int().min(0).exactOptional(),
    queryCacheTTLMins: z.int().min(0).exactOptional(),
  })
  .meta({ ref: 'DataSource' })

export type DataSource = z.infer<typeof DataSourceSchema>

export const PostgresConnectionSchema = z
  .strictObject({
    type: z.literal('postgres'),
    host: z.string(),
    port: z.int(),
    database: z.string(),
    user: z.string(),
    password: z.string(),
    defaultSchema: z.string().exactOptional(),
    ssl: z.boolean().exactOptional(),
    caCert: z.string().exactOptional(),
    clientCert: z.string().exactOptional(),
    clientKey: z.string().exactOptional(),
  })
  .meta({ ref: 'PostgresConnection' })

export type PostgresConnection = z.infer<typeof PostgresConnectionSchema>

export const RedshiftConnectionSchema = z
  .strictObject({
    type: z.literal('redshift'),
    host: z.string(),
    port: z.int(),
    database: z.string(),
    user: z.string(),
    password: z.string(),
    defaultSchema: z.string().exactOptional(),
    ssl: z.boolean().exactOptional(),
    caCert: z.string().exactOptional(),
    clientCert: z.string().exactOptional(),
    clientKey: z.string().exactOptional(),
  })
  .meta({ ref: 'RedshiftConnection' })

export type RedshiftConnection = z.infer<typeof RedshiftConnectionSchema>

export const VerticaConnectionSchema = z
  .strictObject({
    type: z.literal('vertica'),
    host: z.string(),
    port: z.int(),
    database: z.string(),
    user: z.string(),
    password: z.string(),
    defaultSchema: z.string().exactOptional(),
    ssl: z.boolean().exactOptional(),
    caCert: z.string().exactOptional(),
    clientCert: z.string().exactOptional(),
    clientKey: z.string().exactOptional(),
  })
  .meta({ ref: 'VerticaConnection' })

export type VerticaConnection = z.infer<typeof VerticaConnectionSchema>

export const MysqlConnectionSchema = z
  .strictObject({
    type: z.literal('mysql'),
    host: z.string(),
    port: z.int(),
    database: z.string(),
    user: z.string(),
    password: z.string(),
    ssl: z.boolean().exactOptional(),
    caCert: z.string().exactOptional(),
    clientCert: z.string().exactOptional(),
    clientKey: z.string().exactOptional(),
  })
  .meta({ ref: 'MysqlConnection' })

export type MysqlConnection = z.infer<typeof MysqlConnectionSchema>

export const MssqlConnectionSchema = z
  .strictObject({
    type: z.literal('mssql'),
    server: z.string(),
    port: z.int(),
    database: z.string(),
    user: z.string(),
    password: z.string(),
    defaultSchema: z.string().exactOptional(),
    requestTimeout: z.int().exactOptional(),
    options: z
      .strictObject({
        encrypt: z.boolean().exactOptional(),
        trustServerCertificate: z.boolean().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'MssqlConnection' })

export type MssqlConnection = z.infer<typeof MssqlConnectionSchema>

export const SnowflakeConnectionSchema = z
  .strictObject({
    type: z.literal('snowflake'),
    account: z.string(),
    accessUrl: z.string().exactOptional(),
    username: z.string(),
    password: z.string().meta({ description: 'For `password` auth' }).exactOptional(),
    database: z.string(),
    schema: z.string(),
    role: z.string().exactOptional(),
    warehouse: z.string().exactOptional(),
    authMethod: z.enum(['password', 'key-pair', 'workload-identity']).exactOptional(),
    privateKey: z.string().exactOptional(),
    privateKeyPassword: z.string().exactOptional(),
    workloadIdentityProvider: z.enum(['AWS', 'AZURE', 'GCP']).exactOptional(),
  })
  .meta({ ref: 'SnowflakeConnection' })

export type SnowflakeConnection = z.infer<typeof SnowflakeConnectionSchema>

export const BigQueryConnectionSchema = z
  .strictObject({
    type: z.literal('bigquery'),
    authType: z
      .enum(['auto', 'json'])
      .meta({ description: "`auto` uses the server's own credentials: self-hosted only" })
      .exactOptional(),
    projectId: z.string().exactOptional(),
    clientEmail: z.string().exactOptional(),
    privateKey: z.string().exactOptional(),
    apiEndpoint: z.string().exactOptional(),
    reservation: z.string().exactOptional(),
    defaultProject: z.string(),
    defaultDataset: z.string(),
  })
  .meta({ ref: 'BigQueryConnection' })

export type BigQueryConnection = z.infer<typeof BigQueryConnectionSchema>

export const AthenaConnectionSchema = z
  .strictObject({
    type: z.literal('athena'),
    authType: z
      .enum(['auto', 'accessKey', 'assumeRole'])
      .meta({ description: "`auto` uses the server's own credentials: self-hosted only" })
      .exactOptional(),
    accessKeyId: z.string().exactOptional(),
    secretAccessKey: z.string().exactOptional(),
    assumeRoleARN: z.string().exactOptional(),
    roleSessionName: z.string().exactOptional(),
    durationSeconds: z.int().exactOptional(),
    externalId: z.string().exactOptional(),
    region: z.string(),
    database: z.string().exactOptional(),
    bucketUri: z.string(),
    workGroup: z.string().exactOptional(),
    catalog: z.string().exactOptional(),
    resultReuseMaxAgeInMinutes: z.string().exactOptional(),
  })
  .meta({ ref: 'AthenaConnection' })

export type AthenaConnection = z.infer<typeof AthenaConnectionSchema>

export const PrestoConnectionSchema = z
  .strictObject({
    type: z.literal('presto'),
    engine: z.enum(['presto', 'trino']),
    authType: z.enum(['basicAuth', 'none', 'customAuth', 'kerberos']).exactOptional(),
    host: z.string(),
    port: z.int(),
    user: z.string().meta({ description: 'Presto only' }).exactOptional(),
    trinoUser: z.string().meta({ description: 'Trino only' }).exactOptional(),
    username: z.string().meta({ description: 'For basicAuth' }).exactOptional(),
    password: z.string().meta({ description: 'For basicAuth' }).exactOptional(),
    customAuth: z.string().exactOptional(),
    kerberosServicePrincipal: z.string().exactOptional(),
    kerberosClientPrincipal: z.string().exactOptional(),
    kerberosUser: z.string().exactOptional(),
    source: z.string().exactOptional(),
    catalog: z.string(),
    schema: z.string(),
    requestTimeout: z.int().exactOptional(),
    ssl: z.boolean().exactOptional(),
    caCert: z.string().exactOptional(),
    clientCert: z.string().exactOptional(),
    clientKey: z.string().exactOptional(),
  })
  .meta({ ref: 'PrestoConnection' })

export type PrestoConnection = z.infer<typeof PrestoConnectionSchema>

export const DatabricksConnectionSchema = z
  .strictObject({
    type: z.literal('databricks'),
    authType: z.enum(['pat', 'oauth-m2m']),
    token: z.string().meta({ description: 'For pat' }).exactOptional(),
    oauthClientId: z.string().meta({ description: 'For oauth-m2m' }).exactOptional(),
    oauthClientSecret: z.string().meta({ description: 'For oauth-m2m' }).exactOptional(),
    host: z.string(),
    port: z.int(),
    path: z.string(),
    catalog: z.string(),
  })
  .meta({ ref: 'DatabricksConnection' })

export type DatabricksConnection = z.infer<typeof DatabricksConnectionSchema>

export const ClickHouseConnectionSchema = z
  .strictObject({
    type: z.literal('clickhouse'),
    url: z.string(),
    port: z.int(),
    username: z.string().exactOptional(),
    password: z.string(),
    database: z.string(),
    maxExecutionTime: z.int().exactOptional(),
    ssl: z.boolean().exactOptional(),
    caCert: z.string().exactOptional(),
    clientCert: z.string().exactOptional(),
    clientKey: z.string().exactOptional(),
    caCertPath: z.string().exactOptional(),
    clientCertPath: z.string().exactOptional(),
    clientKeyPath: z.string().exactOptional(),
    clientCertChainPath: z
      .string()
      .meta({
        description:
          'The `*Path` fields read PEM files on the GrowthBook server: self-hosted with a single organization only',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ClickHouseConnection' })

export type ClickHouseConnection = z.infer<typeof ClickHouseConnectionSchema>

export const MixpanelConnectionSchema = z
  .strictObject({
    type: z.literal('mixpanel'),
    username: z.string(),
    secret: z.string(),
    projectId: z.string(),
    server: z.enum(['standard', 'eu']).exactOptional(),
  })
  .meta({ ref: 'MixpanelConnection' })

export type MixpanelConnection = z.infer<typeof MixpanelConnectionSchema>

export const AdobeExperiencePlatformQueryServiceConnectionSchema = z
  .strictObject({
    type: z.literal('adobe_experience_platform_query_service'),
    host: z.string(),
    port: z.int(),
    database: z.string(),
    username: z.string(),
    technicalAccountId: z.string(),
    credential: z.string(),
  })
  .meta({ ref: 'AdobeExperiencePlatformQueryServiceConnection' })

export type AdobeExperiencePlatformQueryServiceConnection = z.infer<
  typeof AdobeExperiencePlatformQueryServiceConnectionSchema
>

export const InformationSchemaSchema = z
  .strictObject({
    id: z.string(),
    datasourceId: z.string(),
    status: z.enum(['PENDING', 'COMPLETE']),
    error: z
      .strictObject({
        errorType: z.enum(['generic', 'not_supported', 'missing_params']),
        message: z.string(),
      })
      .exactOptional(),
    databases: z.array(
      z.strictObject({
        databaseName: z.string(),
        path: z.string().exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }),
        dateUpdated: z.iso.datetime({ offset: true }),
        schemas: z.array(
          z.strictObject({
            schemaName: z.string(),
            path: z.string().exactOptional(),
            dateCreated: z.iso.datetime({ offset: true }),
            dateUpdated: z.iso.datetime({ offset: true }),
            tables: z.array(
              z.strictObject({
                tableName: z.string(),
                path: z.string().exactOptional(),
                id: z.string(),
                numOfColumns: z.number(),
                dateCreated: z.iso.datetime({ offset: true }),
                dateUpdated: z.iso.datetime({ offset: true }),
              }),
            ),
          }),
        ),
      }),
    ),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'InformationSchema' })

export type InformationSchema = z.infer<typeof InformationSchemaSchema>

export const VisualEditorCbExperimentStubSchema = z
  .strictObject({
    id: z.string(),
    trackingKey: z.string(),
    name: z.string(),
    status: z.string(),
    project: z.string(),
    hashAttribute: z.string(),
    hashVersion: z.literal(2),
    type: z.literal('contextual-bandit'),
    variations: z.array(
      z.strictObject({
        variationId: z.string(),
        key: z.string(),
        name: z.string(),
        description: z.string(),
        status: z.enum(['active', 'pending', 'deactivated']).exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'VisualEditorCbExperimentStub' })

export type VisualEditorCbExperimentStub = z.infer<typeof VisualEditorCbExperimentStubSchema>

export const SavedGroupSchema = z
  .strictObject({
    id: z.string(),
    type: z.enum(['condition', 'list', 'remote']),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      })
      .exactOptional(),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    condition: z
      .string()
      .meta({
        description: "When type = 'condition', this is the JSON-encoded condition for the group",
      })
      .exactOptional(),
    attributeKey: z
      .string()
      .meta({
        description:
          "When type = 'list' or 'remote', this is the attribute key the group is based on",
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({ description: "When type = 'list', this is the list of values for the attribute key" })
      .exactOptional(),
    description: z.string().max(10000).exactOptional(),
    projects: z.array(z.string()).exactOptional(),
    archived: z.boolean().exactOptional(),
    useEmptyListGroup: z.boolean().exactOptional(),
    currentUploadVersion: z
      .int()
      .meta({
        description:
          "When type = 'remote', the version of the upload the group uses. Absent when it uses none.",
      })
      .exactOptional(),
    currentUpload: z
      .union([
        z.strictObject({
          version: z.int(),
          dateCreated: z.iso.datetime({ offset: true }),
          numeric: z
            .boolean()
            .meta({
              description:
                "Whether the group's attribute is a number. Loaders store number IDs in their shortest form, String(Number(id)).",
            }),
        }),
        z.null(),
      ])
      .meta({
        description:
          "When type = 'remote', the upload whose IDs the group uses, or null if it has none. Loaders load this version.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'SavedGroup' })

export type SavedGroup = z.infer<typeof SavedGroupSchema>

export const SavedGroupRevisionReviewSchema = z
  .strictObject({
    id: z.string(),
    userId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    decision: z.enum(['approve', 'request-changes', 'comment']),
    comment: z.string().exactOptional(),
    stale: z
      .boolean()
      .meta({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    user: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'SavedGroupRevisionReview' })

export type SavedGroupRevisionReview = z.infer<typeof SavedGroupRevisionReviewSchema>

export const SavedGroupRevisionActivityLogEntrySchema = z
  .strictObject({
    id: z.string(),
    userId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    action: z.enum([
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
    description: z.string().nullable().exactOptional(),
    proposedChangesSnapshot: z
      .array(
        z.xor([
          z.strictObject({
            op: z.literal('add'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({ op: z.literal('remove'), path: z.string().regex(/^\/[^\/]+$/) }),
          z.strictObject({
            op: z.literal('replace'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({
            op: z.literal('move'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('copy'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('test'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
        ]),
      )
      .exactOptional(),
    targetSnapshot: z.any().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    user: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'SavedGroupRevisionActivityLogEntry' })

export type SavedGroupRevisionActivityLogEntry = z.infer<
  typeof SavedGroupRevisionActivityLogEntrySchema
>

export const SavedGroupRevisionSchema = z
  .strictObject({
    id: z.string(),
    version: z.int().exactOptional(),
    title: z.string().exactOptional(),
    status: z.enum([
      'draft',
      'pending-review',
      'approved',
      'changes-requested',
      'merged',
      'discarded',
    ]),
    authorId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    author: EventUserSchema.meta({
      description: "Who created the revision, with an API key's name",
    }).exactOptional(),
    authorEmail: z.string().exactOptional(),
    contributors: z.array(z.string()).exactOptional(),
    revertedFrom: z.string().exactOptional(),
    reviews: z.array(SavedGroupRevisionReviewSchema),
    activityLog: z.array(SavedGroupRevisionActivityLogEntrySchema),
    autoPublishOnApproval: z
      .boolean()
      .meta({ description: 'Publish automatically the moment this revision is approved.' })
      .exactOptional(),
    autoPublishEnabledBy: z
      .string()
      .meta({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      })
      .exactOptional(),
    autoPublishEnabledByUser: EventUserSchema.meta({
      description: "Who armed the deferred publish, with an API key's name",
    }).exactOptional(),
    scheduledPublishAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      })
      .exactOptional(),
    scheduledPublishLockEdits: z
      .boolean()
      .meta({ description: 'Content edits to this revision are frozen until it fires.' })
      .exactOptional(),
    scheduledPublishLockOthers: z
      .boolean()
      .meta({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      })
      .exactOptional(),
    scheduledPublishBypassApproval: z
      .boolean()
      .meta({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      })
      .exactOptional(),
    scheduledPublishAttempts: z
      .int()
      .meta({ description: 'How many times the poller has tried to publish this revision.' })
      .exactOptional(),
    scheduledPublishLastError: z
      .string()
      .meta({ description: 'Why the most recent deferred-publish attempt failed.' })
      .exactOptional(),
    scheduledPublishGaveUpAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      })
      .exactOptional(),
    resolution: z
      .strictObject({
        action: z.enum(['merged', 'discarded']),
        userId: z
          .string()
          .meta({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
        user: EventUserSchema.exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }),
      })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    baseSavedGroup: SavedGroupSchema,
    proposedSavedGroup: SavedGroupSchema,
    proposedChanges: z.array(
      z.xor([
        z.strictObject({
          op: z.literal('add'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
        z.strictObject({ op: z.literal('remove'), path: z.string().regex(/^\/[^\/]+$/) }),
        z.strictObject({
          op: z.literal('replace'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
        z.strictObject({
          op: z.literal('move'),
          from: z.string().regex(/^\/[^\/]+$/),
          path: z.string().regex(/^\/[^\/]+$/),
        }),
        z.strictObject({
          op: z.literal('copy'),
          from: z.string().regex(/^\/[^\/]+$/),
          path: z.string().regex(/^\/[^\/]+$/),
        }),
        z.strictObject({
          op: z.literal('test'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
      ]),
    ),
  })
  .meta({ ref: 'SavedGroupRevision' })

export type SavedGroupRevision = z.infer<typeof SavedGroupRevisionSchema>

export const SavedGroupReferenceResourceSchema = z
  .strictObject({
    id: z.string(),
    name: z.string().exactOptional(),
    project: z.string().exactOptional(),
  })
  .meta({ ref: 'SavedGroupReferenceResource' })

export type SavedGroupReferenceResource = z.infer<typeof SavedGroupReferenceResourceSchema>

export const SavedGroupReferencesSchema = z
  .strictObject({
    features: z.array(SavedGroupReferenceResourceSchema),
    experiments: z.array(
      z.strictObject({
        id: z.string(),
        name: z.string().exactOptional(),
        project: z.string().exactOptional(),
        projects: z.array(z.string()).exactOptional(),
      }),
    ),
    contextualBandits: z.array(SavedGroupReferenceResourceSchema),
    interleavings: z.array(SavedGroupReferenceResourceSchema),
    savedGroups: z.array(
      z.strictObject({
        id: z.string(),
        groupName: z.string().exactOptional(),
        projects: z.array(z.string()).exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'SavedGroupReferences' })

export type SavedGroupReferences = z.infer<typeof SavedGroupReferencesSchema>

export const SavedGroupUploadSchema = z
  .strictObject({
    savedGroupId: z.string(),
    version: z.int(),
    fileName: z
      .string()
      .nullable()
      .meta({ description: "The uploaded file's original name, if it was given" }),
    size: z.int().meta({ description: 'File size in bytes' }),
    sha256: z
      .string()
      .nullable()
      .meta({
        description:
          "Hex SHA-256 of the file, set once it's validated. Null if it isn't validated yet, or wasn't read in full.",
      }),
    dateCreated: z.iso.datetime({ offset: true }),
    createdBy: z
      .string()
      .meta({
        description:
          'Who uploaded it: a user ID, or an API key ID (`key_…`) for a key acting as itself',
      }),
    status: z
      .xor([
        z.strictObject({ type: z.literal('pending') }),
        z.strictObject({
          type: z.literal('valid'),
          idCount: z
            .int()
            .min(0)
            .meta({ description: 'IDs in the file, before removing duplicates' }),
        }),
        z.strictObject({
          type: z.literal('invalid'),
          invalidLineCount: z.int().min(0),
          errors: z
            .array(z.string().max(500))
            .max(10)
            .meta({ description: 'The first problems found in the file' }),
        }),
      ])
      .meta({
        description:
          '`pending` until GrowthBook has checked the whole file. Loaders only see `valid` uploads.',
      }),
    loads: z
      .array(
        z.strictObject({
          storeId: z
            .string()
            .min(1)
            .max(100)
            .meta({
              description:
                "The data store's ID, such as `redis-us-east`, set in the loader's config. Loaders sharing a store (such as one Redis) use the same ID. Shown in the UI.",
            }),
          status: z
            .xor([
              z.strictObject({ type: z.literal('loading') }),
              z.strictObject({
                type: z.literal('loaded'),
                rowCount: z.int().min(0).meta({ description: 'Unique IDs loaded' }),
              }),
              z
                .strictObject({
                  type: z.literal('invalid'),
                  invalidLineCount: z.int().min(0),
                  errors: z
                    .array(z.string().max(500))
                    .max(10)
                    .meta({ description: 'The first problems found in the file' }),
                })
                .meta({
                  description:
                    'The file has problems, so the store kept serving the previous upload',
                }),
              z.strictObject({
                type: z.literal('failed'),
                error: z
                  .string()
                  .max(2000)
                  .meta({ description: 'A problem in the data store, not the file' }),
              }),
            ])
            .meta({
              description:
                'Loaders validate the file while loading it, so each store reports its own result.',
            }),
          dateUpdated: z.iso.datetime({ offset: true }),
        }),
      )
      .meta({ description: "Each data store's latest report on loading this upload" }),
  })
  .meta({ ref: 'SavedGroupUpload' })

export type SavedGroupUpload = z.infer<typeof SavedGroupUploadSchema>

export const ConstantSchema = z
  .strictObject({
    id: z.string(),
    key: z
      .string()
      .meta({ description: 'Stable reference handle; used as `@const:key` in values' }),
    name: z.string(),
    type: z.enum(['string', 'json']),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      })
      .exactOptional(),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The default value (raw string for `string` constants, JSON-encoded for `json` constants)',
      })
      .exactOptional(),
    environmentValues: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Per-environment value overrides (environment id → value). Falls back to `value` when an environment is absent.',
      })
      .exactOptional(),
    description: z.string().max(10000).exactOptional(),
    project: z
      .string()
      .meta({ description: 'The project this constant belongs to (empty = all projects)' })
      .exactOptional(),
    archived: z.boolean().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'Constant' })

export type Constant = z.infer<typeof ConstantSchema>

export const ConstantRevisionReviewSchema = z
  .strictObject({
    id: z.string(),
    userId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    decision: z.enum(['approve', 'request-changes', 'comment']),
    comment: z.string().exactOptional(),
    stale: z
      .boolean()
      .meta({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    user: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'ConstantRevisionReview' })

export type ConstantRevisionReview = z.infer<typeof ConstantRevisionReviewSchema>

export const ConstantRevisionActivityLogEntrySchema = z
  .strictObject({
    id: z.string(),
    userId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    action: z.enum([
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
    description: z.string().nullable().exactOptional(),
    proposedChangesSnapshot: z
      .array(
        z.xor([
          z.strictObject({
            op: z.literal('add'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({ op: z.literal('remove'), path: z.string().regex(/^\/[^\/]+$/) }),
          z.strictObject({
            op: z.literal('replace'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({
            op: z.literal('move'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('copy'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('test'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
        ]),
      )
      .exactOptional(),
    targetSnapshot: z.any().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    user: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'ConstantRevisionActivityLogEntry' })

export type ConstantRevisionActivityLogEntry = z.infer<
  typeof ConstantRevisionActivityLogEntrySchema
>

export const ConstantRevisionSchema = z
  .strictObject({
    id: z.string(),
    version: z.int().exactOptional(),
    title: z.string().exactOptional(),
    status: z.enum([
      'draft',
      'pending-review',
      'approved',
      'changes-requested',
      'merged',
      'discarded',
    ]),
    authorId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    author: EventUserSchema.meta({
      description: "Who created the revision, with an API key's name",
    }).exactOptional(),
    authorEmail: z.string().exactOptional(),
    contributors: z.array(z.string()).exactOptional(),
    revertedFrom: z.string().exactOptional(),
    reviews: z.array(ConstantRevisionReviewSchema),
    activityLog: z.array(ConstantRevisionActivityLogEntrySchema),
    autoPublishOnApproval: z
      .boolean()
      .meta({ description: 'Publish automatically the moment this revision is approved.' })
      .exactOptional(),
    autoPublishEnabledBy: z
      .string()
      .meta({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      })
      .exactOptional(),
    autoPublishEnabledByUser: EventUserSchema.meta({
      description: "Who armed the deferred publish, with an API key's name",
    }).exactOptional(),
    scheduledPublishAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      })
      .exactOptional(),
    scheduledPublishLockEdits: z
      .boolean()
      .meta({ description: 'Content edits to this revision are frozen until it fires.' })
      .exactOptional(),
    scheduledPublishLockOthers: z
      .boolean()
      .meta({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      })
      .exactOptional(),
    scheduledPublishBypassApproval: z
      .boolean()
      .meta({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      })
      .exactOptional(),
    scheduledPublishAttempts: z
      .int()
      .meta({ description: 'How many times the poller has tried to publish this revision.' })
      .exactOptional(),
    scheduledPublishLastError: z
      .string()
      .meta({ description: 'Why the most recent deferred-publish attempt failed.' })
      .exactOptional(),
    scheduledPublishGaveUpAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      })
      .exactOptional(),
    resolution: z
      .strictObject({
        action: z.enum(['merged', 'discarded']),
        userId: z
          .string()
          .meta({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
        user: EventUserSchema.exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }),
      })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    baseConstant: ConstantSchema,
    proposedConstant: ConstantSchema,
    proposedChanges: z.array(
      z.xor([
        z.strictObject({
          op: z.literal('add'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
        z.strictObject({ op: z.literal('remove'), path: z.string().regex(/^\/[^\/]+$/) }),
        z.strictObject({
          op: z.literal('replace'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
        z.strictObject({
          op: z.literal('move'),
          from: z.string().regex(/^\/[^\/]+$/),
          path: z.string().regex(/^\/[^\/]+$/),
        }),
        z.strictObject({
          op: z.literal('copy'),
          from: z.string().regex(/^\/[^\/]+$/),
          path: z.string().regex(/^\/[^\/]+$/),
        }),
        z.strictObject({
          op: z.literal('test'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
      ]),
    ),
  })
  .meta({ ref: 'ConstantRevision' })

export type ConstantRevision = z.infer<typeof ConstantRevisionSchema>

export const ConstantReferencesSchema = z
  .strictObject({
    features: z.array(
      z.strictObject({
        id: z.string(),
        name: z.string().exactOptional(),
        project: z.string().exactOptional(),
      }),
    ),
    constants: z.array(
      z.strictObject({
        id: z.string(),
        key: z.string(),
        name: z.string(),
        project: z.string().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'ConstantReferences' })

export type ConstantReferences = z.infer<typeof ConstantReferencesSchema>

export const ConfigSchema = z
  .strictObject({
    id: z.string(),
    key: z
      .string()
      .meta({ description: 'Stable reference handle; used as `@config:key` in values' }),
    name: z.string(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      })
      .exactOptional(),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'The `key` of the config this one inherits from (lineage parent — the primary spine). Synthesized into `$extends` at resolution time and never stored in `value`.',
      })
      .exactOptional(),
    extends: z
      .array(z.string())
      .meta({
        description:
          "Additional composition bases (config `key`s) layered on top of `parent`, in precedence order (later overrides earlier; all override `parent`; this config's own keys win last). Like `parent`, set via this field — never via a `@config:` entry in `value`.",
      })
      .exactOptional(),
    value: z
      .record(z.string(), z.any())
      .meta({
        description:
          "This config's own base value as a JSON object (its declared fields only — inherited fields are layered in at resolution time, not stored here). Per-environment/project variants are expressed via `scopedOverrides`, not here.",
      })
      .exactOptional(),
    scopedOverrides: z
      .array(
        z.strictObject({
          config: z
            .string()
            .meta({
              description:
                'The `key` of the flavor config (a child config) whose value patches this config when the scope matches.',
            }),
          environments: z
            .array(z.string())
            .meta({
              description:
                'Environment ids this entry applies to. Empty/omitted = any environment.',
            })
            .exactOptional(),
          projects: z
            .array(z.string())
            .meta({
              description: 'Project ids this entry applies to. Empty/omitted = any project.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          "Ordered, first-match-wins environment/project-scoped variant selection. Each entry points at a flavor config (a child config, by `key`) whose value is deep-merged onto this config's resolved value when the (environment, project) scope matches — resolved at build time, per layer. This is how you create an environment-scoped override (as opposed to a plain child config): make a child config for the override value, then add it here with its scope. Send the complete list to replace it; an empty array clears all overrides. Entries must reference existing configs, may not reference this config itself, and may not be unreachable (fully subsumed by an earlier entry).",
      })
      .exactOptional(),
    scopedConfig: z
      .strictObject({
        parent: z
          .string()
          .meta({ description: 'The base config this one is a scoped override of.' }),
        environments: z
          .array(z.string())
          .meta({
            description:
              'Environments this override applies to (empty/absent = every environment).',
          })
          .exactOptional(),
        projects: z
          .array(z.string())
          .meta({
            description: 'Projects this override applies to (empty/absent = every project).',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Present ONLY when this config is an environment/project-scoped override (a "flavor") of another config. Its value is a patch that applies solely within the listed environments/projects, layered onto `parent` at resolution — it is NOT a standalone config. A plain config (including an ordinary child that just inherits from a `parent`) omits this field entirely. Read-only: create/change the relationship via the parent config\'s `scopedOverrides`, never by setting this directly.',
      })
      .exactOptional(),
    description: z.string().max(10000).exactOptional(),
    project: z
      .string()
      .meta({ description: 'The project this config belongs to (empty = all projects)' })
      .exactOptional(),
    archived: z.boolean().exactOptional(),
    schema: z
      .strictObject({
        type: z.literal('json-schema'),
        value: z
          .record(z.string(), z.any())
          .meta({ description: 'A JSON Schema document (an object).' }),
      })
      .meta({
        description:
          "This config's own field definitions as a JSON Schema document (its contribution to the family's effective schema). Inherited fields are owned by ancestors and are not repeated here.",
      })
      .exactOptional(),
    extensible: z
      .boolean()
      .meta({
        description:
          "Whether this config family permits extra keys beyond the declared fields (child configs, feature rules, ad-hoc overrides). Only the root config's flag applies. Absent = inherit the org default.",
      })
      .exactOptional(),
    invariants: z
      .array(
        z.strictObject({
          name: z.string().max(128).meta({ description: 'Unique name for the rule.' }),
          rule: z
            .record(z.string(), z.any())
            .meta({
              description:
                "A mongo condition (mongrule) boolean expression over the config's fields.",
            }),
          message: z
            .string()
            .max(10000)
            .meta({ description: 'Human-readable error shown when the rule is violated.' }),
        }),
      )
      .meta({
        description:
          "Cross-field validation rules (relational checks JSON Schema can't express, e.g. implications or comparing two fields), evaluated against the resolved value at publish.",
      })
      .exactOptional(),
    locked: z
      .boolean()
      .meta({
        description:
          'Whether this Config is locked to a published revision. Drafts can still be created and edited while locked, but no change can be published until a user with Bypass draft approvals access unlocks it.',
      })
      .exactOptional(),
    experimentGuard: z
      .boolean()
      .meta({
        description:
          'Whether the experiment guard is enabled. When enabled, publishing a value used by a running experiment returns a warning that must be acknowledged with `ignoreWarnings: true`. Disabling the guard requires Bypass draft approvals access.',
      })
      .exactOptional(),
    lockedRevision: z
      .strictObject({ id: z.string(), version: z.number() })
      .meta({
        description:
          'The pinned published revision (present only when `locked`). Fetch it via `GET /configs-revisions/:key/:version` for a value guaranteed not to disappear or mutate — use it to pin reproducible builds.',
      })
      .exactOptional(),
    lockedBy: z
      .string()
      .meta({
        description:
          "Who locked the config: a member's user ID, or an API key's ID when it acted as itself",
      })
      .exactOptional(),
    dateLocked: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the config was locked (when `locked`).' })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'Config' })

export type Config = z.infer<typeof ConfigSchema>

export const ConfigSchemaSourceSchema = z
  .xor([
    z.strictObject({
      type: z.literal('json-schema'),
      value: z
        .record(z.string(), z.any())
        .meta({ description: 'A JSON Schema document (an object).' }),
    }),
    z.strictObject({
      type: z.literal('typescript'),
      value: z.string().meta({ description: 'TypeScript source — an interface or object type.' }),
    }),
    z.strictObject({
      type: z.literal('protobuf'),
      value: z.string().meta({ description: 'Protobuf (proto3) source — a `message` definition.' }),
    }),
    z.strictObject({
      type: z.literal('python'),
      value: z.string().meta({ description: 'Python source — a Pydantic `BaseModel` class.' }),
    }),
    z.strictObject({
      type: z.literal('go'),
      value: z.string().meta({ description: 'Go source — a `struct` definition.' }),
    }),
    z.strictObject({
      type: z.literal('rust'),
      value: z.string().meta({ description: 'Rust source — a serde `struct` definition.' }),
    }),
  ])
  .meta({ ref: 'ConfigSchemaSource' })

export type ConfigSchemaSource = z.infer<typeof ConfigSchemaSourceSchema>

export const ConfigSchemaWarningSchema = z
  .strictObject({
    code: z.enum([
      'dropped-declaration',
      'non-object-root',
      'unresolved-type',
      'unsupported-member',
      'redundant-declaration',
      'undeclared-rule-field',
      'inferred-field',
    ]),
    message: z.string(),
    path: z.string().exactOptional(),
  })
  .meta({ ref: 'ConfigSchemaWarning' })

export type ConfigSchemaWarning = z.infer<typeof ConfigSchemaWarningSchema>

export const ConfigRevisionReviewSchema = z
  .strictObject({
    id: z.string(),
    userId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    decision: z.enum(['approve', 'request-changes', 'comment']),
    comment: z.string().exactOptional(),
    stale: z
      .boolean()
      .meta({
        description:
          'True if a later review cycle (re-submit, approval reset, recall, or reopen) superseded this verdict. Stale verdicts are kept for attribution but no longer count as an active approval or change-request.',
      })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    user: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'ConfigRevisionReview' })

export type ConfigRevisionReview = z.infer<typeof ConfigRevisionReviewSchema>

export const ConfigRevisionActivityLogEntrySchema = z
  .strictObject({
    id: z.string(),
    userId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    action: z.enum([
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
    description: z.string().nullable().exactOptional(),
    proposedChangesSnapshot: z
      .array(
        z.xor([
          z.strictObject({
            op: z.literal('add'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({ op: z.literal('remove'), path: z.string().regex(/^\/[^\/]+$/) }),
          z.strictObject({
            op: z.literal('replace'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
          z.strictObject({
            op: z.literal('move'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('copy'),
            from: z.string().regex(/^\/[^\/]+$/),
            path: z.string().regex(/^\/[^\/]+$/),
          }),
          z.strictObject({
            op: z.literal('test'),
            path: z.string().regex(/^\/[^\/]+$/),
            value: z.any(),
          }),
        ]),
      )
      .exactOptional(),
    targetSnapshot: z.any().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    user: EventUserSchema.exactOptional(),
  })
  .meta({ ref: 'ConfigRevisionActivityLogEntry' })

export type ConfigRevisionActivityLogEntry = z.infer<typeof ConfigRevisionActivityLogEntrySchema>

export const ConfigRevisionSchema = z
  .strictObject({
    id: z.string(),
    version: z.int().exactOptional(),
    title: z.string().exactOptional(),
    status: z.enum([
      'draft',
      'pending-review',
      'approved',
      'changes-requested',
      'merged',
      'discarded',
    ]),
    authorId: z
      .string()
      .meta({
        description: "Who acted: a member's user ID, or an API key's ID when it acted as itself",
      }),
    author: EventUserSchema.meta({
      description: "Who created the revision, with an API key's name",
    }).exactOptional(),
    authorEmail: z.string().exactOptional(),
    contributors: z.array(z.string()).exactOptional(),
    revertedFrom: z.string().exactOptional(),
    reviews: z.array(ConfigRevisionReviewSchema),
    activityLog: z.array(ConfigRevisionActivityLogEntrySchema),
    autoPublishOnApproval: z
      .boolean()
      .meta({ description: 'Publish automatically the moment this revision is approved.' })
      .exactOptional(),
    autoPublishEnabledBy: z
      .string()
      .meta({
        description:
          "User or API key the deferred publish runs as, re-checked when it fires. A key that assumed a member's role is recorded as `<keyId>:<memberId>`.",
      })
      .exactOptional(),
    autoPublishEnabledByUser: EventUserSchema.meta({
      description: "Who armed the deferred publish, with an API key's name",
    }).exactOptional(),
    scheduledPublishAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the deferred publish fires. Absent when the revision publishes on approval instead, or is not armed at all.',
      })
      .exactOptional(),
    scheduledPublishLockEdits: z
      .boolean()
      .meta({ description: 'Content edits to this revision are frozen until it fires.' })
      .exactOptional(),
    scheduledPublishLockOthers: z
      .boolean()
      .meta({
        description:
          'Other revisions of the same resource cannot publish until this one fires or is cancelled.',
      })
      .exactOptional(),
    scheduledPublishBypassApproval: z
      .boolean()
      .meta({
        description:
          'Armed by a caller who bypassed the approval requirement. Such a schedule must be cancelled and re-armed rather than edited.',
      })
      .exactOptional(),
    scheduledPublishAttempts: z
      .int()
      .meta({ description: 'How many times the poller has tried to publish this revision.' })
      .exactOptional(),
    scheduledPublishLastError: z
      .string()
      .meta({ description: 'Why the most recent deferred-publish attempt failed.' })
      .exactOptional(),
    scheduledPublishGaveUpAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the poller stopped retrying. Giving up CLEARS the schedule and disarms auto-publish, so nothing fires again until the revision is re-armed. The draft is left open, with `scheduledPublishLastError` preserved for context.',
      })
      .exactOptional(),
    resolution: z
      .strictObject({
        action: z.enum(['merged', 'discarded']),
        userId: z
          .string()
          .meta({
            description:
              "Who acted: a member's user ID, or an API key's ID when it acted as itself",
          }),
        user: EventUserSchema.exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }),
      })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    baseConfig: ConfigSchema,
    proposedConfig: ConfigSchema,
    proposedChanges: z.array(
      z.xor([
        z.strictObject({
          op: z.literal('add'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
        z.strictObject({ op: z.literal('remove'), path: z.string().regex(/^\/[^\/]+$/) }),
        z.strictObject({
          op: z.literal('replace'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
        z.strictObject({
          op: z.literal('move'),
          from: z.string().regex(/^\/[^\/]+$/),
          path: z.string().regex(/^\/[^\/]+$/),
        }),
        z.strictObject({
          op: z.literal('copy'),
          from: z.string().regex(/^\/[^\/]+$/),
          path: z.string().regex(/^\/[^\/]+$/),
        }),
        z.strictObject({
          op: z.literal('test'),
          path: z.string().regex(/^\/[^\/]+$/),
          value: z.any(),
        }),
      ]),
    ),
  })
  .meta({ ref: 'ConfigRevision' })

export type ConfigRevision = z.infer<typeof ConfigRevisionSchema>

export const ConfigReferencesSchema = z
  .strictObject({
    features: z.array(
      z.strictObject({
        id: z.string(),
        name: z.string().exactOptional(),
        project: z.string().exactOptional(),
      }),
    ),
    constants: z.array(
      z.strictObject({
        id: z.string(),
        key: z.string(),
        name: z.string(),
        project: z.string().exactOptional(),
        isConfig: z.boolean().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'ConfigReferences' })

export type ConfigReferences = z.infer<typeof ConfigReferencesSchema>

export const ConfigKeyUsageSchema = z
  .strictObject({
    familyKeys: z.array(z.string()),
    implementations: z.array(
      z.strictObject({
        featureId: z.string(),
        project: z.string().exactOptional(),
        location: z.enum(['defaultValue', 'rule']),
        ruleType: z.string().exactOptional(),
        ruleId: z.string().exactOptional(),
        experimentId: z.string().exactOptional(),
        experimentName: z.string().exactOptional(),
        experimentStatus: z.string().exactOptional(),
        variationId: z.string().exactOptional(),
        configKey: z.string(),
        relation: z.enum(['self', 'ancestor', 'descendant', 'other']).exactOptional(),
        keys: z.array(z.string()),
        state: z.enum(['live', 'draft']),
        revisionVersion: z.number().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'ConfigKeyUsage' })

export type ConfigKeyUsage = z.infer<typeof ConfigKeyUsageSchema>

export const ConfigLineageSchema = z
  .strictObject({
    root: z.string().meta({ description: 'The key of the family root (the topmost ancestor).' }),
    target: z.string().meta({ description: "The requested config's key." }),
    ancestors: z
      .array(z.string())
      .meta({
        description: "The target's ancestor keys, root-first, ending at its immediate parent.",
      }),
    descendants: z
      .array(z.string())
      .meta({ description: 'Keys of every config that descends from the target.' }),
    nodes: z
      .array(
        z.strictObject({
          key: z.string(),
          name: z.string(),
          parent: z
            .string()
            .nullable()
            .meta({
              description: "The lineage parent's key (tree spine), or null for the family root.",
            }),
          extends: z
            .array(z.string())
            .meta({
              description:
                'Additional composition bases (mixin config keys) layered on top of `parent`. The tree shape follows `parent`/`depth`; these express composition beyond the parent/child spine.',
            })
            .exactOptional(),
          project: z.string().exactOptional(),
          archived: z.boolean(),
          depth: z
            .int()
            .meta({
              description: 'Distance from the family root along the `parent` spine (root is 0).',
            }),
          isTarget: z.boolean().meta({ description: 'True for the requested config.' }),
          incompatibleFields: z
            .array(z.string())
            .meta({
              description:
                'Own value keys whose value no longer conforms to the effective (inherited) field type and must be fixed. Empty when all conform.',
            })
            .exactOptional(),
          orphanedFields: z
            .array(z.string())
            .meta({
              description:
                "Own value keys the schema doesn't declare, for example because an ancestor removed the field. They're still served, but nothing checks them, and validation rules see them as null. When the base Config doesn't allow extra fields, publishing this Config fails until they're removed or added to a schema.",
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Every config in the family (root plus all descendants), breadth-first.',
      }),
  })
  .meta({ ref: 'ConfigLineage' })

export type ConfigLineage = z.infer<typeof ConfigLineageSchema>

export const ConfigSchemaVerifySchema = z
  .strictObject({
    inSync: z
      .boolean()
      .meta({
        description:
          "True when the supplied schema is canonically identical to the config's stored schema.",
      }),
    fingerprint: z
      .string()
      .meta({ description: "Canonical fingerprint of the config's stored schema." }),
    incomingFingerprint: z
      .string()
      .meta({ description: 'Canonical fingerprint of the supplied schema.' }),
    drift: z
      .strictObject({
        contract: z
          .array(
            z.strictObject({ key: z.string(), change: z.enum(['added', 'removed', 'changed']) }),
          )
          .meta({
            description:
              'Changes that alter what validates (type/enum/required/nullable/bounds/structure, or an added/removed field).',
          }),
        docs: z
          .array(
            z.strictObject({ key: z.string(), change: z.enum(['added', 'removed', 'changed']) }),
          )
          .meta({ description: 'Description-only changes (no effect on validation).' }),
      })
      .meta({ description: 'Present only when `inSync` is false.' })
      .exactOptional(),
    ancestorOwnedFields: z
      .array(
        z.strictObject({
          key: z.string(),
          ownedBy: z
            .string()
            .meta({ description: 'Key of the ancestor config that owns the field.' }),
          identical: z
            .boolean()
            .meta({
              description:
                "True when the supplied definition matches the ancestor's contract — a save would strip it harmlessly (with a warning). False means a save would be rejected.",
            }),
        }),
      )
      .meta({
        description:
          'Supplied fields an ancestor config already owns ("base wins"). Subtract these from `drift.contract` adds when round-tripping a full effective schema.',
      })
      .exactOptional(),
    warnings: z.array(ConfigSchemaWarningSchema).exactOptional(),
  })
  .meta({ ref: 'ConfigSchemaVerify' })

export type ConfigSchemaVerify = z.infer<typeof ConfigSchemaVerifySchema>

export const ConfigSchemaExportSchema = z
  .strictObject({
    schema: ConfigSchemaSourceSchema.meta({
      description:
        'The config\'s schema in the requested format: a JSON Schema document (`{ type: "json-schema", value }`) or rendered TypeScript source (`{ type: "typescript", value }`).',
    }),
    effective: z
      .boolean()
      .meta({
        description:
          "True when the schema includes inherited fields accumulated across the lineage; false when it is only this config's own fields.",
      }),
    additionalProperties: z
      .boolean()
      .meta({ description: 'Whether the config family permits extra keys.' }),
  })
  .meta({ ref: 'ConfigSchemaExport' })

export type ConfigSchemaExport = z.infer<typeof ConfigSchemaExportSchema>

export const FeatureRevisionRefSchema = z
  .strictObject({
    entityType: z.literal('feature'),
    id: z.string().meta({ description: 'Feature Flag id.' }),
    version: z.int().meta({ description: 'Revision version to publish.' }),
  })
  .meta({ ref: 'FeatureRevisionRef' })

export type FeatureRevisionRef = z.infer<typeof FeatureRevisionRefSchema>

export const SavedGroupRevisionRefSchema = z
  .strictObject({
    entityType: z.literal('saved-group'),
    id: z.string().meta({ description: 'Saved Group id.' }),
    version: z.int().meta({ description: 'Revision version to publish.' }),
  })
  .meta({ ref: 'SavedGroupRevisionRef' })

export type SavedGroupRevisionRef = z.infer<typeof SavedGroupRevisionRefSchema>

export const ConfigRevisionRefSchema = z
  .strictObject({
    entityType: z.literal('config'),
    key: z.string().meta({ description: 'Config key.' }),
    version: z.int().meta({ description: 'Revision version to publish.' }),
  })
  .meta({ ref: 'ConfigRevisionRef' })

export type ConfigRevisionRef = z.infer<typeof ConfigRevisionRefSchema>

export const ConstantRevisionRefSchema = z
  .strictObject({
    entityType: z.literal('constant'),
    key: z.string().meta({ description: 'Constant key.' }),
    version: z.int().meta({ description: 'Revision version to publish.' }),
  })
  .meta({ ref: 'ConstantRevisionRef' })

export type ConstantRevisionRef = z.infer<typeof ConstantRevisionRefSchema>

export const SdkConnectionRevisionRefSchema = z
  .strictObject({
    entityType: z.literal('sdk-connection'),
    id: z.string().meta({ description: 'SDK Connection id.' }),
    version: z.int().meta({ description: 'Revision version to publish.' }),
  })
  .meta({ ref: 'SdkConnectionRevisionRef' })

export type SdkConnectionRevisionRef = z.infer<typeof SdkConnectionRevisionRefSchema>

export const RevisionIdRefSchema = z
  .strictObject({
    entityType: z.enum(['feature', 'saved-group', 'config', 'constant', 'sdk-connection']),
    revisionId: z
      .string()
      .meta({
        description:
          'A revision id from this API or the revision webhooks (`rev_…` / `frev_…`). Alternative to identifier + version.',
      }),
  })
  .meta({ ref: 'RevisionIdRef' })

export type RevisionIdRef = z.infer<typeof RevisionIdRefSchema>

export const CustomHookSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    hook: z
      .enum([
        'validateFeature',
        'validateFeatureRevision',
        'validateConfig',
        'validateConfigRevision',
        'validateExperiment',
        'validateSdkConnection',
        'validateSdkConnectionRevision',
      ])
      .meta({
        description: 'Which save/publish event runs the hook (and which entity type it validates)',
      }),
    code: z
      .string()
      .meta({
        description:
          'JavaScript function body executed in the sandbox. Throw an Error to block the save; call `addWarning(msg)` for a soft warning.',
      }),
    enabled: z.boolean(),
    projects: z
      .array(z.string())
      .meta({
        description:
          'Project ids the hook applies to (empty = all projects). Always empty for entity-scoped hooks.',
      }),
    entityType: z
      .enum(['feature', 'config', 'experiment', 'sdkConnection'])
      .meta({ description: 'Set (with entityId) to scope the hook to a single resource.' })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description:
          'The scoped resource: a feature id, an experiment id, an SDK Connection id, or a config key. A config-scoped hook always runs for that config and every config that inherits from it (via parent/extends, transitively).',
      })
      .exactOptional(),
    incrementalChangesOnly: z
      .boolean()
      .meta({
        description:
          'When true, errors/warnings that already existed before the change being validated are suppressed',
      })
      .exactOptional(),
    lastSuccess: z.iso.datetime({ offset: true }).exactOptional(),
    lastFailure: z.iso.datetime({ offset: true }).exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'CustomHook' })

export type CustomHook = z.infer<typeof CustomHookSchema>

export const OrganizationSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The Growthbook unique identifier for the organization' })
      .exactOptional(),
    externalId: z
      .string()
      .meta({
        description: 'An optional identifier that you use within your company for the organization',
      })
      .exactOptional(),
    dateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the organization was created' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the organization' }).exactOptional(),
    ownerEmail: z
      .string()
      .meta({ description: 'The email address of the organization owner' })
      .exactOptional(),
  })
  .meta({ ref: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const FactTableColumnSchema = z
  .strictObject({
    column: z.string().meta({ description: 'The actual column name in the database/SQL query' }),
    datatype: z
      .enum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''])
      .meta({
        description:
          "The column's data type (can be an override of the warehouse-reported datatype, for JSON string columns for example).",
      }),
    dataTypeFromWarehouse: z
      .enum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''])
      .meta({ description: 'The warehouse-reported datatype.', readOnly: true })
      .exactOptional(),
    numberFormat: z
      .enum([
        '',
        'currency',
        'time:seconds',
        'time:milliseconds',
        'memory:bytes',
        'memory:kilobytes',
      ])
      .exactOptional(),
    jsonFields: z
      .record(
        z.string(),
        z.strictObject({
          datatype: z
            .enum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''])
            .exactOptional(),
        }),
      )
      .meta({ description: 'For JSON columns, defines the structure of nested fields' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Display name for the column (can be different from the actual column name)',
      })
      .exactOptional(),
    description: z
      .string()
      .max(10000)
      .meta({ description: 'What the column contains.' })
      .exactOptional(),
    alwaysInlineFilter: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether this column should always be included as an inline filter in queries',
      })
      .exactOptional(),
    conditionalInlineFilters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
      })
      .exactOptional(),
    deleted: z.boolean().default(false).exactOptional(),
    isAutoSliceColumn: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
      })
      .exactOptional(),
    autoSlices: z
      .array(z.string())
      .meta({ description: 'Specific slices to automatically analyze for this column.' })
      .exactOptional(),
    lockedAutoSlices: z
      .array(z.string())
      .meta({
        description:
          "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
      })
      .exactOptional(),
    isVirtual: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
      })
      .exactOptional(),
    sql: z
      .string()
      .meta({
        description:
          'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
      })
      .exactOptional(),
    topValues: z
      .array(z.string())
      .meta({
        description:
          'The most common values for this column, sampled from the warehouse to populate filter pickers and auto slices. Read-only.',
        readOnly: true,
      })
      .exactOptional(),
    topValuesDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When topValues was last refreshed for this column.', readOnly: true })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    dateUpdated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ ref: 'FactTableColumn' })

export type FactTableColumn = z.infer<typeof FactTableColumnSchema>

export const FactTableSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    description: z.string().max(10000),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    projects: z.array(z.string()),
    tags: z.array(z.string()),
    datasource: z.string(),
    userIdTypes: z.array(z.string()),
    userIdColumns: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Maps an identifier type to the column holding it, for SQL that does not alias its columns to the identifier type names, e.g. `{"user_id": "userId"}`. May also be a single-level field path into a JSON column (`properties.userId`). Unmapped types use the identifier type name as the column name.',
      })
      .exactOptional(),
    aggregatedFactTableSettings: z
      .strictObject({
        idTypes: z.array(z.string()),
        updateTime: z.strictObject({ time: z.string(), timezone: z.string() }),
        lookbackWindow: z.int().gt(0),
        restateChunkDays: z.int().min(1).max(7).exactOptional(),
      })
      .meta({
        description:
          'Settings for maintaining shared daily aggregated tables (a subset of userIdTypes plus the daily update time and restate lookback window) used to speed up CUPED. Requires the data pipeline (pipeline-mode) feature.',
      })
      .exactOptional(),
    sql: z.string(),
    timestampColumn: z
      .string()
      .meta({
        description:
          'The column holding the event timestamp. Must be a date column on this fact table. Defaults to "timestamp" when unset.',
      })
      .exactOptional(),
    eventName: z
      .string()
      .meta({ description: 'The event name used in SQL template variables' })
      .exactOptional(),
    columns: z
      .array(FactTableColumnSchema)
      .meta({ description: 'Array of column definitions for this fact table' })
      .exactOptional(),
    columnsError: z
      .string()
      .nullable()
      .meta({
        description: 'Error message if there was an issue parsing the SQL schema',
        readOnly: true,
      })
      .exactOptional(),
    columnRefreshPending: z
      .boolean()
      .meta({
        description:
          "True while the fact table's column schema is being detected in the background. While true, `columns` may be empty or incomplete and metrics referencing not-yet-detected columns cannot be created.",
      })
      .exactOptional(),
    archived: z.boolean().exactOptional(),
    autoSliceUpdatesEnabled: z
      .boolean()
      .meta({
        description:
          "Whether Auto Slice values for this fact table's columns are refreshed automatically in the background.",
      })
      .exactOptional(),
    managedBy: z
      .enum(['', 'api', 'admin', 'dbt'])
      .meta({
        description:
          'Where this fact table must be managed from. If not set (empty string), it can be managed from anywhere.',
      }),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'FactTable' })

export type FactTable = z.infer<typeof FactTableSchema>

export const FactTableColumnInputSchema = z
  .strictObject({
    column: z.string().meta({ description: 'The actual column name in the database/SQL query' }),
    datatype: z
      .enum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''])
      .meta({
        description:
          'The column\'s data type. Omit (or send "") to have it auto-detected from the SQL.',
      })
      .exactOptional(),
    numberFormat: z
      .enum([
        '',
        'currency',
        'time:seconds',
        'time:milliseconds',
        'memory:bytes',
        'memory:kilobytes',
      ])
      .exactOptional(),
    jsonFields: z
      .record(
        z.string(),
        z.strictObject({
          datatype: z
            .enum(['number', 'string', 'date', 'boolean', 'json', 'binary', 'other', ''])
            .exactOptional(),
        }),
      )
      .meta({ description: 'For JSON columns, defines the structure of nested fields' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Display name for the column (can be different from the actual column name)',
      })
      .exactOptional(),
    description: z
      .string()
      .max(10000)
      .meta({ description: 'What the column contains.' })
      .exactOptional(),
    alwaysInlineFilter: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether this column should always be included as an inline filter in queries',
      })
      .exactOptional(),
    conditionalInlineFilters: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Value -> additional column to prompt for when a metric filters this column to that value, e.g. {"Page View": "path", "Modal Open": "properties.modalType"}. Requires alwaysInlineFilter.',
      })
      .exactOptional(),
    deleted: z.boolean().default(false).exactOptional(),
    isAutoSliceColumn: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this column can be used for auto slice analysis. This is an enterprise feature.',
      })
      .exactOptional(),
    autoSlices: z
      .array(z.string())
      .meta({ description: 'Specific slices to automatically analyze for this column.' })
      .exactOptional(),
    lockedAutoSlices: z
      .array(z.string())
      .meta({
        description:
          "Locked slices that are protected from automatic updates. These will always be included in the slice levels even if they're not in the top values query results.",
      })
      .exactOptional(),
    isVirtual: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Whether this is a virtual (computed) column defined by a SQL expression rather than detected from the fact table SQL. Can be set when creating a column, but a column's origin cannot be changed afterwards — sending a value that contradicts an existing column is rejected.",
      })
      .exactOptional(),
    sql: z
      .string()
      .meta({
        description:
          'For virtual columns, the SQL expression that computes the column value. Only valid on a virtual column; when omitted from an update, the existing expression is preserved.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FactTableColumnInput' })

export type FactTableColumnInput = z.infer<typeof FactTableColumnInputSchema>

export const FactTableFilterSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    description: z.string().max(10000),
    value: z.string(),
    managedBy: z
      .enum(['', 'api'])
      .meta({
        description:
          'Where this fact table filter must be managed from. If not set (empty string), it can be managed from anywhere.',
      }),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'FactTableFilter' })

export type FactTableFilter = z.infer<typeof FactTableFilterSchema>

export const AggregatedFactTableSchema = z
  .strictObject({
    idType: z.string().meta({ description: 'The id type this aggregated table is keyed by' }),
    status: z
      .enum(['running', 'error', 'pending', 'active'])
      .meta({
        description:
          'Materialization status: `pending` (not yet built), `running` (a refresh is in progress), `active` (materialized and queryable), or `error` (the last run failed).',
      }),
    tableFullName: z
      .string()
      .nullable()
      .meta({
        description: 'Fully-qualified warehouse table name, or null if it has not been created yet',
      }),
    firstEventDate: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'Earliest event date covered by the materialized data' }),
    lastEventDate: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'Latest event date covered by the materialized data' }),
    lastMaxTimestamp: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'Event-time high-water mark; the next incremental refresh appends events after this timestamp',
      }),
    lastError: z
      .string()
      .nullable()
      .meta({ description: 'Error message from the last failed run, if any' }),
    dateUpdated: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'When the aggregation metadata was last updated' }),
    pendingRestate: z
      .boolean()
      .meta({
        description:
          'Whether the next run will be forced to drop and rebuild the table instead of appending incrementally',
      }),
    pendingRestateReason: z
      .union([z.enum(['incomplete-write', 'schema-drift']), z.null()])
      .meta({ description: 'Why a restate is pending, if `pendingRestate` is true' }),
  })
  .meta({ ref: 'AggregatedFactTable' })

export type AggregatedFactTable = z.infer<typeof AggregatedFactTableSchema>

export const AggregatedTableRefreshTriggerSchema = z
  .strictObject({
    idType: z.string().meta({ description: 'The id type this refresh targets' }),
    runId: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the run, set when status is started or failed and null when skipped.',
      }),
    status: z
      .enum(['started', 'failed', 'skipped'])
      .meta({ description: 'Whether a refresh was started, failed to be created, or was skipped' }),
    reason: z
      .union([
        z.enum([
          'already-in-progress',
          'datasource-not-found',
          'pipeline-not-configured',
          'unsupported-datasource',
          'no-eligible-metrics',
        ]),
        z.null(),
      ])
      .meta({ description: 'Why the refresh was skipped, when status is skipped.' }),
    error: z
      .string()
      .nullable()
      .meta({ description: 'The error message when status is failed; null otherwise.' }),
  })
  .meta({ ref: 'AggregatedTableRefreshTrigger' })

export type AggregatedTableRefreshTrigger = z.infer<typeof AggregatedTableRefreshTriggerSchema>

export const AggregatedTableRunSummarySchema = z
  .strictObject({
    id: z.string().meta({ description: 'The run id (e.g. aftr_...)' }),
    idType: z.string().meta({ description: 'The id type this run materialized' }),
    mode: z
      .enum(['incremental', 'restate'])
      .meta({ description: 'Whether this run appended new data or rebuilt the table' }),
    status: z
      .enum(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded'])
      .meta({ description: 'Overall run status derived from its warehouse queries' }),
    runStarted: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'When query execution began' }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the run record was created' }),
    finishedAt: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'When the run finished, or null if still in progress' }),
    error: z.string().nullable().meta({ description: 'Error message when the run failed' }),
    queryIds: z
      .array(z.string())
      .meta({
        description:
          'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
      }),
  })
  .meta({ ref: 'AggregatedTableRunSummary' })

export type AggregatedTableRunSummary = z.infer<typeof AggregatedTableRunSummarySchema>

export const AggregatedTableRunSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The run id (e.g. aftr_...)' }),
    idType: z.string().meta({ description: 'The id type this run materialized' }),
    mode: z
      .enum(['incremental', 'restate'])
      .meta({ description: 'Whether this run appended new data or rebuilt the table' }),
    status: z
      .enum(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded'])
      .meta({ description: 'Overall run status derived from its warehouse queries' }),
    runStarted: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'When query execution began' }),
    dateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the run record was created' }),
    finishedAt: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({ description: 'When the run finished, or null if still in progress' }),
    error: z.string().nullable().meta({ description: 'Error message when the run failed' }),
    queryIds: z
      .array(z.string())
      .meta({
        description:
          'Warehouse query ids for this run; poll each via GET /queries/{id} for per-query status',
      }),
    factTableId: z.string(),
    datasourceId: z.string(),
    result: z
      .union([
        z.strictObject({
          lastMaxTimestamp: z.union([z.iso.datetime({ offset: true }), z.null()]),
          firstEventDate: z.union([z.iso.datetime({ offset: true }), z.null()]),
          lastEventDate: z.union([z.iso.datetime({ offset: true }), z.null()]),
        }),
        z.null(),
      ])
      .meta({ description: 'Coverage written on success, or null while running/failed' }),
  })
  .meta({ ref: 'AggregatedTableRun' })

export type AggregatedTableRun = z.infer<typeof AggregatedTableRunSchema>

export const FactMetricSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    description: z.string().max(10000),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    projects: z.array(z.string()),
    tags: z.array(z.string()),
    datasource: z.string(),
    metricType: z.enum([
      'proportion',
      'retention',
      'mean',
      'quantile',
      'ratio',
      'dailyParticipation',
      'funnel',
      'compound',
    ]),
    numerator: z
      .strictObject({
        factTableId: z.string(),
        column: z.string(),
        aggregation: z
          .enum(['sum', 'max', 'count distinct', 'hll merge', 'kll merge'])
          .exactOptional(),
        filters: z
          .array(z.string())
          .meta({
            description: 'Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.',
            deprecated: true,
          })
          .exactOptional(),
        inlineFilters: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
            deprecated: true,
          })
          .exactOptional(),
        rowFilters: z
          .array(
            z.strictObject({
              operator: z.enum([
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
              values: z
                .array(z.string())
                .meta({
                  description:
                    'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                })
                .exactOptional(),
              column: z
                .string()
                .meta({
                  description: 'Required for all operators except sql_expr and saved_filter.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Filters to apply to the rows of the fact table before aggregation.',
          })
          .exactOptional(),
        aggregateFilterColumn: z
          .string()
          .meta({
            description:
              "Column to use to filter users after aggregation. Either '$$count' of rows or the name of a numeric column that will be summed by user. Must specify `aggregateFilter` if using this. Only can be used with 'retention' and 'proportion' metrics.",
          })
          .exactOptional(),
        aggregateFilter: z
          .string()
          .meta({
            description:
              "Simple comparison operator and value to apply after aggregation (e.g. '= 10' or '>= 1'). Requires `aggregateFilterColumn`.",
          })
          .exactOptional(),
      })
      .exactOptional(),
    denominator: z
      .strictObject({
        factTableId: z.string(),
        column: z.string(),
        filters: z
          .array(z.string())
          .meta({
            description: 'Array of Fact Table Filter Ids. Deprecated, use rowFilters instead.',
            deprecated: true,
          })
          .exactOptional(),
        inlineFilters: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Inline filters to apply to the fact table. Keys are column names, values are arrays of values to filter by. Deprecated, use rowFilters instead.',
            deprecated: true,
          })
          .exactOptional(),
        rowFilters: z
          .array(
            z.strictObject({
              operator: z.enum([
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
              values: z
                .array(z.string())
                .meta({
                  description:
                    'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                })
                .exactOptional(),
              column: z
                .string()
                .meta({
                  description: 'Required for all operators except sql_expr and saved_filter.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Filters to apply to the rows of the fact table before aggregation.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    inverse: z
      .boolean()
      .meta({
        description:
          'Set to true for things like Bounce Rate, where you want the metric to decrease',
      }),
    quantileSettings: z
      .strictObject({
        type: z
          .enum(['event', 'unit'])
          .meta({
            description: 'Whether the quantile is over unit aggregations or raw event values',
          }),
        ignoreZeros: z
          .boolean()
          .meta({
            description: 'If true, zero values will be ignored when calculating the quantile',
          }),
        quantile: z
          .number()
          .min(0.001)
          .max(0.999)
          .multipleOf(0.001)
          .meta({ description: 'The quantile value (from 0.001 to 0.999)' }),
        quantileEventCountColumn: z
          .string()
          .meta({
            description:
              "Optional override for the source-column name used to recover per-row event counts when numerator.aggregation is 'kll merge'. Defaults to '<numerator.column>_n_events'. Only valid for event-quantile metrics with a 'kll merge' numerator.",
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Controls the settings for quantile metrics (mandatory if metricType is "quantile")',
      })
      .exactOptional(),
    funnelSettings: z
      .strictObject({
        steps: z
          .array(
            z.strictObject({
              name: z.string().meta({ description: 'Display name for the funnel step' }),
              factTableId: z
                .string()
                .meta({ description: 'The fact table this step draws events from' }),
              rowFilters: z
                .array(
                  z.strictObject({
                    operator: z.enum([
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
                    values: z
                      .array(z.string())
                      .meta({
                        description:
                          'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                      })
                      .exactOptional(),
                    column: z
                      .string()
                      .meta({
                        description: 'Required for all operators except sql_expr and saved_filter.',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'Filters that decide whether an event row counts as this step',
                }),
              optional: z
                .boolean()
                .meta({
                  description:
                    'When true, this step still counts for its own conversion but does not anchor later steps. Later steps window off the nearest prior required step (or exposure, for experiment funnel metrics, when every prior step is optional).',
                }),
              conversionWindow: z
                .union([
                  z
                    .strictObject({
                      unit: z.enum(['weeks', 'days', 'hours', 'minutes']),
                      value: z.number().gt(0),
                    })
                    .meta({
                      description:
                        "Bounds how long after the nearest prior required step (or exposure, for the first step / after only-optional priors of an experiment funnel metric) this step's event can occur.",
                    }),
                  z.null(),
                ])
                .exactOptional(),
            }),
          )
          .min(2)
          .max(20)
          .meta({ description: 'Ordered list of funnel steps. Minimum 2 steps required.' }),
        ordering: z
          .enum(['sequential', 'strict', 'unordered'])
          .meta({ description: "Step ordering mode. Only 'sequential' is supported in v1." })
          .exactOptional(),
        concurrencyWindowSeconds: z
          .int()
          .min(0)
          .meta({
            description: 'Out-of-order tolerance between adjacent steps in seconds. Defaults to 0.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Funnel metric settings (required when metricType is "funnel")' })
      .exactOptional(),
    compoundSettings: z
      .strictObject({
        components: z
          .array(
            z.strictObject({
              factTableId: z
                .string()
                .meta({ description: 'The fact table this component draws events from' }),
              rowFilters: z
                .array(
                  z.strictObject({
                    operator: z.enum([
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
                    values: z
                      .array(z.string())
                      .meta({
                        description:
                          'Not required for is_null, not_null, is_true, is_false operators. The between and not_between operators take at most two values, a lower and an upper bound in that order; leave a bound as an empty string for an open-ended range.',
                      })
                      .exactOptional(),
                    column: z
                      .string()
                      .meta({
                        description: 'Required for all operators except sql_expr and saved_filter.',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'Filters that decide whether an event row counts for this component',
                }),
            }),
          )
          .min(2)
          .max(20)
          .meta({
            description:
              'A unit passes when it has at least one matching event for every component, in any order. Minimum 2 components required.',
          }),
      })
      .meta({ description: 'Compound metric settings (required when metricType is "compound")' })
      .exactOptional(),
    cappingSettings: z
      .strictObject({
        type: z.enum(['none', 'absolute', 'percentile']),
        value: z
          .number()
          .meta({
            description:
              'When type is absolute, this is the absolute value. When type is percentile, this is the percentile value (from 0.0 to 1.0).',
          })
          .exactOptional(),
        ignoreZeros: z
          .boolean()
          .meta({
            description:
              'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Controls how outliers are handled' }),
    lowerCappingSettings: z
      .union([
        z
          .strictObject({
            type: z.enum(['none', 'absolute', 'percentile']),
            value: z
              .number()
              .meta({
                description:
                  'When type is absolute, this is the lower bound. When type is percentile, this is the lower percentile (from 0.0 to 1.0).',
              })
              .exactOptional(),
            ignoreZeros: z
              .boolean()
              .meta({
                description:
                  'If true and capping is `percentile`, zeros will be ignored when calculating the percentile.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Independent lower-tail capping settings. Configured separately from the upper tail, so the type can differ.',
          }),
        z.null(),
      ])
      .exactOptional(),
    windowSettings: z
      .strictObject({
        type: z.enum(['none', 'conversion', 'lookback']),
        delayValue: z
          .number()
          .meta({
            description: 'Wait this long after experiment exposure before counting conversions.',
          })
          .exactOptional(),
        delayUnit: z.enum(['minutes', 'hours', 'days', 'weeks']).exactOptional(),
        windowValue: z.number().exactOptional(),
        windowUnit: z.enum(['minutes', 'hours', 'days', 'weeks']).exactOptional(),
      })
      .meta({ description: 'Controls the conversion window for the metric' }),
    priorSettings: z
      .strictObject({
        override: z
          .boolean()
          .meta({
            description:
              'If false, the organization default settings will be used instead of the other settings in this object',
          }),
        proper: z
          .boolean()
          .meta({
            description:
              'If true, the `mean` and `stddev` will be used, otherwise we will use an improper flat prior.',
          }),
        mean: z
          .number()
          .meta({
            description:
              'The mean of the prior distribution of relative effects in proportion terms (e.g. 0.01 is 1%)',
          }),
        stddev: z
          .number()
          .meta({
            description:
              'Must be > 0. The standard deviation of the prior distribution of relative effects in proportion terms.',
          }),
      })
      .meta({ description: 'Controls the bayesian prior for the metric' }),
    regressionAdjustmentSettings: z
      .strictObject({
        override: z
          .boolean()
          .meta({ description: 'If false, the organization default settings will be used' }),
        enabled: z
          .boolean()
          .meta({
            description: 'Controls whether or not regression adjustment is applied to the metric',
          })
          .exactOptional(),
        days: z
          .number()
          .meta({ description: 'Number of pre-exposure days to use for the regression adjustment' })
          .exactOptional(),
      })
      .meta({ description: 'Controls the regression adjustment (CUPED) settings for the metric' }),
    riskThresholdSuccess: z
      .number()
      .meta({ description: 'No longer used. Always the default value.', deprecated: true }),
    riskThresholdDanger: z
      .number()
      .meta({ description: 'No longer used. Always the default value.', deprecated: true }),
    displayAsPercentage: z
      .boolean()
      .meta({
        description:
          'If true and the metric is a ratio metric, variation means will be displayed as a percentage',
      })
      .exactOptional(),
    minPercentChange: z.number(),
    maxPercentChange: z.number(),
    minSampleSize: z.number(),
    targetMDE: z.number(),
    managedBy: z
      .enum(['', 'api', 'admin', 'dbt'])
      .meta({
        description:
          'Where this fact metric must be managed from. If not set (empty string), it can be managed from anywhere.',
      }),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    archived: z.boolean().exactOptional(),
    metricAutoSlices: z
      .array(z.string())
      .meta({
        description:
          'Array of slice column names that will be automatically included in metric analysis. This is an enterprise feature.',
      })
      .exactOptional(),
    replaces: z
      .array(z.string())
      .meta({
        description:
          'Ids of older metrics (legacy or fact) that this metric supersedes, for example the legacy metric it was migrated from. Informational only - GrowthBook uses it to link the old and new definitions in the UI and to keep showing results from a snapshot that was created before an experiment switched to this metric.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FactMetric' })

export type FactMetric = z.infer<typeof FactMetricSchema>

export const MetricAnalysisSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The ID of the created metric analysis' }),
    status: z
      .string()
      .meta({ description: 'The status of the analysis (e.g., "running", "completed", "error")' }),
    settings: z.record(z.string(), z.any()).exactOptional(),
  })
  .meta({ ref: 'MetricAnalysis' })

export type MetricAnalysis = z.infer<typeof MetricAnalysisSchema>

export const BulkImportErrorSchema = z
  .strictObject({
    resourceType: z.enum(['factTable', 'factTableFilter', 'factMetric']),
    id: z.string(),
    message: z.string(),
  })
  .meta({ ref: 'BulkImportError' })

export type BulkImportError = z.infer<typeof BulkImportErrorSchema>

export const CodeRefSchema = z
  .strictObject({
    organization: z.string().meta({ description: 'The organization name' }),
    dateUpdated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the code references were last updated' }),
    feature: z.string().meta({ description: 'Feature identifier' }),
    repo: z.string().meta({ description: 'Repository name' }),
    branch: z.string().meta({ description: 'Branch name' }),
    platform: z
      .enum(['github', 'gitlab', 'bitbucket'])
      .meta({ description: 'Source control platform' })
      .exactOptional(),
    refs: z.array(
      z.strictObject({
        filePath: z.string().meta({ description: 'Path to the file containing the reference' }),
        startingLineNumber: z.int().meta({ description: 'Line number where the reference starts' }),
        lines: z.string().meta({ description: 'The code lines containing the reference' }),
        flagKey: z.string().meta({ description: 'The feature flag key referenced' }),
      }),
    ),
  })
  .meta({ ref: 'CodeRef' })

export type CodeRef = z.infer<typeof CodeRefSchema>

export const MemberSchema = z
  .strictObject({
    id: z.string(),
    name: z.string().exactOptional(),
    email: z.string(),
    globalRole: z.string(),
    environments: z.array(z.string()).exactOptional(),
    limitAccessByEnvironment: z.boolean().exactOptional(),
    additionalRoles: z
      .array(
        z.strictObject({
          role: z.string(),
          environments: z.array(z.string()),
          limitAccessByEnvironment: z.boolean().exactOptional(),
        }),
      )
      .meta({
        description:
          'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
      })
      .exactOptional(),
    managedByIdp: z
      .boolean()
      .meta({
        description:
          'Whether the member is provisioned and managed by an identity provider (SCIM).',
      })
      .exactOptional(),
    managedbyIdp: z
      .boolean()
      .meta({ description: 'Deprecated: use `managedByIdp`.', deprecated: true })
      .exactOptional(),
    teams: z.array(z.string()).exactOptional(),
    projectRoles: z
      .array(
        z.strictObject({
          project: z.string(),
          role: z.string(),
          limitAccessByEnvironment: z.boolean(),
          environments: z.array(z.string()),
          additionalRoles: z
            .array(
              z.strictObject({
                role: z.string(),
                environments: z.array(z.string()),
                limitAccessByEnvironment: z.boolean().exactOptional(),
              }),
            )
            .meta({
              description:
                'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    lastLoginDate: z.iso.datetime({ offset: true }).exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
    dateUpdated: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const QuerySchema = z
  .strictObject({
    id: z.string(),
    organization: z.string(),
    datasource: z.string(),
    language: z.string(),
    query: z.string(),
    queryType: z.string(),
    createdAt: z.string(),
    startedAt: z.string(),
    finishedAt: z.string().nullable(),
    status: z.enum(['running', 'queued', 'failed', 'partially-succeeded', 'succeeded']),
    error: z.string().nullable().meta({ description: 'Why the query failed' }),
    externalId: z.string(),
    dependencies: z.array(z.string()),
    runAtEnd: z.boolean(),
  })
  .meta({ ref: 'Query' })

export type Query = z.infer<typeof QuerySchema>

export const RequireReviewRuleSchema = z
  .strictObject({
    requireReviewOn: z.boolean().exactOptional(),
    projects: z.array(z.string()).exactOptional(),
    resetReviewOnChange: z.boolean().exactOptional(),
    environments: z.array(z.string()).exactOptional(),
    featureRequireEnvironmentReview: z.boolean().exactOptional(),
    featureRequireMetadataReview: z.boolean().exactOptional(),
    blockSelfApproval: z.boolean().exactOptional(),
    autopublishOnApproval: z.boolean().exactOptional(),
    requiredApproverTeams: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'RequireReviewRule' })

export type RequireReviewRule = z.infer<typeof RequireReviewRuleSchema>

export const SavedGroupApprovalRuleSchema = z
  .strictObject({
    required: z.boolean(),
    projects: z.array(z.string()).exactOptional(),
    resetReviewOnChange: z.boolean().exactOptional(),
    requireMetadataReview: z.boolean().exactOptional(),
    blockSelfApproval: z.boolean().exactOptional(),
    autopublishOnApproval: z.boolean().exactOptional(),
    requiredApproverTeams: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'SavedGroupApprovalRule' })

export type SavedGroupApprovalRule = z.infer<typeof SavedGroupApprovalRuleSchema>

export const SdkConnectionApprovalRuleSchema = z
  .strictObject({
    required: z.boolean(),
    projects: z.array(z.string()).exactOptional(),
    resetReviewOnChange: z.boolean().exactOptional(),
    requireMetadataReview: z.boolean().exactOptional(),
    blockSelfApproval: z.boolean().exactOptional(),
    autopublishOnApproval: z.boolean().exactOptional(),
    requiredApproverTeams: z.array(z.string()).exactOptional(),
    environments: z
      .array(z.string())
      .meta({
        description:
          'Environment IDs this rule applies to. Omitted or empty means every environment. Unlike the other fields, a Project rule does not inherit this from the all-Projects rule.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SdkConnectionApprovalRule' })

export type SdkConnectionApprovalRule = z.infer<typeof SdkConnectionApprovalRuleSchema>

export const TargetingReviewRuleSchema = z
  .strictObject({
    projects: z
      .array(z.string())
      .meta({
        description:
          'Targeting Project IDs this rule applies to. An empty list is the organization-wide default.',
      }),
    mode: z
      .enum(['strict', 'loose'])
      .meta({
        description:
          "`strict`: a Feature Flag delivered into these Targeting Projects must also satisfy their approval requirements, and a Targeting Project with a rule of its own must be approved by one of its reviewers. `loose`: only the flag's primary project governs approvals.",
      }),
  })
  .meta({ ref: 'TargetingReviewRule' })

export type TargetingReviewRule = z.infer<typeof TargetingReviewRuleSchema>

export const SettingsSchema = z
  .strictObject({
    confidenceLevel: z.number(),
    northStar: z.union([
      z.strictObject({
        title: z.string().exactOptional(),
        metricIds: z.array(z.string()).exactOptional(),
      }),
      z.null(),
    ]),
    metricDefaults: z.strictObject({
      priorSettings: z
        .strictObject({
          override: z.boolean(),
          proper: z.boolean(),
          mean: z.number(),
          stddev: z.number(),
        })
        .exactOptional(),
      minimumSampleSize: z.number().exactOptional(),
      maxPercentageChange: z.number().exactOptional(),
      minPercentageChange: z.number().exactOptional(),
      targetMDE: z.number().exactOptional(),
    }),
    pastExperimentsMinLength: z.number(),
    metricAnalysisDays: z.number(),
    updateSchedule: z.union([
      z.strictObject({
        type: z.enum(['cron', 'never', 'stale']).exactOptional(),
        cron: z.string().nullable().exactOptional(),
        hours: z.number().nullable().exactOptional(),
        analysisEndDateMode: z.enum(['runTime', 'lag', 'fixedTime']).exactOptional(),
        analysisEndDateLagHours: z.number().nullable().exactOptional(),
        analysisEndDateTime: z
          .union([z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/), z.null()])
          .exactOptional(),
      }),
      z.null(),
    ]),
    multipleExposureMinPercent: z.number(),
    defaultRole: z.strictObject({
      role: z.string().exactOptional(),
      limitAccessByEnvironment: z.boolean().exactOptional(),
      environments: z.array(z.string()).exactOptional(),
    }),
    statsEngine: z.string(),
    pValueThreshold: z.number(),
    regressionAdjustmentEnabled: z.boolean(),
    regressionAdjustmentDays: z.number(),
    sequentialTestingEnabled: z.boolean(),
    sequentialTestingTuningParameter: z.number(),
    attributionModel: z.enum(['firstExposure', 'experimentDuration', 'lookbackOverride']),
    targetMDE: z.number(),
    delayHours: z.number(),
    windowType: z.string(),
    windowHours: z.number(),
    winRisk: z
      .number()
      .meta({ description: 'No longer used. Always the default value.', deprecated: true }),
    loseRisk: z
      .number()
      .meta({ description: 'No longer used. Always the default value.', deprecated: true }),
    secureAttributeSalt: z.string(),
    killswitchConfirmation: z.boolean(),
    requireReviews: z.array(RequireReviewRuleSchema),
    approvalFlows: z.strictObject({
      savedGroups: z.array(SavedGroupApprovalRuleSchema),
      sdkConnections: z.array(SdkConnectionApprovalRuleSchema),
    }),
    targetingReviewMode: z.array(TargetingReviewRuleSchema).exactOptional(),
    restApiBypassesReviews: z.boolean().exactOptional(),
    requireRebaseBeforePublish: z.boolean().exactOptional(),
    revertsBypassApproval: z.boolean().exactOptional(),
    maxConcurrentDrafts: z.number().exactOptional(),
    featureKeyExample: z.string(),
    featureRegexValidator: z.string(),
    sparseJSONRulesByDefault: z.boolean().exactOptional(),
    banditScheduleValue: z.number(),
    banditScheduleUnit: z.enum(['hours', 'days']),
    banditBurnInValue: z.number(),
    banditBurnInUnit: z.enum(['hours', 'days']),
    banditPeriodWeighting: z.boolean().exactOptional(),
    experimentMinLengthDays: z.number(),
    experimentMaxLengthDays: z.number().nullable().exactOptional(),
    preferredEnvironment: z.string().nullable().exactOptional(),
    maxMetricSliceLevels: z.number().exactOptional(),
    topValuesLookbackValue: z.number().exactOptional(),
    topValuesLookbackUnit: z.literal('days').exactOptional(),
  })
  .meta({ ref: 'Settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const RequireReviewRuleInputSchema = z
  .strictObject({
    requireReviewOn: z.boolean(),
    projects: z.array(z.string()).exactOptional(),
    resetReviewOnChange: z.boolean().exactOptional(),
    environments: z.array(z.string()).exactOptional(),
    featureRequireEnvironmentReview: z.boolean().exactOptional(),
    featureRequireMetadataReview: z.boolean().exactOptional(),
    blockSelfApproval: z.boolean().exactOptional(),
    autopublishOnApproval: z.boolean().exactOptional(),
    requiredApproverTeams: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'RequireReviewRuleInput' })

export type RequireReviewRuleInput = z.infer<typeof RequireReviewRuleInputSchema>

export const ConfirmationSchema = z
  .strictObject({
    id: z.string(),
    status: z.enum(['pending', 'running', 'completed', 'rejected', 'expired']),
    actions: z.array(
      z.strictObject({
        action: z.enum([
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
        environments: z.array(z.string()),
      }),
    ),
    summary: z.string(),
    url: z.string(),
    expiresAt: z.string(),
    response: z.union([
      z.strictObject({ status: z.number(), body: z.any().exactOptional() }),
      z.null(),
    ]),
    note: z.string().nullable(),
  })
  .meta({ ref: 'Confirmation' })

export type Confirmation = z.infer<typeof ConfirmationSchema>

export const InformationSchemaTableSchema = z
  .strictObject({
    id: z.string(),
    datasourceId: z.string(),
    informationSchemaId: z.string(),
    tableName: z.string(),
    tableSchema: z.string(),
    databaseName: z.string(),
    columns: z.array(z.strictObject({ columnName: z.string(), dataType: z.string() })),
    refreshMS: z.number(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'InformationSchemaTable' })

export type InformationSchemaTable = z.infer<typeof InformationSchemaTableSchema>

export const RampScheduleSchema = z
  .strictObject({
    id: z.string().meta({ description: 'Unique identifier (rs_ prefix)' }),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    entityType: z.literal('feature'),
    entityId: z.string(),
    targets: z
      .array(
        z.strictObject({
          id: z.string(),
          entityType: z.literal('feature'),
          entityId: z.string(),
          ruleId: z.string().nullable().exactOptional(),
          environment: z
            .string()
            .nullable()
            .meta({
              description:
                'Legacy disambiguator used alongside `ruleId` for pre-v2 ramps. May be null on newer targets.',
              deprecated: true,
            })
            .exactOptional(),
          status: z.enum(['pending-join', 'active']),
          activatingRevisionVersion: z
            .int()
            .nullable()
            .meta({
              description:
                'Feature revision version that activates this ramp; cleared once published',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Controlled entity references' }),
    startActions: z
      .array(
        z.strictObject({
          targetType: z.literal('feature-rule'),
          targetId: z.string(),
          patch: z.strictObject({
            ruleId: z.string(),
            coverage: z
              .union([z.number().min(0).max(1), z.null()])
              .meta({
                description:
                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
              })
              .exactOptional(),
            condition: z.string().nullable().exactOptional(),
            savedGroups: z
              .union([
                z.array(
                  z.strictObject({
                    match: z.enum(['all', 'none', 'any']),
                    ids: z.array(z.string()),
                  }),
                ),
                z.null(),
              ])
              .exactOptional(),
            prerequisites: z
              .union([z.array(z.strictObject({ id: z.string(), condition: z.string() })), z.null()])
              .exactOptional(),
            allEnvironments: z.boolean().nullable().exactOptional(),
            environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
            force: z
              .any()
              .meta({
                description:
                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
              })
              .exactOptional(),
            enabled: z.boolean().nullable().exactOptional(),
            hashAttribute: z
              .string()
              .nullable()
              .meta({
                description:
                  'Attribute the rule buckets on. Required (here or on the rule) when a step sets partial coverage on a force rule, which becomes a rollout.',
              })
              .exactOptional(),
            seed: z
              .string()
              .nullable()
              .meta({
                description: 'Hash seed for a promoted force rule. Defaults to the rule id.',
              })
              .exactOptional(),
            hashVersion: z
              .union([z.union([z.literal(1), z.literal(2)]), z.null()])
              .meta({
                description: 'Hash algorithm version for a promoted force rule. Defaults to 2.',
              })
              .exactOptional(),
          }),
        }),
      )
      .meta({
        description:
          'Actions that restore controlled rules to their pre-ramp state. Applied when rolling back or jumping to start, and the base every step accumulates on; the only place a plan can set hashAttribute, seed or hashVersion.',
      })
      .exactOptional(),
    steps: z
      .array(
        z.strictObject({
          interval: z
            .union([z.number().gt(0), z.null()])
            .meta({
              description:
                "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
            }),
          approvalNotes: z.string().nullable().exactOptional(),
          monitored: z
            .boolean()
            .meta({
              description:
                'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
            })
            .exactOptional(),
          holdConditions: z
            .strictObject({
              minSampleSize: z.int().gt(0).exactOptional(),
              requiresApproval: z.boolean().exactOptional(),
            })
            .exactOptional(),
          actions: z.array(
            z.strictObject({
              targetType: z.literal('feature-rule'),
              targetId: z.string(),
              patch: z.strictObject({
                ruleId: z.string(),
                coverage: z
                  .union([z.number().min(0).max(1), z.null()])
                  .meta({
                    description:
                      'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                  })
                  .exactOptional(),
                condition: z.string().nullable().exactOptional(),
                savedGroups: z
                  .union([
                    z.array(
                      z.strictObject({
                        match: z.enum(['all', 'none', 'any']),
                        ids: z.array(z.string()),
                      }),
                    ),
                    z.null(),
                  ])
                  .exactOptional(),
                prerequisites: z
                  .union([
                    z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                    z.null(),
                  ])
                  .exactOptional(),
                allEnvironments: z.boolean().nullable().exactOptional(),
                environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
                force: z
                  .any()
                  .meta({
                    description:
                      'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
                  })
                  .exactOptional(),
                enabled: z.boolean().nullable().exactOptional(),
              }),
            }),
          ),
        }),
      )
      .meta({ description: 'Ordered ramp steps' }),
    endActions: z
      .array(
        z.strictObject({
          targetType: z.literal('feature-rule'),
          targetId: z.string(),
          patch: z.strictObject({
            ruleId: z.string(),
            coverage: z
              .union([z.number().min(0).max(1), z.null()])
              .meta({
                description:
                  'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
              })
              .exactOptional(),
            condition: z.string().nullable().exactOptional(),
            savedGroups: z
              .union([
                z.array(
                  z.strictObject({
                    match: z.enum(['all', 'none', 'any']),
                    ids: z.array(z.string()),
                  }),
                ),
                z.null(),
              ])
              .exactOptional(),
            prerequisites: z
              .union([z.array(z.strictObject({ id: z.string(), condition: z.string() })), z.null()])
              .exactOptional(),
            allEnvironments: z.boolean().nullable().exactOptional(),
            environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
            force: z
              .any()
              .meta({
                description:
                  'Value to serve, in the string form rule values use ("false", "10", \'{"limit": 5}\'). A non-string JSON value is accepted and stored as its JSON text. Must be valid for the feature\'s value type.',
              })
              .exactOptional(),
            enabled: z.boolean().nullable().exactOptional(),
          }),
        }),
      )
      .meta({
        description:
          'Actions applied on top of all step patches when the ramp completes. Represents the final desired rule state.',
      })
      .exactOptional(),
    startDate: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'When the ramp fires. Absent/null means immediately on publish; set to a future datetime to delay start and keep the rule disabled until that time.',
      })
      .exactOptional(),
    cutoffDate: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'Rule-level kill date. When reached, the ramp is completed and the rule is disabled (enabled=false). Use for time-boxed rules that must stop serving on a fixed date regardless of ramp progress. Set to null to clear.',
      })
      .exactOptional(),
    requiresStartApproval: z
      .boolean()
      .meta({
        description:
          "When true, the ramp holds at step -1 with its rule disabled (zero traffic) until a human approves the start via /actions/approve-step. Composes with startDate ('hold until approved, then arm for that date').",
      })
      .exactOptional(),
    startApprovedAt: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          "When the current launch's start was approved. Cleared on every return to step -1 (publish, rollback), re-arming the approval gate.",
      })
      .exactOptional(),
    status: z.enum(['pending', 'ready', 'running', 'paused', 'completed', 'rolled-back']),
    currentStepIndex: z
      .int()
      .min(-1)
      .meta({ description: 'Index of current step; -1 = not yet started' }),
    startedAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    phaseStartedAt: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'Anchor for cumulative interval timing; resets after each approval gate is satisfied',
      })
      .exactOptional(),
    pausedAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    nextStepAt: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          "When the current step's time gate elapses; null for steps with no interval (pure approval gates) and terminal states",
      }),
    nextProcessAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    elapsedMs: z
      .int()
      .nullable()
      .meta({ description: 'Milliseconds since startedAt (computed at response time, not stored)' })
      .exactOptional(),
    lockdownConfig: z.strictObject({ mode: z.enum(['none', 'locked']) }).exactOptional(),
    monitoringConfig: z
      .union([
        z.strictObject({
          datasourceId: z.string(),
          guardrailMetricIds: z.array(z.string()).min(1),
          signalMetricIds: z.array(z.string()).exactOptional(),
          updateScheduleMinutes: z.union([z.number().min(10), z.null()]).exactOptional(),
          monitoringMode: z.enum(['auto', 'manual']).exactOptional(),
          autoUpdate: z.boolean().exactOptional(),
          srmAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
          noTrafficAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
          noTrafficGracePeriodHours: z
            .union([z.number().gt(0), z.null()])
            .meta({
              description:
                'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
            })
            .exactOptional(),
          multipleExposureAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
          exposureQuery: z
            .strictObject({
              id: z
                .string()
                .meta({ description: "The ID of one of the data source's assignment queries." }),
              identifierType: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                }),
            })
            .meta({
              description:
                'The assignment query, grouping its ID with the identifier type analyzed on.',
            }),
          exposureQueryId: z
            .string()
            .meta({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
        }),
        z.null(),
      ])
      .exactOptional(),
    experimentHealthAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
    currentStepEnteredAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    stepApproval: z
      .union([
        z.strictObject({
          stepIndex: z.int().meta({ description: 'Index of the step that was approved.' }),
          approvedAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the approval was granted.' }),
          approvedBy: z
            .string()
            .meta({
              description:
                "Who approved: the approver's user ID, or the API key's ID when a key approved as itself.",
            }),
          approvedByUser: EventUserSchema.meta({
            description: "The approver, with an API key's name.",
          }).exactOptional(),
          context: z
            .enum(['ui', 'api'])
            .meta({ description: 'Surface through which the approval was granted.' }),
        }),
        z.null(),
      ])
      .meta({
        description:
          'Approval record for the current step. Valid only while `stepApproval.stepIndex === currentStepIndex`.',
      })
      .exactOptional(),
    awaitingApproval: z
      .boolean()
      .meta({
        description:
          "Computed at read time: whether a human approval is the gate blocking the schedule right now — either the start-approval gate (`requiresStartApproval` before step 0) or the current step's `holdConditions.requiresApproval` once its time hold (if any) has elapsed. Paused schedules report `false` (the pause is the blocking gate). For monitored steps the approve-step endpoint may still reject an approval until analysis-based gates clear.",
      }),
    monitoringStartDate: z
      .union([z.iso.datetime({ offset: true }), z.null()])
      .meta({
        description:
          'When the monitored section most recently started (first monitored step entered). Used for no-traffic grace period gating.',
      })
      .exactOptional(),
    lastRollbackAt: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
    lastRollbackReason: z.string().nullable().exactOptional(),
    stepFailure: z
      .union([
        z.strictObject({
          attempts: z.int().meta({ description: 'Failed attempts since the last clean pass.' }),
          lastError: z.string().meta({ description: "The most recent attempt's error." }),
          retryAt: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the scheduler makes the next attempt.' }),
        }),
        z.null(),
      ])
      .meta({
        description:
          'Set while the scheduler is retrying a failed step. The schedule holds at its current step and pauses once the retries run out. Use `/actions/retry` to make the next attempt now.',
      })
      .exactOptional(),
    monitoringStatus: z
      .union([
        z.strictObject({
          safeRolloutId: z.string().nullable().exactOptional(),
          monitoringMode: z
            .enum(['auto', 'manual'])
            .meta({
              description:
                'User-selected monitoring mode. `auto` schedules snapshots automatically; `manual` requires clicking Update.',
            }),
          autoUpdate: z
            .boolean()
            .meta({
              description:
                'Legacy alias for auto-update behavior. Prefer `monitoringMode` (`auto` means true, `manual` means false).',
            }),
          effectiveAutoUpdate: z
            .boolean()
            .meta({
              description:
                'Computed runtime flag. True only when monitoring mode is auto and schedule state allows automatic snapshot scheduling.',
            }),
          blockedReason: z
            .string()
            .nullable()
            .meta({
              description:
                'When `effectiveAutoUpdate` is false, this describes the computed reason auto-updates are currently blocked.',
            })
            .exactOptional(),
          nextSnapshotAt: z
            .union([z.iso.datetime({ offset: true }), z.null()])
            .meta({ description: 'When the next automatic snapshot query will run' })
            .exactOptional(),
          currentStepMonitored: z
            .boolean()
            .meta({ description: 'Whether the step at currentStepIndex has monitoring enabled' }),
        }),
        z.null(),
      ])
      .meta({ description: 'Read-only monitoring status. Present when monitoringConfig is set.' })
      .exactOptional(),
  })
  .meta({ ref: 'RampSchedule' })

export type RampSchedule = z.infer<typeof RampScheduleSchema>

export const MatchedRampScheduleSchema = z
  .strictObject({
    id: z.string(),
    featureId: z.string(),
    result: z.enum(['applied', 'skipped']),
    message: z.string().exactOptional(),
  })
  .meta({ ref: 'MatchedRampSchedule' })

export type MatchedRampSchedule = z.infer<typeof MatchedRampScheduleSchema>

export const ReportSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.string(),
    dateUpdated: z.string(),
    title: z.string(),
    description: z.string(),
    type: z
      .enum(['experiment-snapshot', 'experiment'])
      .meta({
        description:
          'Report type. `experiment-snapshot` is the current shape and is what `POST /reports` always creates. `experiment` is a deprecated legacy shape that is read-only through this API; it cannot be created or refreshed and is preserved only for backward compatibility when reading reports created before the new shape existed.',
      }),
    status: z
      .enum(['published', 'private'])
      .meta({
        description:
          'UI lifecycle marker. Note: this does NOT control public shareability — see `shareLevel` for visibility controls.',
      })
      .exactOptional(),
    shareLevel: z
      .enum(['public', 'organization', 'private'])
      .meta({
        description:
          "Visibility of the report. `private` (default) restricts access to the report's owner. `organization` makes it visible to all members of the organization in the GrowthBook UI. `public` additionally exposes it via a shareable URL (returned as `shareUrl`); anyone with the URL can view it without authentication.",
      })
      .exactOptional(),
    shareUrl: z
      .string()
      .meta({
        description:
          'Public URL for viewing the report. Only present when `shareLevel` is `public`.',
      })
      .exactOptional(),
    experimentId: z.string().exactOptional(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the report owner. Absent for reports created before owner attribution existed.',
      })
      .exactOptional(),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    snapshotId: z
      .string()
      .meta({ description: 'Snapshot ID (experiment-snapshot type only)' })
      .exactOptional(),
    snapshotStatus: z
      .enum(['queued', 'running', 'success', 'error'])
      .meta({ description: 'Status of the latest snapshot (poll this after refresh)' })
      .exactOptional(),
    snapshotError: z
      .string()
      .meta({ description: 'Error message if snapshot failed' })
      .exactOptional(),
    analysisSettings: z
      .strictObject({
        statsEngine: z.enum(['bayesian', 'frequentist']).exactOptional(),
        goalMetrics: z.array(z.string()).exactOptional(),
        secondaryMetrics: z.array(z.string()).exactOptional(),
        guardrailMetrics: z.array(z.string()).exactOptional(),
        activationMetric: z.string().exactOptional(),
        metricOverrides: z
          .array(
            z.strictObject({
              id: z.string(),
              windowType: z.enum(['conversion', 'lookback', '']).exactOptional(),
              windowHours: z.number().exactOptional(),
              delayHours: z.number().exactOptional(),
              properPriorOverride: z.boolean().exactOptional(),
              properPriorEnabled: z.boolean().exactOptional(),
              properPriorMean: z.number().exactOptional(),
              properPriorStdDev: z.number().gt(0).exactOptional(),
              regressionAdjustmentOverride: z.boolean().exactOptional(),
              regressionAdjustmentEnabled: z.boolean().exactOptional(),
              regressionAdjustmentDays: z.number().exactOptional(),
              winRisk: z
                .number()
                .meta({ description: 'No longer used. Accepted and ignored.', deprecated: true })
                .exactOptional(),
              loseRisk: z
                .number()
                .meta({ description: 'No longer used. Accepted and ignored.', deprecated: true })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Per-metric window, prior, and regression-adjustment overrides' })
          .exactOptional(),
        customMetricSlices: z
          .array(
            z.strictObject({
              slices: z.array(z.strictObject({ column: z.string(), levels: z.array(z.string()) })),
            }),
          )
          .meta({ description: 'Custom metric slice definitions' })
          .exactOptional(),
        dimension: z.string().exactOptional(),
        differenceType: z
          .enum(['relative', 'absolute', 'scaled'])
          .meta({
            description:
              'How lifts are expressed in results: `relative` (% change), `absolute` (raw difference), or `scaled` (scaled impact)',
          })
          .exactOptional(),
        dateStarted: z.iso.datetime({ offset: true }).exactOptional(),
        dateEnded: z.iso.datetime({ offset: true }).exactOptional(),
        regressionAdjustmentEnabled: z.boolean().exactOptional(),
        sequentialTestingEnabled: z.boolean().exactOptional(),
        sequentialTestingTuningParameter: z
          .number()
          .meta({ description: 'Tuning parameter for sequential testing (frequentist only)' })
          .exactOptional(),
        attributionModel: z
          .enum(['firstExposure', 'experimentDuration', 'lookbackOverride'])
          .meta({
            description:
              'Metric conversion window attribution model: `firstExposure`, `experimentDuration`, or `lookbackOverride`',
          })
          .exactOptional(),
        lookbackOverride: z
          .xor([
            z.strictObject({ type: z.literal('date'), value: z.any() }),
            z.strictObject({
              type: z.literal('window'),
              value: z.number().min(0),
              valueUnit: z.enum(['minutes', 'hours', 'days', 'weeks']),
            }),
          ])
          .meta({
            description: 'Lookback window used when `attributionModel` is `lookbackOverride`',
          })
          .exactOptional(),
        trackingKey: z
          .string()
          .meta({ description: 'Tracking key used to identify experiment exposures' })
          .exactOptional(),
        exposureQuery: z
          .strictObject({
            id: z
              .string()
              .meta({ description: "The ID of one of the data source's assignment queries." }),
            identifierType: z
              .string()
              .nullable()
              .meta({
                description:
                  'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
              }),
          })
          .meta({
            description:
              'The assignment query, grouping its ID with the identifier type analyzed on.',
          })
          .exactOptional(),
        exposureQueryId: z
          .string()
          .meta({ description: 'Deprecated: use `exposureQuery`.', deprecated: true })
          .exactOptional(),
        segment: z.string().meta({ description: 'Segment ID to filter users by' }).exactOptional(),
        queryFilter: z
          .string()
          .meta({ description: 'Raw SQL WHERE clause added to the exposure query' })
          .exactOptional(),
        skipPartialData: z
          .boolean()
          .meta({
            description:
              'When true, exclude users who have not completed the full conversion window',
          })
          .exactOptional(),
      })
      .exactOptional(),
    experimentMetadata: z
      .strictObject({
        type: z
          .enum(['standard', 'multi-armed-bandit', 'holdout'])
          .meta({ description: 'Experiment type' })
          .exactOptional(),
        variations: z
          .array(
            z.strictObject({
              id: z.string(),
              name: z.string(),
              key: z.string(),
              weight: z.number().meta({ description: 'Traffic weight (0–1)' }),
            }),
          )
          .meta({
            description:
              'Variation metadata with current traffic weights — use to label result columns',
          })
          .exactOptional(),
        phases: z
          .array(
            z.strictObject({
              name: z.string().exactOptional(),
              dateStarted: z.string().exactOptional(),
              dateEnded: z.string().exactOptional(),
              coverage: z.number().meta({ description: 'Traffic coverage (0–1)' }).exactOptional(),
            }),
          )
          .meta({ description: 'Experiment phases' })
          .exactOptional(),
      })
      .exactOptional(),
    results: ExperimentResultsSchema.exactOptional(),
  })
  .meta({ ref: 'Report' })

export type Report = z.infer<typeof ReportSchema>

export const NamespaceSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: "The unique internal identifier for the namespace (e.g. 'ns-abc123').",
      }),
    displayName: z.string().meta({ description: 'Human-readable display name.' }),
    description: z.string(),
    status: z.enum(['active', 'inactive']),
    format: z
      .enum(['legacy', 'multiRange'])
      .meta({
        description:
          "Namespace format. 'multiRange' supports multiple ranges per experiment and a configurable hash attribute.",
      }),
    hashAttribute: z
      .string()
      .meta({
        description:
          'The user attribute used to assign bucket membership. Only present on multiRange namespaces.',
      })
      .exactOptional(),
    seed: z
      .string()
      .meta({
        description:
          'The seed used for bucket hashing. Changing this re-randomizes which traffic is eligible for which experiment. Use the rotateSeed endpoint to change it.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Namespace' })

export type Namespace = z.infer<typeof NamespaceSchema>

export const NamespaceExperimentMemberSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The internal experiment ID.' }),
    name: z.string().meta({ description: 'Display name of the experiment.' }),
    trackingKey: z.string().meta({ description: 'The experiment tracking key used by the SDK.' }),
    status: z
      .enum(['draft', 'running', 'stopped'])
      .meta({ description: 'The current status of the experiment.' }),
    ranges: z
      .array(z.tuple([z.number(), z.number()]))
      .meta({
        description:
          'The ranges claimed within this namespace, as [start, end] pairs between 0 and 1.',
      }),
  })
  .meta({ ref: 'NamespaceExperimentMember' })

export type NamespaceExperimentMember = z.infer<typeof NamespaceExperimentMemberSchema>

export const EventWebhookSchema = z
  .strictObject({
    id: z.string(),
    name: z.string(),
    url: z.string(),
    enabled: z.boolean(),
    events: z
      .array(z.string())
      .meta({
        description:
          'Event names or wildcards such as "feature.*", or "*" for every event. A `datadog` webhook sends only the events it supports.',
      }),
    projects: z.array(z.string()),
    tags: z.array(z.string()),
    environments: z.array(z.string()),
    payloadType: z.enum(['raw', 'json', 'slack', 'discord', 'datadog']),
    method: z.enum(['POST', 'PUT', 'PATCH']),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Only returned by GET' })
      .exactOptional(),
    timeoutSeconds: z
      .union([z.int().min(1), z.null()])
      .meta({
        description:
          'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
      }),
    datadog: z
      .strictObject({
        service: z
          .string()
          .meta({
            description:
              "The Datadog service the changes are sent to. The webhook's Projects, tags and environments choose which changes those are.",
          })
          .exactOptional(),
      })
      .meta({ description: 'Settings for the `datadog` payload type.' })
      .exactOptional(),
    signingKey: z
      .string()
      .meta({
        description: 'Used to verify the signature header on each request. Only returned by GET.',
      })
      .exactOptional(),
    lastRunAt: z.union([z.iso.datetime({ offset: true }), z.null()]),
    lastState: z.enum(['none', 'success', 'error']),
    lastResponseBody: z.string().nullable(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'EventWebhook' })

export type EventWebhook = z.infer<typeof EventWebhookSchema>

export const EventWebhookLogSchema = z
  .strictObject({
    id: z.string(),
    event: z.string().exactOptional(),
    url: z.string().exactOptional(),
    method: z.enum(['POST', 'PUT', 'PATCH']).exactOptional(),
    result: z.enum(['success', 'error']),
    responseCode: z.number().nullable(),
    responseBody: z.string().nullable(),
    payload: z.record(z.string(), z.any()),
    dateCreated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'EventWebhookLog' })

export type EventWebhookLog = z.infer<typeof EventWebhookLogSchema>

export const AuditSchema = z
  .strictObject({
    id: z.string(),
    event: z.string().meta({ description: 'e.g. "feature.update"' }),
    entity: z.strictObject({
      object: z.string(),
      id: z.string(),
      name: z.string().exactOptional(),
    }),
    parent: z.strictObject({ object: z.string(), id: z.string() }).exactOptional(),
    user: z
      .strictObject({
        id: z.string().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        apiKey: z
          .string()
          .meta({ description: 'Id of the API key that made the change' })
          .exactOptional(),
        requestedBy: z
          .strictObject({ id: z.string(), name: z.string(), email: z.string() })
          .meta({ description: 'The member named with `X-GrowthBook-Requested-By`' })
          .exactOptional(),
        assumedRole: z
          .boolean()
          .meta({ description: "Whether the key assumed the named member's role" })
          .exactOptional(),
        system: z.boolean().exactOptional(),
      })
      .meta({ description: 'Who made the change: a member, an API key, or the system' }),
    reason: z.string().exactOptional(),
    details: z
      .string()
      .meta({ description: 'JSON-encoded, usually `pre`, `post` and `context`' })
      .exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'Audit' })

export type Audit = z.infer<typeof AuditSchema>

export const EventSchema = z
  .strictObject({
    id: z.string(),
    event: z.string().meta({ description: 'e.g. "feature.updated"' }),
    version: z.number().meta({ description: 'Absent on legacy events' }).exactOptional(),
    data: z
      .record(z.string(), z.any())
      .meta({ description: 'The same payload event webhooks receive' }),
    dateCreated: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const ExplorationPopulationSchema = z
  .strictObject({
    populationId: z.string().meta({ description: 'ID of the saved Population' }),
    unit: z
      .string()
      .meta({
        description:
          "Identifier type that defines population membership. Every metric's unit must match it, and the Population must support it.",
      }),
  })
  .meta({ ref: 'ExplorationPopulation' })

export type ExplorationPopulation = z.infer<typeof ExplorationPopulationSchema>

export const DashboardSchema = z
  .strictObject({
    id: z.string(),
    uid: z.string(),
    organization: z.string(),
    experimentId: z.string().exactOptional(),
    isDefault: z.boolean(),
    isDeleted: z.boolean(),
    userId: z.string(),
    editLevel: z.enum(['published', 'private']),
    shareLevel: z.enum(['published', 'private']),
    enableAutoUpdates: z.boolean(),
    updateSchedule: z
      .xor([
        z.strictObject({ type: z.literal('stale'), hours: z.number() }),
        z.strictObject({ type: z.literal('cron'), cron: z.string() }),
      ])
      .exactOptional(),
    title: z.string(),
    globalControls: z
      .strictObject({
        dateRange: z
          .strictObject({
            predefined: z.enum([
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
            lookbackValue: z.number().nullable().exactOptional(),
            lookbackUnit: z
              .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
              .exactOptional(),
            startDate: z.string().nullable().exactOptional(),
            endDate: z.string().nullable().exactOptional(),
          })
          .exactOptional(),
        dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']).exactOptional(),
        projects: z.array(z.string()).exactOptional(),
        experimentSearchString: z.string().exactOptional(),
      })
      .exactOptional(),
    comparison: z
      .strictObject({
        enabled: z.boolean(),
        mode: z
          .enum([
            'previousPeriod',
            'previousPeriodMatchDayOfWeek',
            'previousYear',
            'previousYearMatchDayOfWeek',
            'custom',
          ])
          .exactOptional(),
        previousTimeFrame: z
          .strictObject({
            predefined: z.enum([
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
            lookbackValue: z.number().nullable().exactOptional(),
            lookbackUnit: z
              .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
              .exactOptional(),
            startDate: z.string().nullable().exactOptional(),
            endDate: z.string().nullable().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    grid: z
      .strictObject({
        cols: z.int().min(1).max(24).default(24),
        rowHeight: z.int().min(8).default(40),
      })
      .exactOptional(),
    projects: z.array(z.string()).exactOptional(),
    nextUpdate: z.iso.datetime({ offset: true }).exactOptional(),
    lastUpdated: z.iso.datetime({ offset: true }).exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    blocks: z.array(
      z.xor([
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('metric-explorer'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          factMetricId: z.string(),
          visualizationType: z.enum(['histogram', 'bigNumber', 'timeseries']),
          valueType: z.enum(['avg', 'sum']),
          metricAnalysisId: z.string(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          comparisonMetricAnalysisId: z.string().exactOptional(),
          analysisSettings: z.strictObject({
            userIdType: z.string(),
            lookbackDays: z.number(),
            populationType: z.enum([
              'metric',
              'factTable',
              'exposureQuery',
              'population',
              'segment',
            ]),
            populationId: z.string().nullable(),
            additionalNumeratorFilters: z.array(z.string()).exactOptional(),
            additionalDenominatorFilters: z.array(z.string()).exactOptional(),
            startDate: z.string(),
            endDate: z.string(),
          }),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('markdown'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          content: z.string(),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('experiment-metadata'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          experimentId: z.string(),
          showDescription: z.boolean(),
          showHypothesis: z.boolean(),
          showVariationImages: z.boolean(),
          variationIds: z.array(z.string()).exactOptional(),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('experiment-metric'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          experimentId: z.string(),
          metricIds: z.array(z.string()),
          variationIds: z.array(z.string()),
          baselineRow: z.number(),
          differenceType: z.enum(['absolute', 'relative', 'scaled']),
          columnsFilter: z.array(
            z.enum([
              'Metric & Variation Names',
              'Baseline Average',
              'Variation Averages',
              'Chance to Win',
              'CI Graph',
              'Lift',
            ]),
          ),
          sliceTagsFilter: z.array(z.string()),
          metricTagFilter: z.array(z.string()),
          sortBy: z.union([z.enum(['metrics', 'metricTags', 'significance', 'change']), z.null()]),
          sortDirection: z.union([z.enum(['asc', 'desc']), z.null()]),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('metric-experiments'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          metricId: z.string(),
          projects: z.array(z.string()),
          experimentSearchString: z.string(),
          differenceType: z.enum(['absolute', 'relative', 'scaled']),
          bandits: z.boolean(),
          startDateRange: z
            .strictObject({
              predefined: z.enum([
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
              lookbackValue: z.number().nullable().exactOptional(),
              lookbackUnit: z
                .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                .exactOptional(),
              startDate: z.string().nullable().exactOptional(),
              endDate: z.string().nullable().exactOptional(),
            })
            .exactOptional(),
          endDateRange: z
            .strictObject({
              predefined: z.enum([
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
              lookbackValue: z.number().nullable().exactOptional(),
              lookbackUnit: z
                .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                .exactOptional(),
              startDate: z.string().nullable().exactOptional(),
              endDate: z.string().nullable().exactOptional(),
            })
            .exactOptional(),
          columns: z
            .array(z.strictObject({ id: z.string(), visible: z.boolean() }))
            .exactOptional(),
          globalControlSettings: z
            .strictObject({
              dateRange: z.boolean().exactOptional(),
              projects: z.boolean().exactOptional(),
              experimentSearchString: z.boolean().exactOptional(),
            })
            .exactOptional(),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('experiments-scaled-impact'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          dateRange: z.strictObject({
            predefined: z.enum([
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
            lookbackValue: z.number().nullable().exactOptional(),
            lookbackUnit: z
              .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
              .exactOptional(),
            startDate: z.string().nullable().exactOptional(),
            endDate: z.string().nullable().exactOptional(),
          }),
          projects: z.array(z.string()),
          experimentSearchString: z.string().exactOptional(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          globalControlSettings: z
            .strictObject({
              dateRange: z.boolean().exactOptional(),
              projects: z.boolean().exactOptional(),
              experimentSearchString: z.boolean().exactOptional(),
            })
            .exactOptional(),
          metricId: z.string(),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('experiments-win-rate'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          dateRange: z.strictObject({
            predefined: z.enum([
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
            lookbackValue: z.number().nullable().exactOptional(),
            lookbackUnit: z
              .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
              .exactOptional(),
            startDate: z.string().nullable().exactOptional(),
            endDate: z.string().nullable().exactOptional(),
          }),
          projects: z.array(z.string()),
          experimentSearchString: z.string().exactOptional(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          globalControlSettings: z
            .strictObject({
              dateRange: z.boolean().exactOptional(),
              projects: z.boolean().exactOptional(),
              experimentSearchString: z.boolean().exactOptional(),
            })
            .exactOptional(),
          showProjectBreakdown: z.boolean(),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('experiments-status'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          dateRange: z.strictObject({
            predefined: z.enum([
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
            lookbackValue: z.number().nullable().exactOptional(),
            lookbackUnit: z
              .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
              .exactOptional(),
            startDate: z.string().nullable().exactOptional(),
            endDate: z.string().nullable().exactOptional(),
          }),
          projects: z.array(z.string()),
          experimentSearchString: z.string().exactOptional(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          globalControlSettings: z
            .strictObject({
              dateRange: z.boolean().exactOptional(),
              projects: z.boolean().exactOptional(),
              experimentSearchString: z.boolean().exactOptional(),
            })
            .exactOptional(),
          dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']).exactOptional(),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('experiment-dimension'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          experimentId: z.string(),
          dimensionId: z.string(),
          dimensionValues: z.array(z.string()),
          metricIds: z.array(z.string()),
          variationIds: z.array(z.string()),
          baselineRow: z.number(),
          differenceType: z.enum(['absolute', 'relative', 'scaled']),
          columnsFilter: z.array(
            z.enum([
              'Metric & Variation Names',
              'Baseline Average',
              'Variation Averages',
              'Chance to Win',
              'CI Graph',
              'Lift',
            ]),
          ),
          metricTagFilter: z.array(z.string()),
          sortBy: z.union([z.enum(['metrics', 'metricTags', 'significance', 'change']), z.null()]),
          sortDirection: z.union([z.enum(['asc', 'desc']), z.null()]),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('experiment-time-series'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          experimentId: z.string(),
          metricId: z.string().exactOptional(),
          metricIds: z.array(z.string()),
          variationIds: z.array(z.string()),
          differenceType: z.enum(['absolute', 'relative', 'scaled']),
          sliceTagsFilter: z.array(z.string()),
          metricTagFilter: z.array(z.string()),
          sortBy: z.union([z.enum(['metrics', 'metricTags', 'significance', 'change']), z.null()]),
          sortDirection: z.union([z.enum(['asc', 'desc']), z.null()]),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('experiment-traffic'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          experimentId: z.string(),
          showTable: z.boolean(),
          showTimeseries: z.boolean(),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('sql-explorer'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          savedQueryId: z.string(),
          dataVizConfigIndex: z.number().exactOptional(),
          blockConfig: z.array(z.string()),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('metric-exploration'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          explorerAnalysisId: z.string(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          comparisonExplorerAnalysisId: z.string().exactOptional(),
          globalControlSettings: z
            .strictObject({ dateRange: z.boolean().exactOptional() })
            .exactOptional(),
          config: z.strictObject({
            datasource: z.string().meta({ description: 'ID of the datasource to query' }),
            dimensions: z.array(
              z.xor([
                z.strictObject({
                  dimensionType: z.literal('date'),
                  column: z.string().nullable(),
                  dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                z.strictObject({
                  dimensionType: z.literal('dynamic'),
                  column: z.string().nullable(),
                  maxValues: z.number(),
                }),
                z.strictObject({
                  dimensionType: z.literal('static'),
                  column: z.string(),
                  values: z.array(z.string()),
                }),
                z.strictObject({
                  dimensionType: z.literal('slice'),
                  slices: z.array(
                    z.strictObject({
                      name: z.string(),
                      filters: z.array(
                        z.strictObject({
                          operator: z.enum([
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
                          column: z.string().exactOptional(),
                          values: z.array(z.string()).exactOptional(),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: z.enum([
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
            dateRange: z.strictObject({
              predefined: z.enum([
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
              lookbackValue: z.number().nullable().exactOptional(),
              lookbackUnit: z
                .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                .exactOptional(),
              startDate: z.string().nullable().exactOptional(),
              endDate: z.string().nullable().exactOptional(),
            }),
            showAs: z
              .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
              .meta({
                description: 'Deprecated: use `showAs` on each metric value.',
                deprecated: true,
              })
              .exactOptional(),
            chartSettings: z
              .strictObject({
                categoryAxisLabel: z.string().exactOptional(),
                valueAxisLabel: z.string().exactOptional(),
                anchorYAxisToZero: z
                  .boolean()
                  .meta({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  })
                  .exactOptional(),
                separateValueCharts: z
                  .boolean()
                  .meta({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z.literal('metric'),
            dataset: z.strictObject({
              type: z.literal('metric'),
              values: z.array(
                z.strictObject({
                  name: z.string(),
                  rowFilters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                  type: z.literal('metric'),
                  metricId: z.string(),
                  unit: z.string().nullable(),
                  denominatorUnit: z.string().nullable(),
                  showAs: z
                    .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
                    .meta({
                      description:
                        "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                    })
                    .exactOptional(),
                }),
              ),
              population: ExplorationPopulationSchema.meta({
                description:
                  "**Beta** — this field is new and may change in backwards-incompatible ways. A saved Population applied to every metric in the request. Only proportion and mean metrics on the Population's Fact Table are supported, and mean metrics can't use percentile capping; the request is rejected if any metric is incompatible.",
              }).exactOptional(),
            }),
          }),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('fact-table-exploration'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          explorerAnalysisId: z.string(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          comparisonExplorerAnalysisId: z.string().exactOptional(),
          globalControlSettings: z
            .strictObject({ dateRange: z.boolean().exactOptional() })
            .exactOptional(),
          config: z.strictObject({
            datasource: z.string().meta({ description: 'ID of the datasource to query' }),
            dimensions: z.array(
              z.xor([
                z.strictObject({
                  dimensionType: z.literal('date'),
                  column: z.string().nullable(),
                  dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                z.strictObject({
                  dimensionType: z.literal('dynamic'),
                  column: z.string().nullable(),
                  maxValues: z.number(),
                }),
                z.strictObject({
                  dimensionType: z.literal('static'),
                  column: z.string(),
                  values: z.array(z.string()),
                }),
                z.strictObject({
                  dimensionType: z.literal('slice'),
                  slices: z.array(
                    z.strictObject({
                      name: z.string(),
                      filters: z.array(
                        z.strictObject({
                          operator: z.enum([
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
                          column: z.string().exactOptional(),
                          values: z.array(z.string()).exactOptional(),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: z.enum([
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
            dateRange: z.strictObject({
              predefined: z.enum([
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
              lookbackValue: z.number().nullable().exactOptional(),
              lookbackUnit: z
                .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                .exactOptional(),
              startDate: z.string().nullable().exactOptional(),
              endDate: z.string().nullable().exactOptional(),
            }),
            showAs: z
              .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
              .meta({
                description: 'Deprecated: use `showAs` on each metric value.',
                deprecated: true,
              })
              .exactOptional(),
            chartSettings: z
              .strictObject({
                categoryAxisLabel: z.string().exactOptional(),
                valueAxisLabel: z.string().exactOptional(),
                anchorYAxisToZero: z
                  .boolean()
                  .meta({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  })
                  .exactOptional(),
                separateValueCharts: z
                  .boolean()
                  .meta({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z.literal('fact_table'),
            dataset: z.strictObject({
              type: z.literal('fact_table'),
              factTableId: z.string().nullable(),
              values: z.array(
                z.strictObject({
                  name: z.string(),
                  rowFilters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                  type: z.literal('fact_table'),
                  valueType: z.enum(['unit_count', 'count', 'sum']),
                  valueColumn: z.string().nullable(),
                  unit: z.string().nullable(),
                }),
              ),
            }),
          }),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('data-source-exploration'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          explorerAnalysisId: z.string(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          comparisonExplorerAnalysisId: z.string().exactOptional(),
          globalControlSettings: z
            .strictObject({ dateRange: z.boolean().exactOptional() })
            .exactOptional(),
          config: z.strictObject({
            datasource: z.string().meta({ description: 'ID of the datasource to query' }),
            dimensions: z.array(
              z.xor([
                z.strictObject({
                  dimensionType: z.literal('date'),
                  column: z.string().nullable(),
                  dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                z.strictObject({
                  dimensionType: z.literal('dynamic'),
                  column: z.string().nullable(),
                  maxValues: z.number(),
                }),
                z.strictObject({
                  dimensionType: z.literal('static'),
                  column: z.string(),
                  values: z.array(z.string()),
                }),
                z.strictObject({
                  dimensionType: z.literal('slice'),
                  slices: z.array(
                    z.strictObject({
                      name: z.string(),
                      filters: z.array(
                        z.strictObject({
                          operator: z.enum([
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
                          column: z.string().exactOptional(),
                          values: z.array(z.string()).exactOptional(),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: z.enum([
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
            dateRange: z.strictObject({
              predefined: z.enum([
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
              lookbackValue: z.number().nullable().exactOptional(),
              lookbackUnit: z
                .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                .exactOptional(),
              startDate: z.string().nullable().exactOptional(),
              endDate: z.string().nullable().exactOptional(),
            }),
            showAs: z
              .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
              .meta({
                description: 'Deprecated: use `showAs` on each metric value.',
                deprecated: true,
              })
              .exactOptional(),
            chartSettings: z
              .strictObject({
                categoryAxisLabel: z.string().exactOptional(),
                valueAxisLabel: z.string().exactOptional(),
                anchorYAxisToZero: z
                  .boolean()
                  .meta({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  })
                  .exactOptional(),
                separateValueCharts: z
                  .boolean()
                  .meta({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z.literal('data_source'),
            dataset: z.strictObject({
              type: z.literal('data_source'),
              table: z.string(),
              path: z.string(),
              timestampColumn: z.string(),
              columnTypes: z.record(
                z.string(),
                z.enum(['string', 'number', 'date', 'boolean', 'other']),
              ),
              values: z.array(
                z.strictObject({
                  name: z.string(),
                  rowFilters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                  type: z.literal('data_source'),
                  valueType: z.enum(['unit_count', 'count', 'sum']),
                  valueColumn: z.string().nullable(),
                  unit: z.string().nullable(),
                }),
              ),
            }),
          }),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('sql-exploration'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          explorerAnalysisId: z.string(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          comparisonExplorerAnalysisId: z.string().exactOptional(),
          globalControlSettings: z
            .strictObject({ dateRange: z.boolean().exactOptional() })
            .exactOptional(),
          config: z.strictObject({
            datasource: z.string().meta({ description: 'ID of the datasource to query' }),
            dimensions: z.array(
              z.xor([
                z.strictObject({
                  dimensionType: z.literal('date'),
                  column: z.string().nullable(),
                  dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                z.strictObject({
                  dimensionType: z.literal('dynamic'),
                  column: z.string().nullable(),
                  maxValues: z.number(),
                }),
                z.strictObject({
                  dimensionType: z.literal('static'),
                  column: z.string(),
                  values: z.array(z.string()),
                }),
                z.strictObject({
                  dimensionType: z.literal('slice'),
                  slices: z.array(
                    z.strictObject({
                      name: z.string(),
                      filters: z.array(
                        z.strictObject({
                          operator: z.enum([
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
                          column: z.string().exactOptional(),
                          values: z.array(z.string()).exactOptional(),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: z.enum([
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
            dateRange: z.strictObject({
              predefined: z.enum([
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
              lookbackValue: z.number().nullable().exactOptional(),
              lookbackUnit: z
                .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                .exactOptional(),
              startDate: z.string().nullable().exactOptional(),
              endDate: z.string().nullable().exactOptional(),
            }),
            showAs: z
              .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
              .meta({
                description: 'Deprecated: use `showAs` on each metric value.',
                deprecated: true,
              })
              .exactOptional(),
            chartSettings: z
              .strictObject({
                categoryAxisLabel: z.string().exactOptional(),
                valueAxisLabel: z.string().exactOptional(),
                anchorYAxisToZero: z
                  .boolean()
                  .meta({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  })
                  .exactOptional(),
                separateValueCharts: z
                  .boolean()
                  .meta({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z.literal('sql'),
            dataset: z.strictObject({
              type: z.literal('sql'),
              sql: z.string(),
              timestampColumn: z.string().nullable(),
              columnTypes: z.record(
                z.string(),
                z.enum(['string', 'number', 'date', 'boolean', 'other']),
              ),
              values: z.array(
                z.strictObject({
                  name: z.string(),
                  rowFilters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                  type: z.literal('sql'),
                  valueType: z.enum(['unit_count', 'count', 'sum']),
                  valueColumn: z.string().nullable(),
                  unit: z.string().nullable(),
                }),
              ),
              hiddenColumns: z.array(z.string()).exactOptional(),
            }),
          }),
        }),
        z.strictObject({
          organization: z.string(),
          id: z.string(),
          uid: z.string(),
          type: z.literal('funnel-exploration'),
          title: z.string(),
          description: z.string(),
          snapshotId: z.string().exactOptional(),
          layout: z
            .strictObject({
              x: z.int().min(0).max(23),
              y: z.int().min(0),
              w: z.int().min(1).max(24),
              h: z.int().min(1),
              static: z.boolean().exactOptional(),
            })
            .exactOptional(),
          explorerAnalysisId: z.string(),
          comparison: z
            .strictObject({
              enabled: z.boolean(),
              mode: z
                .enum([
                  'previousPeriod',
                  'previousPeriodMatchDayOfWeek',
                  'previousYear',
                  'previousYearMatchDayOfWeek',
                  'custom',
                ])
                .exactOptional(),
              previousTimeFrame: z
                .strictObject({
                  predefined: z.enum([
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
                  lookbackValue: z.number().nullable().exactOptional(),
                  lookbackUnit: z
                    .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                    .exactOptional(),
                  startDate: z.string().nullable().exactOptional(),
                  endDate: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          comparisonExplorerAnalysisId: z.string().exactOptional(),
          globalControlSettings: z
            .strictObject({ dateRange: z.boolean().exactOptional() })
            .exactOptional(),
          config: z.strictObject({
            datasource: z.string().meta({ description: 'ID of the datasource to query' }),
            dimensions: z.array(
              z.xor([
                z.strictObject({
                  dimensionType: z.literal('date'),
                  column: z.string().nullable(),
                  dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
                }),
                z.strictObject({
                  dimensionType: z.literal('dynamic'),
                  column: z.string().nullable(),
                  maxValues: z.number(),
                }),
                z.strictObject({
                  dimensionType: z.literal('static'),
                  column: z.string(),
                  values: z.array(z.string()),
                }),
                z.strictObject({
                  dimensionType: z.literal('slice'),
                  slices: z.array(
                    z.strictObject({
                      name: z.string(),
                      filters: z.array(
                        z.strictObject({
                          operator: z.enum([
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
                          column: z.string().exactOptional(),
                          values: z.array(z.string()).exactOptional(),
                        }),
                      ),
                    }),
                  ),
                }),
              ]),
            ),
            chartType: z.enum([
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
            dateRange: z.strictObject({
              predefined: z.enum([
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
              lookbackValue: z.number().nullable().exactOptional(),
              lookbackUnit: z
                .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
                .exactOptional(),
              startDate: z.string().nullable().exactOptional(),
              endDate: z.string().nullable().exactOptional(),
            }),
            showAs: z
              .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
              .meta({
                description: 'Deprecated: use `showAs` on each metric value.',
                deprecated: true,
              })
              .exactOptional(),
            chartSettings: z
              .strictObject({
                categoryAxisLabel: z.string().exactOptional(),
                valueAxisLabel: z.string().exactOptional(),
                anchorYAxisToZero: z
                  .boolean()
                  .meta({
                    description:
                      'Line charts only: whether the y-axis starts at 0. Defaults to true.',
                  })
                  .exactOptional(),
                separateValueCharts: z
                  .boolean()
                  .meta({
                    description:
                      'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z.literal('funnel'),
            dataset: z.strictObject({
              type: z.literal('funnel'),
              unit: z.string().nullable(),
              steps: z
                .array(
                  z.strictObject({
                    name: z.string(),
                    factTableId: z.string(),
                    rowFilters: z.array(
                      z.strictObject({
                        operator: z.enum([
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
                        column: z.string().exactOptional(),
                        values: z.array(z.string()).exactOptional(),
                      }),
                    ),
                    optional: z.boolean(),
                    conversionWindow: z
                      .union([
                        z.strictObject({
                          unit: z.enum(['weeks', 'days', 'hours', 'minutes']),
                          value: z.number().gt(0),
                        }),
                        z.null(),
                      ])
                      .exactOptional(),
                  }),
                )
                .max(20),
              concurrencyWindowSeconds: z.int().min(0).exactOptional(),
              yAxisScale: z.enum(['count', 'percent']).exactOptional(),
            }),
          }),
          linkedFunnelMetricId: z.string().nullable().exactOptional(),
        }),
      ]),
    ),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Dashboard' })

export type Dashboard = z.infer<typeof DashboardSchema>

export const ContextualBanditSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    description: z.string().exactOptional(),
    project: z.string().exactOptional(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    tags: z.array(z.string()),
    archived: z.boolean(),
    status: z.enum(['draft', 'running', 'stopped']),
    dateStarted: z.iso.datetime({ offset: true }).exactOptional(),
    dateStopped: z.iso.datetime({ offset: true }).exactOptional(),
    trackingKey: z.string(),
    hashAttribute: z.string(),
    variations: z.array(
      z.strictObject({
        id: z.string(),
        key: z.string(),
        name: z.string(),
        description: z.string().exactOptional(),
        status: z.enum(['active', 'pending']).exactOptional(),
      }),
    ),
    datasource: z.string(),
    contextualBanditQueryId: z.string(),
    coverage: z.number().min(0).max(1).exactOptional(),
    condition: z.string().exactOptional(),
    savedGroups: z
      .array(z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }))
      .exactOptional(),
    prerequisites: z
      .array(z.strictObject({ id: z.string(), condition: z.string() }))
      .exactOptional(),
    seed: z.string(),
    variationWeights: z
      .array(z.strictObject({ variationId: z.string(), weight: z.number() }))
      .exactOptional(),
    currentLeafWeights: z.array(
      z.strictObject({
        leafId: z.int(),
        condition: z.record(z.string(), z.any()),
        weights: z.array(z.strictObject({ variationId: z.string(), weight: z.number() })),
      }),
    ),
    banditVersion: z.int().min(0),
    contextualAttributes: z.array(z.string()),
    decisionMetric: z.string().exactOptional(),
    minUsersPerLeaf: z.int().gt(0),
    maxLeaves: z.int().gt(0),
    priorSampleSize: z.int().min(0),
    holdoutPercent: z.number().min(0).max(0.5),
    banditModelVersion: z.int().min(0),
    scheduleValue: z.number().exactOptional(),
    scheduleUnit: z.enum(['days', 'hours']).exactOptional(),
    burnInValue: z.number().exactOptional(),
    burnInUnit: z.enum(['days', 'hours']).exactOptional(),
    conversionWindowValue: z.number().nullable().exactOptional(),
    conversionWindowUnit: z.union([z.enum(['hours', 'days']), z.null()]).exactOptional(),
    stage: z.enum(['explore', 'exploit', 'paused']).exactOptional(),
    stageDateStarted: z.iso.datetime({ offset: true }).exactOptional(),
    analysisSummary: z
      .strictObject({
        snapshotId: z.string(),
        health: z
          .strictObject({
            srm: z.number().nullable(),
            totalUsers: z.number(),
            multipleExposures: z.number().exactOptional(),
            variationIds: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    autoSnapshots: z.boolean().exactOptional(),
    nextSnapshotAttempt: z.iso.datetime({ offset: true }).exactOptional(),
    hasVisualChangesets: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ContextualBandit' })

export type ContextualBandit = z.infer<typeof ContextualBanditSchema>

export const ContextualBanditQuerySchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    datasourceId: z.string(),
    name: z.string(),
    description: z.string().exactOptional(),
    userIdType: z.string(),
    query: z.string(),
    targetingAttributeColumns: z.array(z.string()),
  })
  .meta({ ref: 'ContextualBanditQuery' })

export type ContextualBanditQuery = z.infer<typeof ContextualBanditQuerySchema>

export const InterleavingExposureQuerySchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    datasourceId: z.string(),
    name: z.string().min(1),
    description: z.string().exactOptional(),
    userIdTypes: z.array(z.string().min(1)).length(1),
    query: z.string().min(1),
  })
  .meta({ ref: 'InterleavingExposureQuery' })

export type InterleavingExposureQuery = z.infer<typeof InterleavingExposureQuerySchema>

export const InterleavingSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    description: z.string().exactOptional(),
    project: z.string().exactOptional(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    tags: z.array(z.string()),
    archived: z.boolean(),
    status: z.enum(['draft', 'running', 'stopped']),
    dateStarted: z.iso.datetime({ offset: true }).exactOptional(),
    dateStopped: z.iso.datetime({ offset: true }).exactOptional(),
    key: z.string().meta({ description: 'The key your code passes to `interleave()` as `key`' }),
    trackingKey: z.string().meta({ description: 'The `experiment_id` recorded in exposures' }),
    hashAttribute: z.string(),
    seed: z.string(),
    variations: z
      .strictObject({
        control: z
          .strictObject({
            id: z.string(),
            key: z.string(),
            name: z.string(),
            description: z.string().exactOptional(),
            config: z.string().meta({ description: "The ranker's config, as a JSON string" }),
          })
          .meta({ description: 'The default ranker.' }),
        treatment: z
          .strictObject({
            id: z.string(),
            key: z.string(),
            name: z.string(),
            description: z.string().exactOptional(),
            config: z.string().meta({ description: "The ranker's config, as a JSON string" }),
          })
          .meta({ description: 'The ranker being tested against control.' }),
      })
      .meta({ description: 'Exactly two rankers, by role.' }),
    jsonSchema: z.union([
      z
        .strictObject({
          schemaType: z.enum(['schema', 'simple']),
          schema: z.string(),
          simple: z.strictObject({
            type: z.enum(['object', 'object[]', 'primitive', 'primitive[]']),
            fields: z.array(
              z.strictObject({
                key: z.string().max(64),
                type: z.enum(['integer', 'float', 'string', 'boolean']),
                required: z.boolean(),
                default: z.string().max(256),
                description: z.string().max(10000),
                enum: z.array(z.string().max(256)).max(256),
                min: z.number().exactOptional(),
                max: z.number().exactOptional(),
                nullable: z.boolean().exactOptional(),
                jsonSchema: z.string().exactOptional(),
              }),
            ),
            additionalProperties: z.boolean().exactOptional(),
            invariants: z
              .array(
                z.strictObject({
                  name: z.string().max(128),
                  rule: z.string(),
                  message: z.string().max(10000),
                }),
              )
              .exactOptional(),
          }),
          enabled: z.boolean(),
          date: z.iso.datetime({ offset: true }),
        })
        .meta({ description: "Validation schema for the rankers' configs" }),
      z.null(),
    ]),
    datasourceId: z.string(),
    interleavingExposureQueryId: z.string(),
    userIdType: z.string(),
    metrics: z.array(
      z.strictObject({
        id: z.string(),
        analyses: z
          .array(
            z.xor([
              z.strictObject({ type: z.literal('paired') }),
              z.strictObject({
                type: z.literal('preference'),
                attribution: z.literal('exposureCount'),
              }),
            ]),
          )
          .min(1),
      }),
    ),
    coverage: z.number().min(0).max(1).exactOptional(),
    condition: z.string().exactOptional(),
    savedGroups: z
      .array(z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }))
      .exactOptional(),
    prerequisites: z
      .array(z.strictObject({ id: z.string(), condition: z.string() }))
      .exactOptional(),
    environmentSettings: z.record(z.string(), z.strictObject({ enabled: z.boolean() })),
    autoSnapshots: z.boolean().exactOptional(),
    nextSnapshotAttempt: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Interleaving' })

export type Interleaving = z.infer<typeof InterleavingSchema>

export const InterleavingSnapshotSchema = z
  .strictObject({
    id: z.string(),
    interleavingId: z.string(),
    status: z.enum(['running', 'success', 'error']),
    error: z.string().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    runStarted: z.union([z.iso.datetime({ offset: true }), z.null()]),
    settings: z.strictObject({
      trackingKey: z.string(),
      datasourceId: z.string(),
      interleavingExposureQueryId: z.string(),
      userIdType: z.string(),
      variations: z.strictObject({
        control: z.strictObject({ id: z.string(), key: z.string().regex(/\S/), name: z.string() }),
        treatment: z.strictObject({
          id: z.string(),
          key: z.string().regex(/\S/),
          name: z.string(),
        }),
      }),
      metrics: z.array(
        z.strictObject({
          id: z.string(),
          analyses: z
            .array(
              z.xor([
                z.strictObject({ type: z.literal('paired') }),
                z.strictObject({
                  type: z.literal('preference'),
                  attribution: z.literal('exposureCount'),
                }),
              ]),
            )
            .min(1),
        }),
      ),
      pValueThreshold: z.number(),
      startDate: z.iso.datetime({ offset: true }),
      endDate: z.iso.datetime({ offset: true }),
    }),
    results: z
      .array(
        z.strictObject({
          metricId: z.string(),
          analysis: z.xor([
            z.strictObject({ type: z.literal('paired') }),
            z.strictObject({
              type: z.literal('preference'),
              attribution: z.literal('exposureCount'),
            }),
          ]),
          users: z.number(),
          denominator: z.number(),
          control: z.strictObject({ value: z.number(), cr: z.number() }),
          treatment: z.strictObject({ value: z.number(), cr: z.number() }),
          test: z.strictObject({
            method: z
              .enum(['paired_delta_t', 'exact_binomial_sign'])
              .meta({
                description:
                  'Which test produced this result. paired_delta_t: paired delta-method t-test on per-user credited rates (paired analysis). exact_binomial_sign: exact binomial sign test over non-tied users with a Clopper-Pearson interval (preference analysis).',
              }),
            expected: z.number(),
            ci: z.tuple([z.number().nullable(), z.number().nullable()]),
            pValue: z.number().nullable(),
            errorMessage: z.string().nullable(),
            pValueErrorMessage: z.union([
              z.enum([
                'NUMERICAL_PVALUE_NOT_CONVERGED',
                'ALPHA_GREATER_THAN_0.5_FOR_SEQUENTIAL_ONE_SIDED_TEST',
              ]),
              z.null(),
            ]),
          }),
        }),
      )
      .meta({ description: 'Present once status is success' })
      .exactOptional(),
    usersExposed: z
      .number()
      .meta({
        description:
          'Distinct units in the exposure query. Absent on snapshots run before this was recorded.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'InterleavingSnapshot' })

export type InterleavingSnapshot = z.infer<typeof InterleavingSnapshotSchema>

export const InterleavingSnapshotStatusSchema = z
  .strictObject({
    id: z.string(),
    status: z.enum(['running', 'success', 'error']),
    error: z.string().exactOptional(),
    dateCreated: z.iso.datetime({ offset: true }),
    runStarted: z.union([z.iso.datetime({ offset: true }), z.null()]),
    queries: z.array(
      z.strictObject({
        query: z.string(),
        status: z.enum(['queued', 'running', 'failed', 'partially-succeeded', 'succeeded']),
        name: z.string(),
      }),
    ),
  })
  .meta({ ref: 'InterleavingSnapshotStatus' })

export type InterleavingSnapshotStatus = z.infer<typeof InterleavingSnapshotStatusSchema>

export const CustomFieldSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    description: z.string().exactOptional(),
    placeholder: z.string().exactOptional(),
    defaultValue: z
      .union([
        z.string(),
        z.number(),
        z.boolean(),
        z.iso.datetime({ offset: true }),
        z.iso
          .date()
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        z.array(z.string()),
        z.array(z.number()),
        z.array(z.boolean()),
        z.array(z.iso.datetime({ offset: true })),
        z.array(
          z.iso
            .date()
            .regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
        ),
      ])
      .exactOptional(),
    type: z.enum([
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
    values: z.string().exactOptional(),
    creatable: z.boolean().exactOptional(),
    required: z.boolean(),
    creator: z.string().exactOptional(),
    projects: z.array(z.string()).exactOptional(),
    sections: z.array(z.enum(['feature', 'experiment', 'attribute'])),
    active: z.boolean().exactOptional(),
  })
  .meta({ ref: 'CustomField' })

export type CustomField = z.infer<typeof CustomFieldSchema>

export const MetricGroupSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    name: z.string(),
    description: z.string().max(10000),
    tags: z.array(z.string()),
    projects: z.array(z.string()),
    metrics: z.array(z.string()),
    datasource: z.string(),
    archived: z.boolean(),
  })
  .meta({ ref: 'MetricGroup' })

export type MetricGroup = z.infer<typeof MetricGroupSchema>

export const TeamSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    createdBy: z.string(),
    description: z.string(),
    role: z.string(),
    limitAccessByEnvironment: z.boolean(),
    environments: z.array(z.string()),
    projectRoles: z
      .array(
        z.strictObject({
          role: z.string(),
          limitAccessByEnvironment: z.boolean(),
          environments: z.array(z.string()),
          teams: z.array(z.string()).exactOptional(),
          additionalRoles: z
            .array(
              z.strictObject({
                role: z.string(),
                limitAccessByEnvironment: z.boolean(),
                environments: z.array(z.string()),
              }),
            )
            .exactOptional(),
          project: z.string(),
        }),
      )
      .exactOptional(),
    members: z.array(z.string()).meta({ readOnly: true }),
    managedByIdp: z.boolean(),
    managedBy: z
      .xor([z.strictObject({ type: z.literal('vercel'), resourceId: z.string() })])
      .exactOptional(),
    defaultProject: z.string().exactOptional(),
  })
  .meta({ ref: 'Team' })

export type Team = z.infer<typeof TeamSchema>

export const ExperimentTemplateSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    project: z.string().exactOptional(),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    templateMetadata: z.strictObject({
      name: z.string(),
      description: z.string().max(10000).exactOptional(),
    }),
    type: z.literal('standard'),
    hypothesis: z.string().exactOptional(),
    description: z.string().max(10000).exactOptional(),
    tags: z.array(z.string()).exactOptional(),
    customFields: z.record(z.string(), z.string()).exactOptional(),
    datasource: z.string(),
    exposureQuery: z
      .strictObject({
        id: z
          .string()
          .meta({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
      })
      .meta({
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      }),
    exposureQueryId: z
      .string()
      .meta({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
    isClusterExperiment: z.boolean().exactOptional(),
    clusterSubUnitIdentifier: z.string().exactOptional(),
    hashAttribute: z.string().exactOptional(),
    fallbackAttribute: z.string().exactOptional(),
    disableStickyBucketing: z.boolean().exactOptional(),
    goalMetrics: z.array(z.string()).exactOptional(),
    secondaryMetrics: z.array(z.string()).exactOptional(),
    guardrailMetrics: z.array(z.string()).exactOptional(),
    activationMetric: z.string().exactOptional(),
    statsEngine: z.enum(['bayesian', 'frequentist']),
    segment: z.string().exactOptional(),
    skipPartialData: z.boolean().exactOptional(),
    targeting: z.strictObject({
      coverage: z.number().min(0).max(1),
      savedGroups: z
        .array(z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }))
        .exactOptional(),
      prerequisites: z
        .array(z.strictObject({ id: z.string(), condition: z.string() }))
        .exactOptional(),
      condition: z.string(),
    }),
    customMetricSlices: z
      .array(
        z.strictObject({
          slices: z.array(z.strictObject({ column: z.string(), levels: z.array(z.string()) })),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExperimentTemplate' })

export type ExperimentTemplate = z.infer<typeof ExperimentTemplateSchema>

export const AnalyticsExplorationSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    datasource: z.string(),
    status: z.enum(['running', 'success', 'error']),
    dateStart: z.string(),
    dateEnd: z.string(),
    error: z.string().nullable().exactOptional(),
    result: z.strictObject({
      rows: z.array(
        z.strictObject({
          dimensions: z.array(z.string().nullable()),
          values: z
            .array(
              z.strictObject({
                metricId: z.string(),
                numerator: z.number().nullable(),
                denominator: z.number().nullable(),
              }),
            )
            .exactOptional(),
          populationCount: z
            .number()
            .meta({
              description:
                "**Beta** — this field is new and may change in backwards-incompatible ways. Number of units in the dataset's population for this row. Only present when the request has a population; each value's numerator and denominator keep their usual meaning, limited to population members.",
            })
            .exactOptional(),
          steps: z
            .array(
              z.strictObject({
                count: z.number(),
                timeFromPrevSumHrs: z.number().nullable(),
                timeFromPrevSumSquaresHrs: z.number().nullable(),
              }),
            )
            .exactOptional(),
          journey: z
            .xor([
              z.strictObject({
                kind: z.literal('path'),
                direction: z.enum(['forward', 'backward']),
                levels: z.array(z.string()),
                count: z.number(),
              }),
              z.strictObject({
                kind: z.literal('committed'),
                direction: z.enum(['forward', 'backward']),
                stepIndex: z.number(),
                value: z.string(),
                count: z.number(),
              }),
            ])
            .exactOptional(),
        }),
      ),
      rawRows: z.array(z.record(z.string(), z.any())).exactOptional(),
      truncated: z.boolean().exactOptional(),
    }),
    config: z.xor([
      z.strictObject({
        datasource: z.string().meta({ description: 'ID of the datasource to query' }),
        dimensions: z.array(
          z.xor([
            z.strictObject({
              dimensionType: z.literal('date'),
              column: z.string().nullable(),
              dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            z.strictObject({
              dimensionType: z.literal('dynamic'),
              column: z.string().nullable(),
              maxValues: z.number(),
            }),
            z.strictObject({
              dimensionType: z.literal('static'),
              column: z.string(),
              values: z.array(z.string()),
            }),
            z.strictObject({
              dimensionType: z.literal('slice'),
              slices: z.array(
                z.strictObject({
                  name: z.string(),
                  filters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: z.enum([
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
        dateRange: z.strictObject({
          predefined: z.enum([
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
          lookbackValue: z.number().nullable().exactOptional(),
          lookbackUnit: z
            .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
            .exactOptional(),
          startDate: z.string().nullable().exactOptional(),
          endDate: z.string().nullable().exactOptional(),
        }),
        showAs: z
          .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
          .meta({ description: 'Deprecated: use `showAs` on each metric value.', deprecated: true })
          .exactOptional(),
        chartSettings: z
          .strictObject({
            categoryAxisLabel: z.string().exactOptional(),
            valueAxisLabel: z.string().exactOptional(),
            anchorYAxisToZero: z
              .boolean()
              .meta({
                description: 'Line charts only: whether the y-axis starts at 0. Defaults to true.',
              })
              .exactOptional(),
            separateValueCharts: z
              .boolean()
              .meta({
                description:
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.literal('metric'),
        dataset: z.strictObject({
          type: z.literal('metric'),
          values: z.array(
            z.strictObject({
              name: z.string(),
              rowFilters: z.array(
                z.strictObject({
                  operator: z.enum([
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
                  column: z.string().exactOptional(),
                  values: z.array(z.string()).exactOptional(),
                }),
              ),
              type: z.literal('metric'),
              metricId: z.string(),
              unit: z.string().nullable(),
              denominatorUnit: z.string().nullable(),
              showAs: z
                .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
                .meta({
                  description:
                    "How a metric renders: `total` sums the numerator, `per_unit` divides it by the unit count (mean metrics only), `percent_of_population` divides it by the population's member count as a percentage (proportion metrics with a population only), and `per_population_member` divides it by the population's member count (mean metrics with a population only). Ignored for other metric types. Omit to use the default (`percent_of_population` for proportion metrics and `per_population_member` for mean metrics with a population, otherwise `per_unit` for mean metrics with `max` and `count distinct` aggregations, otherwise `total`).",
                })
                .exactOptional(),
            }),
          ),
          population: ExplorationPopulationSchema.meta({
            description:
              "**Beta** — this field is new and may change in backwards-incompatible ways. A saved Population applied to every metric in the request. Only proportion and mean metrics on the Population's Fact Table are supported, and mean metrics can't use percentile capping; the request is rejected if any metric is incompatible.",
          }).exactOptional(),
        }),
      }),
      z.strictObject({
        datasource: z.string().meta({ description: 'ID of the datasource to query' }),
        dimensions: z.array(
          z.xor([
            z.strictObject({
              dimensionType: z.literal('date'),
              column: z.string().nullable(),
              dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            z.strictObject({
              dimensionType: z.literal('dynamic'),
              column: z.string().nullable(),
              maxValues: z.number(),
            }),
            z.strictObject({
              dimensionType: z.literal('static'),
              column: z.string(),
              values: z.array(z.string()),
            }),
            z.strictObject({
              dimensionType: z.literal('slice'),
              slices: z.array(
                z.strictObject({
                  name: z.string(),
                  filters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: z.enum([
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
        dateRange: z.strictObject({
          predefined: z.enum([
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
          lookbackValue: z.number().nullable().exactOptional(),
          lookbackUnit: z
            .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
            .exactOptional(),
          startDate: z.string().nullable().exactOptional(),
          endDate: z.string().nullable().exactOptional(),
        }),
        showAs: z
          .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
          .meta({ description: 'Deprecated: use `showAs` on each metric value.', deprecated: true })
          .exactOptional(),
        chartSettings: z
          .strictObject({
            categoryAxisLabel: z.string().exactOptional(),
            valueAxisLabel: z.string().exactOptional(),
            anchorYAxisToZero: z
              .boolean()
              .meta({
                description: 'Line charts only: whether the y-axis starts at 0. Defaults to true.',
              })
              .exactOptional(),
            separateValueCharts: z
              .boolean()
              .meta({
                description:
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.literal('fact_table'),
        dataset: z.strictObject({
          type: z.literal('fact_table'),
          factTableId: z.string().nullable(),
          values: z.array(
            z.strictObject({
              name: z.string(),
              rowFilters: z.array(
                z.strictObject({
                  operator: z.enum([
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
                  column: z.string().exactOptional(),
                  values: z.array(z.string()).exactOptional(),
                }),
              ),
              type: z.literal('fact_table'),
              valueType: z.enum(['unit_count', 'count', 'sum']),
              valueColumn: z.string().nullable(),
              unit: z.string().nullable(),
            }),
          ),
        }),
      }),
      z.strictObject({
        datasource: z.string().meta({ description: 'ID of the datasource to query' }),
        dimensions: z.array(
          z.xor([
            z.strictObject({
              dimensionType: z.literal('date'),
              column: z.string().nullable(),
              dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            z.strictObject({
              dimensionType: z.literal('dynamic'),
              column: z.string().nullable(),
              maxValues: z.number(),
            }),
            z.strictObject({
              dimensionType: z.literal('static'),
              column: z.string(),
              values: z.array(z.string()),
            }),
            z.strictObject({
              dimensionType: z.literal('slice'),
              slices: z.array(
                z.strictObject({
                  name: z.string(),
                  filters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: z.enum([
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
        dateRange: z.strictObject({
          predefined: z.enum([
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
          lookbackValue: z.number().nullable().exactOptional(),
          lookbackUnit: z
            .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
            .exactOptional(),
          startDate: z.string().nullable().exactOptional(),
          endDate: z.string().nullable().exactOptional(),
        }),
        showAs: z
          .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
          .meta({ description: 'Deprecated: use `showAs` on each metric value.', deprecated: true })
          .exactOptional(),
        chartSettings: z
          .strictObject({
            categoryAxisLabel: z.string().exactOptional(),
            valueAxisLabel: z.string().exactOptional(),
            anchorYAxisToZero: z
              .boolean()
              .meta({
                description: 'Line charts only: whether the y-axis starts at 0. Defaults to true.',
              })
              .exactOptional(),
            separateValueCharts: z
              .boolean()
              .meta({
                description:
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.literal('data_source'),
        dataset: z.strictObject({
          type: z.literal('data_source'),
          table: z.string(),
          path: z.string(),
          timestampColumn: z.string(),
          columnTypes: z.record(
            z.string(),
            z.enum(['string', 'number', 'date', 'boolean', 'other']),
          ),
          values: z.array(
            z.strictObject({
              name: z.string(),
              rowFilters: z.array(
                z.strictObject({
                  operator: z.enum([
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
                  column: z.string().exactOptional(),
                  values: z.array(z.string()).exactOptional(),
                }),
              ),
              type: z.literal('data_source'),
              valueType: z.enum(['unit_count', 'count', 'sum']),
              valueColumn: z.string().nullable(),
              unit: z.string().nullable(),
            }),
          ),
        }),
      }),
      z.strictObject({
        datasource: z.string().meta({ description: 'ID of the datasource to query' }),
        dimensions: z.array(
          z.xor([
            z.strictObject({
              dimensionType: z.literal('date'),
              column: z.string().nullable(),
              dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            z.strictObject({
              dimensionType: z.literal('dynamic'),
              column: z.string().nullable(),
              maxValues: z.number(),
            }),
            z.strictObject({
              dimensionType: z.literal('static'),
              column: z.string(),
              values: z.array(z.string()),
            }),
            z.strictObject({
              dimensionType: z.literal('slice'),
              slices: z.array(
                z.strictObject({
                  name: z.string(),
                  filters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: z.enum([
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
        dateRange: z.strictObject({
          predefined: z.enum([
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
          lookbackValue: z.number().nullable().exactOptional(),
          lookbackUnit: z
            .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
            .exactOptional(),
          startDate: z.string().nullable().exactOptional(),
          endDate: z.string().nullable().exactOptional(),
        }),
        showAs: z
          .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
          .meta({ description: 'Deprecated: use `showAs` on each metric value.', deprecated: true })
          .exactOptional(),
        chartSettings: z
          .strictObject({
            categoryAxisLabel: z.string().exactOptional(),
            valueAxisLabel: z.string().exactOptional(),
            anchorYAxisToZero: z
              .boolean()
              .meta({
                description: 'Line charts only: whether the y-axis starts at 0. Defaults to true.',
              })
              .exactOptional(),
            separateValueCharts: z
              .boolean()
              .meta({
                description:
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.literal('sql'),
        dataset: z.strictObject({
          type: z.literal('sql'),
          sql: z.string(),
          timestampColumn: z.string().nullable(),
          columnTypes: z.record(
            z.string(),
            z.enum(['string', 'number', 'date', 'boolean', 'other']),
          ),
          values: z.array(
            z.strictObject({
              name: z.string(),
              rowFilters: z.array(
                z.strictObject({
                  operator: z.enum([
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
                  column: z.string().exactOptional(),
                  values: z.array(z.string()).exactOptional(),
                }),
              ),
              type: z.literal('sql'),
              valueType: z.enum(['unit_count', 'count', 'sum']),
              valueColumn: z.string().nullable(),
              unit: z.string().nullable(),
            }),
          ),
          hiddenColumns: z.array(z.string()).exactOptional(),
        }),
      }),
      z.strictObject({
        datasource: z.string().meta({ description: 'ID of the datasource to query' }),
        dimensions: z.array(
          z.xor([
            z.strictObject({
              dimensionType: z.literal('date'),
              column: z.string().nullable(),
              dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            z.strictObject({
              dimensionType: z.literal('dynamic'),
              column: z.string().nullable(),
              maxValues: z.number(),
            }),
            z.strictObject({
              dimensionType: z.literal('static'),
              column: z.string(),
              values: z.array(z.string()),
            }),
            z.strictObject({
              dimensionType: z.literal('slice'),
              slices: z.array(
                z.strictObject({
                  name: z.string(),
                  filters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: z.enum([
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
        dateRange: z.strictObject({
          predefined: z.enum([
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
          lookbackValue: z.number().nullable().exactOptional(),
          lookbackUnit: z
            .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
            .exactOptional(),
          startDate: z.string().nullable().exactOptional(),
          endDate: z.string().nullable().exactOptional(),
        }),
        showAs: z
          .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
          .meta({ description: 'Deprecated: use `showAs` on each metric value.', deprecated: true })
          .exactOptional(),
        chartSettings: z
          .strictObject({
            categoryAxisLabel: z.string().exactOptional(),
            valueAxisLabel: z.string().exactOptional(),
            anchorYAxisToZero: z
              .boolean()
              .meta({
                description: 'Line charts only: whether the y-axis starts at 0. Defaults to true.',
              })
              .exactOptional(),
            separateValueCharts: z
              .boolean()
              .meta({
                description:
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.literal('funnel'),
        dataset: z.strictObject({
          type: z.literal('funnel'),
          unit: z.string().nullable(),
          steps: z
            .array(
              z.strictObject({
                name: z.string(),
                factTableId: z.string(),
                rowFilters: z.array(
                  z.strictObject({
                    operator: z.enum([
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
                    column: z.string().exactOptional(),
                    values: z.array(z.string()).exactOptional(),
                  }),
                ),
                optional: z.boolean(),
                conversionWindow: z
                  .union([
                    z.strictObject({
                      unit: z.enum(['weeks', 'days', 'hours', 'minutes']),
                      value: z.number().gt(0),
                    }),
                    z.null(),
                  ])
                  .exactOptional(),
              }),
            )
            .max(20),
          concurrencyWindowSeconds: z.int().min(0).exactOptional(),
          yAxisScale: z.enum(['count', 'percent']).exactOptional(),
        }),
      }),
      z.strictObject({
        datasource: z.string().meta({ description: 'ID of the datasource to query' }),
        dimensions: z.array(
          z.xor([
            z.strictObject({
              dimensionType: z.literal('date'),
              column: z.string().nullable(),
              dateGranularity: z.enum(['auto', 'hour', 'day', 'week', 'month', 'year']),
            }),
            z.strictObject({
              dimensionType: z.literal('dynamic'),
              column: z.string().nullable(),
              maxValues: z.number(),
            }),
            z.strictObject({
              dimensionType: z.literal('static'),
              column: z.string(),
              values: z.array(z.string()),
            }),
            z.strictObject({
              dimensionType: z.literal('slice'),
              slices: z.array(
                z.strictObject({
                  name: z.string(),
                  filters: z.array(
                    z.strictObject({
                      operator: z.enum([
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
                      column: z.string().exactOptional(),
                      values: z.array(z.string()).exactOptional(),
                    }),
                  ),
                }),
              ),
            }),
          ]),
        ),
        chartType: z.enum([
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
        dateRange: z.strictObject({
          predefined: z.enum([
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
          lookbackValue: z.number().nullable().exactOptional(),
          lookbackUnit: z
            .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
            .exactOptional(),
          startDate: z.string().nullable().exactOptional(),
          endDate: z.string().nullable().exactOptional(),
        }),
        showAs: z
          .enum(['total', 'per_unit', 'percent_of_population', 'per_population_member'])
          .meta({ description: 'Deprecated: use `showAs` on each metric value.', deprecated: true })
          .exactOptional(),
        chartSettings: z
          .strictObject({
            categoryAxisLabel: z.string().exactOptional(),
            valueAxisLabel: z.string().exactOptional(),
            anchorYAxisToZero: z
              .boolean()
              .meta({
                description: 'Line charts only: whether the y-axis starts at 0. Defaults to true.',
              })
              .exactOptional(),
            separateValueCharts: z
              .boolean()
              .meta({
                description:
                  'Charts with axes and more than one value only: draw one chart per value, each with its own y-axis.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.literal('journey'),
        dataset: z.strictObject({
          type: z.literal('journey'),
          factTableId: z.string().nullable(),
          unit: z.string().nullable(),
          stepColumns: z.array(z.string()).max(3),
          stepGroups: z
            .array(z.strictObject({ column: z.string(), pattern: z.string() }))
            .max(25)
            .exactOptional(),
          anchorStepValues: z.union([z.array(z.string()), z.null()]),
          direction: z.enum(['forward', 'backward']),
          rowFilters: z.array(
            z.strictObject({
              operator: z.enum([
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
              column: z.string().exactOptional(),
              values: z.array(z.string()).exactOptional(),
            }),
          ),
          path: z.array(z.strictObject({ value: z.string() })).max(15),
          lookaheadDepth: z.int().min(1).max(4),
          optionsPerStep: z.array(z.int().min(2).max(50)),
          heightScale: z.enum(['relative', 'absolute']).exactOptional(),
        }),
      }),
    ]),
  })
  .meta({ ref: 'AnalyticsExploration' })

export type AnalyticsExploration = z.infer<typeof AnalyticsExplorationSchema>

export const RampScheduleTemplateSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    steps: z.array(
      z.strictObject({
        interval: z
          .union([z.number().gt(0), z.null()])
          .meta({
            description:
              "Hold duration in seconds before this step's gates are evaluated. null = no time gate (advance as soon as holdConditions clear).",
          }),
        approvalNotes: z.string().nullable().exactOptional(),
        monitored: z
          .boolean()
          .meta({
            description:
              'When true, this step runs A/B traffic analysis while active. Treatment = [0, coverage), control = [0.5, 0.5+coverage). Arms are equal-sized and non-adjacent: step-ups only add users, never reassign existing ones. The UI caps monitored-step coverage at 0.5 so control end never exceeds 1.0. The SDK uses explicit hash ranges on the experiment rule to prevent bucketing shifts across monitored/unmonitored transitions.',
          })
          .exactOptional(),
        holdConditions: z
          .strictObject({
            minSampleSize: z.int().gt(0).exactOptional(),
            requiresApproval: z.boolean().exactOptional(),
          })
          .exactOptional(),
        actions: z.array(
          z.strictObject({
            targetType: z.literal('feature-rule'),
            targetId: z.string(),
            patch: z.strictObject({
              ruleId: z.string(),
              coverage: z
                .union([z.number().min(0).max(1), z.null()])
                .meta({
                  description:
                    'Traffic fraction (0–1). For monitored steps the rollout rule is promoted to an experiment: treatment = [0, coverage), control = [0.5, 0.5+coverage). Both arms are equal-sized and non-adjacent, so a step-up only adds new users to each arm — no existing user changes group. The REST API enforces coverage ≤ 0.5 on monitored steps so control end never exceeds 1.0. The SDK uses explicit hash ranges on bucketingV2 clients to keep bucketing stable across monitored/unmonitored transitions.',
                })
                .exactOptional(),
              condition: z.string().nullable().exactOptional(),
              savedGroups: z
                .union([
                  z.array(
                    z.strictObject({
                      match: z.enum(['all', 'none', 'any']),
                      ids: z.array(z.string()),
                    }),
                  ),
                  z.null(),
                ])
                .exactOptional(),
              prerequisites: z
                .union([
                  z.array(z.strictObject({ id: z.string(), condition: z.string() })),
                  z.null(),
                ])
                .exactOptional(),
              allEnvironments: z.boolean().nullable().exactOptional(),
              environments: z.union([z.array(z.string()), z.null()]).exactOptional(),
              enabled: z.boolean().nullable().exactOptional(),
              force: z
                .any()
                .meta({
                  description:
                    "Ignored: templates never carry force values. Accepted so a schedule's steps can be copied into a template.",
                })
                .exactOptional(),
            }),
          }),
        ),
      }),
    ),
    endPatch: z
      .strictObject({
        coverage: z.number().min(0).max(1).exactOptional(),
        condition: z.string().exactOptional(),
        savedGroups: z
          .array(
            z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }),
          )
          .exactOptional(),
        prerequisites: z
          .array(z.strictObject({ id: z.string(), condition: z.string() }))
          .exactOptional(),
        allEnvironments: z.boolean().exactOptional(),
        environments: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    official: z.boolean().exactOptional(),
    monitoringConfig: z
      .union([
        z.strictObject({
          datasourceId: z.string(),
          guardrailMetricIds: z.array(z.string()).min(1),
          signalMetricIds: z.array(z.string()).exactOptional(),
          updateScheduleMinutes: z.union([z.number().min(10), z.null()]).exactOptional(),
          monitoringMode: z.enum(['auto', 'manual']).exactOptional(),
          autoUpdate: z.boolean().exactOptional(),
          srmAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
          noTrafficAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
          noTrafficGracePeriodHours: z
            .union([z.number().gt(0), z.null()])
            .meta({
              description:
                'How long to wait for traffic before applying `noTrafficAction`. Defaults to 24 hours when null or not set.',
            })
            .exactOptional(),
          multipleExposureAction: z.enum(['rollback', 'hold', 'warn']).exactOptional(),
          exposureQuery: z
            .strictObject({
              id: z
                .string()
                .meta({ description: "The ID of one of the data source's assignment queries." }),
              identifierType: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
                }),
            })
            .meta({
              description:
                'The assignment query, grouping its ID with the identifier type analyzed on.',
            }),
          exposureQueryId: z
            .string()
            .meta({ description: 'Deprecated: use `exposureQuery`.', deprecated: true }),
        }),
        z.null(),
      ])
      .exactOptional(),
    lockdownConfig: z
      .union([z.strictObject({ mode: z.enum(['none', 'locked']) }), z.null()])
      .exactOptional(),
    order: z
      .number()
      .meta({
        description: 'Manual display order within the org (read-only; managed via the app).',
      }),
  })
  .meta({ ref: 'RampScheduleTemplate' })

export type RampScheduleTemplate = z.infer<typeof RampScheduleTemplateSchema>

export const LearningSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    authors: z.array(z.string()),
    title: z.string(),
    text: z.string(),
    tags: z.array(z.string()),
    supportingExperimentIds: z.array(z.string()),
    contradictingExperimentIds: z.array(z.string()),
    projects: z.array(z.string()),
    status: z.string(),
    source: z.enum(['ai', 'manual', 'api']),
  })
  .meta({ ref: 'Learning' })

export type Learning = z.infer<typeof LearningSchema>

export const HoldoutSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    description: z.string().max(10000),
    projects: z
      .array(z.string())
      .meta({
        description: 'Project IDs this Holdout applies to. An empty array means All Projects.',
      }),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    tags: z.array(z.string()),
    archived: z.boolean(),
    stage: z
      .enum(['draft', 'running', 'analysis-period', 'stopped'])
      .meta({
        description:
          'Lifecycle stage of the Holdout. Use the start, start-analysis, and stop endpoints to move through the lifecycle.',
      }),
    trackingKey: z.string(),
    experimentId: z
      .string()
      .meta({
        description:
          "ID of the companion experiment that stores this Holdout's analysis. Use it with the experiment results endpoints (e.g. GET /experiments/{experimentId}/results). Pass phase=0 for results across the whole Holdout period, or phase=1 for results limited to the analysis period.",
      }),
    skipAsDefaultHoldout: z
      .boolean()
      .meta({
        description:
          'When true, this Holdout is not selected automatically when creating Feature Flags or experiments in Projects assigned to the Holdout.',
      }),
    holdoutSize: z
      .number()
      .gt(0)
      .max(0.5)
      .meta({
        description:
          'Proportion of traffic placed in the holdout group (e.g. 0.05 for 5%). An equally sized comparison group is sampled from the remaining traffic for measurement, so 2× this value enters the holdout experiment in total. Must be greater than 0 and at most 0.5.',
      }),
    hashAttribute: z
      .string()
      .meta({ description: 'Attribute used to assign users to the Holdout.' }),
    targetingCondition: z.string().meta({ description: 'Targeting condition as a JSON string.' }),
    savedGroupTargeting: z
      .array(z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }))
      .exactOptional(),
    datasourceId: z.string(),
    assignmentQuery: z
      .strictObject({
        id: z
          .string()
          .meta({ description: "The ID of one of the data source's assignment queries." }),
        identifierType: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier type analyzed on. Null when none can be resolved: no assignment query is selected, or a record saved before identifier types were stored points at a query that no longer exists.',
          }),
      })
      .meta({
        description: 'The assignment query, grouping its ID with the identifier type analyzed on.',
      }),
    assignmentQueryId: z
      .string()
      .meta({ description: 'Deprecated: use `assignmentQuery`.', deprecated: true }),
    goalMetrics: z.array(z.string()),
    secondaryMetrics: z.array(z.string()),
    statsEngine: z
      .enum(['bayesian', 'frequentist'])
      .meta({ description: 'Statistics engine used to analyze this Holdout.' })
      .exactOptional(),
    variations: z.array(
      z.strictObject({
        variationId: z.string(),
        key: z.string(),
        name: z.string(),
        description: z.string().max(10000).exactOptional(),
      }),
    ),
    environments: z
      .record(
        z.string(),
        z.strictObject({
          enabled: z
            .boolean()
            .meta({ description: 'Whether the Holdout is active in this environment.' }),
        }),
      )
      .meta({
        description:
          'Per-environment state, keyed by environment ID. Environments not present are disabled.',
      }),
    linkedFeatures: z
      .array(z.strictObject({ id: z.string(), dateAdded: z.iso.datetime({ offset: true }) }))
      .meta({
        description:
          'Feature Flags held out by this Holdout. Manage these through the Feature Flag endpoints.',
      }),
    linkedExperiments: z
      .array(z.strictObject({ id: z.string(), dateAdded: z.iso.datetime({ offset: true }) }))
      .meta({
        description:
          'Experiments held out by this Holdout. Manage these through the experiment endpoints.',
      }),
    dateStarted: z.iso.datetime({ offset: true }).exactOptional(),
    analysisStartDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the Holdout entered its analysis period.' })
      .exactOptional(),
    dateStopped: z.iso.datetime({ offset: true }).exactOptional(),
    statusUpdateSchedule: z
      .union([
        z
          .strictObject({
            startAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'ISO datetime to move the Holdout from `draft` to `running`. Must be in the future while the Holdout is still a draft.',
              })
              .exactOptional(),
            startAnalysisPeriodAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'ISO datetime to move the Holdout from `running` to `analysis-period`. Requires `startAt` while the Holdout is still a draft.',
              })
              .exactOptional(),
            stopAt: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'ISO datetime to stop the Holdout. Requires `startAnalysisPeriodAt` unless the analysis period has already begun.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Automatic stage transitions for the Holdout. Dates must be consecutive: `startAt` before `startAnalysisPeriodAt` before `stopAt`. Send `null` to delete the schedule.',
          }),
        z.null(),
      ])
      .exactOptional(),
    nextScheduledStatusUpdate: z
      .union([
        z
          .strictObject({
            type: z.enum(['start', 'startAnalysisPeriod', 'stop']),
            date: z.iso.datetime({ offset: true }),
          })
          .meta({ description: 'The next stage transition that will run automatically.' }),
        z.null(),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'Holdout' })

export type Holdout = z.infer<typeof HoldoutSchema>

export const AutoRunSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    source: z.enum(['cli-wizard', 'skill', 'eppo-import']),
    agent: z.string().nullable(),
    createdBy: z.string().nullable().meta({ description: 'Id of the user who ran the wizard' }),
    metadata: z
      .record(z.string(), z.union([z.string().max(500), z.number(), z.boolean(), z.null()]))
      .meta({
        description:
          'What the wizard learned about the environment it ran in — language, packageManager, framework, versions. Open by design; do not rely on any single key being present',
      }),
    artifacts: z.array(
      z.strictObject({
        kind: z.enum([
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
        id: z.string(),
        label: z.string(),
        by: z.enum(['developer', 'growthbook']),
        detail: z.string().nullable(),
        externalId: z
          .string()
          .nullable()
          .meta({ description: 'Id in the system this was imported from, when it was imported' })
          .exactOptional(),
        action: z
          .enum(['created', 'updated', 'existing', 'deleted', 'failed'])
          .meta({ description: 'What the run did to this object' })
          .exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }),
      }),
    ),
    checks: z.array(
      z.strictObject({ name: z.string().max(100), ok: z.boolean(), required: z.boolean() }),
    ),
    outcome: z.union([z.enum(['completed', 'partial', 'failed']), z.null()]),
    failureReason: z.string().nullable(),
    dateCompleted: z.union([z.iso.datetime({ offset: true }), z.null()]),
    url: z
      .string()
      .meta({
        description:
          "Absolute URL of the run's page in the app. Built server-side so callers never guess the app origin",
      }),
  })
  .meta({ ref: 'AutoRun' })

export type AutoRun = z.infer<typeof AutoRunSchema>

export const PopulationSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    projects: z.array(z.string()),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    name: z.string(),
    description: z.string(),
    datasource: z.string(),
    userIdTypes: z.array(z.string()),
    steps: z.array(
      z.strictObject({
        source: z.xor([z.strictObject({ type: z.literal('factTable'), factTableId: z.string() })]),
        rowFilters: z.array(
          z.strictObject({
            operator: z.enum([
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
            column: z.string().exactOptional(),
            values: z.array(z.string()).exactOptional(),
          }),
        ),
        aggregateFilter: z
          .string()
          .meta({
            description:
              'Conditions on each unit\'s total within the queried date range, such as ">=3" or ">=3,<10". Requires aggregateFilterColumn',
          })
          .exactOptional(),
        aggregateFilterColumn: z
          .string()
          .meta({
            description:
              'Numeric column to total, or "$$count" to count rows. Requires aggregateFilter',
          })
          .exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'Population' })

export type Population = z.infer<typeof PopulationSchema>

export const WebhookSecretSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    key: z.string(),
    description: z.string().exactOptional(),
    allowedOrigins: z
      .array(z.string())
      .meta({ description: 'Origins the secret may be sent to. Empty allows any.' })
      .exactOptional(),
  })
  .meta({ ref: 'WebhookSecret' })

export type WebhookSecret = z.infer<typeof WebhookSecretSchema>

export const SdkWebhookSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    name: z.string(),
    endpoint: z.string(),
    sdkConnections: z.array(z.string()),
    httpMethod: z.enum(['GET', 'PUT', 'POST', 'DELETE', 'PURGE', 'PATCH']),
    payloadFormat: z.enum([
      'standard',
      'standard-no-payload',
      'sdkPayload',
      'edgeConfig',
      'edgeConfigUnescaped',
      'vercelNativeIntegration',
      'none',
    ]),
    payloadKey: z.string().exactOptional(),
    headers: z
      .string()
      .meta({
        description:
          'JSON-encoded object of extra headers. Only returned by GET, to callers who can edit the webhook.',
      })
      .exactOptional(),
    signingKey: z
      .string()
      .meta({
        description:
          'Used to verify the signature header. Only returned by GET, to callers who can edit the webhook.',
      })
      .exactOptional(),
    lastSuccess: z.union([z.iso.datetime({ offset: true }), z.null()]),
    error: z.string(),
    consecutiveFailures: z.number(),
    disabled: z
      .boolean()
      .meta({ description: 'Set after repeated failures; changing the endpoint clears it' }),
    timeoutSeconds: z
      .union([z.int().min(1), z.null()])
      .meta({
        description:
          'Request timeout in seconds, up to the server maximum (120 unless configured). Null uses the default.',
      }),
  })
  .meta({ ref: 'SdkWebhook' })

export type SdkWebhook = z.infer<typeof SdkWebhookSchema>

export const ConfirmationHeldSchema = z
  .strictObject({ confirmation: ConfirmationSchema, message: z.string() })
  .meta({ ref: 'ConfirmationHeld' })

export type ConfirmationHeld = z.infer<typeof ConfirmationHeldSchema>

export const ExperimentSnapshotSchema = z
  .strictObject({
    id: z.string(),
    experiment: z.string(),
    status: z
      .enum(['queued', 'running', 'success', 'error'])
      .meta({
        description:
          '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
      }),
    error: z
      .string()
      .meta({ description: 'Why the update failed. Present only when "status" is "error"' })
      .exactOptional(),
    updateScope: z
      .enum(['all_metrics', 'new_metrics'])
      .meta({
        description:
          '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
      }),
  })
  .meta({ ref: 'ExperimentSnapshot' })

export type ExperimentSnapshot = z.infer<typeof ExperimentSnapshotSchema>

export const VisualChangeSchema = z
  .strictObject({
    id: z.string().exactOptional(),
    description: z.string().exactOptional(),
    css: z.string().exactOptional(),
    js: z.string().exactOptional(),
    variation: z.string(),
    domMutations: z
      .array(
        z.strictObject({
          selector: z.string(),
          action: z.enum(['append', 'set', 'remove']),
          attribute: z.string(),
          value: z.string().exactOptional(),
          parentSelector: z.string().exactOptional(),
          insertBeforeSelector: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'VisualChange' })

export type VisualChange = z.infer<typeof VisualChangeSchema>

export const FeatureDefinitionSchema = z
  .strictObject({
    defaultValue: z.union([
      z.string(),
      z.number(),
      z.array(z.any()),
      z.record(z.string(), z.any()),
      z.null(),
    ]),
    rules: z
      .array(
        z.strictObject({
          force: z
            .union([
              z.string(),
              z.number(),
              z.array(z.any()),
              z.record(z.string(), z.any()),
              z.null(),
            ])
            .exactOptional(),
          weights: z.array(z.number()).exactOptional(),
          variations: z
            .array(
              z.union([
                z.string(),
                z.number(),
                z.array(z.any()),
                z.record(z.string(), z.any()),
                z.null(),
              ]),
            )
            .exactOptional(),
          hashAttribute: z.string().exactOptional(),
          namespace: z
            .array(z.union([z.number(), z.string()]))
            .length(3)
            .exactOptional(),
          key: z.string().exactOptional(),
          coverage: z.number().exactOptional(),
          condition: z.record(z.string(), z.any()).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'FeatureDefinition' })

export type FeatureDefinition = z.infer<typeof FeatureDefinitionSchema>

export const ApiErrorConflictDetailsSchema = z
  .strictObject({ conflicts: z.array(z.any()) })
  .meta({ ref: 'ApiErrorConflictDetails' })

export type ApiErrorConflictDetails = z.infer<typeof ApiErrorConflictDetailsSchema>

export const ApiErrorChecklistIncompleteDetailsSchema = z
  .strictObject({
    remainingChecklistItems: z.array(
      z.strictObject({
        key: z.string(),
        required: z.boolean(),
        status: z.enum(['complete', 'incomplete']),
        manual: z.boolean(),
        reason: z.string(),
        hardBlock: z.boolean().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'ApiErrorChecklistIncompleteDetails' })

export type ApiErrorChecklistIncompleteDetails = z.infer<
  typeof ApiErrorChecklistIncompleteDetailsSchema
>

export const ApiErrorPendingDraftPublishFailedDetailsSchema = z
  .strictObject({
    failedFeatureDrafts: z.array(
      z.strictObject({
        featureId: z.string(),
        revisionVersion: z.number(),
        reason: z.enum(['merge-conflict', 'needs-rebase', 'needs-approval', 'publish-error']),
      }),
    ),
  })
  .meta({ ref: 'ApiErrorPendingDraftPublishFailedDetails' })

export type ApiErrorPendingDraftPublishFailedDetails = z.infer<
  typeof ApiErrorPendingDraftPublishFailedDetailsSchema
>

export const ApiErrorInvalidStatusDetailsSchema = z
  .strictObject({ currentStatus: z.string(), expectedStatuses: z.array(z.string()) })
  .meta({ ref: 'ApiErrorInvalidStatusDetails' })

export type ApiErrorInvalidStatusDetails = z.infer<typeof ApiErrorInvalidStatusDetailsSchema>

export const ApiErrorRequiresFullRefreshDetailsSchema = z
  .strictObject({ reason: z.string() })
  .meta({ ref: 'ApiErrorRequiresFullRefreshDetails' })

export type ApiErrorRequiresFullRefreshDetails = z.infer<
  typeof ApiErrorRequiresFullRefreshDetailsSchema
>

export const ApiErrorDimensionAlreadyUpToDateDetailsSchema = z
  .strictObject({ overallResultsAsOf: z.string() })
  .meta({ ref: 'ApiErrorDimensionAlreadyUpToDateDetails' })

export type ApiErrorDimensionAlreadyUpToDateDetails = z.infer<
  typeof ApiErrorDimensionAlreadyUpToDateDetailsSchema
>

export const ApiErrorMetricsAlreadyUpToDateDetailsSchema = z
  .strictObject({
    latestSnapshotId: z
      .string()
      .meta({ description: 'The snapshot of the latest Overall Results' }),
  })
  .meta({ ref: 'ApiErrorMetricsAlreadyUpToDateDetails' })

export type ApiErrorMetricsAlreadyUpToDateDetails = z.infer<
  typeof ApiErrorMetricsAlreadyUpToDateDetailsSchema
>

export const ApiErrorSnapshotInProgressDetailsSchema = z
  .strictObject({
    snapshotId: z
      .string()
      .meta({
        description:
          "The snapshot of the update. Poll it to know its status. Absent when it isn't known",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ApiErrorSnapshotInProgressDetails' })

export type ApiErrorSnapshotInProgressDetails = z.infer<
  typeof ApiErrorSnapshotInProgressDetailsSchema
>

export const ApiErrorNewMetricsUpdateUnavailableDetailsSchema = z
  .strictObject({
    reason: z.enum([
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
  })
  .meta({ ref: 'ApiErrorNewMetricsUpdateUnavailableDetails' })

export type ApiErrorNewMetricsUpdateUnavailableDetails = z.infer<
  typeof ApiErrorNewMetricsUpdateUnavailableDetailsSchema
>

export const ApiErrorInvalidTrackingKeyDetailsSchema = z
  .strictObject({ pattern: z.string(), example: z.string() })
  .meta({ ref: 'ApiErrorInvalidTrackingKeyDetails' })

export type ApiErrorInvalidTrackingKeyDetails = z.infer<
  typeof ApiErrorInvalidTrackingKeyDetailsSchema
>

export const ApiErrorChangesConflictDetailsSchema = z
  .strictObject({
    fields: z.array(z.string()),
    featureIds: z.array(z.string()),
    urlRedirectIds: z.array(z.string()),
    visualChangesetIds: z.array(z.string()),
  })
  .meta({ ref: 'ApiErrorChangesConflictDetails' })

export type ApiErrorChangesConflictDetails = z.infer<typeof ApiErrorChangesConflictDetailsSchema>

export const ApiErrorUnscopedRuleDetailsSchema = z
  .strictObject({ ruleIds: z.array(z.string()) })
  .meta({ ref: 'ApiErrorUnscopedRuleDetails' })

export type ApiErrorUnscopedRuleDetails = z.infer<typeof ApiErrorUnscopedRuleDetailsSchema>

export const ApiErrorCustomHookErrorDetailsSchema = z
  .strictObject({
    hooks: z.array(
      z.strictObject({
        hookName: z.string(),
        rejected: z.boolean(),
        message: z.string(),
        stack: z.string().exactOptional(),
        log: z.string().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'ApiErrorCustomHookErrorDetails' })

export type ApiErrorCustomHookErrorDetails = z.infer<typeof ApiErrorCustomHookErrorDetailsSchema>

export const BypassedGatesSchema = z
  .strictObject({
    type: z
      .string()
      .meta({
        description:
          'The gate that was bypassed (e.g. "approval-required", "stale-base", "schema-break").',
      }),
    outcome: z.literal('bypassed'),
    via: z
      .enum([
        'ignoreWarnings',
        'skipSchemaValidation',
        'skipHooks',
        'bypassApprovalPermission',
        'restApiBypassesReviews',
        'revertsBypassApproval',
        'skipChecklist',
      ])
      .meta({
        description:
          "How the gate was bypassed. The value identifies a request field (`ignoreWarnings`, `skipSchemaValidation`, or `skipHooks`), the caller's permission (`bypassApprovalPermission`), or an organization setting (`restApiBypassesReviews`, or `revertsBypassApproval` on a revert).",
      }),
  })
  .meta({ ref: 'bypassedGates' })

export type BypassedGates = z.infer<typeof BypassedGatesSchema>

export const FeaturesSchema = z
  .record(
    z.string(),
    z.strictObject({
      featureId: z.string().meta({ description: 'The feature key' }),
      isStale: z
        .boolean()
        .meta({
          description:
            'Whether the feature is considered stale overall (all enabled environments are stale). Always false when neverStale is true.',
        }),
      staleReason: z
        .union([
          z.enum([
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
          z.null(),
        ])
        .meta({
          description:
            "Reason for the feature's stale or non-stale status. `never-stale` when stale detection is disabled. Non-stale reasons: `recently-updated`, `active-draft`, `has-dependents`, `temp-rollout` (a rule serves a recently stopped experiment's released variation). Stale reasons: `no-rules`, `rules-one-sided`, `abandoned-draft`, `toggled-off`, `old-temp-rollout` (the environment only serves the released variation of an experiment stopped more than 30 days ago). Null when non-stale with no single cause (see staleByEnv).\n",
        }),
      neverStale: z
        .boolean()
        .meta({
          description: 'When true the feature is permanently excluded from stale detection.',
        }),
      staleByEnv: z
        .record(
          z.string(),
          z.strictObject({
            isStale: z.boolean().meta({ description: 'Whether this environment is stale' }),
            reason: z
              .union([
                z.enum([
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
                z.null(),
              ])
              .meta({ description: 'Reason for the stale status in this environment' }),
            evaluatesTo: z
              .string()
              .meta({
                description:
                  'The deterministic value this feature evaluates to in this environment. Uses the same raw string encoding as `feature.defaultValue`. Only present when the value is deterministic or the environment is toggled off.\n',
              })
              .exactOptional(),
            tempRollout: z
              .enum(['temp-rollout', 'old-temp-rollout'])
              .meta({
                description:
                  "Present when a reachable rule still serves a stopped experiment's released variation (a temporary rollout that can be cleaned up). `old-temp-rollout` once the experiment has been stopped for more than 30 days.\n",
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Per-environment staleness breakdown, keyed by environment ID. Present when environments exist and neverStale is false.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Map of feature ID to stale status. Only requested features that were found and readable are included.',
  })
  .meta({ ref: 'features' })

export type Features = z.infer<typeof FeaturesSchema>

export const ConflictsSchema = z
  .strictObject({
    name: z.string(),
    key: z.string(),
    resolved: z.boolean(),
    base: z.string(),
    live: z.string(),
    revision: z.string(),
  })
  .meta({ ref: 'conflicts' })

export type Conflicts = z.infer<typeof ConflictsSchema>

export const ResultSchema = z
  .strictObject({
    defaultValue: z.string().exactOptional(),
    rules: z
      .array(
        z.union([
          z.strictObject({
            description: z.string().max(10000),
            condition: z.string().exactOptional(),
            id: z.string(),
            allEnvironments: z.boolean(),
            environments: z.array(z.string()).exactOptional(),
            allProjects: z.boolean().exactOptional(),
            projects: z.array(z.string()).exactOptional(),
            enabled: z.boolean().exactOptional(),
            scheduleRules: z
              .array(z.strictObject({ timestamp: z.string().nullable(), enabled: z.boolean() }))
              .exactOptional(),
            savedGroups: z
              .array(
                z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }),
              )
              .exactOptional(),
            prerequisites: z
              .array(z.strictObject({ id: z.string(), condition: z.string() }))
              .exactOptional(),
            scheduleType: z.enum(['none', 'schedule', 'ramp']).exactOptional(),
            type: z.literal('force'),
            value: z.string(),
            sparse: z.boolean().exactOptional(),
          }),
          z.strictObject({
            description: z.string().max(10000),
            condition: z.string().exactOptional(),
            id: z.string(),
            allEnvironments: z.boolean(),
            environments: z.array(z.string()).exactOptional(),
            allProjects: z.boolean().exactOptional(),
            projects: z.array(z.string()).exactOptional(),
            enabled: z.boolean().exactOptional(),
            scheduleRules: z
              .array(z.strictObject({ timestamp: z.string().nullable(), enabled: z.boolean() }))
              .exactOptional(),
            savedGroups: z
              .array(
                z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }),
              )
              .exactOptional(),
            prerequisites: z
              .array(z.strictObject({ id: z.string(), condition: z.string() }))
              .exactOptional(),
            scheduleType: z.enum(['none', 'schedule', 'ramp']).exactOptional(),
            type: z.literal('rollout'),
            value: z.string(),
            sparse: z.boolean().exactOptional(),
            coverage: z.number(),
            hashAttribute: z.string(),
            fallbackAttribute: z.string().exactOptional(),
            seed: z.string().exactOptional(),
            hashVersion: z.union([z.literal(1), z.literal(2)]).exactOptional(),
          }),
          z.strictObject({
            description: z.string().max(10000),
            condition: z.string().exactOptional(),
            id: z.string(),
            allEnvironments: z.boolean(),
            environments: z.array(z.string()).exactOptional(),
            allProjects: z.boolean().exactOptional(),
            projects: z.array(z.string()).exactOptional(),
            enabled: z.boolean().exactOptional(),
            scheduleRules: z
              .array(z.strictObject({ timestamp: z.string().nullable(), enabled: z.boolean() }))
              .exactOptional(),
            savedGroups: z
              .array(
                z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }),
              )
              .exactOptional(),
            prerequisites: z
              .array(z.strictObject({ id: z.string(), condition: z.string() }))
              .exactOptional(),
            scheduleType: z.enum(['none', 'schedule', 'ramp']).exactOptional(),
            type: z.literal('experiment'),
            experimentType: z.enum(['standard', 'multi-armed-bandit']).exactOptional(),
            hypothesis: z.string().exactOptional(),
            trackingKey: z.string(),
            hashAttribute: z.string(),
            fallbackAttribute: z.string().exactOptional(),
            hashVersion: z.number().exactOptional(),
            disableStickyBucketing: z.boolean().exactOptional(),
            bucketVersion: z.number().exactOptional(),
            minBucketVersion: z.number().exactOptional(),
            namespace: z
              .union([
                z.strictObject({
                  enabled: z.boolean(),
                  name: z.string(),
                  range: z.tuple([z.number(), z.number()]),
                  format: z.literal('legacy').exactOptional(),
                }),
                z.strictObject({
                  enabled: z.boolean(),
                  name: z.string(),
                  ranges: z.array(z.tuple([z.number(), z.number()])),
                  hashAttribute: z.string().exactOptional(),
                  hashVersion: z.number().exactOptional(),
                  format: z.literal('multiRange'),
                }),
              ])
              .exactOptional(),
            coverage: z.number().exactOptional(),
            datasource: z.string().exactOptional(),
            exposureQueryId: z.string().exactOptional(),
            goalMetrics: z.array(z.string()).exactOptional(),
            secondaryMetrics: z.array(z.string()).exactOptional(),
            guardrailMetrics: z.array(z.string()).exactOptional(),
            activationMetric: z.string().exactOptional(),
            segment: z.string().exactOptional(),
            skipPartialData: z.boolean().exactOptional(),
            values: z.array(
              z.strictObject({
                value: z.string(),
                weight: z.number(),
                name: z.string().exactOptional(),
              }),
            ),
            regressionAdjustmentEnabled: z.boolean().exactOptional(),
            sequentialTestingEnabled: z.boolean().exactOptional(),
            sequentialTestingTuningParameter: z.number().exactOptional(),
            statsEngine: z.enum(['bayesian', 'frequentist']).exactOptional(),
            banditStage: z.enum(['explore', 'exploit', 'paused']).exactOptional(),
            banditStageDateStarted: z.any().exactOptional(),
            banditScheduleValue: z.number().exactOptional(),
            banditScheduleUnit: z.enum(['hours', 'days']).exactOptional(),
            banditBurnInValue: z.number().exactOptional(),
            banditBurnInUnit: z.enum(['hours', 'days']).exactOptional(),
            banditConversionWindowValue: z.number().nullable().exactOptional(),
            banditConversionWindowUnit: z
              .union([z.enum(['hours', 'days']), z.null()])
              .exactOptional(),
            templateId: z.string().exactOptional(),
            customFields: z.record(z.string(), z.any()).exactOptional(),
          }),
          z.strictObject({
            description: z.string().max(10000),
            condition: z.string().exactOptional(),
            id: z.string(),
            allEnvironments: z.boolean(),
            environments: z.array(z.string()).exactOptional(),
            allProjects: z.boolean().exactOptional(),
            projects: z.array(z.string()).exactOptional(),
            enabled: z.boolean().exactOptional(),
            scheduleRules: z
              .array(z.strictObject({ timestamp: z.string().nullable(), enabled: z.boolean() }))
              .exactOptional(),
            savedGroups: z
              .array(
                z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }),
              )
              .exactOptional(),
            prerequisites: z
              .array(z.strictObject({ id: z.string(), condition: z.string() }))
              .exactOptional(),
            scheduleType: z.enum(['none', 'schedule', 'ramp']).exactOptional(),
            type: z.literal('experiment-ref'),
            experimentId: z.string(),
            variations: z.array(z.strictObject({ variationId: z.string(), value: z.string() })),
            sparse: z.boolean().exactOptional(),
          }),
          z.strictObject({
            description: z.string().max(10000),
            condition: z.string().exactOptional(),
            id: z.string(),
            allEnvironments: z.boolean(),
            environments: z.array(z.string()).exactOptional(),
            allProjects: z.boolean().exactOptional(),
            projects: z.array(z.string()).exactOptional(),
            enabled: z.boolean().exactOptional(),
            scheduleRules: z
              .array(z.strictObject({ timestamp: z.string().nullable(), enabled: z.boolean() }))
              .exactOptional(),
            savedGroups: z
              .array(
                z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }),
              )
              .exactOptional(),
            prerequisites: z
              .array(z.strictObject({ id: z.string(), condition: z.string() }))
              .exactOptional(),
            scheduleType: z.enum(['none', 'schedule', 'ramp']).exactOptional(),
            type: z.literal('contextual-bandit-ref'),
            contextualBanditId: z.string(),
            variations: z.array(z.strictObject({ variationId: z.string(), value: z.string() })),
          }),
          z.strictObject({
            description: z.string().max(10000),
            condition: z.string().exactOptional(),
            id: z.string(),
            allEnvironments: z.boolean(),
            environments: z.array(z.string()).exactOptional(),
            allProjects: z.boolean().exactOptional(),
            projects: z.array(z.string()).exactOptional(),
            enabled: z.boolean().exactOptional(),
            scheduleRules: z
              .array(z.strictObject({ timestamp: z.string().nullable(), enabled: z.boolean() }))
              .exactOptional(),
            savedGroups: z
              .array(
                z.strictObject({ match: z.enum(['all', 'none', 'any']), ids: z.array(z.string()) }),
              )
              .exactOptional(),
            prerequisites: z
              .array(z.strictObject({ id: z.string(), condition: z.string() }))
              .exactOptional(),
            scheduleType: z.enum(['none', 'schedule', 'ramp']).exactOptional(),
            type: z.literal('safe-rollout'),
            controlValue: z.string(),
            variationValue: z.string(),
            safeRolloutId: z.string(),
            status: z.enum(['running', 'rolled-back', 'released', 'stopped']).default('running'),
            hashAttribute: z.string(),
            seed: z.string(),
            trackingKey: z.string(),
          }),
        ]),
      )
      .exactOptional(),
    environmentsEnabled: z.record(z.string(), z.boolean()).exactOptional(),
    prerequisites: z
      .array(z.strictObject({ id: z.string(), condition: z.string() }))
      .exactOptional(),
    archived: z.boolean().exactOptional(),
    metadata: z
      .looseObject({
        releaseType: z.string().exactOptional(),
        riskLevel: z.string().exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['releaseType', 'riskLevel'].includes(key) || z.any().safeParse(value).success,
        ),
      )
      .exactOptional(),
    holdout: z
      .union([z.strictObject({ id: z.string(), value: z.string() }), z.null()])
      .exactOptional(),
  })
  .meta({ ref: 'result' })

export type Result = z.infer<typeof ResultSchema>

export const LogSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          "Log entry ID. Use a `Comment` entry's id with the PUT/DELETE log endpoints to edit or delete an owned comment. Absent on legacy entries stored inline on the revision.",
      })
      .exactOptional(),
    action: z
      .string()
      .meta({
        description:
          'Entry type — content edits (e.g. "add rule", "edit defaultValue", "rebase"), review lifecycle events ("Review Requested", "Approved", "Requested Changes"), comments ("Comment"), or other audit events.',
      }),
    subject: z.string(),
    value: z.string().meta({ description: 'JSON-encoded payload for the entry' }),
    timestamp: z.iso.datetime({ offset: true }),
    user: z.union([EventUserSchema, z.null()]),
  })
  .meta({ ref: 'log' })

export type Log = z.infer<typeof LogSchema>

export const ChecklistItemsSchema = z
  .strictObject({
    key: z.string(),
    required: z.boolean(),
    status: z.enum(['complete', 'incomplete']),
    manual: z.boolean(),
    reason: z.string(),
    hardBlock: z
      .boolean()
      .meta({
        description:
          'When true, this item cannot be bypassed with `skipChecklist` — the experiment cannot be started until it is resolved.',
      })
      .exactOptional(),
    featureId: z
      .string()
      .meta({ description: 'The linked Feature Flag the item is about.' })
      .exactOptional(),
  })
  .meta({ ref: 'checklistItems' })

export type ChecklistItems = z.infer<typeof ChecklistItemsSchema>

export const GatesSchema = z
  .strictObject({
    key: z
      .string()
      .meta({
        description:
          'The checklist item, or `rampLocked:<featureId>` for a linked Feature Flag a ramp locks.',
      }),
    type: z
      .string()
      .meta({
        description:
          'Gate kind: "checklist-item", "approval-required", "merge-conflict", "unrelated-draft-changes", "permission-denied" or "ramp-locked".',
      }),
    featureId: z
      .string()
      .meta({ description: 'The linked Feature Flag whose authority decides this gate.' })
      .exactOptional(),
    severity: z.enum(['blocker', 'warning']),
    messages: z.array(z.string()),
    override: z
      .string()
      .nullable()
      .meta({
        description: 'Request flag that gets past this gate on retry, if any (`skipChecklist`).',
      }),
    requiresPermission: z
      .string()
      .nullable()
      .meta({
        description: "Permission on the linked Feature Flag's Project that bypasses this gate.",
      }),
    resolution: z
      .union([
        z.strictObject({ action: z.string(), method: z.string(), path: z.string() }),
        z.null(),
      ])
      .meta({ description: 'A route that resolves the gate.' }),
  })
  .meta({ ref: 'gates' })

export type Gates = z.infer<typeof GatesSchema>

export const PublishedFeatureDraftsSchema = z
  .strictObject({ featureId: z.string(), revisionVersion: z.number() })
  .meta({ ref: 'publishedFeatureDrafts' })

export type PublishedFeatureDrafts = z.infer<typeof PublishedFeatureDraftsSchema>

export const SnapshotSchema = z
  .strictObject({
    id: z.string(),
    experiment: z.string(),
    status: z
      .enum(['queued', 'running', 'success', 'error'])
      .meta({
        description:
          '"queued" until the update starts, "running" while it is in progress, then "success" or "error"',
      }),
    error: z
      .string()
      .meta({ description: 'Why the update failed. Present only when "status" is "error"' })
      .exactOptional(),
    updateScope: z
      .enum(['all_metrics', 'new_metrics'])
      .meta({
        description:
          '"new_metrics" when the update computed only the metrics added since the latest results, otherwise "all_metrics".',
      }),
  })
  .meta({ ref: 'snapshot' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const ScreenshotSchema = z
  .strictObject({
    path: z.string().meta({ description: 'URL or path to the uploaded screenshot' }),
    description: z.string().meta({ description: 'Description of the screenshot' }),
  })
  .meta({ ref: 'screenshot' })

export type Screenshot = z.infer<typeof ScreenshotSchema>

export const ExperimentsSchema = z
  .strictObject({ id: z.string(), name: z.string() })
  .meta({ ref: 'experiments' })

export type Experiments = z.infer<typeof ExperimentsSchema>

export const CurrentLeafWeightsSchema = z
  .strictObject({
    leafId: z.int(),
    condition: z.record(z.string(), z.any()),
    weights: z.array(z.strictObject({ variationId: z.string(), weight: z.number() })),
  })
  .meta({ ref: 'currentLeafWeights' })

export type CurrentLeafWeights = z.infer<typeof CurrentLeafWeightsSchema>

export const SnapshotsSchema = z
  .strictObject({
    id: z.string(),
    contextualBandit: z.string(),
    status: z.enum(['pending', 'running', 'success', 'error', 'partial']),
    weightsWereUpdated: z.boolean().exactOptional(),
    contextualBanditEventId: z.string().nullable().exactOptional(),
    error: z.string().exactOptional(),
    dateCreated: z.string(),
  })
  .meta({ ref: 'snapshots' })

export type Snapshots = z.infer<typeof SnapshotsSchema>

export const EventsSchema = z
  .strictObject({
    id: z.string(),
    contextualBandit: z.string(),
    snapshotId: z.string(),
    weightsWereUpdated: z.boolean(),
    degreesOfFreedom: z.int().min(0).exactOptional(),
    dateCreated: z.string(),
  })
  .meta({ ref: 'events' })

export type Events = z.infer<typeof EventsSchema>

export const ExperimentResults2Schema = z
  .strictObject({
    experimentId: z.string(),
    experimentName: z.string(),
    status: z.string(),
    result: z
      .string()
      .meta({ description: 'Result of the experiment, set when stopped' })
      .exactOptional(),
    date: z.string(),
    datasourceId: z.string(),
    variations: z.array(
      z.strictObject({
        variationId: z.string(),
        variationName: z.string(),
        users: z.number().exactOptional(),
        value: z.number().exactOptional(),
        mean: z.number().exactOptional(),
        lift: z
          .number()
          .meta({ description: 'Relative uplift mean for this variation, if available' })
          .exactOptional(),
        effectStandardError: z
          .number()
          .meta({ description: 'Standard error of `lift`, if available' })
          .exactOptional(),
        ci: z
          .tuple([z.number(), z.number()])
          .meta({ description: 'Confidence interval [lower, upper]' })
          .exactOptional(),
        pValue: z.number().exactOptional(),
        chanceToWin: z.number().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'experimentResults' })

export type ExperimentResults2 = z.infer<typeof ExperimentResults2Schema>

export const TablesSchema = z
  .strictObject({
    database: z.string(),
    schema: z.string(),
    table: z.string(),
    columnCount: z.number(),
  })
  .meta({ ref: 'tables' })

export type Tables = z.infer<typeof TablesSchema>

export const ResultsSchema = z
  .strictObject({
    entityType: z.enum(['feature', 'saved-group', 'config', 'constant', 'sdk-connection']),
    id: z.string().meta({ description: 'The identifier used in the request.' }),
    version: z.int(),
    revisionId: z.string().meta({ description: "The revision's id (`rev_…` or `frev_…`)." }),
    status: z.enum(['published', 'would-publish']),
  })
  .meta({ ref: 'results' })

export type Results = z.infer<typeof ResultsSchema>

export const SuppressedSchema = z
  .strictObject({
    error: z.string().exactOptional(),
    warnings: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'Outcomes the previous state produced too, which Incremental Changes Only would hide on a real save',
  })
  .meta({ ref: 'suppressed' })

export type Suppressed = z.infer<typeof SuppressedSchema>

export const VersionsSchema = z
  .strictObject({
    auditId: z.string().meta({ description: 'Identifier for this version, used to revert to it' }),
    event: z
      .string()
      .meta({ description: 'The audit event that produced this version (create/update)' }),
    dateCreated: z.iso.datetime({ offset: true }),
    userName: z.string().exactOptional(),
    userEmail: z.string().exactOptional(),
    customHook: CustomHookSchema.meta({ description: "The hook's full state at this version" }),
  })
  .meta({ ref: 'versions' })

export type Versions = z.infer<typeof VersionsSchema>

export const UpdatedMemberSchema = z
  .strictObject({
    id: z.string(),
    role: z.string(),
    environments: z.array(z.string()),
    limitAccessByEnvironment: z.boolean(),
    additionalRoles: z
      .array(
        z.strictObject({
          role: z.string(),
          environments: z.array(z.string()),
          limitAccessByEnvironment: z.boolean().exactOptional(),
        }),
      )
      .meta({
        description:
          'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
      })
      .exactOptional(),
    projectRoles: z
      .array(
        z.strictObject({
          project: z.string(),
          role: z.string(),
          limitAccessByEnvironment: z.boolean(),
          environments: z.array(z.string()),
          additionalRoles: z
            .array(
              z.strictObject({
                role: z.string(),
                environments: z.array(z.string()),
                limitAccessByEnvironment: z.boolean().exactOptional(),
              }),
            )
            .meta({
              description:
                'Additional roles granted alongside this one, in the same scope. Each is granted independently and environment access is the union across them.',
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'updatedMember' })

export type UpdatedMember = z.infer<typeof UpdatedMemberSchema>

export const ApprovalFlowsSchema = z
  .strictObject({
    savedGroups: z.array(SavedGroupApprovalRuleSchema),
    sdkConnections: z.array(SdkConnectionApprovalRuleSchema),
  })
  .meta({ ref: 'approvalFlows' })

export type ApprovalFlows = z.infer<typeof ApprovalFlowsSchema>

export const MonitoringSchema = z
  .strictObject({
    enabled: z.boolean(),
    monitoringMode: z.enum(['auto', 'manual']),
    autoUpdate: z.boolean(),
    effectiveAutoUpdate: z.boolean(),
    blockedReason: z.string().nullable().exactOptional(),
    currentStepMonitored: z.boolean(),
    nextSnapshotAt: z.string().nullable().exactOptional(),
    safeRolloutId: z
      .string()
      .nullable()
      .meta({ description: 'Internal ID of the linked monitoring experiment.' })
      .exactOptional(),
  })
  .meta({ ref: 'monitoring' })

export type Monitoring = z.infer<typeof MonitoringSchema>

export const HealthSummarySchema = z
  .strictObject({
    safeToAdvance: z
      .boolean()
      .meta({
        description:
          "True only when every hold condition is cleared: the step interval has elapsed, any required approval has been granted, min sample size is met, and all monitored metrics are within bounds. Equivalent to `decision === 'advance'`.",
      }),
    decision: z
      .enum(['advance', 'hold', 'rollback', 'pause'])
      .meta({
        description:
          'Current evaluator decision for the active step. Incorporates all hold conditions (timing, approval, min sample, metric health). When monitoring data is not yet available, the evaluator returns `hold` with a descriptive `decisionReason`.',
      }),
    decisionReason: z
      .string()
      .meta({ description: 'Human-readable reason for a hold, rollback, or pause decision.' })
      .exactOptional(),
    signals: z
      .array(
        z.enum([
          'guardrail-failing',
          'signal-regression',
          'srm',
          'multiple-exposures',
          'no-traffic',
          'below-min-sample',
          'healthy',
          'awaiting-data',
        ]),
      )
      .meta({
        description:
          'All active health signals, not just the top-priority one. Useful for surfacing multiple concurrent issues (e.g. SRM + guardrail failing simultaneously). `healthy` is the sole entry when no issues are detected.',
      }),
    snapshotAt: z
      .string()
      .meta({ description: 'ISO timestamp of the most recent successful analysis snapshot.' })
      .exactOptional(),
    traffic: z
      .strictObject({
        totalUsers: z.number().meta({ description: 'Total unique users across all variations.' }),
        variationUnits: z
          .array(z.number())
          .meta({
            description:
              'Per-variation user counts. Index 0 = baseline arm (users continuing to see the existing behavior — either the configured control value on a v1 safe rollout, or users passed through to subsequent rules / feature default on a v2 monitored ramp). Index 1 = treatment arm (users exposed to the new rollout value).',
          }),
        srm: z
          .strictObject({
            pValue: z.number().meta({ description: 'SRM p-value from the traffic query.' }),
            status: z
              .enum(['ok', 'failing'])
              .meta({
                description:
                  '`failing` when p-value is below the org SRM threshold, indicating a traffic imbalance.',
              }),
          })
          .exactOptional(),
        multipleExposures: z
          .strictObject({
            count: z.number().meta({ description: 'Number of users exposed to both variations.' }),
            percent: z
              .number()
              .meta({ description: 'Fraction of total users with multiple exposures (0–1).' }),
            status: z.enum(['ok', 'warning']),
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Traffic health from the latest snapshot. Absent when no snapshot has been taken yet.',
      })
      .exactOptional(),
    metrics: z
      .record(
        z.string(),
        z.strictObject({
          id: z.string().meta({ description: 'Metric ID.' }),
          name: z
            .string()
            .meta({
              description:
                'Human-readable metric name. Absent if the metric definition has been deleted.',
            })
            .exactOptional(),
          status: z
            .enum(['failing', 'within-bounds', 'not-enough-data'])
            .meta({
              description:
                '`failing` = statistically significant regression; `within-bounds` = no significant harm detected; `not-enough-data` = insufficient data to evaluate.',
            }),
          role: z
            .enum(['guardrail', 'signal'])
            .meta({
              description:
                'Whether this metric is a guardrail (triggers rollback on loss) or a signal (triggers hold on loss).',
            }),
          relativeLift: z
            .number()
            .meta({
              description:
                'Expected relative lift of the treatment arm vs the baseline arm (e.g. 0.05 = +5%). See `traffic.variationUnits` for what each arm represents.',
            })
            .exactOptional(),
          absoluteLift: z
            .number()
            .meta({
              description:
                'Absolute difference in conversion rate between the treatment and baseline arms.',
            })
            .exactOptional(),
          ciHarmBound: z
            .number()
            .meta({
              description:
                'One-tailed CI bound in the direction of potential harm. For normal metrics (higher is better) this is the lower CI bound; for inverse metrics (lower is better, e.g. errors, latency) this is the upper CI bound. Values further from zero in the harmful direction indicate greater potential regression.',
            })
            .exactOptional(),
          pValue: z
            .number()
            .meta({
              description:
                'Two-sided p-value for the metric effect. Only present when the stats engine produces a frequentist result.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Per-metric health keyed by metric ID. Only includes metrics configured as guardrails or signals on this schedule.',
      }),
  })
  .meta({
    description:
      'Populated when monitoring is enabled and analysis data is available. Contains the current evaluator decision, aggregate traffic health, and per-metric status with effect sizes.',
  })
  .meta({ ref: 'healthSummary' })

export type HealthSummary = z.infer<typeof HealthSummarySchema>

export const FeatureDraftPublishFailuresSchema = z
  .strictObject({ featureId: z.string(), revisionVersion: z.number(), reason: z.string() })
  .meta({ ref: 'featureDraftPublishFailures' })

export type FeatureDraftPublishFailures = z.infer<typeof FeatureDraftPublishFailuresSchema>

export const ColumnsSchema = z
  .strictObject({ column: z.string(), name: z.string(), datatype: z.string() })
  .meta({ ref: 'columns' })

export type Columns = z.infer<typeof ColumnsSchema>

export const MetricsSchema = z
  .strictObject({ metricId: z.string(), metricType: z.string(), needsUnit: z.boolean() })
  .meta({ ref: 'metrics' })

export type Metrics = z.infer<typeof MetricsSchema>

export const ValuesSchema = z.record(z.string(), z.array(z.string())).meta({ ref: 'values' })

export type Values = z.infer<typeof ValuesSchema>

export const LearningsSchema = z
  .strictObject({
    id: z.string(),
    dateCreated: z.iso.datetime({ offset: true }),
    dateUpdated: z.iso.datetime({ offset: true }),
    owner: z
      .string()
      .meta({
        description:
          'The userId of the owner (or raw owner name/email for legacy records). An owner set by email comes back here as its userId; compare against `ownerEmail` instead.',
      }),
    ownerEmail: z
      .string()
      .meta({
        description:
          'The email address of the owner, when the owner can be resolved to a known user. Matches an `owner` that was sent as an email address.',
      })
      .exactOptional(),
    authors: z.array(z.string()),
    title: z.string(),
    text: z.string(),
    tags: z.array(z.string()),
    supportingExperimentIds: z.array(z.string()),
    contradictingExperimentIds: z.array(z.string()),
    projects: z.array(z.string()),
    status: z.string(),
    source: z.enum(['ai', 'manual', 'api']),
    similarity: z
      .number()
      .meta({ description: 'Cosine similarity of the learning to the query (0-1)' }),
  })
  .meta({ ref: 'learnings' })

export type Learnings = z.infer<typeof LearningsSchema>

export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(10)
    .meta({ description: 'The number of items to return' }),
)
export const OffsetParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0),
    )
    .default(0)
    .meta({ description: 'How many items to skip (use in conjunction with limit for pagination)' }),
)
export const ProjectIdParamsSchema = resolver(
  z.string().meta({ description: 'Filter by project id' }),
)
export const ClientKeyParamsSchema = resolver(
  z.string().meta({ description: "Filter by a SDK connection's client key" }),
)
export const SkipPaginationParamsSchema = resolver(
  z
    .stringbool()
    .default(false)
    .meta({
      description:
        'If true, return all matching items and ignore limit/offset.\nSelf-hosted only. Has no effect unless API_ALLOW_SKIP_PAGINATION is set to true or 1.',
    }),
)
export const IdParamsSchema = resolver(
  z.string().meta({ description: 'The id of the requested resource' }),
)
export const WithRevisionsParamsSchema = resolver(
  z
    .enum(['all', 'drafts', 'published', 'none'])
    .meta({ description: 'Also return feature revisions (all, draft, or published statuses)' }),
)
export const IdsParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'Comma-separated list of feature IDs (URL-encoded if needed). Example: `my_feature,another_feature`\n',
    }),
)
export const FeatureIdParamsSchema = resolver(z.string())
export const StatusParamsSchema = resolver(
  z
    .union([
      z.string(),
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    ])
    .meta({
      description:
        'Filter by revision status. Single value, comma-separated list, repeated params (?status=draft&status=approved), or `all-drafts` shorthand for all active-draft statuses (draft, pending-review, approved, changes-requested).',
    }),
)
export const AuthorParamsSchema = resolver(z.string())
export const MineParamsSchema = resolver(
  z
    .stringbool()
    .meta({
      description:
        "If true, return only revisions authored by or contributed to by the calling user. Needs a personal access token, or an organization API key that assumes a named member's role. Mutually exclusive with `author`.",
    }),
)
export const VersionParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const OverrideDraftLimitParamsSchema = resolver(
  z
    .stringbool()
    .meta({
      description:
        'If the organization caps concurrent drafts per feature (`maxConcurrentDrafts` setting), requests at or over the cap are rejected with a 409. Pass `true` to create the draft anyway. Only set this when a person has explicitly asked you to. If a check blocks you, stop and ask a person instead of working around it.',
    }),
)
export const RuleIdParamsSchema = resolver(z.string())
export const ArchivedParamsSchema = resolver(
  z
    .stringbool()
    .meta({
      description:
        'Whether to include archived features. Defaults to `false` (non-archived only). Pass `true` to include archived features alongside non-archived ones.',
    }),
)
export const SkipSchemaValidationParamsSchema = resolver(
  z
    .stringbool()
    .meta({
      description: 'Deprecated — pass `skipSchemaValidation` in the request body instead.',
      deprecated: true,
    }),
)
export const IgnoreWarningsParamsSchema = resolver(
  z
    .stringbool()
    .meta({
      description: 'Deprecated — pass `ignoreWarnings` in the request body instead.',
      deprecated: true,
    }),
)
export const FormatParamsSchema = resolver(
  z
    .enum(['minimal', 'full'])
    .meta({
      description:
        '`minimal` (default) returns only what changed, with id-keyed arrays bucketed into added/removed/modified items. `full` returns the complete before/after content of the revision.',
    }),
)
export const BaseParamsSchema = resolver(
  z
    .union([
      z.literal('baseVersion'),
      z.literal('live'),
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    ])
    .meta({
      description:
        "Compare against: `baseVersion` (default — the revision's own `baseVersion`, matches the in-app review view), `live` (the currently-live revision), or an integer version (an arbitrary historical revision).",
    }),
)
export const LogIdParamsSchema = resolver(z.string())
export const DatasourceIdParamsSchema = resolver(
  z.string().meta({ description: 'Filter by Data Source' }),
)
export const TrackingKeyParamsSchema = resolver(
  z.string().meta({ description: 'Filter by experiment tracking key' }),
)
export const ExperimentIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'Filter the returned list by the experiment tracking key (not the internal experiment ID). Note, this was deprecated to help reduce confusion, consider using `trackingKey` instead, which is functionally identical. You cannot use both params at the same time.',
      deprecated: true,
    }),
)
export const QParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        "Raw experiment search/filter string (same syntax as the app's experiment list filters, e.g. `status:running tag:checkout`). Negation (`!`) and operators (`~`, `^`, `>`, `<`, `=`) are not supported and return a 400",
    }),
)
export const OwnerParamsSchema = resolver(
  z.string().meta({ description: 'Filter by comma-separated owner ids, names, or emails' }),
)
export const ResultParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['dnf', 'won', 'lost', 'inconclusive'])),
      )
      .meta({
        description:
          "Filter by comma-separated results (won, lost, inconclusive, dnf). Matches the experiment's recorded result — set when an experiment is stopped and retained if it's later restarted, so running experiments can match too",
      }),
  ),
)
export const TagParamsSchema = resolver(
  z.string().meta({ description: 'Filter by comma-separated tags' }),
)
export const ImplementationTypeParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['feature', 'visualChange', 'redirect'])),
      )
      .meta({
        description:
          'Filter by comma-separated implementation types (feature, visualChange, redirect) — the kinds of changes linked to the experiment. To filter standard experiments vs bandits, use `bandits` instead',
      }),
  ),
)
export const MetricIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'Filter by comma-separated metric ids. Matches experiments that use a metric as a goal, secondary, or guardrail metric',
    }),
)
export const BanditsParamsSchema = resolver(
  z
    .stringbool()
    .meta({ description: 'When true, return only multi-armed bandits; when false, exclude them' }),
)
export const SortByParamsSchema = resolver(
  z
    .enum(['dateCreated', 'dateUpdated', 'name'])
    .default('dateCreated')
    .meta({ description: 'Field to sort the results by' }),
)
export const SortOrderParamsSchema = resolver(
  z
    .enum(['asc', 'desc'])
    .default('asc')
    .meta({ description: 'Sort direction (used with `sortBy`)' }),
)
export const PhaseParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'Phase index, defaulting to the latest phase. `experiment.enhancedStatus` describes the latest phase, so it is omitted for any other phase.',
    }),
)
export const DimensionParamsSchema = resolver(z.string())
export const LinkedChangesParamsSchema = resolver(
  z
    .enum(['materialize', 'remove'])
    .meta({
      description:
        'Required while the experiment still serves through linked changes. "materialize" keeps a stopped experiment\'s released variation as a permanent force rule on each linked Feature Flag; "remove" acknowledges that the linked changes stop serving.',
    }),
)
export const VariationIdParamsSchema = resolver(z.string())
export const SnapshotIdParamsSchema = resolver(z.string().meta({ description: 'The snapshot id' }))
export const EventIdParamsSchema = resolver(z.string().meta({ description: 'The event id' }))
export const AutoPublishParamsSchema = resolver(
  z
    .stringbool()
    .meta({
      description: 'Publish the resulting revision immediately instead of leaving it as a draft.',
    }),
)
export const DraftVersionParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({
      description:
        "Remove the rule from this existing draft revision instead of live. Required when the rule hasn't been published yet — omitting it targets the live revision, which has nothing to remove.",
    }),
)
export const IncludeArchivedParamsSchema = resolver(
  z
    .stringbool()
    .meta({
      description:
        'Whether to include archived metrics. Defaults to `true`. Pass `false` to return only non-archived metrics.',
    }),
)
export const TypeParamsSchema = resolver(
  z
    .string()
    .meta({
      description: 'Filter by comma-separated experiment types (feature, visualChange, redirect)',
    }),
)
export const StartDateParamsSchema = resolver(
  z
    .string()
    .meta({
      description: 'Only include experiments that have a phase which ended on or after this date',
    }),
)
export const EndDateParamsSchema = resolver(
  z
    .string()
    .meta({
      description: 'Only include experiments that have a phase which ended on or before this date',
    }),
)
export const PropertyParamsSchema = resolver(
  z.string().meta({ description: 'The attribute property' }),
)
export const WithProxyParamsSchema = resolver(z.string())
export const MultiOrgParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(
  z.string().meta({ description: 'The key of the requested sdkConnection' }),
)
export const SdkConnectionIdParamsSchema = resolver(
  z.string().meta({ description: 'Restrict results to revisions of a single SDK Connection.' }),
)
export const WebhookIdParamsSchema = resolver(
  z.string().meta({ description: "The webhook's id in this revision" }),
)
export const DataSourceIdParamsSchema = resolver(
  z.string().meta({ description: 'The id of the data source' }),
)
export const IncludeExperimentParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .meta({ description: 'Include the associated experiment in payload' }),
)
export const VisualChangeIdParamsSchema = resolver(
  z.string().meta({ description: 'Specify a specific visual change' }),
)
export const SavedGroupIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'Restrict results to revisions for a single saved group. When omitted, returns revisions across every saved group the caller can read.',
    }),
)
export const EffectiveParamsSchema = resolver(
  z
    .stringbool()
    .meta({
      description:
        "When true, includes fields inherited across the lineage (the family's accumulated schema). When false (default), returns only this config's own fields.",
    }),
)
export const SourceParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'Render using a previously-captured source projection (its named types). Only affects the typed-code formats (`typescript`/`protobuf`/`python`/`go`/`rust`); ignored if the source has no projection.',
    }),
)
export const SearchParamsSchema = resolver(
  z
    .string()
    .meta({
      description: 'Search string to search organization names, owner emails, and external ids by',
    }),
)
export const FactTableIdParamsSchema = resolver(
  z.string().meta({ description: 'Specify a specific fact table' }),
)
export const IdTypeParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'Only return runs for this id type. When omitted, runs for all id types are returned.',
    }),
)
export const RunIdParamsSchema = resolver(
  z.string().meta({ description: 'The id of the aggregated table run (e.g. aftr_...)' }),
)
export const DeleteMissingParamsSchema = resolver(
  z
    .stringbool()
    .default(false)
    .meta({
      description:
        'Whether to delete code references that are no longer present in the submitted data',
    }),
)
export const UserNameParamsSchema = resolver(z.string().meta({ description: 'Name of the user.' }))
export const UserEmailParamsSchema = resolver(
  z.string().meta({ description: 'Email address of the user.' }),
)
export const GlobalRoleParamsSchema = resolver(
  z.string().meta({ description: 'Name of the global role' }),
)
export const WaitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(30),
    )
    .meta({ description: 'Seconds to wait for a decision before responding, up to 30' }),
)
export const TableIdParamsSchema = resolver(
  z.string().meta({ description: 'The id of the information schema table' }),
)
export const EnvironmentParamsSchema = resolver(z.string())
export const ProjectParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description: 'Comma-separated Project ids. Matches ramps on Feature Flags in any of them.',
      }),
  ),
)
export const FeatureParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Comma-separated Feature Flag ids.' }),
  ),
)
export const CustomFieldsParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
      const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
        const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
        return name === undefined ? acc : { ...acc, [name]: value }
      }, {})
      return Object.keys(out).length > 0 ? out : val
    },
    z
      .record(
        z.string(),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      )
      .meta({
        description:
          'Custom field values, as `customFields[<key>]=<value>`. Comma-separate several values for one key.',
      }),
  ),
)
export const ReasonParamsSchema = resolver(
  z
    .string()
    .meta({
      description: "Used when the body has no `reason`, for tools whose payload can't be changed.",
    }),
)
export const EntityTypeParamsSchema = resolver(
  z.enum([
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
  z.string().meta({ description: 'Omit for every entity of this type' }),
)
export const BeforeParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        "Only return entries older than this date-time. To page back, pass the previous page's `nextCursor` instead.",
    }),
)
export const EventsParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'Comma-separated exact event names, e.g. "feature.updated". Wildcards like "feature.*" are not supported.',
    }),
)
export const AfterParamsSchema = resolver(
  z.iso.datetime({ offset: true }).meta({ description: 'Only events at or after this time' }),
)
export const IndexParamsSchema = resolver(z.string())
export const DeleteMembersParamsSchema = resolver(
  z.string().meta({ description: "When 'true', enables deleting a team that contains members" }),
)
export const CacheParamsSchema = resolver(
  z
    .enum(['preferred', 'required', 'never'])
    .meta({
      description:
        'Controls cache behavior for this exploration: `preferred` (default) returns a cached result if one exists, otherwise runs a new query; `never` always runs a new query, ignoring any cached results; `required` only returns a cached result, if none exists returns exploration: null with a message',
    }),
)
export const QueryParamsSchema = resolver(z.string().max(200).default(''))
export const SkipParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(10000),
    )
    .default(0),
)
export const MetricIdsParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().min(1).max(255)).min(1).max(20),
    ),
  ),
)
export const StageParamsSchema = resolver(
  z.enum(['draft', 'running', 'analysis-period', 'stopped']),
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
    Location: { description: 'The confirmation to poll', schema: resolver(z.string()) },
    'Retry-After': { description: 'Seconds to wait before polling', schema: resolver(z.int()) },
  },
  content: { 'application/json': { schema: resolver(ConfirmationHeldSchema) } },
}
